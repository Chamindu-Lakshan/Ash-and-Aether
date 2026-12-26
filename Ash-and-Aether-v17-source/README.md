# Ash & Aether V19.3.6 — Royal Wonders

## Horizons and moats feature branch

In the in-game menu, select **View distance** to cycle through Low (250 m), Medium (500 m), High (1 km), Ultra (2 km) and Cinematic (4 km). Medium is the default. The distance is a fog horizon. Peaks, towers and airborne mounts can extend the outdoor range by up to half. The setting is stored separately as `aether-distance`. Character saves still use the V19.3.6 key and schema 15. Back up an existing character as JSON before moving between local HTML files.

Distant terrain uses visual tiles from 48 to 768 metres across, with shared elevation samples, boundary stitching, skirts and simplified trees, walls, towers and roofs. The original 5 by 5 simulation window still owns all interactive actors and colliders. The largest presets are intended for sightseeing. On the tested Iris Xe laptop, Medium gave about 27 render frames/s at Rivergate and Cinematic about 18. Cold loads and large camera moves can stall while meshes are generated. Distant shapes are approximations and some detail changes remain visible.

Castle moats use offset wall outlines, stone banks, shallow edges and darker central water. Follow the main bridge or the dry crossings at streets and buildings. Old Courts retain their moving drawbridges and exterior wall stairs. Water uses animated sky and sunlight highlights. It does not mirror individual buildings or provide a swimmable volume.

The branch adds `src/horizon.js`, `src/moats.js` and `tests/horizons.js`. The local regression run passed all 34 scenarios. See QA.md for build details, timings and follow-up checks. In a repository checkout use `py -3 dev.py build` and `py -3 dev.py test horizons` from the repository root. Run `py -3 dev.py test` for the complete suite. The extracted source folder also supports the direct build and Node commands below.

Open **Ash-and-Aether-v19.3.6.html** in a desktop browser with hardware acceleration. The assets are embedded. For an existing character, export a JSON save from the earlier game first. **Continue** checks compatible saves when the browser shares local storage. If the new file opens with a blank profile, import the exported save. The new slot is `ash-aether-realms-19.3.6`. V19.2 and older slots stay intact. If the old coordinates lie in a wall or above a courtyard, you resume at the closest floor of the main stair.

## The nine royal compounds

The plans use local coordinates in metres. Each hall has its own footprint, roof, number of storeys and basement depth. The ground entrance, bridges, vaults, arrangement of rooms and orientation of the main stair vary by capital. The original Old Courts are still available.

| Capital | What to look for | Ascend | Seal location |
| --- | --- | --- | --- |
| Harthaven | Cross-braced fire watch and timber hearth hall | South | B3 under Ranger gallery |
| Skyrime | Split basalt batteries and magma forge | West | B5 under Cold treasury |
| Hanami | Bent gate, covered bridges and screen hall | North | B3 under Tea pavilion |
| Orasun | Well house, wind tower and vaulted baths | East | B4 under Bath vault |
| Solcourt | Old round keep, petition court and east chapel | North | B4 under Chapel crypt |
| Jade Quay | Root bridges, suspended flowers and living throne | South | B4 under Observatory |
| Rosevault | Marble senate, stepped seats and wine cellar | West | B3 under Wine gallery |
| Azurea | Four islands, cargo jibs, chart room and lighthouse | East | B4 under Sea gate |
| Canopy Rise | Rain court, temple terraces and twin cascades | North | B4 under Cascade shrine |

The map uses gold for the stair and mint for your position. G is the entrance level. B labels mark basements and L labels mark upper levels. Look for a side passage around the handrail between flights. Each level opens onto a different set of rooms. Press E in the bottom vault, away from nearby residents, to recover the seal. Each seal pays out once.

### Scope

Stairs, bridges, wall walks and lookout decks are traversable without a level load. Spires, cranes, roof gardens and many ornaments are scenery. Each compound has a main stair with straight flights. Structural pieces, furniture and some room uses repeat across the world. Staff change rooms on a schedule. The original court simulation handles the royal family outside afternoon audiences. Water, glowing channels and falls use visual effects. The game does not simulate fluid dynamics, operable lifts or timed tidal entrances.

## First journey

1. Open **Esc → Nine Kingdoms**. Choose a capital, then a numbered district to mark its position on your compass. **Atlas** centres the full map there. **Explore Solcourt** keeps the east-bank guide and routes.
2. Start with Orasun on the home continent. Follow **Nearest stables** to Dawnwatch at (34, 31). Press **E** there to board a cart for 4 gold or a covered coach for 9. Use a ship to reach the other continents and board a local coach after arrival.
3. Enter the royal complex from the south. A stair just west of each gate leads to its wall walk. At a tower, start on the north side of the stair and walk south to the lookout. Guards patrol both rings.
4. Choose **Inside the castle** and select a floor. Follow the entry causeway, then the gold stair. Visit the audience hall between 15:00 and 17:45. The seal chamber is marked on the deepest plan.
5. Select **Inns & trade** to mark a nearby shop door. Walk in and press **E** for services. Shops trade from 07:00 to 20:00. Inns cost 6 gold. The new districts offer one additional home for 160 gold. It has a separate deed from the Solcourt and household systems. Rest for free by a campfire.
6. In **Countryside**, choose a kingdom, expand a settlement category and select a destination. A marker sets a heading. You still travel there.

## Climb and vault

From the Dawnwatch training square, head south through the arch to the practice course at z = 22. Face a rail or low wall on foot, move within a step and press **Space** or gamepad **A**. The shorter obstacles cost 7 stamina. Higher pull-ups cost 14. Reach scales with character height. The tallest practice wall deliberately exceeds reach. The movement checks the way across and the landing, and a mid-climb save resumes at the starting point. This works on designated barriers, farm fences and eligible surface rocks. It does not allow climbing buildings or full defensive walls.

## The eight new royal districts

| Capital | Palace | Street plan | Towers | Interior floors above / below ground |
| --- | --- | --- | ---: | ---: |
| Harthaven | Hartwood High Fort | Six timber avenues around a central fort | 14 | 6 / 3 |
| Skyrime | Ironfrost Deep Citadel | North ridge and forge terraces | 15 | 8 / 5 |
| Hanami | Imperial Crane Palace | Canal blocks and layered eaves | 13 | 7 / 3 |
| Orasun | Golden Sun Seraglio | Twelve radial avenues around an oasis court | 13 | 6 / 4 |
| Jade Quay | Jadeheart Palace | Grove paths around the great tree | 14 | 7 / 4 |
| Rosevault | Rose Crown Acropolis | Western heights with columned streets | 14 | 6 / 3 |
| Azurea | Pearlwater Island Palace | Nested channels and coastal piers | 12 | 6 / 4 |
| Canopy Rise | Emerald Falls Citadel | Waterfall terraces and a northern stepped court | 14 | 7 / 4 |

The new 480 × 480 metre districts extend the original cities. The existing guilds, ports, old palaces, quests and households keep their addresses. Drawbridges in the new complexes stay lowered.

The countryside adds 27 cities, 45 towns, 90 villages, 100 hamlets and 150 camps. Reusable regional building and camp designs keep the offline file small. The original villages and quest hubs gain additional gateways, yards, gardens or frontage details. City and countryside markers in the atlas are available through **Grand palaces**, **Capital districts** and **Country settlements**.

## Solcourt

## First trip to the east bank

1. Open **Esc → Explore Solcourt**. Select **Track nearest coach stop**. Dawnwatch Stables is at (34, 31), southeast of the training field. Old Solcourt Stables is at (68, 171).
2. At the stables, press **E** and choose the Grand Exchange or Lionspire. An open cart costs 4 gold and a covered coach costs 9. The cart crosses the river and follows the avenue. Press **E** to get off on a clear stretch. To walk instead, head east along the road at Z = 68 and cross Rivergate bridge.
3. Use **Districts** to track one of 18 destinations, including Old Solcourt. **Castle** shows the three defensive rings. **Floors** shows the halls, bridges, stairs and your current position. **Services** lists landmarks, your town house and the nearest inn. Click a numbered destination to follow it. The atlas also has a Solcourt wards filter.
4. Enter a building on foot through its street-facing opening. Press **E** inside for available services or near a resident to talk. Stalls trade from 07:00 to 20:00. Inns offer overnight stays. Buying a residence gives you a rest point independent of your original shared household. The earlier guilds, salons, forging stations and household suites remain in Old Solcourt.
5. Follow the central avenue north to Crown Heights. Cross the three drawbridges. On the courtyard side of each gate, turn west to reach the foot of the rampart stair. Walk east up it and turn south onto the wall. For a higher lookout, approach the north end of the tower stair and walk south.
6. Walk north through the petition court. Take the east bridge to the Hall of the Sun for an audience between 15:00 and 17:45. Climb north on the Crown stair. Descend south. On B4 take the east bridge and turn north for the seal vault.

## How the expansion works

- Solcourt occupies a continuous 384 by 960 metre east-bank strip. Six terraces rise 50 metres from the commons to the crown. This layout fits the existing campaign geography, Jade River, roads and frontier landmarks. Three bridges connect the western approach.
- The new plots add 312 enterable buildings, including ten castle outbuildings. The main keep has seven interior levels above ground, four below, a rooftop lookout and 43 hall locations across those levels. It has a separate entrance and floor plan from Lionspire Old Court.
- The city streams nearby plots in 48 metre chunks. A home resident is assigned to each plot. A further 176 duty positions are distributed across the keep, with 18 walking patrols and six sentinels. Residents follow clock-based schedules. Off-screen activities and royal transfers between courts use the clock. The simulation does not model a population of thousands.
- Opening a plan pauses play. Street directions use avenue turns and gate markers. They do not navigate around every obstacle. Only the current compass pin persists after reload, so reselect a destination to restart directions.
- The three new drawbridges remain lowered. The Old Court retains the moving drawbridge. The new town houses offer ownership and rest. Go to the original suites for shared savings and furnishings. Certain buildings share interior patterns, and decorative props can overlap the camera at tight angles.

## Earlier areas and controls



1. From the market on foot, open **City & court plans → Survey from above**. Escape ends the camera tour. The kingdom selector lets you compare settlement plans. Switch between a capital and its village with the button beside the selector.
2. Find the old keep north of the guilds. Its upper floors and vault remain accessible. Follow the road south past the market and through the two towers to reach the elevated palace.
3. Approach the drawbridge from the north on foot. Wait for the deck to lower. Cross under the arch and turn left or right at the path just before the fountains.
4. Walk toward the north along either stairway leading up the curtain wall. Turn outward at the landing. The wall walk forms a loop over the gateway. Take the outer stair at each corner to reach its upper lookout, then retrace your steps to descend. You can save on the stairs, wall walk or upper deck.
5. At noon the king holds an audience in the throne room. Use **E** near the king, or open **R** to choose a nearby resident. In a hall, the court directory includes a conversation button when someone is close enough. Open a name in the court plan to read the day's schedule. A personal waypoint snapshots the current location, so check the plan again if someone has moved.

## Nine royal courts

| Capital | Palace | Landmarks |
| --- | --- | --- |
| Harthaven | Hartwood Royal Fortress | Timber gallery, pine palisades and great trees |
| Skyrime | Ironfrost Mountain Citadel | Stepped pylons, forge lights and granite roofs |
| Hanami | Crimson Crane Castle | Tiered keep, vermilion galleries and koi pools |
| Orasun | Palace of the Golden Sun | Reflecting pools, sandstone terraces and tall lantern towers |
| Solcourt | Lionspire Old Court | Twin garden spires, clerestory windows and a rose court |
| Jade Quay | Jade Eternal Palace | Lantern trees and a crystal grove |
| Rosevault | Rose Crown Palace | Domed halls, paired colonnades and the marble court |
| Azurea | Pearlwater Royal Palace | Striped beacons and water gardens |
| Canopy Rise | Emerald Sky Citadel | Hanging gardens, stepped temple roofs and treetop lanterns |

Each court uses a distinct arrangement of the council hall, royal chambers, armory and barracks. The throne room is across the court from the north gate. The courts share the same outer defensive footprint, four walkable corner towers and two courtyard stairs. The upper roofs and ornamental spires are scenery. The old northern keeps are separate from the new southern residences.

The nine households have 99 named residents in total. Each has a king, queen, adult heir, noble, steward, attendant, gardener and four wall guards. Their routes follow the game clock and resume when their district streams in. Guards patrol continuously. Court duties take precedence over travel invitations. The household schedule represents work, meals and sleep through locations, tasks and dialogue. Some activities share idle animations.

## V19.0 baseline

V19.0 keeps the four continents and the existing campaign distances. Each royal capital has 58 registered buildings and each village has 17, plus the palace structures and outdoor landmarks. These are compact settlements with one principal village per kingdom. The multi-kilometre cities, thousands of simulated residents, succession, faction warfare and underground cities in the long-term proposal remain future work.

## Moving a V18.3 household

If the old game and new game share browser storage, **Continue** can read the V18 save without overwriting it. For a different file or browser, export JSON from the previous game's Field Guide and import it in V19. The active save key is `ash-aether-realms-19.3.6`. Old indoor saves resume on a safe landing of the same building and floor. Room ownership, furniture, balances and relationship history travel with the save.

## 18.3 · Lantern quarters

The game opens directly to the title screen. Trust and consent requirements apply to relationships.

### Meeting people

Approach a resident and press **E** to talk. Press **R** to open Relationships and find people nearby. Chat or give a gift to earn trust. At 80 you can ask a willing adult out in person. A date adds 10 trust and is available once a day per person. Confirmations are separate for each date, proposal, gesture and private invitation.

| Trust | Stage |
| --- | --- |
| 0–19 | Stranger |
| 20–39 | Acquaintance |
| 40–59 | Friend |
| 60–79 | Close friend |
| 80–89 | Romance available |
| 90–99 | Committed relationship for a dating couple |
| 100 | Proposal available for an eligible couple |

Trust alone never starts a relationship. NPCs have their own schedules and boundaries. Reserved partners prefer evening dates and wait until marriage for overnight stays. A nearby committed partner traveling with you grants one extra focus per second within eight metres. Disagreements suspend shared moments and this bonus. Listen in person, then visit again the following day to make peace.

### A night in the capital

Select **Menu → Nightlife** to track a brothel or evening salon in any of the nine capitals. Both open at 17:00 and close at 02:00. Meet a host, courtesan or storyteller downstairs. Each takes a social evening every third day until 22:00. Take the east stairs to the private lounge for tea or a partner invitation. You can always walk out after closing.

### Starting a household

A proposal costs 100 gold. Once married, stand beside an upstairs inn bed and open **Relationships** to buy that suite together for 300 gold. Track your home, transfer savings in units of 25 gold, or spend 50 from savings to furnish the room. Plan a supper, bring one wheat home between 17:00 and 22:00 and share the meal for stamina and a Bonded bonus. Cancel plans before the deadline if you will be away. A missed supper or a date outside a committed agreement can prompt a conversation about trust. Visit your partner to read the latest eight memories.

## 18.2 · Royal cities

Choose **Menu → Royal castles**, select a palace, then track its gate. At each capital, walk south to the new district. Approach the bridge from the north and wait for the deck to lower. The moat blocks land travel. Interact at the threshold, inside a hall, or in the center of the gardens to open the court plan. Select a room to mark its doorway or take the overhead tour.

Use **Inventory [I]** to switch between equipment, the satchel and quick slots. Search by item name, filter by category or sort by stack size, weight and base price. Use the equipment comparison section for stat differences.

The offline build retains the V18 save schema. To transfer progress between HTML files, export the save from the previous file, then import in Controls & saves.

## 18.1 · Royal wards

Search the atlas for Royal castle. Walk through the gate between the two guards. Interact in the middle of the courtyard to reveal a nine-second aerial view and floor plan. Use either garden passage to leave or enter the keep to reach the great hall, vault and upper floors. Save format and build command are unchanged.


## Frontier survey

Open the map and select **Wild frontier**. Choose a marker and track it. Approach on foot within 18 metres and interact. Each survey adds field notes to the atlas and pays 25 gold and 25 XP. The fifth pays an additional 75 of each.

Start with Sunsea Downs and Poppy Reach for rolling grassland and seasonal flowers. Continue to Crown of Ice for the snowline, Redwall Cut for a winding canyon and Wyrm Hollow for a deep sinkhole. These five regions use the existing four continents.

Run `npm test` after building to include the frontier checks alongside the earlier campaigns.

## Play offline

Open `Ash-and-Aether-v19.3.6.html` in a desktop browser (hardware acceleration recommended). Extracting the source is not necessary to play. The HTML bundles the graphics, game code and procedural audio. No account or server is required.

The save schema stays at 15. Keep your previous HTML and an exported save, especially on browsers that isolate file storage by filename. Earlier saves use the four-continent migration where applicable.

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

All 675 registered civic buildings in the 18 capitals and villages share their town's world coordinates, terrain and streaming tiles. Approach the front door directly on foot. It swings automatically. Walk in without pressing E. Walk out through the same door. The camera moves in close at tight walls. Dismount before entering. Jumping is disabled inside to keep players below the ceiling.

To try it from Dawnwatch, open **M**, search **Solcourt** and track an **Inn & guest house**. One inn has a doorway near (−13, 153). Its staircase is along the east side, on your right as you enter facing north. Climb from the front landing toward the back. Descend by starting at the back and walking forward toward the front door. Walk around the rail through the aisle between flights. One flight has 18 steps and rises 3.24 metres. The cellar descends below the street. Use **E** near counters, window shutters, benches and beds. The old scenic shells in campaign outposts do not have interiors. Ship and dungeon transitions retain their previous behavior.

## Characters and relationships

- Open **Face & silhouette** in character creation or the outfitter. Adjust jaw width, cheeks, nose depth, eye spacing, shoulder width and hips. Height, muscle, build, race and face presets remain available.
- The dialogue view updates a live portrait. Mood, trust and nearby activity influence smiles, laughter, blushing and sad expressions. Mouth animation follows speech timing heuristics. It does not transcribe audio or model individual phonemes.
- Use **R** on foot to open Bonds. Adult partners with at least 80 trust can confirm a shared gesture. Choose a short walk holding hands, a dance, a hug, a kiss or a seated moment. Walks use a short automatically chosen clear path. Dance and walk outside. Esc cancels the scene. Relationships remain optional, adult-only and non-graphic.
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
- **R** on foot opens Relationships and the resident directory. **Esc** opens the menu. Sound and display settings include detail, cloth substeps and volume buses.

## Adult relationships

All romance is between consenting adults. Children and teenagers have community dialogue only. Shared moments are clothed and non-graphic. A camp or lounge invitation lasts one in-game hour. An overnight stay by a rented or jointly owned bed fades to black and leads to a morning conversation. Press **Esc** to leave a scene without advancing time or earning a reward.

## Build from source

Requires Python 3, ImageMagick identify, EGL/GLESv2 with a surfaceless driver such as Mesa, and Node for automated tests. From this folder:

    python3 build.py
    npm install
    npm test
    npm run benchmark

The build checks image dimensions and hashes, compiles shader pairs, and embeds all ordered script modules. To reproduce the expansion checks:

    node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/harvest17.js
    node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/views17.js
    node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/shores16.js
    node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/walk15.js
    node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/moments15.js
    node tests/run.cjs Ash-and-Aether-v19.3.6.html tests/migration15.js

The tests use a software rendering stub. They are deterministic simulations, not a complete real-browser compatibility test.

## Limitations

The renderer uses stylized procedural meshes, painted plant cutouts, joint animations and lightweight cloth and hair motion. Enable WebGL for the lighting, vegetation and shadow effects. Large height differences can affect paired poses. Harbor, vessel and dungeon transitions still use separate scenes. The four main continents have bounded terrain. Workers use local rules and react to nearby conditions. Their travel pauses outside active areas.
