# Ash & Aether XVIII — The Wild Frontier

## 18.2 · Royal cities

Choose **Menu → Royal castles**, select a palace, then track its gate. At each capital, walk south to the new district. Approach the bridge from the north and wait for the deck to lower. The moat blocks land travel. Interact at the threshold, inside a hall, or in the center of the gardens to open the court plan. Select a room to mark its doorway or take the overhead tour.

Each district adds two streets with ten working buildings, a guarded bridge and five furnished halls. The audience hall lies straight ahead. The barracks and armory are on the gate side of the gardens. The council and private quarters are on the far side. These rooms are single storey and continuous with the streets. Towers and parapets are decorative. For upstairs rooms and the vault, visit the original keep north of the city center.

Use **Inventory [I]** to switch between equipment, the satchel and quick slots. Search by item name, filter by category or sort by stack size, weight and base price. Use the equipment comparison section for stat differences.

The offline build uses the existing V18 save format. To transfer progress between HTML files, export the save from the previous file, then import in Controls & saves.

## 18.1 · Royal wards

Search the atlas for Royal castle. Walk through the gate between the two guards. Interact in the middle of the courtyard to reveal a nine-second aerial view and floor plan. Use either garden passage to leave or enter the keep to reach the great hall, vault and upper floors. Save format and build command are unchanged.


## Frontier survey

Open the map and select **Wild frontier**. Choose a marker and track it. Approach on foot within 18 metres and interact. Each survey adds field notes to the atlas and pays 25 gold and 25 XP. The fifth pays an additional 75 of each.

Start with Sunsea Downs and Poppy Reach for rolling grassland and seasonal flowers. Continue to Crown of Ice for the snowline, Redwall Cut for a winding canyon and Wyrm Hollow for a deep sinkhole. These five regions use the existing four continents.

Run `npm test` after building to include the frontier checks alongside the earlier campaigns.

## Play offline

Open `Ash-and-Aether-v18.html` in a desktop browser (hardware acceleration recommended). Extracting the source is not necessary to play. The HTML bundles the graphics, game code and procedural audio. No account or server is required.

From your previous game, use **Field Guide → Export JSON**. In V18 choose Import a saved journey. V18 uses the separate slot `ash-aether-realms-18` and reads the V17 slot when available. The data schema stays at 15. Keep your old HTML and exported save, especially if you play using file URLs where browser storage can be isolated by filename. If you import a V14 indoor save, you resume on a safe landing in the same building and on the same floor. The V14 room coordinates were local, so the exact position within that room will change. V15 saves preserve your global position, including progress on a stair flight. Older saves go through the four-continent migration first.

## Your first harvest

1. Open **M → Farms**, select **Redgate · Wheat fields** and press **Track**. Walk to the fields near Dawnwatch at (116, 98). The atlas also lists island hamlets under the place-type filter.
2. Approach the flower arch at the south end of the lane on foot. Use **E** for a nine-second camera sweep. Press **Esc** to skip it.
3. Walk into a standing crop and press **E** to gather. One bed gives at least two portions. Upgraded tools improve harvest speed and yield. Gathered beds recover at midnight. In colder kingdoms the fields rest in winter.
4. Take two portions to the striped packing stand on the north side between 06:00 and 19:00. Each site pays for one delivery per day. Spare ingredients have other uses. Cook rice with herbs, brew tea from leaves, bake an apple and bilberry pie with grain or sew a floral sachet with flax.

## What grows where

Each kingdom has two farms, a local flower and small village gardens. Twelve more island communities have open-air stalls and covered meeting places. Home gardens are decorative. Harvest the production beds at farms and hamlets or use the existing personal planting system.

| Kingdom | Local flower | Crops |
| --- | --- | --- |
| Pineward | Cloudberry bells | Bilberries, apples |
| Skeld | Frost spires | Flowers, bilberries |
| Akebana | Plumveil blossom | Rice, flowers |
| Sahra | Ember lily | Flowers, wheat |
| Aurelia | Crown poppy | Wheat, apples |
| Haiyun | Moonpetal lotus | Tea, rice |
| Serevan | Copper rose | Apples, flowers |
| Thalassa | Sunwheel | Flowers, tea |
| Veyra | Violet mist | Rice, tea |

The 114 workers follow local routines while their area is active. They greet visitors, take meals and seek shelter from danger. Porters carry baskets from the fields and add produce to the market when they reach the stand. The game remembers completed deliveries and cut beds across saves.

## How to use the atlas

1. Open **M** on the surface. Tap a continent name or pick a region above the map. **World** resets the view, directory and selection. **Find me** centers the view on you.
2. Drag to pan, pinch to zoom or use the wheel and + / − controls. Focus the canvas for arrow keys and Home. Small screens show major land names first. Zoom in or choose **Islands** for individual names.
3. Type a place or kingdom and choose a result, or press Enter for the first match. Use the place-type list to narrow results to dungeons, stables, buildings or other landmarks. **Reset** clears all filters.
4. Tap a symbol, label or empty point. **Save pin** stores a named coordinate. **Track** shows a bearing and distance. **My pins** lists saved marks. Select **Stop tracking** to clear your route.
5. Switch on **Trade routes** for the six main shipping lanes and local coach roads. **Exploration** shades unvisited cells at local scale. Zoom to a town to see building footprints. Expand **Discovered towns & fast travel** below the chart for previously unlocked destinations.
6. Choose an island and **Track nearest harbor**. At a capital harbor open **M** or **Choose on sea chart**. Pick an island or harbor, press **Sail**, then disembark at arrival. Return to the blue and gold signal post on foot and use **E** for the return passage. Ship & passage options still lists Bellspire and the Sunken Court.

### The island passages

Vespera and Oris are the two smaller subcontinents. Cinder Key, Silversail, Pearl Keys, Ternrock, Saffron Isle, Glasswing, Skylark, Redhaven, Lunara and Whisper Cay are also ferry destinations. These are wilderness landings. Smaller offshore rocks and islets can be explored by flying mount.

The coast, collision and overview use a shared signed distance field. The world overview illustrates relief and depth. Zooming in samples gameplay heights, roads, rivers and lakes. The playable surface uses a 13.2 × 8.4 km atlas extent. Ships use the existing compressed sea simulation. The map shows the projected position and straight-line bearings. They are not turn-by-turn paths around hazards. Old pins retain their coordinates and may now be on a different side of a coastline.

## Open Doors

All 360 registered civic buildings in the 18 capitals and villages share their town's world coordinates, terrain and streaming tiles. Approach the front door directly on foot. It swings automatically. Walk in without pressing E. Walk out through the same door. The camera moves in close at tight walls. Dismount before entering. Jumping is disabled inside to keep players below the ceiling.

To try it from Dawnwatch, open **M**, search **Solcourt** and track an **Inn & guest house**. One inn has a doorway near (−13, 153). Its staircase is along the east side, on your right as you enter facing north. Climb from the front landing toward the back. Descend by starting at the back and walking forward toward the front door. Walk around the rail through the aisle between flights. One flight has 18 steps and rises 3.24 metres. The cellar descends below the street. Use **E** near counters, window shutters, benches and beds. The old scenic shells in campaign outposts do not have interiors. Ship and dungeon transitions retain their previous behavior.

## Characters and relationships

- Open **Face & silhouette** in character creation or the outfitter. Adjust jaw width, cheeks, nose depth, eye spacing, shoulder width and hips. Height, muscle, build, race and face presets remain available.
- The dialogue view updates a live portrait. Mood, trust and nearby activity influence smiles, laughter, blushing and sad expressions. Mouth animation follows speech timing heuristics. It does not transcribe audio or model individual phonemes.
- Use **R** on foot to open Bonds. Adult partners with 70 trust and 65 affinity can confirm a shared gesture. Choose a short walk holding hands, a dance, a hug, a kiss or a seated moment. Walks use a short automatically chosen clear path. Dance and walk outside. Esc cancels the scene. Relationships remain optional, adult-only and non-graphic.
- Rent an upper-floor inn bed, stand next to it, and use Bonds to invite an eligible adult partner after duties. The fade-to-black evening leads to a morning conversation. Sharing breakfast grants two more hours of Rested. Planning a walk grants two more hours of Bonded. For solo rest press E at the rented bed.

## Four continents

| Continent | Kingdoms |
| --- | --- |
| Asterfall | Aurelia, Sahra |
| Nivara | Pineward, Skeld (Dwarven Kingdom), Akebana |
| Elarion | Haiyun (Elven Kingdom), Veyra |
| Kharad | Serevan, Thalassa |

- Visit a capital's harbor access marker (near the plaza) and press **E**, or follow a harbor waypoint from the Sailing & trails panel. Board a ferry or operate an owned ship. Explore the deck and cabin while underway; disembark at arrival. Inland coaches and caravans are continent-local.
- Six cargo routes deliver regional goods to markets over time. Reputation, seasonal road speed, supply, tariffs, caravans and bandit encounters remain part of the economy.
- Walk to an inn or castle entrance. Walk up and down the east stairs. Inns have cellar storage and two guest floors, each with four rentable rooms. Rent a room for 24 game hours (12 or 18 gold) and interact with the bed again to rest. Castle floors include the treasury, hall, library, council gallery and lookout.
- Track fallen citadels and follow the waypoint out of the capital. Explore the ruins and discover a one-time cache.
- Each of 18 towns has seven additional family residents, including babies with parents, children, teenage students, youths, adults and elders. Their appearance and schedules vary. Children and teens have ordinary non-romantic interactions only.

## Controls

- **WASD** move, Shift sprint, Space jump. **Y** toggles mouse look. **T** locks a combat target. **E** interacts with nearby characters, stations, doors, stairs or harbor access. Left mouse attacks, right mouse guards, **Q** dodges, **V** power attack.
- **1–3** class abilities. **K** mastery tree. Drag the graph, search, select augments and save/load skill builds. Loading or refunding costs gold.
- **F** tracks the next forge station. Charge, smelt, shape at the anvil, quench, temper and finish at the grindstone. Repair at the grindstone. Existing life professions, gathering and crafting menus are available.
- **Z** calls or dismounts a mount. Learn riding at Dawnwatch Stables. On a flying mount use Space to launch/land, R and C to change altitude. Tame wild mounts by tracking, approaching and offering food.
- **Tab** edit inventory hotbar; Alt+1–9 use its slots.
- **R** on foot opens Bonds, adult preferences and the resident directory. **Esc** opens the menu. Sound and display settings include detail, cloth substeps and volume buses.

## Adult relationships

The built-in romance content is fully clothed and non-graphic. The privacy setting starts Off. To opt in, use Bonds preferences, self-confirm that you are an adult, then choose Romantic or Fade to black. This is a self-confirmation, not identity or age verification. A person's own romance preferences, affinity, trust, boundaries, schedule and explicit consent still matter.

Chat, gifts, dates, partner or marriage progression, holding hands, hugs, brief kisses and private fade-to-black evenings are available to consenting adult characters. The prompt requires an explicit confirmation. Scene camera and combat controls are locked and can be released with Esc. Cancelling grants no reward. Minors are excluded from the relationship, romance and companion invitation paths. No explicit content or explicit local art packs are provided or loaded.

## Build from source

Requires Python 3, ImageMagick identify, EGL/GLESv2 with a surfaceless driver such as Mesa, and Node for automated tests. From this folder:

    python3 build.py
    npm install
    npm test
    npm run benchmark

The build checks image dimensions and hashes, compiles shader pairs, and embeds all ordered script modules. To reproduce the expansion checks:

    node tests/run.cjs Ash-and-Aether-v18.html tests/harvest17.js
    node tests/run.cjs Ash-and-Aether-v18.html tests/views17.js
    node tests/run.cjs Ash-and-Aether-v18.html tests/shores16.js
    node tests/run.cjs Ash-and-Aether-v18.html tests/walk15.js
    node tests/run.cjs Ash-and-Aether-v18.html tests/moments15.js
    node tests/run.cjs Ash-and-Aether-v18.html tests/migration15.js

The tests use a software rendering stub. They are deterministic simulations, not a complete real-browser compatibility test.

## Limitations

The renderer uses stylized procedural meshes, painted plant cutouts, joint animations and lightweight cloth and hair motion. Enable WebGL for the lighting, vegetation and shadow effects. Large height differences can affect paired poses. Harbor, vessel and dungeon transitions still use separate scenes. The four main continents have bounded terrain. Workers use local rules and react to nearby conditions. Their travel pauses outside active areas.
