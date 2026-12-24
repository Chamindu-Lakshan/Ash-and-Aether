# Ash & Aether 18.3 verification

The Node test runner loads the actual offline document, injects simulated storage and a small DOM, and uses the software renderer. A stage fixture places the camera and characters for visual inspection. These checks do not cover live browser GPU performance, real audio output, pointer lock or touch input.

## Lantern quarters

Run `python3 build.py`, then `npm test`. The suite includes 21 scenarios. The runner accepts the launch prompt in its simulated browser for legacy scenarios. The dedicated launch scenario starts with blank storage.

- **relationships183** checks refusal, retry, saved confirmation, every trust threshold, cancellation, rechecking consent, adult eligibility, companion range, reconciliation, exclusive marriage, a shared suite, savings, meals, memories, save reload, venue catalogue, access, shift rotation, dialogue and upstairs tea.
- **walk15** walks through both nightlife entrances, climbs to their lounges, returns after closing and checks the original four building types.
- **ward18** identifies the original keep guards separately from the palace bridge guards. **palaces182** checks the nine precincts and their expanded city plans.
- For a browser smoke test, open the standalone file with fresh storage. Decline, retry, confirm and reload. Check that a declined launch never enters gameplay. Use Relationships at 19:00 to invite a willing partner and press Escape halfway through a scene. Check that the clock, rewards, HUD and controls are unchanged.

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
