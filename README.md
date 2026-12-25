# Ash & Aether — Royal Wonders

Current development baseline on this branch: **V19.3.6**.

The project is an original fantasy RPG played offline in the browser.
The complete source is under [Ash-and-Aether-v17-source](Ash-and-Aether-v17-source/).
The directory name is historical; the package version is 19.3.6.
See its [game guide](Ash-and-Aether-v17-source/README.md) and
[QA guide](Ash-and-Aether-v17-source/QA.md) for game details and tests.

## Windows + VS Code + Codex

Install Git for Windows, VS Code, Python 3.10+ with its Windows launcher (py),
and Node.js 20+ with npm. Sign in to GitHub when Git prompts you for pushes.

For a new checkout, in PowerShell:

```powershell
git clone --branch feature/v19.3.6-royal-wonders https://github.com/Chamindu-Lakshan/Ash-and-Aether.git E:\Projects\Ash-and-Aether
Set-Location E:\Projects\Ash-and-Aether
code --install-extension OpenAI.chatgpt
py -3 dev.py setup
py -3 dev.py play
code .
```

If that directory already contains a Git checkout, inspect `git status` and
`git remote -v`. Preserve uncommitted changes before fetching and switching to
the V19.3.6 branch. Never clone over a populated folder.

Open the Codex sidebar in VS Code and sign in to the same ChatGPT account.
Open the repository root so Codex can use [AGENTS.md](AGENTS.md) as project guidance.
The official extension is [Codex](https://marketplace.visualstudio.com/items?itemName=OpenAI.chatgpt).

### Editor tasks

Press Ctrl+Shift+P, choose Tasks: Run Task, then select:

- Ash & Aether: Setup dependencies (first time)
- Ash & Aether: Build game (also Ctrl+Shift+B)
- Ash & Aether: Build and play
- Ash & Aether: Full regression suite

Builds write the standalone HTML into the source directory. The file is
ignored by Git. Export existing game saves before changing browser profiles.

### Command line

From the repository root (use `python3` on Linux in place of `py -3`):

```powershell
py -3 dev.py build
py -3 dev.py play
py -3 dev.py test wonders193
py -3 dev.py test
```

The native Windows build verifies image dimensions, hashes and sizes, then
links the game. It explicitly skips the Linux-only EGL/GLES shader compiler.
A Linux build runs that shader check by default and requires Mesa EGL/GLES
libraries. Verify WebGL changes in Linux or a hardware-accelerated browser.

## Development workflow

Use Git branches and small commits. Ask Codex to inspect and edit the relevant
modules, run focused checks, then review the diff in VS Code. Run the full
regression suite before shipping a release. Push source changes to GitHub;
avoid committing generated HTML, logs, dependencies or private save data.

Original game systems, save migration, and offline operation should remain
working. Use original or properly licensed assets.
