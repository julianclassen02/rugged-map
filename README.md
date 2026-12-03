# Rugged Map

Work travel map: every trip since 1 Nov 2024 on a globe that flattens as you zoom in, with 3D flight arcs, train and drive lines, and countries shaded by number of trips (England, Scotland, Wales and Northern Ireland separately).

No build step. Files: `index.html`, `venues.js`, `stadiums.js`, `sw.js`, `manifest.webmanifest`, icons, `lib/` (MapLibre GL 5.24.1, deck.gl 9.4.1 path, scatter and simple-mesh layers, topojson-client) and `data/` (Natural Earth shapes, OurAirports airports, cities).

## Hosting

GitHub Pages, like Kitchen Table and Gym: repo `rugged-map`, Settings > Pages > Deploy from branch > main / root.
On iPhone: open the Pages address in Safari > Share > Add to Home Screen.

## Work and Holiday (v1.5)

One app, one switch under the title card (top left on a laptop, along the top on a phone): **Work | Holiday**. The title reads Holiday Map in holiday mode. The two never share a screen: switching hides one set and shows the other, recolours the whole app and the map, resets the filters view and flies to that mode's starting view.

- **Work** keeps everything above: fixture, competition, broadcaster, stadiums. Dark green leads, rose is the second colour (flight-arc end). Pins are red in both modes.
- **Holiday**: rose and white lead, green is the accent (links). Fields are holiday name, destinations (add as many as the trip had), dates and transport, plus notes. Dates can be any time. No stadiums.
- Pins: on the Europe view a holiday has one pin at the airport you flew to (or its first destination if you went by train or car). At country view and closer the airport pin goes and every destination of the trip gets its own pin. Clicking an airport pin opens its holidays and flies in far enough to separate the destinations.
- Holiday presets: World and Europe (wide enough to include Morocco). The destination search has about 60 extra holiday places (Marrakech, Santorini, Zermatt, Amalfi and so on) on top of the city list.
- Each mode has its own display filters (holiday: date range, transport, country).
- Trips carry a `kind` field (`work` or `holiday`); trips from before v1.5 count as work. It rides in the existing jsonb `data` column, so sync needed no migration. The chosen mode is stored per device.
- Palette: Vivid Dark Green #173E2C, Soft Rose Pink #CF8A93, Pale Olive #9CAF88, Blush #E6C1BC, Pale Antique White #F7F3E8.

## Zoom levels (v1.2)
- World: shaded countries only. No pins, labels or paths.
- Europe (continent): map pins styled after the 📍 emoji (glossy red ball on a silver needle, slightly taller with more trips) and flight arcs, plus, train and drive lines. The map stays a globe through Europe and flattens near UK level (v1.3.3).
- Country or city (UK, London, or click any country): 3D stadium icons replace single-venue pins (pins remain for city groups and places without a venue), train and drive lines, no flight arcs.
- Clicking a country on the map flies to a view of its mainland.

## Names (v1.4.1)
There are no text labels on the map. A stadium or pin shows its name on hover (laptop) or when tapped (phone). Countries have no hover label.

## Overlaps (v1.4)
- At country zoom, stadiums that would overlap share one pin, with no label. Hovering it lists the places.
- At city zoom (about London level and closer) nothing is merged. Stadiums that would sit on top of each other are nudged apart on screen, by a small capped amount, with a dotted line back to the true spot. This works in every city, and the nudge is recomputed at each zoom.

## Stadium icons (v1.1)

From about UK-level zoom, each venue you've been to shows as a small 3D stadium at a fixed screen size, with its name underneath. The map is a globe at World and Europe and turns flat as you zoom in past that, which the 3D models need.

- `stadiums.js` holds one look per stadium (shape, tiers, roof, seat and facade colours, extras like Wembley's arch, Dortmund's yellow pylons, San Siro's towers, Berlin's open Marathon gate). About 100 venues: all Premier League grounds plus Champions League clubs across Spain, Germany, Italy, France, Portugal, the Netherlands, Scotland and more.
- Venues not in the list get a default stadium. The three studios (Stockley Park, TNT Olympic Park, MediaCity) get a broadcast-centre icon. A trip whose venue is just a city keeps a plain pin.
- Pitch orientations are not real (all north–south except Wembley).
- To add or tweak a stadium, edit its line in `stadiums.js` (the field list is at the top of the file).

## Using it

- Presets (work): World (globe), Europe, UK, London. Drag, pinch or scroll to move freely; zoom stops at city level.
- `+` adds a trip: fixture, competition, broadcaster, venue (built-in stadium list, any city, or tap the map), dates from 1 Nov 2024, and travel (flight with airports, or train/drive from home or a city).
- Tap a pin, arc, line or shaded country for its trips; Edit from there. The card top left opens All trips with search.
- Settings (gear): flight paths, train and drive lines, shading, display filters (date range, season, competition, broadcaster, transport, country), home and usual airport, sync passcode, CSV import and export.

## Sync and login (v1.5.6)

On a device with no saved passcode a popup asks you to **Log in** (enter your passcode) or be a **New user** (create a passcode, typed twice). A passcode is the login: each one has its own private set of trips. Flight paths and train/drive lines start switched off on a new device (Settings > toggles).

Trips live in the Kitchen Table Supabase project, table `rugged_trips` (each row has an `owner`), reached only through passcode-checked functions: `rugged_pull`, `rugged_push` and `rugged_signup`. Passcodes are stored as bcrypt hashes in `rugged_users`; the tables themselves are closed to the public key.

- Julian's existing trips belong to the first user. His passcode is deliberately not written here (this repo is public); change it by updating that user's hash in `rugged_users`.
- A new passcode that someone already uses is refused ("already in use").
- Sync runs on open, every 30 seconds while open, after each change and when you come back to the app. If the stored passcode stops matching, the login popup comes back.
- Settings > Log out of this device clears the local copy; trips stay in the cloud.
- 15 wrong passcodes (or signup clashes) in 10 minutes locks everything for 10 minutes. At most 20 new users an hour.

## CSV columns

Work: `start_date,end_date,fixture,competition,broadcaster,venue,city,lat,lng,transport,from,to,notes`
Holiday: `start_date,end_date,title,destinations,transport,from,to,notes` (several destinations in one cell, separated by semicolons)
Export writes one file with every column plus `kind`. Import adds rows to the mode you are in unless a `kind` column says `work` or `holiday`.

Dates as `2025-03-11` or `11/03/2025`. Venue matches the built-in list or a city; add `lat`,`lng` for anything else. `transport` is flight, train or drive. Flights: `from` and `to` are airport codes (`to` defaults to the airport nearest the venue). Train and drive: `from` is a city or `home`.
