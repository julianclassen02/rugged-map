// Rugged Map stadium icons: one procedural 3D model per stadium type.
// Model frame: metres, x east, y north (pitch long axis), z up. Icons are drawn at a fixed screen size.
//
// Spec fields (all optional, defaults in DEF):
//   s     shape: 'box' (continuous, corners filled), 'four' (four separate stands, open corners)
//   n     roundness of a continuous bowl: 2 ellipse, 4 rounded, 8+ near-rectangular
//   t     tiers 1-3         h  height factor          dp depth factor
//   seat  seat colour       fac facade colour         rf roof colour
//   roof  'canti' | 'full' (covers to the pitch edge) | 'main' (west stand only) | 'none'
//   track running-track colour (adds a track between pitch and stands)
//   open  sides with no stand: 'n','s','e','w'          hs per-side height factors {n,e,s,w}
//   x     extras: arch, pylons, masts, towers, ribs, cornertowers, spire, tower, stays, rock
//   b     bearing of the pitch's long axis in degrees (0 = north-south)
(function () {
  const DEF = {s: 'box', n: 5, t: 2, h: 1, dp: 1, seat: '#5B6770', fac: '#D6D3CB', rf: '#ECECEA', roof: 'canti', track: null, open: [], hs: null, x: [], b: 0};

  // Stadium looks, keyed by venue name in venues.js. Colours and shapes only (no crests).
  const S = {
    // England
    'Emirates Stadium': {n: 3, t: 3, h: 1.1, seat: '#D21F2B', fac: '#9EA7AE'},
    'Stamford Bridge': {n: 9, t: 2, seat: '#1B3F9E', fac: '#C9CCCE'},
    'Tottenham Hotspur Stadium': {n: 6, t: 3, h: 1.15, seat: '#1E2350', fac: '#BFC3C7', rf: '#E9EBEC', hs: {s: 1.25}},
    'London Stadium': {n: 2.4, t: 2, h: 0.95, seat: '#7A263A', fac: '#E6E6E6', track: null, dp: 1.15},
    'Craven Cottage': {s: 'four', t: 1, h: 0.75, seat: '#222222', fac: '#B5523B'},
    'Selhurst Park': {s: 'four', t: 1, h: 0.75, seat: '#C4122E', fac: '#9C9C9C'},
    'Gtech Community Stadium': {n: 10, t: 1, h: 0.85, seat: '#D71920', fac: '#2B2B2B'},
    'Wembley Stadium': {n: 2.8, t: 3, h: 1.35, seat: '#C8102E', fac: '#D9D9D9', x: ['arch'], b: 90},
    'Villa Park': {s: 'four', t: 2, seat: '#7A003C', fac: '#A0533F', hs: {e: 1.15}},
    'Vitality Stadium': {s: 'four', t: 1, h: 0.65, seat: '#DA291C', fac: '#3A3A3A'},
    'American Express Stadium': {n: 4, t: 2, seat: '#0057B8', fac: '#E8E8E8', x: ['ribs'], rf: '#FFFFFF'},
    'Turf Moor': {s: 'four', t: 1, h: 0.75, seat: '#6C1D45', fac: '#8D8D8D'},
    'Hill Dickinson Stadium': {n: 10, t: 2, h: 1.1, seat: '#003399', fac: '#8B4A3C'},
    'Goodison Park': {s: 'four', t: 2, h: 0.9, seat: '#003399', fac: '#5B5B5B'},
    'Elland Road': {s: 'four', t: 2, seat: '#1D428A', fac: '#D8D8D8', hs: {e: 1.2}},
    'Anfield': {s: 'four', t: 2, h: 1.05, seat: '#C8102E', fac: '#9A9A9A', hs: {w: 1.35}},
    'Etihad Stadium': {n: 4, t: 3, h: 1.1, seat: '#6CABDD', fac: '#BFC6CC', x: ['masts']},
    'Old Trafford': {n: 10, t: 2, h: 1.15, seat: '#DA020E', fac: '#8E8E8E', rf: '#E5E5E5'},
    "St James' Park": {s: 'four', t: 2, h: 1.1, seat: '#241F20', fac: '#BDBDBD', hs: {w: 1.35, n: 1.3}},
    'City Ground': {s: 'four', t: 1, h: 0.8, seat: '#DD0000', fac: '#9A9A9A'},
    'Stadium of Light': {n: 6, t: 2, seat: '#EB172B', fac: '#C6C6C6'},
    'Molineux': {s: 'four', t: 2, h: 0.9, seat: '#FDB913', fac: '#3B3B3B'},
    'King Power Stadium': {n: 10, t: 1, h: 0.9, seat: '#003090', fac: '#C8C8C8'},
    'Portman Road': {s: 'four', t: 2, h: 0.8, seat: '#3A64A3', fac: '#9A9A9A'},
    "St Mary's Stadium": {n: 6, t: 1, h: 0.9, seat: '#D71920', fac: '#C8C8C8'},
    'Kassam Stadium': {s: 'four', t: 1, h: 0.6, seat: '#FFD100', fac: '#2D3B6B', open: ['s']},
    // Scotland, Wales, Ireland
    'Hampden Park': {n: 3, t: 2, seat: '#1E4FA3', fac: '#C8C8C8', open: ['s']},
    'Celtic Park': {n: 5, t: 2, h: 1.1, seat: '#018749', fac: '#D0D0D0'},
    'Ibrox Stadium': {s: 'four', t: 2, seat: '#1B458F', fac: '#A9472E', hs: {w: 1.2}},
    'Murrayfield': {n: 3, t: 2, seat: '#1F3C88', fac: '#C8C8C8'},
    'Principality Stadium': {n: 6, t: 3, h: 1.2, seat: '#C8102E', fac: '#BEBEBE', roof: 'full', x: ['cornertowers']},
    'Cardiff City Stadium': {n: 10, t: 1, h: 0.85, seat: '#0070B5', fac: '#B8B8B8'},
    'Aviva Stadium': {n: 3, t: 3, h: 1.05, seat: '#8C9296', fac: '#E9ECEE', hs: {n: 0.55}},
    // Spain
    'Santiago Bernabéu': {n: 7, t: 3, h: 1.45, seat: '#E4E4E6', fac: '#BFC5CD', rf: '#D9DDE2', roof: 'full', x: ['ribs']},
    'Riyadh Air Metropolitano': {n: 3, t: 2, h: 1.2, seat: '#CB3524', fac: '#E8E8E8', rf: '#FFFFFF'},
    'Spotify Camp Nou': {n: 2.4, t: 3, h: 1.3, dp: 1.2, seat: '#004D98', fac: '#C9C9C9', rf: '#FFFFFF'},
    'Estadi Olímpic Lluís Companys': {n: 2.2, t: 1, h: 0.9, seat: '#004D98', fac: '#D8C7A0', roof: 'main', track: '#B9634B'},
    'Mestalla': {n: 9, t: 3, h: 1.3, seat: '#1F1F1F', fac: '#E2E2E2', roof: 'main'},
    'Ramón Sánchez-Pizjuán': {n: 4, t: 2, h: 1.15, seat: '#D2001F', fac: '#E9E2D6', roof: 'main'},
    'Estadio de La Cartuja': {n: 2.2, t: 2, seat: '#B4B9BF', fac: '#E1E1E1', roof: 'main', track: '#B9634B'},
    'San Mamés': {n: 7, t: 2, h: 1.1, seat: '#EE2523', fac: '#F3F3F3'},
    'Reale Arena': {n: 9, t: 2, seat: '#0067B1', fac: '#E8E8E8'},
    'Estadio de la Cerámica': {s: 'four', t: 2, seat: '#FFE667', fac: '#3B6FB6'},
    'Estadio Benito Villamarín': {n: 4, t: 3, h: 1.15, seat: '#0BB363', fac: '#E8E8E8', roof: 'main'},
    'Estadi Montilivi': {s: 'four', t: 1, h: 0.55, seat: '#D2122E', fac: '#B8B8B8', roof: 'main'},
    // Portugal
    'Estádio da Luz': {n: 3, t: 3, h: 1.1, seat: '#E83030', fac: '#BDBDBD', x: ['masts']},
    'Estádio José Alvalade': {n: 6, t: 2, h: 1.05, seat: '#00A859', fac: '#E6E6E6'},
    'Estádio do Dragão': {n: 3, t: 2, h: 1.05, seat: '#0050A0', fac: '#D9D9D9'},
    'Estádio Municipal de Braga': {s: 'four', t: 2, h: 1.1, seat: '#D8202F', fac: '#B5B5B5', open: ['n', 's'], x: ['rock']},
    // France
    'Parc des Princes': {n: 4, t: 2, h: 1.1, seat: '#004170', fac: '#C2BCB0', x: ['ribs']},
    'Stade de France': {n: 2.3, t: 3, h: 1.25, dp: 1.1, seat: '#2A4B9B', fac: '#D0D0D0', rf: '#E8E8E8'},
    'Stade Vélodrome': {n: 2.8, t: 2, h: 1.1, seat: '#2FAEE0', fac: '#EFEFEF', rf: '#FFFFFF'},
    'Groupama Stadium': {n: 6, t: 2, h: 1.1, seat: '#1F2D5A', fac: '#C6C6C6'},
    'Stade Pierre-Mauroy': {n: 9, t: 2, h: 1.1, seat: '#E01E13', fac: '#BFBFBF', roof: 'full'},
    'Stade Louis II': {s: 'four', t: 1, h: 0.8, seat: '#E2001A', fac: '#E6D9C2', track: '#B9634B'},
    'Allianz Riviera': {n: 3, t: 2, seat: '#D3001C', fac: '#C9A36B'},
    'Stade Bollaert-Delelis': {s: 'four', t: 2, seat: '#FFD200', fac: '#C8102E'},
    'Stade Francis-Le Blé': {s: 'four', t: 1, h: 0.6, seat: '#E2001A', fac: '#A8A8A8'},
    // Germany
    'Allianz Arena': {n: 2.6, t: 3, h: 1.25, seat: '#8E9196', fac: '#DC052D', rf: '#F2F2F2', roof: 'full'},
    'Signal Iduna Park': {n: 12, t: 2, h: 1.3, seat: '#FDE100', fac: '#2A2A2A', rf: '#D6D6D6', x: ['pylons']},
    'BayArena': {n: 6, t: 2, seat: '#E32221', fac: '#C9C9C9', roof: 'full'},
    'Red Bull Arena': {n: 2.6, t: 2, seat: '#DD0741', fac: '#9DB08E'},
    'MHPArena': {n: 6, t: 2, h: 1.1, seat: '#E32219', fac: '#D0D0D0', rf: '#FFFFFF'},
    'Deutsche Bank Park': {n: 3, t: 2, h: 1.15, seat: '#E1000F', fac: '#D4D4D4', roof: 'full', x: ['cube']},
    'Olympiastadion Berlin': {n: 2.3, t: 2, h: 1.05, seat: '#7D8288', fac: '#D1C6A8', track: '#1F5FA8', open: ['w']},
    'Volksparkstadion': {n: 6, t: 2, seat: '#0A3F86', fac: '#D6D6D6', rf: '#FFFFFF', x: ['masts']},
    'Europa-Park Stadion': {n: 10, t: 2, seat: '#C8102E', fac: '#2B2B2B'},
    'Borussia-Park': {n: 10, t: 2, seat: '#1E1E1E', fac: '#D0D0D0'},
    'RheinEnergieStadion': {n: 12, t: 2, seat: '#ED1C24', fac: '#CFCFCF', x: ['cornertowers']},
    'PreZero Arena': {n: 6, t: 2, seat: '#1C63B7', fac: '#CFCFCF'},
    'Stadion An der Alten Försterei': {s: 'four', t: 1, h: 0.7, seat: '#D4011D', fac: '#8A8A8A'},
    'Volkswagen Arena': {n: 8, t: 2, seat: '#65B32E', fac: '#D0D0D0'},
    'Veltins-Arena': {n: 8, t: 2, h: 1.2, seat: '#004D9D', fac: '#C8C8C8', roof: 'full'},
    // Italy
    'San Siro': {n: 4, t: 3, h: 1.35, seat: '#C8102E', fac: '#A3A39D', rf: '#E8E8E8', x: ['towers']},
    'Allianz Stadium': {n: 6, t: 2, seat: '#2B2B2B', fac: '#C9C9C9', rf: '#F0F0F0', x: ['stays']},
    'Stadio Olimpico': {n: 2.2, t: 2, seat: '#5C9BD6', fac: '#D9D4C7', rf: '#FFFFFF', track: '#3E6CA8'},
    'Stadio Diego Armando Maradona': {n: 2.2, t: 2, seat: '#12A0D7', fac: '#C9C9C9', track: '#B9634B'},
    'Gewiss Stadium': {s: 'four', t: 1, h: 0.85, seat: '#1E71B8', fac: '#2B2B2B'},
    'Stadio Renato Dall’Ara': {n: 3, t: 2, seat: '#A21C26', fac: '#C79A6B', roof: 'main', x: ['tower']},
    'Stadio Artemio Franchi': {n: 2.4, t: 1, seat: '#592C82', fac: '#CFCFCF', roof: 'main', track: '#B9634B', x: ['tower']},
    // Netherlands, Belgium
    'Johan Cruijff ArenA': {n: 6, t: 2, h: 1.15, seat: '#D2122E', fac: '#BFC3C7', rf: '#C8CCD0', roof: 'full'},
    'Philips Stadion': {n: 12, t: 2, seat: '#ED1C24', fac: '#3A3A3A'},
    'De Kuip': {n: 2.4, t: 2, h: 1.05, seat: '#E11B22', fac: '#6D6E70', x: ['ribs']},
    'Jan Breydelstadion': {n: 2.4, t: 1, seat: '#0062A8', fac: '#BDBDBD'},
    'Lotto Park': {s: 'four', t: 1, h: 0.8, seat: '#5B2A86', fac: '#BDBDBD'},
    // Austria, Switzerland, Nordics
    'Red Bull Arena Salzburg': {n: 6, t: 2, seat: '#D11F2A', fac: '#BDBDBD', roof: 'full'},
    'Ernst-Happel-Stadion': {n: 2.3, t: 2, seat: '#C8102E', fac: '#D0D0D0', track: '#B9634B'},
    'St. Jakob-Park': {n: 10, t: 2, seat: '#C8102E', fac: '#2B4C9B'},
    'Stadion Wankdorf': {n: 10, t: 2, seat: '#FFDD00', fac: '#2B2B2B'},
    'Parken': {n: 8, t: 2, seat: '#2A6EBB', fac: '#CFCFCF', roof: 'full'},
    'Strawberry Arena': {n: 6, t: 3, h: 1.2, seat: '#B6BCC4', fac: '#2B2B2B', roof: 'full'},
    'Aspmyra Stadion': {s: 'four', t: 1, h: 0.5, seat: '#FFE600', fac: '#2B2B2B'},
    // Central and Eastern Europe, Turkey, Greece
    'epet ARENA': {s: 'four', t: 1, h: 0.85, seat: '#A50034', fac: '#BDBDBD'},
    'Fortuna Arena': {n: 10, t: 2, seat: '#D2122E', fac: '#E8E8E8'},
    'Puskás Aréna': {n: 3, t: 3, h: 1.2, seat: '#7A7F86', fac: '#BDB5A4'},
    'Stadion Maksimir': {n: 3, t: 1, seat: '#1C4BA0', fac: '#BDBDBD', roof: 'main'},
    'Rajko Mitić Stadium': {n: 2.6, t: 2, h: 1.1, seat: '#D2122E', fac: '#BDBDBD', roof: 'main'},
    'Stadion Narodowy': {n: 2.6, t: 2, h: 1.2, seat: '#D2122E', fac: '#E8E8E8', roof: 'full', x: ['spire']},
    'Karaiskakis Stadium': {n: 9, t: 2, seat: '#E2001A', fac: '#D8D8D8'},
    'Rams Park': {n: 6, t: 2, h: 1.1, seat: '#A90432', fac: '#F6B71B', roof: 'full'},
    'Şükrü Saracoğlu Stadium': {n: 9, t: 2, h: 1.15, seat: '#FFED00', fac: '#1B2B5E', roof: 'full'},
    'Tüpraş Stadium': {n: 6, t: 2, h: 1.1, seat: '#1A1A1A', fac: '#E0E0E0'},
    'Atatürk Olympic Stadium': {n: 2.3, t: 2, seat: '#C8102E', fac: '#D0D0D0', roof: 'main', track: '#B9634B'}
  };

  // ---------- mesh helpers ----------
  const hex = h => { const v = parseInt(h.slice(1), 16); return [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
  const shade = (c, f) => c.map(x => Math.max(0, Math.min(1, x * f)));
  function Mesh() { this.P = []; this.C = []; this.N = []; }
  Mesh.prototype.tri = function (a, b, c, col, hint) {
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], v = [c[0] - a[0], c[1] - a[1], c[2] - a[2]];
    let n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]];
    const l = Math.hypot(n[0], n[1], n[2]);
    if (l < 1e-9) return;
    n = n.map(x => x / l);
    if (hint && n[0] * hint[0] + n[1] * hint[1] + n[2] * hint[2] < 0) n = n.map(x => -x);
    for (const p of [a, b, c]) { this.P.push(p[0], p[1], p[2]); this.C.push(col[0], col[1], col[2]); this.N.push(n[0], n[1], n[2]); }
  };
  Mesh.prototype.quad = function (a, b, c, d, col, hint) { this.tri(a, b, c, col, hint); this.tri(a, c, d, col, hint); };
  Mesh.prototype.box = function (cx, cy, z0, sx, sy, z1, col) { // axis-aligned box
    const x0 = cx - sx / 2, x1 = cx + sx / 2, y0 = cy - sy / 2, y1 = cy + sy / 2;
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], col, [0, 0, 1]);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], shade(col, 0.92), [0, -1, 0]);
    this.quad([x1, y1, z0], [x0, y1, z0], [x0, y1, z1], [x1, y1, z1], shade(col, 0.92), [0, 1, 0]);
    this.quad([x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1], shade(col, 0.85), [1, 0, 0]);
    this.quad([x0, y1, z0], [x0, y0, z0], [x0, y0, z1], [x0, y1, z1], shade(col, 0.85), [-1, 0, 0]);
  };
  Mesh.prototype.cyl = function (cx, cy, r, z0, z1, col, k) {
    k = k || 10;
    for (let i = 0; i < k; i++) {
      const a0 = i / k * 2 * Math.PI, a1 = (i + 1) / k * 2 * Math.PI;
      const p0 = [cx + r * Math.cos(a0), cy + r * Math.sin(a0)], p1 = [cx + r * Math.cos(a1), cy + r * Math.sin(a1)];
      const mid = [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), 0];
      this.quad([p0[0], p0[1], z0], [p1[0], p1[1], z0], [p1[0], p1[1], z1], [p0[0], p0[1], z1], col, mid);
      this.tri([cx, cy, z1], [p0[0], p0[1], z1], [p1[0], p1[1], z1], shade(col, 1.06), [0, 0, 1]);
    }
  };
  Mesh.prototype.beam = function (a, b, w, col) { // square tube between two points
    const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], l = Math.hypot(d[0], d[1], d[2]);
    let s = Math.abs(d[2] / l) > 0.9 ? [1, 0, 0] : [0, 0, 1];
    let u = [d[1] * s[2] - d[2] * s[1], d[2] * s[0] - d[0] * s[2], d[0] * s[1] - d[1] * s[0]];
    const ul = Math.hypot(u[0], u[1], u[2]); u = u.map(x => x / ul * w / 2);
    let v = [d[1] * u[2] - d[2] * u[1], d[2] * u[0] - d[0] * u[2], d[0] * u[1] - d[1] * u[0]];
    const vl = Math.hypot(v[0], v[1], v[2]); v = v.map(x => x / vl * w / 2);
    const off = (p, su, sv) => [p[0] + u[0] * su + v[0] * sv, p[1] + u[1] * su + v[1] * sv, p[2] + u[2] * su + v[2] * sv];
    const corners = [[1, 1], [-1, 1], [-1, -1], [1, -1]];
    for (let i = 0; i < 4; i++) {
      const c0 = corners[i], c1 = corners[(i + 1) % 4];
      const hint = [u[0] * (c0[0] + c1[0]) + v[0] * (c0[1] + c1[1]), u[1] * (c0[0] + c1[0]) + v[1] * (c0[1] + c1[1]), u[2] * (c0[0] + c1[0]) + v[2] * (c0[1] + c1[1])];
      this.quad(off(a, c0[0], c0[1]), off(b, c0[0], c0[1]), off(b, c1[0], c1[1]), off(a, c1[0], c1[1]), col, hint);
    }
  };
  Mesh.prototype.fan = function (pts, z, col) { // convex polygon, centre fan
    let cx = 0, cy = 0;
    pts.forEach(p => { cx += p[0]; cy += p[1]; }); cx /= pts.length; cy /= pts.length;
    for (let i = 0; i < pts.length; i++) { const p = pts[i], q = pts[(i + 1) % pts.length]; this.tri([cx, cy, z], [p[0], p[1], z], [q[0], q[1], z], col, [0, 0, 1]); }
  };
  Mesh.prototype.out = function () {
    return {attributes: {positions: {value: new Float32Array(this.P), size: 3}, colors: {value: new Float32Array(this.C), size: 3}, normals: {value: new Float32Array(this.N), size: 3}}};
  };

  // ---------- stadium builder ----------
  function superPts(a, b, n, M) {
    const out = [];
    for (let j = 0; j < M; j++) {
      const t = j / M * 2 * Math.PI, c = Math.cos(t), s = Math.sin(t);
      out.push([a * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), b * Math.sign(s) * Math.pow(Math.abs(s), 2 / n)]);
    }
    return out;
  }
  function sideOf(nx, ny) { return Math.abs(nx) > Math.abs(ny) ? (nx > 0 ? 'e' : 'w') : (ny > 0 ? 'n' : 's'); }

  function build(spec) {
    const sp = Object.assign({}, DEF, spec || {});
    const m = new Mesh();
    const seat = hex(sp.seat), fac = hex(sp.fac), rf = hex(sp.rf), fas = shade(fac, 0.55);
    const d0 = [20, 30, 40][sp.t - 1] * sp.dp, H0 = (7 + sp.t * 10) * sp.h;
    const tk = !!sp.track;
    // inner boundary, pitch is 68 (x) by 105 (y)
    let a, b;
    if (sp.s === 'four') { a = tk ? 46 : 41; b = tk ? 66 : 60; }
    else {
      const a0 = tk ? 52 : 41, b0 = tk ? 74 : 60, cx = tk ? 44 : 37, cy = tk ? 64 : 56;
      const k = Math.pow(Math.pow(cx / a0, sp.n) + Math.pow(cy / b0, sp.n), 1 / sp.n);
      a = a0 * Math.max(1, k); b = b0 * Math.max(1, k);
    }
    const hsf = s => (sp.hs && sp.hs[s]) || 1;
    // profile for a stand of height H and depth d: [r, z, colour of segment ending here]
    function profile(H, d) {
      const pts = [[0, 0, null], [0, 2.2, fas]], step = 2.4, rake = (H - 2.2 - (sp.t - 1) * step) / sp.t;
      let z = 2.2;
      for (let i = 0; i < sp.t; i++) {
        z += rake; pts.push([(i + 1) * d / sp.t, z, seat]);
        if (i < sp.t - 1) { z += step; pts.push([(i + 1) * d / sp.t, z, fas]); }
      }
      pts.push([d, 0, fac]);
      return pts;
    }
    // a run of boundary samples [{p:[x,y], n:[nx,ny]}] gets one continuous stand
    function stand(run, closed, H, d) {
      const pr = profile(H, d);
      const at = (s, r, z) => [s.p[0] + s.n[0] * r, s.p[1] + s.n[1] * r, z];
      const segs = closed ? run.length : run.length - 1;
      for (let j = 0; j < segs; j++) {
        const s0 = run[j], s1 = run[(j + 1) % run.length], nn = [(s0.n[0] + s1.n[0]) / 2, (s0.n[1] + s1.n[1]) / 2];
        for (let k = 0; k < pr.length - 1; k++) {
          const p = pr[k], q = pr[k + 1];
          const hint = q[0] === p[0] ? (q[0] === 0 || q[2] === fas ? [-nn[0], -nn[1], 0] : [nn[0], nn[1], 0]) : q[1] < p[1] ? [nn[0], nn[1], 0] : [-nn[0] * 0.5, -nn[1] * 0.5, 1];
          m.quad(at(s0, p[0], p[1]), at(s1, p[0], p[1]), at(s1, q[0], q[1]), at(s0, q[0], q[1]), q[2], hint);
        }
        if (sp.x.includes('ribs') && j % 3 === 0) { // facade fins
          const o = at(s0, d, 0), o2 = at(s0, d + 2.6, 0);
          m.quad(o, o2, [o2[0], o2[1], H + 1], [o[0], o[1], H + 1], shade(fac, 0.8), [s0.n[1], -s0.n[0], 0]);
        }
      }
      if (!closed) for (const [s, sg] of [[run[0], -1], [run[run.length - 1], 1]]) { // end caps
        const t = [s.n[1] * -sg, -s.n[0] * -sg, 0];
        for (let k = 1; k < pr.length - 1; k++) {
          const p = pr[k], q = pr[k + 1];
          if (q[0] > p[0]) m.quad(at(s, p[0], 0), at(s, p[0], p[1]), at(s, q[0], q[1]), at(s, q[0], 0), shade(fac, 0.9), t);
        }
      }
      // roof
      if (sp.roof === 'none') return;
      const ri = sp.roof === 'full' ? -(Math.min(a - 34, b - 52.5) - 2) : d * 0.42, ro = d + 1.5, zo = H + 6, zi = H + (sp.roof === 'full' ? 2.5 : 4.5), th = 1.6;
      for (let j = 0; j < segs; j++) {
        const s0 = run[j], s1 = run[(j + 1) % run.length];
        if (sp.roof === 'main' && sideOf(s0.n[0], s0.n[1]) !== 'w') continue;
        m.quad(at(s0, ri, zi), at(s1, ri, zi), at(s1, ro, zo), at(s0, ro, zo), rf, [0, 0, 1]);
        m.quad(at(s0, ri, zi - th), at(s1, ri, zi - th), at(s1, ro, zo - th), at(s0, ro, zo - th), shade(rf, 0.7), [0, 0, -1]);
        m.quad(at(s0, ro, zo - th), at(s1, ro, zo - th), at(s1, ro, zo), at(s0, ro, zo), shade(rf, 0.85), [s0.n[0], s0.n[1], 0]);
        m.quad(at(s0, ri, zi - th), at(s1, ri, zi - th), at(s1, ri, zi), at(s0, ri, zi), shade(rf, 0.8), [-s0.n[0], -s0.n[1], 0]);
      }
    }
    let outer; // outer footprint, for the plaza
    const dMax = d0 * 1.05;
    if (sp.s === 'four') {
      const sides = {n: [[-a, b], [a, b], [0, 1]], s: [[a, -b], [-a, -b], [0, -1]], e: [[a, b], [a, -b], [1, 0]], w: [[-a, -b], [-a, b], [-1, 0]]};
      for (const k of ['n', 'e', 's', 'w']) {
        if (sp.open.includes(k)) continue;
        const [p0, p1, nr] = sides[k], f = hsf(k);
        const run = [{p: p0, n: nr}, {p: p1, n: nr}];
        if (k === 'e' || k === 'w') { run[0].p = [p0[0], p0[1] * 0.97]; run[1].p = [p1[0], p1[1] * 0.97]; }
        else { run[0].p = [p0[0] * 0.94, p0[1]]; run[1].p = [p1[0] * 0.94, p1[1]]; }
        stand(run, false, H0 * f, d0 * Math.min(1.25, f));
      }
      const e = d0 * 1.25 + 8;
      outer = [[-a - e, -b - e], [a + e, -b - e], [a + e, b + e], [-a - e, b + e]];
    } else {
      const M = 72, pts = superPts(a, b, sp.n, M);
      const samples = pts.map((p, j) => {
        const pp = pts[(j - 1 + M) % M], pn = pts[(j + 1) % M], tx = pn[0] - pp[0], ty = pn[1] - pp[1], l = Math.hypot(tx, ty);
        return {p, n: [ty / l, -tx / l]};
      });
      const keep = s => !sp.open.includes(sideOf(s.n[0], s.n[1])) || Math.abs(s.n[sideOf(s.n[0], s.n[1]) === 'e' || sideOf(s.n[0], s.n[1]) === 'w' ? 0 : 1]) < 0.985;
      const hsOf = s => hsf(sideOf(s.n[0], s.n[1]));
      // split into runs by openness and by side height
      const flags = samples.map(keep);
      if (flags.every(Boolean) && !sp.hs) stand(samples, true, H0, d0);
      else {
        let start = flags.findIndex((f, i) => f && !flags[(i - 1 + M) % M]);
        if (start < 0) start = 0;
        let run = [];
        for (let i = 0; i <= M; i++) {
          const j = (start + i) % M, s = samples[j];
          const brk = !flags[j] || (run.length && hsOf(s) !== hsOf(run[run.length - 1]));
          if (brk && run.length > 1) { const f = hsOf(run[0]); stand(run.concat(flags[j] ? [s] : []), false, H0 * f, d0 * Math.min(1.25, f)); }
          if (brk) run = flags[j] ? [s] : []; else run.push(s);
        }
        if (run.length > 1) { const f = hsOf(run[0]); stand(run, false, H0 * f, d0 * Math.min(1.25, f)); }
      }
      outer = superPts(a + dMax + 8, b + dMax + 8, sp.n, 48);
    }
    // plaza, track or run-off, pitch with stripes and lines
    m.fan(outer, 0.15, hex('#E4E1D8'));
    m.fan(sp.s === 'four' ? [[-a, -b], [a, -b], [a, b], [-a, b]] : superPts(a, b, sp.n, 48), 0.3, tk ? hex(sp.track) : hex('#3F8A43'));
    if (tk) m.fan([[-39, -58], [39, -58], [39, 58], [-39, 58]], 0.4, hex('#3F8A43'));
    const g1 = hex('#4C9A4A'), g2 = hex('#58A955'), wl = hex('#F4F4F4');
    for (let i = 0; i < 12; i++) { const y0 = -52.5 + i * 105 / 12, y1 = y0 + 105 / 12; m.quad([-34, y0, 0.5], [34, y0, 0.5], [34, y1, 0.5], [-34, y1, 0.5], i % 2 ? g1 : g2, [0, 0, 1]); }
    const ln = (x0, y0, x1, y1) => m.quad([x0, y0, 0.6], [x1, y0, 0.6], [x1, y1, 0.6], [x0, y1, 0.6], wl, [0, 0, 1]);
    ln(-34, -52.5, 34, -51.7); ln(-34, 51.7, 34, 52.5); ln(-34, -52.5, -33.2, 52.5); ln(33.2, -52.5, 34, 52.5); ln(-34, -0.4, 34, 0.4);
    for (const sg of [-1, 1]) { ln(-20, sg * 36, 20, sg * 36 + 0.8 * sg); ln(-20, sg * 52.5, -19.2, sg * 36); ln(19.2, sg * 52.5, 20, sg * 36); }
    for (let i = 0; i < 24; i++) {
      const t0 = i / 24 * 2 * Math.PI, t1 = (i + 1) / 24 * 2 * Math.PI, r0 = 9.15, r1 = 9.95;
      m.quad([r0 * Math.cos(t0), r0 * Math.sin(t0), 0.6], [r1 * Math.cos(t0), r1 * Math.sin(t0), 0.6], [r1 * Math.cos(t1), r1 * Math.sin(t1), 0.6], [r0 * Math.cos(t1), r0 * Math.sin(t1), 0.6], wl, [0, 0, 1]);
    }
    // extras
    const X = sp.x, oa = a + d0, ob = b + d0;
    if (X.includes('arch')) { // Wembley: arch along the west stand, leaning in
      const L = ob + 22, Ha = H0 * 2.7, x0 = -(a + d0 * 0.55), K = 28, pts = [];
      for (let i = 0; i <= K; i++) { const f = i / K, y = -L + 2 * L * f, z = Ha * Math.sin(Math.PI * f); pts.push([x0 + z * 0.22, y, z]); }
      for (let i = 0; i < K; i++) m.beam(pts[i], pts[i + 1], 6, hex('#F7F7F7'));
    }
    if (X.includes('pylons')) for (const sx of [-1, 1]) for (const fy of [-0.85, -0.3, 0.3, 0.85]) m.box(sx * (oa + 4), fy * ob, 0, 3.5, 3.5, H0 * 1.8, hex('#FDE100'));
    if (X.includes('masts')) for (const p of superPts(a + d0 + 3, b + d0 + 3, sp.n, 12)) m.box(p[0], p[1], 0, 1.8, 1.8, H0 * 1.6, hex('#E3E5E7'));
    if (X.includes('cornertowers')) for (const sx of [-1, 1]) for (const sy of [-1, 1]) m.box(sx * (a + d0 * 0.75), sy * (b + d0 * 0.75), 0, 4, 4, H0 * 1.9, hex('#D5D7DA'));
    if (X.includes('towers')) { // San Siro: corner towers and red roof girders
      for (const sx of [-1, 1]) for (const sy of [-1, 1]) m.cyl(sx * (oa - 2), sy * (ob - 2), 9, 0, H0 * 1.3, hex('#9A9A96'), 12);
      for (const p of superPts(oa + 5, ob + 5, sp.n, 11)) m.cyl(p[0], p[1], 4.2, 0, H0 * 0.9, hex('#A8A8A2'), 8);
      const zr = H0 + 9, red = hex('#C8102E');
      for (const sx of [-1, 1]) m.box(sx * (oa - 2), 0, zr - 3, 4, (ob - 2) * 2, zr, red);
      for (const sy of [-1, 1]) m.box(0, sy * (ob - 2), zr - 3, (oa - 2) * 2, 4, zr, red);
    }
    if (X.includes('spire')) m.box(0, 0, H0 + 4, 3, 3, H0 * 2.4, hex('#E8E8E8'));
    if (X.includes('cube')) { m.box(0, 0, H0 * 0.95, 16, 16, H0 * 1.3, hex('#2B2F33')); for (const c of [[-8, -8], [8, -8], [8, 8], [-8, 8]]) m.beam([c[0], c[1], H0 * 1.3], [c[0] * (a / 8) * 0.9, c[1] * (b / 8) * 0.9, H0 + 6], 0.7, hex('#BDBDBD')); }
    if (X.includes('tower')) m.box(0, -(ob + 6), 0, 8, 8, H0 * 2.4, shade(fac, 0.85));
    if (X.includes('stays')) for (const sx of [-1, 1]) { m.box(sx * (oa + 5), 0, 0, 3, 3, H0 * 2.3, hex('#E2E2E2')); m.beam([sx * (oa + 5), 0, H0 * 2.25], [sx * (a + d0 * 0.3), b * 0.7, H0 + 6], 0.8, hex('#D0D0D0')); m.beam([sx * (oa + 5), 0, H0 * 2.25], [sx * (a + d0 * 0.3), -b * 0.7, H0 + 6], 0.8, hex('#D0D0D0')); }
    if (X.includes('rock')) { m.box(0, b + 16, 0, (a + d0) * 2, 18, H0 * 0.9, hex('#8C877D')); m.box(0, b + 30, 0, (a + d0) * 2.2, 14, H0 * 1.3, hex('#7E796F')); }
    return {mesh: m.out(), span: 2 * Math.max(a + d0 * 1.25 + 8, b + d0 * 1.25 + 8), bearing: sp.b};
  }

  function buildStudio() {
    const m = new Mesh(), g = hex('#C9CCD0'), dark = hex('#5B6770'), w = hex('#F2F2F2');
    m.fan([[-60, -45], [60, -45], [60, 45], [-60, 45]], 0.15, hex('#E4E1D8'));
    m.box(0, 0, 0, 80, 50, 14, g);
    m.box(-12, 0, 14, 40, 30, 22, dark);
    m.box(30, 0, 14, 4, 4, 24, w);
    for (let i = 0; i < 14; i++) { // satellite dish
      const t0 = i / 14 * 2 * Math.PI, t1 = (i + 1) / 14 * 2 * Math.PI, R = 9, c = [30, 0, 30];
      const pt = t => [c[0] + R * Math.cos(t) * 0.7, c[1] + R * Math.sin(t), c[2] + R * Math.cos(t) * 0.7];
      m.tri(c, pt(t0), pt(t1), w, [-0.7, 0, 0.7]);
    }
    m.box(-12, 14, 22, 3, 3, 26, hex('#E4572E'));
    return {mesh: m.out(), span: 120, bearing: 0};
  }

  // ---------- map pin, after the 📍 emoji: glossy red ball on a thin silver needle, leaning right. Tip at the origin. ----------
  const PIN_LEAN = 22 * Math.PI / 180, PIN_HEAD = 0.9, PIN_R = 0.26;
  function buildPin() {
    const P = [], C = [], N = [];
    const cl = Math.cos(PIN_LEAN), sl = Math.sin(PIN_LEAN);
    const rot = p => [p[0] * cl + p[2] * sl, p[1], -p[0] * sl + p[2] * cl]; // lean towards +x (east, screen right)
    const v = (p, n, c) => { p = rot(p); n = rot(n); P.push(p[0], p[1], p[2]); N.push(n[0], n[1], n[2]); C.push(c[0], c[1], c[2]); };
    const red = hex('#E2302B'), dark = hex('#9E1712'), silver = hex('#AEB5BB'), steel = hex('#4F575E');
    // needle: thin metal cone from the tip into the ball
    const k = 10, r0 = 0.05, z1 = PIN_HEAD;
    for (let i = 0; i < k; i++) {
      const a0 = i / k * 2 * Math.PI, a1 = (i + 1) / k * 2 * Math.PI, sp = r0 / z1;
      const mc = a => { const f = 0.5 + 0.5 * Math.cos(a - 2.4); return steel.map((x, i) => x + (silver[i] - x) * f); };
      v([0, 0, 0], [Math.cos((a0 + a1) / 2), Math.sin((a0 + a1) / 2), sp], mc((a0 + a1) / 2));
      v([r0 * Math.cos(a0), r0 * Math.sin(a0), z1], [Math.cos(a0), Math.sin(a0), sp], mc(a0));
      v([r0 * Math.cos(a1), r0 * Math.sin(a1), z1], [Math.cos(a1), Math.sin(a1), sp], mc(a1));
    }
    // ball: deep red underneath, bright red body, white gloss spot upper left as seen from the usual camera (looking north, tilted)
    const R = PIN_R, cz = PIN_HEAD, lat = 14, lon = 24;
    const L = (() => { const l = [-0.55, -0.55, 0.65], m = Math.hypot(...l); return l.map(x => x / m); })();
    const pt = (i, j) => { const th = i / lat * Math.PI, ph = j / lon * 2 * Math.PI; const n = [Math.sin(th) * Math.cos(ph), Math.sin(th) * Math.sin(ph), Math.cos(th)]; return {p: [n[0] * R, n[1] * R, cz + n[2] * R], n}; };
    const col = n => {
      const d = (n[2] + 1) / 2, base = dark.map((x, i) => x + (red[i] - x) * Math.min(1, d * 1.6));
      const g = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]) ** 18;
      return base.map(x => x + (1 - x) * g * 0.95);
    };
    for (let i = 0; i < lat; i++) for (let j = 0; j < lon; j++) {
      const a = pt(i, j), b = pt(i + 1, j), c = pt(i + 1, j + 1), d = pt(i, j + 1);
      [[a, b, c], [a, c, d]].forEach(t => t.forEach(q => v(q.p, q.n, col(q.n))));
    }
    return {mesh: {attributes: {positions: {value: new Float32Array(P), size: 3}, colors: {value: new Float32Array(C), size: 3}, normals: {value: new Float32Array(N), size: 3}}},
      head: {x: PIN_HEAD * sl, z: PIN_HEAD * cl, r: PIN_R}};
  }

  const nk = k => String(k).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[’']/g, '').toLowerCase().trim();
  const byKey = {};
  Object.keys(S).forEach(k => { byKey[nk(k)] = S[k]; });
  const cache = {};
  window.RM_STADIUM = {
    specs: S,
    pin: () => cache.__pin || (cache.__pin = buildPin()),
    has: name => !!byKey[nk(name)],
    key: name => byKey[nk(name)] ? nk(name) : 'generic',
    get(key) {
      key = key === 'studio' || key === 'generic' ? key : nk(key);
      if (!cache[key]) cache[key] = key === 'studio' ? buildStudio() : build(key === 'generic' ? null : byKey[key]);
      return cache[key];
    }
  };
})();
