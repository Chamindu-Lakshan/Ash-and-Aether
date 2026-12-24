# Ash & Aether — open-world fantasy RPG

This repository is the Git-based home for **Ash & Aether**, a modular offline-browser fantasy RPG. The most recent completed release is **V17: Harvest Winds**. V18, **The Wild Frontier**, is the next development milestone.

## Repository status

The repository is initialized. The **V17 source archive must still be imported** before the full game can be built here. The source archive contains 134 files, including 75 JavaScript modules, 13 WebP assets, build scripts and regression tests. Do not confuse the repository setup with a completed source import or a V18 release.

### Import V17 source

1. In this repository, choose **Add file → Upload files** and upload the original `Ash-and-Aether-v17-source.zip` to the repository root. Commit it to `main`.
2. In **Actions**, run **Import V17 source archive**. The workflow extracts the archive to the repository root and commits the tracked source files, then removes the temporary ZIP from the Git tree.
3. The **Build and test** workflow verifies assets and shaders, builds `Ash-and-Aether-v17.html` and runs the regression tests.
4. Work on V18 in the `develop` or `feature/v18-*` branches, and merge tested changes into `main` through pull requests.

> The upload/import step is not complete until the source files actually appear under `src/` and `assets/` in GitHub.

## Build locally (after import)

Requirements: Python 3, Node.js 20+, npm, ImageMagick (`identify`), EGL/GLES2 libraries for the shader check.

```sh
npm install --no-audit --no-fund
python3 build.py
npm test
```

The build produces a single HTML game with bundled assets that can be opened offline. `build.py` validates asset dimensions/hashes and shader compilation before exporting.

## Planned development branches

- `main`: last stable, tested version
- `develop`: integration work
- `feature/v18-terrain`: grasslands, meadows, mountains, pits and geographic detail
- `feature/v18-graphics`: shaders, shadows, vegetation animation, LOD and performance
- `feature/v18-ecosystem`: wildlife, food chains and weather
- `feature/v18-exploration`: climbing, swimming, discoveries and maps
- `feature/v18-construction`: camping, land ownership and buildings

## Original work and assets

The game is inspired by crafting and adventure RPGs and has its own original implementation. Check rights for any third-party materials before distributing assets. Keep age-restricted relationship content optional, non-explicit and adult-only.
