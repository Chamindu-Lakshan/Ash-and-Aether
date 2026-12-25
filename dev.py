"""Cross-platform developer entry point for the offline game."""
import argparse
import json
import os
from pathlib import Path
import shutil
import subprocess
import sys
import webbrowser

ROOT = Path(__file__).resolve().parent
SOURCE = ROOT / "Ash-and-Aether-v17-source"
VENV = ROOT / ".venv"
PYTHON = VENV / ("Scripts/python.exe" if os.name == "nt" else "bin/python")
def run(*args, cwd=SOURCE):
    subprocess.run([str(arg) for arg in args], cwd=cwd, check=True)

def package_manager():
    npm = shutil.which("npm.cmd" if os.name == "nt" else "npm")
    if not npm:
        raise SystemExit("Install Node.js (20 or newer) with npm, then reopen the terminal.")
    return npm

def setup():
    npm = package_manager()
    if not PYTHON.is_file():
        run(sys.executable, "-m", "venv", VENV, cwd=ROOT)
    run(PYTHON, "-m", "pip", "install", "Pillow")
    run(npm, "ci" if (SOURCE / "package-lock.json").exists() else "install",
        "--no-audit", "--no-fund")
    print("Development dependencies ready.")

def build():
    python = PYTHON if PYTHON.is_file() else sys.executable
    options = ["--skip-shader-check"] if os.name == "nt" else []
    version = json.loads((SOURCE / "package.json").read_text(encoding="utf-8"))["version"]
    output = SOURCE / f"Ash-and-Aether-v{version}.html"
    run(python, SOURCE / "build.py", *options, output)
    return output

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("action", choices=["setup", "build", "play", "test"])
    parser.add_argument("test_name", nargs="?", help="Single test file stem, e.g. wonders193")
    parser.add_argument("test_arg", nargs="?", help="Optional argument for a single test")
    args = parser.parse_args()
    if args.action == "setup":
        setup()
        return
    output = build()
    if args.action == "play":
        webbrowser.open(output.as_uri())
    elif args.action == "test":
        if not shutil.which("node"):
            raise SystemExit("Install Node.js before running tests.")
        if args.test_name:
            name = args.test_name
            if not name.replace("_", "").replace("-", "").isalnum():
                parser.error("Use a test file stem, without a directory or .js extension.")
            test = SOURCE / "tests" / (name + ".js")
            if not test.is_file():
                parser.error(f"Unknown test {name}")
            run("node", SOURCE / "tests/run.cjs", output, test, args.test_arg or "")
        else:
            run("node", SOURCE / "tests/suite.cjs", output)

if __name__ == "__main__":
    main()
