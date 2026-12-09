# Build contract

Create a dedicated source directory for the skill. Put the Markdown body in a separate text file, without frontmatter. Select each resource explicitly in a JSON plan. The body is combined with the name and description to produce the single root `SKILL.md`. Unlisted files are left out. Each selected file retains its original name and bytes.

| Field | Value |
|---|---|
| `name` | Lowercase hyphenated skill name, at most 64 characters. It also names the ZIP. |
| `description` | One-line explanation of the capability and usage trigger, up to 1,024 characters. |
| `body_file` | Relative source path of the Markdown body. This file itself stays outside the generated archive unless intentionally selected as a resource for a separate purpose. |
| `resources` | An array of individual relative paths, such as a rules reference, template, sample, or script. Use at most three path components including the filename, for example `sample/references/rules.md`. |
| `capacity` | Optional object with `retained_skills` and `retained_files` for the target agent. Exclude the previous version of a candidate being replaced. With unknown counts omit this object. |
| `cases` | Optional array of `id`, `kind`, `prompt`, and `expect` entries. `expect` is a list of observable conditions. Allowed kinds are `success`, `boundary`, `skip`, and `fallback`. These are recorded in the separate report as planned. |

The helper uses Python 3.9+ standard library and validates common UTF-8 resources, HTML, scripts, image/PDF types, and modern DOCX, PPTX and XLSX packages. A binary file must be real and trusted. Verify every embedded or visual asset with an appropriate tool. Additional runtime libraries used by generated skills are separate from this helper. When auditing externally authored packages, the helper supports one-line name and description metadata in plain or quoted YAML. Use a full format-aware review if an existing ZIP uses a different supported metadata form.

Use relative Markdown links to included files. Internal anchors and ordinary URLs are not treated as file paths. The helper checks local inline Markdown links and common backticked resource paths. It cannot discover every dynamic reference or prove that a tool can load a resource. Verify those in the actual workflow.

Write a fresh output directory under an existing parent and keep the build plan private. The helper produces the ZIP and a separate `verification.json` with the exact archive digest, inventory, size, capacity status, and optional planned cases. Run the read-only audit on the saved ZIP when sharing or reviewing it. Keep report, source input data, draft notes, and local tests outside the ZIP unless a fictional example directly helps the target skill.

Microsoft Agent Builder documents up to 50 MB per ZIP, 25 MB per resource, three path components in the uploader, eight skills per agent, and 350 files across all of an agent's skills. Keep the complete root `SKILL.md` under 20,000 characters. Use [Microsoft's skill documentation](https://learn.microsoft.com/en-us/plugins/declarative-agent-skills) to confirm current platform and tool availability.
