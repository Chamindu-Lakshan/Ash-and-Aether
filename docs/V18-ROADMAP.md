# V18 — The Wild Frontier

This roadmap describes planned work, not shipped features. Start from the tested V17 baseline.

## Delivery order

1. **Terrain and streaming**: broad grasslands, flower meadows, mountain ranges, canyons, sinkholes, geological transitions, distant mesh LOD and chunk lifecycle safeguards.
2. **Graphics**: batching/instancing of plants, foliage wind, shadow fidelity, weather-aware ground and water shaders, GPU performance profiles.
3. **Ecology**: wildlife populations, herds, predator-prey patterns, migratory birds, regional plants and habitat rules.
4. **Exploration**: climbing and safe-fall traversal, camps, landmarks, atlas discovery, underwater spaces, journal and optional survival.
5. **Settlement dynamics**: woodland workers, shepherds, fishing crews, trade rerouting, festivals and gradually changing villages.
6. **Construction**: player plots, accessible houses, furnishings, farms and persistent ownership.

## Definition of done

- Original four continents, settlements, transport and saves continue to work.
- No loading screen when walking into existing integrated buildings.
- Save migration preserves the previous save and documents any lossy cases.
- Deterministic terrain/landmark generation avoids water, roads and building overlap.
- Shader compilation, asset verification, simulation regression tests and campaign runs pass.
- Native desktop browser smoke test checks rendering, controls and performance before declaring any feature release-ready.

## Git workflow

- `main` — working tested baseline; tagged releases later.
- `develop` — shared integration branch, created after baseline import.
- `feature/v18-terrain`, `feature/v18-graphics`, `feature/v18-ecosystem`, `feature/v18-exploration` and `feature/v18-construction` — development branches created as needed from `develop`.
- CI must pass before merging a change to `main`.

## Current status

The uploaded V17 ZIP must first be committed to the repository root, then imported by the GitHub Actions import workflow. The repository infrastructure and this roadmap are not a V18 gameplay release.
