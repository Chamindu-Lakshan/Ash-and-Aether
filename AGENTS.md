# Ash & Aether development

Baseline: V19.3.6 Royal Wonders. The versioned source is in
`Ash-and-Aether-v17-source/` (historical directory name). Read its
`README.md`, `QA.md`, `modules.txt`, and relevant source modules as needed.

- Use small, reviewable changes. Inspect related modules, registries and tests before editing.
- Keep the existing offline browser game, original world, saves, controls,
  maps, professions, relationships, combat and other mechanics working.
- Maintain save compatibility. Never delete old storage keys or silently discard progress.
- Use the source modules and assets; the standalone HTML is generated output.
  Avoid feeding the bundled HTML or large binary assets into model context.
- Favor realistic anime-style assets, culturally distinct architecture and accessible UI.
  Keep the setting and assets original or properly licensed.
- Use `python dev.py build` and focused tests such as
  `python dev.py test wonders193`. Run `python dev.py test` before a release.
  Use the equivalent `py -3` command on Windows.
- The Windows build explicitly skips the Linux EGL/GLES shader compiler.
  Shader changes require verification on Linux or in a WebGL browser before release.
- Record version changes, relevant test results and known limitations in the source README and QA.
- Check Git status before work. Work on a feature branch and preserve uncommitted user changes.
  Do not force-push or publish credentials, private saves or generated bundles.
  Commit reviewed source changes and push when the user authorizes it.
