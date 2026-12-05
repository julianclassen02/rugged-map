# Rugged Map

Work travel map: every trip since 1 Nov 2024 on a globe that flattens as you zoom in, with 3D flight arcs, train and drive lines, and countries shaded by number of trips (England, Scotland, Wales and Northern Ireland separately).

No build step. Files: `index.html`, `venues.js`, `stadiums.js`, `sw.js`, `manifest.webmanifest`, icons, `lib/` (MapLibre GL 5.24.1, deck.gl 9.4.1 path, scatter and simple-mesh layers, topojson-client) and `data/` (Natural Earth shapes, OurAirports airports, cities).

## Hosting

GitHub Pages, like Kitchen Table and Gym: repo `rugged-map`, Settings > Pages > Deploy from branch > main / root.
On iPhone: open the Pages address in Safari > Share > Add to Home Screen.

## Zoom levels (v1.2)
- World: shaded countries only. No pins, labels or paths.
- Europe (continent): map pins styled after the 📍 emoji (glossy red ball on a silver needle, slightly taller with more trips) and flight arcs, plus, train and drive lines. The map stays a globe through Europe and flattens near UK level (v1.3.3).
- Country or city (UK, London, or click any country): 3D stadium icons replace single-venue pins (pins remain for city groups and places without a venue), train and drive lines, no flight arcs.
- Clicking a country on the map flies to a view of its mainland.

## Names (v1.4.1)
There are no text labels on the map. A stadium or pin shows its name on hover (laptop) or when tapped (phone). Countries have no hover label.

## Overlaps (v1.4)
- At country zoom, stadiums that would overlap share one pin, with no label. Hovering it lists the places.
- At city zoom (about London level and closer) nothing is merged. Stadiums that would sit on top of each other are pushed apart on screen with a dotted line back to the true spot. This works in every city and is recomputed at each zoom.
- (v1.5.8) Icons also scale: they are smaller when zoomed out and reach full size at city zoom. A crowded icon shrinks to the room its nearest neighbour leaves it (down to a minimum), while a lone stadium stays full size.

## Stadium icons (v1.1)

From about UK-level zoom, each venue you've been to shows as a small 3D stadium at a fixed screen size, with its name underneath. The map is a globe at World and Europe and turns flat as you zoom in past that, which the 3D models need.

- `stadiums.js` holds one look per stadium (shape, tiers, roof, seat and facade colours, extras like Wembley's arch, Dortmund's yellow pylons, San Siro's towers, Berlin's open Marathon gate). About 100 venues: all Premier League grounds plus Champions League clubs across Spain, Germany, Italy, France, Portugal, the Netherlands, Scotland and more.
- Venues not in the list get a default stadium. The three studios (Stockley Park, TNT Olympic Park, MediaCity) get a broadcast-centre icon. A trip whose venue is just a city keeps a plain pin.
- Pitch orientations are not real (all north–south except Wembley).
- To add or tweak a stadium, edit its line in `stadiums.js` (the field list is at the top of the file).

## Using it

- Presets: World (globe), Europe, UK, London. Drag, pinch or scroll to move freely; zoom stops at city level.
- `+` adds a trip: fixture, competition, broadcaster, venue (built-in stadium list, any city, or tap the map), dates from 1 Nov 2024, and travel (flight with airports, or train/drive from home or a city).
- Tap a pin, arc, line or shaded country for its trips; Edit from there. The card top left opens All trips with search.
- Settings (gear): flight paths, train and drive lines, shading, display filters (date range, season, competition, broadcaster, transport, country), home and usual airport, sync passcode, CSV import and export.

## Sync

Trips live in the Kitchen Table Supabase project, table `rugged_trips`, reached only through two passcode-checked functions (`rugged_pull`, `rugged_push`). The table itself is closed to the public key.

- The first passcode you connect with in Settings becomes the map's passcode. Use the same one on every device.
- Sync runs on open, every 30 seconds while open, after each change and when you come back to the app.
- 15 wrong passcodes in 10 minutes locks sync for 10 minutes.
- To reset the passcode: Supabase > SQL Editor > `delete from rugged_conf where k = 'pass';` then connect again with a new one.

## CSV columns

`start_date,end_date,fixture,competition,broadcaster,venue,city,lat,lng,transport,from,to,notes`

Dates as `2025-03-11` or `11/03/2025`. Venue matches the built-in list or a city; add `lat`,`lng` for anything else. `transport` is flight, train or drive. Flights: `from` and `to` are airport codes (`to` defaults to the airport nearest the venue). Train and drive: `from` is a city or `home`.
