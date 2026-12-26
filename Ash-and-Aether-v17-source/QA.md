# Ash & Aether 19.3.6 verification

## Horizons and moats branch verification

Run `node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/horizons.js` from the source folder after building. The new scenario checks finite geometry, collision at water spans, terrain clearance at bank vertices, 931 quarter-metre samples along 19 approaches, all nine moving drawbridges, room and walkway clearance in courtyard pools, the stitched tile boundary and separation from the active simulation. The existing paths192 scenario caught a Skyrime road obstruction during development. After reserving road crossings, all coach routes and 9,026 building entries passed.

### WebGL measurements

Local headless Edge, Intel Iris Xe via ANGLE D3D11, 960 by 540 CSS viewport. A fresh profile used a test character facing north from (362, -80), flying 38 m above the ground with pitch 0.30. Each preset advanced yaw by 0.003 radians per frame. The mean covers 16 render calls with a synchronous one-pixel readback after each. The first frame per preset is separate. FPS is 1000 divided by mean milliseconds. These are short renderer samples with concurrent regression work, excluding the simulation loop. They are not sustained gameplay FPS.

| Preset | Flying horizon | First ms | Mean ms | FPS | Cached distant vertex MiB |
| --- | ---: | ---: | ---: | ---: | ---: |
| Low | 375 m | 307 | 39.75 | 25.2 | 4.28 |
| Medium | 750 m | 140 | 36.63 | 27.3 | 5.32 |
| High | 1,500 m | 154 | 43.25 | 23.1 | 5.96 |
| Ultra | 3,000 m | 268 | 44.25 | 22.6 | 8.03 |
| Cinematic | 6,000 m | 178 | 54.75 | 18.3 | 8.71 |

Presets ran in sequence with cache reuse. Bytes are the sum of retained visual mesh vertices times their 40-byte stride. The reported JS heap was about 190 MiB throughout this sweep. Browser heap readings are coarse and exclude driver allocations. At Medium, mean render times were 45.75 ms over Orasun, 40.69 ms on Crown of Ice, 43.50 ms on a Lionspire tower and 52.00 ms over the Old Court Palace of the Golden Sun. No WebGL errors were reported. At the last location the cache held 320 visual tiles totaling 14.87 MiB of vertex data.

A previous cold browser run stalled for about 146 seconds on the first synchronized frame. The cause was not isolated. The final run in a later browser session had a 307 ms first sample and up to 701 ms after changing locations. Check startup on a fresh driver, movement through chunk boundaries, slower GPUs and long journeys before release. Some pop-in of simplified props, biome color transitions and minor surface clipping are still possible. The banks use a visual depth treatment over solid terrain. Dry causeways interrupt water where streets, gardens and existing buildings need clearance.

### Local build

All 34 local runs passed on the initial overhaul build, including both campaigns, interrupted writes, backup recovery and migrations. During subsequent rendering work the targeted horizons, palaces182, shores16, battlements19, wonders193 and migration193 checks passed. The final seam revision passed the extended horizons scenario and the Edge checks above.

The Windows machine lacked a Python launcher. A local Node linker verified the 12 manifest entries, used the ordered modules and embedded assets, and checked the size and unresolved placeholders. The result was 11,491,119 bytes against the strict 11,500,000-byte limit. Edge compiled and ran the WebGL shaders. Linux EGL/GLES and the canonical Python build require separate verification.

Run `python3 build.py`, then `npm test` with the development dependency from package.json installed. The harness executes the standalone document with local storage, DOM stubs and a software canvas. It cannot certify every GPU, browser, controller or save history.

## Royal Wonders

- **wonders193** walks each entrance approach and samples the stairs in both directions at quarter-metre intervals. The flood fill uses the player collision checks and elevation on a half-metre grid. The targets include each of 306 hall centres, both landings on every floor and all nine seal chambers across 103 level plans. Each traversal checks 94 flights per direction. The targets count a hall once for each level it occupies.
- **migration193** loads a snapshot from the V19.2 build on the former Hanami staircase. It checks relocation, resources, seal flags, source-slot retention and a save halfway up the new stair.
- **views193** renders an optional architectural sheet from the flight camera, hiding the player and mount. Set VIEWS193 to an output JPEG path.
- **halls193** renders an optional sheet from inside the audience rooms, with the palace tile isolated and the player and attendants hidden. Set HALLS193 to an output JPEG path.
- A navigation test can verify the collision graph, but cannot establish that every ornament clears the camera at every angle. Inspect door frames, bridge ends and sloping stair sight lines on the device you plan to use. Software captures use the CPU renderer. Shader compile and link checks are separate.

## Nine Kingdoms

- **migration192** reads a snapshot produced by V19.1.1 part way up a Lionspire stair. It verifies the previous slot, deed, gold, seal, floor and defaults after reload.
- **paths192** checks 9,026 new building footprints, entrance axes and stair runs. It samples the coach approaches inside each capital and the central walk from each stop to its keep.
- **courts192** traces the west stair of each gate, flood-fills both wall circuits and tests 109 lookout staircases in the eight regional capitals.
- **nine192** checks the eight guide pages and reverse routes, a Hanami coach ride with a mid-ride reload, the world atlas, underground geometry, royal audience, a basement seal, housing, lodging, local trade and camping.
- **climb192** covers the Dawnwatch rails and walls, stamina, blocked landing, mid-climb snapshot, out-of-reach wall and ordinary jump.
- **preview192** and **flight192** are optional renderer captures. Set VIEW192 or FLIGHT192 to an output JPEG path, respectively. Each script renders nine in-game views and adds captions outside each frame.
- **bake192** is a development-only site placement tool. It rewrites src/sites192.js. Keep that file stable for existing campaigns because local plots, deeds and resident identities depend on site order.

## Manual checks

Check the map and menus at desktop and phone widths, use a physical controller to climb the practice wall, and check frame pacing under hardware WebGL in a dense shopping street. Walk into each keep, inspect the façade from a flying mount and compare the current floor marker against the stair landings.

## Solcourt

- **solcourt191** checks plot intersections and samples each entrance. The test uses movement keys to cross the three gates, ascend the keep to the roof, descend to B4 and return. It checks wall stairs, individual lookout flights, an upstairs balcony, saving during a climb, coach travel, four plan tabs, the deed, market stock, royal visitors, one-time vault loot and the prior save slot.
- **routes191** flood-fills the collision model at half-metre intervals. It checks connections between the three rampart stairs and all 18 tower entrances, every street-building stair and the route to the keep.
- **preview191** is optional. Run `node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/preview191.js` with VIEW191 set to the desired JPEG path. The fixture uses the software renderer, the bundled sky and six playable viewpoints.
- Manual checks still needed on the target device include WebGL frame time, mobile controls, browser file storage and labels in the full DOM.

## The Age of Kingdoms

- **kingdoms19** checks 18 settlement plans, plot spacing, the nine wing layouts, 99 court actors, the king's daily schedule and wall patrol motion. It samples household routes against loaded collision shapes at 40 cm intervals. It also checks that a capital and a village camera survey return to exactly the same location and time, and that selecting a destination places a waypoint.
- **battlements19** walks an entire Solcourt circuit with movement keys, crosses the drawbridge, ascends the courtyard stairs and all four lookouts, reloads a mid-stair save and each upper landing, then returns to the street.
- **migration19** reads a save produced by V18.3 containing a married character and a furnished suite with household savings. It verifies the room, relationship history and old storage slot after migration and reload.
- **views19** and **gallery19** are optional visual fixtures. Set VIEW19 and GALLERY19 to output JPEG paths before running the two scripts through tests/run.cjs. These are software-rendered scenes from the game. They omit browser HUD overlays.

Manual checks for a release include camera clipping at tower corners, day and night visibility, high-DPI menu layout, browser storage across file renames, and frame rate while approaching the crowded market. No headless pass establishes live GPU performance.

## Lantern quarters

Run `python3 build.py`, then `npm test`. The suite includes 26 scenarios. The test runner starts with blank storage and opens the title screen directly.

- **relationships183** checks direct launch, menu and map labels, every trust threshold, cancellation, rechecking consent, adult eligibility, companion range, reconciliation, exclusive marriage, a shared suite, savings, meals, memories, save reload, venue catalogue, access, shift rotation, dialogue and upstairs tea.
- **walk15** walks through both nightlife entrances, climbs to their lounges, returns after closing and checks the original four building types.
- **ward18** identifies the original keep guards separately from the palace bridge guards. **palaces182** checks the nine precincts and their expanded city plans.
- For a browser smoke test, open the standalone file with fresh storage. Check that New Game, Continue and Import need no launch confirmation. Use Relationships at 19:00 to invite a willing partner and press Escape halfway through a scene. Check that the clock, rewards, HUD and controls are unchanged.

## Farms and island settlements

Run `tests/harvest17.js` with the Node runner to check all 30 sites, 114 worker IDs, every crop, harvest cooldowns, local orders and market stock, a V16 save, winter rest, day changes, weather, alarms and tour cleanup. Fixtures place the player directly at the test sites. The two campaign scenarios exercise the combat and crafting progression separately.

The visual fixture `tests/views17.js` produces a four-frame contact sheet in /tmp/views17.jpg. Set WORLD_PREVIEW to change the destination. Set FRAME_DIR to an existing directory for individual PNG frames. These are staged in-engine views using the software framebuffer with the embedded sky and captions. The build also compiles and links the main and shadow shaders with GLES. For hardware QA check the flower edges, moving leaf shadows, paddy reflections and performance around the mill with the browser hardware renderer enabled.

## Atlas and passage checks

The test `tests/shores16.js` flood-fills the actual coastal field to check that each of the four mainland anchors and twelve island destinations belongs to a different landmass. It checks capital, village, stable, dungeon and ruined castle positions. It exercises two canvas widths, marker hit tests, kingdom search, category filters, pin tracking, synthetic pointer pan and pinch, cursor-anchored zoom and chart selection from port. Each island is reached on autopilot from Solcourt, checked for collision, and left using the return signal post. The first journey includes a ship reload and an island reload. Set ATLAS_CAPTURE to a PNG path to capture the world overview during this test.

These checks use simulated input and canvas output. Run the game in a browser to check device-specific touch gestures, document layout and GPU performance. The release retains the V15 snapshot format and uses a separate V17 local storage key.

## Targeted scenarios

- **walk15** walks through the front entrance and back out using movement input. It retains the same terrain tile, checks intermediate heights, loads mid-flight, rents a room, and traverses all accessible levels of a Solcourt inn, castle and two guilds.
- **migration15** loads a V14 save from a second-floor inn room and checks height, town tiles, the original slot, currency and the upgraded snapshot.
- **moments15** checks facial slider retention, seven paired gestures, solo rest, confirmed overnight invitation, the morning choice and its saved benefit.
- **stage15** produces six staged gameplay frames with the software renderer. Use Node with the HTML and this test as arguments, on a system with /tmp.
- **expansion14**, **residents13**, **trades** and the remaining regression scenarios cover older game features. The suite is available through npm test. Individual results from this development cycle are in results.

## Scope

No section swap occurs when walking between rooms or on the stairs of a registered settlement building. Furniture is rendered nearby and shared by building style. Interiors use collision proxies, 18 step meshes per flight, a continuous support plane, and foot placement adjustments. The clothing is spring-driven with joint-based clearance. Short paired sequences are scripted. The walk selects its own direction. Character hands and garments can still intersect, especially with large height differences. Older decorative buildings, dungeon and ship zone boundaries were outside this conversion.
