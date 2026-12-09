"""Resolve optional preview tools from system and interpreter installation directories."""
import os
import sys
from pathlib import Path

ALLOWED = {"soffice", "libreoffice", "pdftotext", "pdftoppm", "fc-match"}


def trusted_tool(name):
    if name not in ALLOWED:
        return None
    if os.name == "nt":
        roots = [Path("C:/Program Files"), Path("C:/Program Files (x86)")]
        folders = [root / "LibreOffice/program" for root in roots]
        filename = name + ".exe"
    else:
        roots = [Path(p) for p in ("/usr", "/bin", "/opt/homebrew", "/opt/local",
                                    "/opt/libreoffice", "/Applications/LibreOffice.app")]
        folders = [Path(p) for p in ("/usr/bin", "/bin", "/usr/local/bin", "/opt/homebrew/bin",
                                      "/opt/local/bin", "/Applications/LibreOffice.app/Contents/MacOS")]
        filename = name
    runtime = Path(sys.executable).resolve().parent.parent
    packaged = runtime.parent / "native/libreoffice-headless/libreoffice/LibreOfficeDev.app/Contents/MacOS"
    if runtime.name == "python" and packaged.is_dir():
        roots.append(packaged)
        folders.insert(0, packaged)
    # Never search an inherited working directory or a user-supplied PATH.
    if os.name == "nt":
        folders += [root / "poppler/Library/bin" for root in roots]
    for directory in folders:
        candidate = directory / filename
        if not any(candidate.is_relative_to(root) for root in roots):
            continue
        try:
            target = candidate.resolve(strict=True)
            if (target.is_file() and os.access(target, os.X_OK)
                    and any(target.is_relative_to(root) for root in roots)
                    and (os.name == "nt" or not target.stat().st_mode & 0o002)):
                return str(candidate)
        except (OSError, RuntimeError):
            continue
    return None
