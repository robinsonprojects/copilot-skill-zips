"""Build an Agent Builder ZIP from explicitly selected files, or review ZIP structure."""
from argparse import ArgumentParser
from hashlib import sha256
import json
from pathlib import Path, PurePosixPath
import posixpath
import re
import stat
from tempfile import TemporaryDirectory
import unicodedata
from urllib.parse import unquote, urlsplit
from zipfile import BadZipFile, ZIP_DEFLATED, ZipFile, ZipInfo

PACKAGE_LIMIT = 50_000_000
FILE_LIMIT = 25_000_000
FILE_COUNT = 350
SKILL_LIMIT = 20_000
NAME = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
TEXT = set((".json .xml .yaml .yml .ini .config .utf8 .txt .rtf .md .csv .tsv "
            ".html .htm .log .py .js .mjs .cjs .ts .mts .sh .bash").split())
IMAGES = {
    ".png": (b"\x89PNG\r\n\x1a\n",),
    ".jpg": (b"\xff\xd8\xff",),
    ".jpeg": (b"\xff\xd8\xff",),
    ".gif": (b"GIF87a", b"GIF89a"),
    ".bmp": (b"BM",),
}
BINARY = {".docx", ".pptx", ".xlsx", ".pdf", *IMAGES}
MARKDOWN_LINK = re.compile(r"\]\(\s*(?:<([^>\n]+)>|([^\s)]+))(?:\s+[\"'][^\"'\n]+[\"'])?\s*\)")
RESOURCE = re.compile(r"`((?:assets|examples|references|scripts|templates)/[^\s`]+\.[A-Za-z0-9]+)`")


def check(condition, message):
    if not condition:
        raise ValueError(message)


def unique(pairs):
    result = {}
    for key, value in pairs:
        check(key not in result, f"Duplicate JSON key: {key!r}")
        result[key] = value
    return result


def json_data(value):
    return json.loads(value, object_pairs_hook=unique, parse_constant=lambda key: check(False, f"Invalid JSON constant {key}"))


def allow_path(name):
    check(isinstance(name, str), "Resource path must be text.")
    parts = name.split("/")
    check(1 <= len(parts) <= 3 and all(
        part and not part.startswith(".") and not part.endswith((".", " ")) for part in parts
    ) and not re.search(r'[\\:*?"<>|]', name) and not any(
        unicodedata.category(character) in {"Cc", "Cf"} for character in name
    ), f"Unsafe path or more than three path components including the filename: {name!r}")
    check(PurePosixPath(name).suffix.lower() in TEXT | BINARY, f"Unsupported resource type: {name!r}")


def inventory(names):
    check(1 <= len(names) <= FILE_COUNT and "SKILL.md" in names, "Require root SKILL.md and at most 350 files.")
    seen = {}
    for name in names:
        allow_path(name)
        path = PurePosixPath(name)
        for part in (path, *path.parents):
            spelling = part.as_posix()
            key = unicodedata.normalize("NFC", spelling).casefold()
            check(seen.setdefault(key, spelling) == spelling, f"Conflicting file or directory spelling: {name!r}")
    files = set(names)
    check(len(files) == len(names) and all(
        parent.as_posix() not in files for name in files for parent in PurePosixPath(name).parents
    ), "ZIP contains duplicate members or file/directory conflicts.")


def utf8(data, name):
    try:
        text = data.decode("utf-8")
    except UnicodeDecodeError as error:
        raise ValueError(f"Resource is not UTF-8: {name!r}") from error
    check("\x00" not in text, f"Text contains a null character: {name!r}")
    return text


def use_path(root, relative):
    allow_path(relative)
    current = root
    for part in PurePosixPath(relative).parts:
        current = current / part
        check(not current.is_symlink(), f"Linked source resource: {relative!r}")
    check(current.is_file(), f"Missing regular source file: {relative!r}")
    return current


def valid_name(name):
    check(isinstance(name, str) and len(name) <= 64 and NAME.fullmatch(name),
          "Use a lowercase hyphenated skill name of up to 64 characters.")


def frontmatter(text):
    first, delimiter, rest = text.partition("\n")
    header, close, body = rest.partition("\n---\n")
    check(first == "---" and close and body.strip() and len(text) < SKILL_LIMIT,
          "SKILL.md requires frontmatter and instructions under 20,000 characters.")
    fields = {}
    for line in header.splitlines():
        field = re.fullmatch(r"(name|description):\s*(.*?)\s*", line)
        if not field:
            continue
        key, value = field.groups()
        check(key not in fields, f"Duplicate SKILL.md frontmatter field: {key}.")
        if value.startswith('"'):
            fields[key] = json_data(value)
        elif re.fullmatch("'(?:[^']|'')*'", value):
            fields[key] = value[1:-1].replace("''", "'")
        else:
            check(value and value[0] not in ">|[{&*!'\""
                  and not re.search(r"\s+#|:\s", value),
                  f"Use one line of plain or quoted YAML text for {key}.")
            fields[key] = value
    valid_name(fields.get("name"))
    description = fields.get("description")
    check(isinstance(description, str) and 0 < len(description.strip()) <= 1024
          and "\n" not in description and "\r" not in description,
          "SKILL.md requires a one-line description of 1 to 1,024 characters.")
    return fields["name"]


def references(text, origin, names):
    links = [left or right for left, right in MARKDOWN_LINK.findall(text)] + RESOURCE.findall(text)
    for link in links:
        url = urlsplit(link)
        if url.scheme or url.netloc or not url.path:
            continue
        path = unquote(url.path)
        resolved = posixpath.normpath(posixpath.join(posixpath.dirname(origin), path))
        check(not resolved.startswith(("../", "/")) and resolved != "..",
              f"{origin!r} references a path outside the skill: {link!r}")
        if path.endswith("/"):
            check(any(member.startswith(resolved + "/") for member in names),
                  f"{origin!r} references a missing folder: {link!r}")
        else:
            check(resolved in names, f"{origin!r} references a missing resource: {link!r}")


def file_report(bundle, filename, limits=None):
    check(bundle.stat().st_size <= PACKAGE_LIMIT, "Compressed ZIP exceeds 50 MB.")
    with ZipFile(bundle) as archive:
        members = archive.infolist()
        check(len(members) <= FILE_COUNT * 4, "Too many ZIP entries.")
        files, directories = [], []
        for member in members:
            mode = stat.S_IFMT(member.external_attr >> 16)
            check(not member.flag_bits & 1 and member.filename == member.orig_filename and
                  mode in (0, stat.S_IFDIR if member.is_dir() else stat.S_IFREG),
                  "ZIP has an encrypted, linked, or ambiguous entry.")
            (directories if member.is_dir() else files).append(member)
        names = [member.filename for member in files]
        inventory(names)
        directory_names = [member.filename for member in directories]
        parents = {parent.as_posix() + "/" for name in names for parent in PurePosixPath(name).parents
                   if parent != PurePosixPath(".")}
        check(len(set(directory_names)) == len(directory_names) and set(directory_names) <= parents,
              "ZIP contains an unexpected or duplicate directory entry.")
        check(all(member.file_size <= FILE_LIMIT for member in files), "A file exceeds 25 MB.")
        root = utf8(archive.read("SKILL.md"), "SKILL.md")
        name = frontmatter(root)
        check(filename == f"{name}.zip", "ZIP filename must match the root skill name.")
        references(root, "SKILL.md", names)
        for member in files:
            if member.filename == "SKILL.md":
                continue
            data = archive.read(member)
            suffix = PurePosixPath(member.filename).suffix.lower()
            if suffix in TEXT:
                text = utf8(data, member.filename)
                if suffix == ".md":
                    references(text, member.filename, names)
                if suffix == ".json":
                    json_data(text)
            elif suffix in IMAGES:
                check(data.startswith(IMAGES[suffix]), f"Image signature mismatch: {member.filename!r}")
            elif suffix == ".pdf":
                check(data.startswith(b"%PDF-"), f"PDF signature mismatch: {member.filename!r}")
            elif suffix in {".docx", ".pptx", ".xlsx"}:
                from io import BytesIO
                with ZipFile(BytesIO(data)) as office:
                    signature = {".docx": "word/document.xml", ".pptx": "ppt/presentation.xml",
                                 ".xlsx": "xl/workbook.xml"}[suffix]
                    office_names = office.namelist()
                    check("[Content_Types].xml" in office_names and signature in office_names,
                          f"Resource is not the declared Office format: {member.filename!r}")
                    check(not any("vbaproject" in item.lower() or "/activex/" in item.lower()
                                  for item in office_names),
                          f"Macro or active Office part in {member.filename!r}.")
        size = bundle.stat().st_size
    return {
        "skill": name, "skill_characters": len(root), "zip_bytes": size,
        "sha256": sha256(bundle.read_bytes()).hexdigest(), "members": names,
        "result": "structure_passed", "capacity": capacity(len(names), limits),
        "coverage": "ZIP structure, readback, linked Markdown resources and selected format checks. "
                    "Behavior, security review and Copilot activation require separate evidence.",
    }


def capacity(count, limits):
    if limits is None:
        return {"status": "other_agent_skills_unknown"}
    check(isinstance(limits, dict) and set(limits) == {"retained_skills", "retained_files"},
          "Capacity needs retained_skills and retained_files, excluding the candidate or its previous version.")
    skills, files = limits["retained_skills"], limits["retained_files"]
    check(type(skills) is int and type(files) is int and skills >= 0 and files >= skills,
          "Retained counts must be nonnegative integers and files cannot be fewer than skills.")
    check(skills + 1 <= 8 and files + count <= FILE_COUNT,
          "The candidate and retained skills exceed the Agent Builder capacity.")
    return {"status": "within_supplied_counts", "total_skills": skills + 1, "total_files": files + count}


def acceptance(cases):
    check(isinstance(cases, list), "Cases must be an array.")
    seen = set()
    for case in cases:
        check(isinstance(case, dict) and set(case) == {"id", "kind", "prompt", "expect"},
              "Each case needs id, kind, prompt and expect.")
        case_id = case["id"]
        check(isinstance(case_id, str) and NAME.fullmatch(case_id) and case_id not in seen,
              "Case IDs must be unique lowercase hyphenated names.")
        check(case["kind"] in ("success", "boundary", "skip", "fallback")
              and isinstance(case["prompt"], str) and case["prompt"].strip(),
              "Each case needs a known kind and a usable prompt.")
        check(isinstance(case["expect"], list) and case["expect"] and all(
            isinstance(item, str) and item.strip() for item in case["expect"]
        ), "Each case needs at least one observable expectation.")
        seen.add(case_id)
    return [dict(case, status="planned") for case in cases]


def put_zip_member(archive, name, data):
    member = ZipInfo(name, (1980, 1, 1, 0, 0, 0))
    member.external_attr = 0o100644 << 16
    archive.writestr(member, data, compress_type=ZIP_DEFLATED)


def build(args):
    check(args.source.is_dir() and not args.source.is_symlink(), "Source must be a local directory.")
    check(args.manifest.is_file() and args.manifest.stat().st_size <= FILE_LIMIT, "Missing or oversized manifest.")
    plan = json_data(args.manifest.read_text(encoding="utf-8"))
    required = {"name", "description", "body_file", "resources"}
    check(isinstance(plan, dict) and required <= set(plan) <= required | {"capacity", "cases"},
          "Use the documented build manifest fields.")
    name, description, body_file, resources = (plan[key] for key in ("name", "description", "body_file", "resources"))
    valid_name(name)
    check(isinstance(description, str), "Description must be text.")
    check(isinstance(resources, list) and all(isinstance(item, str) for item in resources),
          "Resources must be an explicit array of relative paths.")
    inventory(["SKILL.md", *resources])
    checks = acceptance(plan.get("cases", []))
    capacity(1 + len(resources), plan.get("capacity"))
    body_path = use_path(args.source, body_file)
    check(body_path.stat().st_size <= FILE_LIMIT, "Body file exceeds the resource limit.")
    body = utf8(body_path.read_bytes(), body_file).strip()
    check(body_path.suffix.lower() == ".md" and body and not body.startswith("---"),
          "Body file must be Markdown without YAML frontmatter.")
    root = f"---\nname: {name}\ndescription: {json.dumps(description, ensure_ascii=False)}\n---\n\n{body}\n"
    frontmatter(root)
    check(not args.output.exists() and not args.output.is_symlink() and args.output.parent.is_dir(),
          "Supply a fresh output directory in an existing parent.")
    with TemporaryDirectory(prefix="skill-workbench-", dir=args.output.parent) as work:
        ready = Path(work) / "ready"
        ready.mkdir()
        bundle = ready / f"{name}.zip"
        with ZipFile(bundle, "x", ZIP_DEFLATED) as archive:
            put_zip_member(archive, "SKILL.md", root.encode("utf-8"))
            for member in sorted(resources):
                path = use_path(args.source, member)
                with path.open("rb") as handle:
                    data = handle.read(FILE_LIMIT + 1)
                check(len(data) <= FILE_LIMIT, f"Resource exceeds 25 MB: {member!r}")
                put_zip_member(archive, member, data)
        report = file_report(bundle, bundle.name, plan.get("capacity"))
        report["cases"] = checks
        (ready / "verification.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        ready.rename(args.output)
    print(json.dumps({"zip": str(args.output / f"{name}.zip"), "report": str(args.output / "verification.json")}))


def audit(args):
    check(args.archive.is_file() and not args.archive.is_symlink(), "Supply a regular ZIP.")
    report = file_report(args.archive, args.archive.name)
    with args.report.open("x", encoding="utf-8") as output:
        json.dump(report, output, ensure_ascii=False, indent=2)
        output.write("\n")
    print(json.dumps({"report": str(args.report), "result": report["result"]}))


def main():
    parser = ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="command", required=True)
    make = sub.add_parser("build")
    for key in ("manifest", "source", "output"):
        make.add_argument(f"--{key}", required=True, type=Path)
    make.set_defaults(handler=build)
    inspect = sub.add_parser("audit")
    inspect.add_argument("--archive", required=True, type=Path)
    inspect.add_argument("--report", required=True, type=Path)
    inspect.set_defaults(handler=audit)
    args = parser.parse_args()
    try:
        args.handler(args)
    except (ValueError, OSError, BadZipFile, NotImplementedError, RuntimeError) as error:
        parser.exit(2, f"Workbench could not complete: {error}\n")


if __name__ == "__main__":
    main()
