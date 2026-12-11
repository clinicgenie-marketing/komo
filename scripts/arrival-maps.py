"""Draws each outlet's arrival map (the "Getting here" section of the outlet
pages) from OpenStreetMap street data, in the manner of KOMO's supplied
street maps: cream streets with a fine green edge, sage buildings, street
names along the streets, the K marker on the outlet.

Street data: (c) OpenStreetMap contributors, Open Database Licence. The
page credits it beside the map (src/sections/ArrivalJourney.tsx).

To draw the maps again:

  1. Download each neighbourhood (public data, no account):
       curl -o orchard.osm "https://api.openstreetmap.org/api/0.6/map?bbox=103.8262,1.3015,103.8350,1.3078"
       curl -o holland.osm "https://api.openstreetmap.org/api/0.6/map?bbox=103.7905,1.3080,103.7990,1.3145"
  2. python3 scripts/arrival-maps.py <the folder holding the two files>
     It writes public/images/location/<outlet>/komo-<outlet>-arrival-map.svg
     and prints, in the picture's own pixels, the marker's tip and each
     transport point named in OUTLETS: these go in src/content/outletPages.ts
     (arrival.destination and each route's markers).
  3. Save each SVG as a PNG of the same name and size (1600 x 1600) from a
     browser that has the site's fonts (Manrope), then run `pnpm media`.

The transport points are OpenStreetMap's own positions for the exit, the
stop, the taxi point and the car park entrance each outlet's directions
name (the node or way is noted beside each).
"""
import sys, os, math
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def load(path):
    root = ET.parse(path).getroot()
    nodes, ways, rels = {}, {}, {}
    for el in root:
        tags = {t.get('k'): t.get('v') for t in el.findall('tag')}
        if el.tag == 'node':
            nodes[el.get('id')] = (float(el.get('lat')), float(el.get('lon')), tags)
        elif el.tag == 'way':
            ways[el.get('id')] = ([n.get('ref') for n in el.findall('nd')], tags)
        elif el.tag == 'relation':
            rels[el.get('id')] = ([(m.get('type'), m.get('ref'), m.get('role')) for m in el.findall('member')], tags)
    return nodes, ways, rels

SIZE = 1600
# The approved palette (instructions/brand/KOMO_COLOUR_STYLE_GUIDE.md).
GREEN, CREAM, IVORY, SAGE, OLIVE = '#273F31', '#FEFDF9', '#FDF8EE', '#D5DCC9', '#7A8477'

OUTLETS = {
    'orchard': dict(
        osm='orchard.osm', centre=(1.30492, 103.83072), span=400, turn=-29.5,
        building='447213139', pin=(1.30470, 103.83100), name=['LANDMARK', 'ORCHARD'],
        labels=[
            ('Orchard Road', (1.30545, 103.83120), 0),
            ('Orchard Boulevard', (1.30395, 103.83085), 0),
            ('Angullia Park', (1.30478, 103.83015), 0),
            ('Paterson Road', (1.30440, 103.83150), 0),
            ('Scotts Road', (1.30575, 103.83215), 0),
        ],
        places=[('ION ORCHARD', (1.30410, 103.83183))],
        service=['481971062'],
        points=dict(
            mrt=(1.3041913, 103.8305601),      # Orchard MRT, Exit 11 (node 9182218000)
            bus=(1.3058350, 103.8304631),      # Royal Thai Embassy, 09179 (node 410468389)
            taxi=(1.3051567, 103.8304338),     # taxi stand F49, Angullia Park (node 3800199469)
            car=(1.3048744, 103.8306129),      # the car park ramp off Angullia Park (node 4748443070)
        ),
    ),
    'holland-village': dict(
        osm='holland.osm', centre=(1.31150, 103.79462), span=470, turn=0,
        building='1226724186', pin=(1.31085, 103.79445), name=['ONE HOLLAND', 'VILLAGE'],
        labels=[
            ('Holland Road', (1.31215, 103.79560), 0),
            ('Holland Village Way', (1.31020, 103.79405), 0),
            ('Lorong Mambong', (1.31150, 103.79480), 0),
            ('Lorong Liput', (1.31040, 103.79480), 0),
            ('Holland Avenue', (1.31060, 103.79590), 0),
            ('Holland Drive', (1.31010, 103.79290), 0),
        ],
        places=[],
        service=['1229579119', '1115524521', '1346093887'],
        points=dict(
            mrt=(1.3111151, 103.7957756),      # Holland Village MRT, Exit B (node 2402426989)
            bus=(1.3122060, 103.7944890),      # Holland Village, 11261 (node 410464817)
            bus2=(1.3126090, 103.7944820),     # Opp Holland Village, 11269 (node 410464821)
            taxi=(1.3109810, 103.7938821),     # the lay-by on Holland Village Way (way 1229579119)
            car=(1.3119049, 103.7936397),      # the basement car park's entrance (node 10202109552)
        ),
    ),
}

def main(key, data):
    cfg = OUTLETS[key]
    nodes, ways, rels = load(os.path.join(data, cfg['osm']))
    lat0, lon0 = cfg['centre']
    scale = SIZE / cfg['span']
    mx, my = 111320 * math.cos(math.radians(lat0)), 110574
    a = math.radians(cfg['turn']); ca, sa = math.cos(a), math.sin(a)
    def xy(lat, lon):
        dx, dy = (lon - lon0) * mx * scale, -(lat - lat0) * my * scale
        return (dx * ca - dy * sa + SIZE / 2, dx * sa + dy * ca + SIZE / 2)
    def pts(refs): return [xy(*nodes[r][:2]) for r in refs if r in nodes]
    def d(p, close=False): return 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in p) + ('Z' if close else '')
    def near(p, m=260): return any(-m < x < SIZE + m and -m < y < SIZE + m for x, y in p)

    out = [f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SIZE} {SIZE}" width="{SIZE}" height="{SIZE}">',
           f'<rect width="{SIZE}" height="{SIZE}" fill="{IVORY}"/>']

    # Buildings.
    blds, own = [], None
    for wid, (refs, t) in ways.items():
        if 'building' in t and t.get('building') not in ('roof',) and t.get('location') != 'underground':
            p = pts(refs)
            if not near(p): continue
            if wid == cfg['building']: own = p
            else: blds.append(d(p, True))
    for rid, (mem, t) in rels.items():
        if 'building' in t:
            for kind, ref, role in mem:
                if kind == 'way' and role == 'outer' and ref in ways:
                    p = pts(ways[ref][0])
                    if near(p): blds.append(d(p, True))
    out.append(f'<path d="{"".join(blds)}" fill="{SAGE}" fill-opacity=".5" stroke="{SAGE}" stroke-opacity=".5" stroke-width="5" stroke-linejoin="round"/>')
    out.append(f'<path d="{"".join(blds)}" fill="none" stroke="{OLIVE}" stroke-opacity=".3" stroke-width="1.2" stroke-linejoin="round"/>')

    # Streets: every edge first, then every surface, so they join.
    DEFAULT = {'primary': 14, 'secondary': 12, 'tertiary': 9, 'residential': 7.5, 'unclassified': 7.5,
               'living_street': 6, 'primary_link': 6, 'secondary_link': 6, 'tertiary_link': 6, 'service': 6}
    roads = []
    for wid, (refs, t) in ways.items():
        h = t.get('highway')
        if h not in DEFAULT or t.get('tunnel') in ('yes',) or t.get('layer', '0').startswith('-'): continue
        if h == 'service' and not t.get('name') and wid not in cfg['service']: continue
        if t.get('access') in ('no', 'private'): continue
        p = pts(refs)
        if not near(p): continue
        lanes = t.get('lanes')
        m = max(int(lanes) * 3.3 + 1.5, DEFAULT[h] if h != 'service' else 0) if lanes and lanes.isdigit() else DEFAULT[h]
        w = max(m * scale * 1.12, 38 if (t.get('name') and h != 'service') else 34 if t.get('name') else 20)
        roads.append((w, p, t.get('name'), wid, refs))
    by = {}
    for w, p, *_ in roads: by.setdefault(round(w), []).append(d(p))
    out.append(f'<g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="{GREEN}" opacity=".82">')
    for w, ds in sorted(by.items()): out.append(f'<path stroke-width="{w + 4.2}" d="{"".join(ds)}"/>')
    out.append(f'</g><g fill="none" stroke-linecap="round" stroke-linejoin="round" stroke="{CREAM}">')
    for w, ds in sorted(by.items()): out.append(f'<path stroke-width="{w}" d="{"".join(ds)}"/>')
    out.append('</g>')

    # The outlet's own building, over the streets' edges.
    if own:
        out.append(f'<path d="{d(own, True)}" fill="{SAGE}" stroke="{OLIVE}" stroke-opacity=".75" stroke-width="2" stroke-linejoin="round"/>')

    # Street names, along the street nearest each hint.
    FS = 34
    def chain(name):
        segs = [(refs, p) for w, p, n, wid, refs in roads if n == name]
        return segs
    def dist2(a, b): return (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2
    defs, texts = [], []
    for i, (text, hint, shift) in enumerate(cfg['labels']):
        hx = xy(*hint)
        segs = chain(text)
        if not segs: print('no street', text); continue
        # the way nearest the hint, grown through ways that share its ends
        best = min(segs, key=lambda s: min(dist2(q, hx) for q in s[1]))
        refs, line = list(best[0]), list(best[1])
        grown = True
        used = {id(best)}
        while grown:
            grown = False
            for s in segs:
                if id(s) in used: continue
                r, p = s
                if r[0] == refs[-1]: refs += r[1:]; line += p[1:]
                elif r[-1] == refs[0]: refs = r[:-1] + refs; line = p[:-1] + line
                elif r[-1] == refs[-1]: refs += r[-2::-1]; line += p[-2::-1]
                elif r[0] == refs[0]: refs = r[:0:-1] + refs; line = p[:0:-1] + line
                else: continue
                used.add(id(s)); grown = True
        # the stretch about the hint, as long as the words
        cum = [0]
        for a, b in zip(line, line[1:]): cum.append(cum[-1] + math.dist(a, b))
        # nearest point on the line
        bi, bt, bd = 0, 0, 1e18
        for k, (a, b) in enumerate(zip(line, line[1:])):
            L = max(math.dist(a, b), 1e-6)
            tt = max(0, min(1, ((hx[0] - a[0]) * (b[0] - a[0]) + (hx[1] - a[1]) * (b[1] - a[1])) / L / L))
            q = (a[0] + (b[0] - a[0]) * tt, a[1] + (b[1] - a[1]) * tt)
            if dist2(q, hx) < bd: bi, bt, bd = k, tt, dist2(q, hx)
        mid = cum[bi] + bt * (cum[bi + 1] - cum[bi])
        half = (len(text) * FS * 0.62 + 60) / 2
        def at(s):
            s = max(0, min(cum[-1], s))
            for k in range(len(line) - 1):
                if cum[k + 1] >= s:
                    L = max(cum[k + 1] - cum[k], 1e-6); u = (s - cum[k]) / L
                    return (line[k][0] + (line[k + 1][0] - line[k][0]) * u, line[k][1] + (line[k + 1][1] - line[k][1]) * u)
            return line[-1]
        n = 9
        stretch = [at(mid - half + 2 * half * k / (n - 1)) for k in range(n)]
        if stretch[-1][0] < stretch[0][0]: stretch.reverse()
        if shift:
            moved = []
            for k, q in enumerate(stretch):
                a, b = stretch[max(0, k - 1)], stretch[min(n - 1, k + 1)]
                L = max(math.dist(a, b), 1e-6)
                moved.append((q[0] - (b[1] - a[1]) / L * shift, q[1] + (b[0] - a[0]) / L * shift))
            stretch = moved
        # a smooth line through the stretch (Catmull-Rom as cubics)
        path = f'M{stretch[0][0]:.1f} {stretch[0][1]:.1f}'
        for k in range(n - 1):
            p0, p1, p2, p3 = stretch[max(0, k - 1)], stretch[k], stretch[k + 1], stretch[min(n - 1, k + 2)]
            c1 = (p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6)
            c2 = (p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6)
            path += f'C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p2[0]:.1f} {p2[1]:.1f}'
        defs.append(f'<path id="s{i}" d="{path}"/>')
        texts.append(f'<text dy=".36em"><textPath href="#s{i}" startOffset="50%" text-anchor="middle">{text}</textPath></text>')
    out.append('<defs>' + ''.join(defs) + '</defs>')
    out.append(f'<g font-family="Manrope, sans-serif" font-weight="600" font-size="{FS}" letter-spacing=".5" fill="{GREEN}" stroke="{CREAM}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">' + ''.join(texts) + '</g>')

    # Places named on the supplied map.
    for text, where in cfg['places']:
        x, y = xy(*where)
        out.append(f'<text x="{x:.0f}" y="{y:.0f}" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="600" font-size="26" letter-spacing="3" fill="{GREEN}" fill-opacity=".8">{text}</text>')

    # The K marker, its tip on the outlet, and the building's name beneath.
    px, py = xy(*cfg['pin'])
    out.append(f'<g transform="translate({px:.1f} {py:.1f})">'
               f'<path fill="{GREEN}" d="M0 0C-9 -30 -64 -62 -64 -112A64 64 0 0 1 64 -112C64 -62 9 -30 0 0Z"/>'
               f'<text y="-84" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="500" font-size="84" fill="{CREAM}">K</text></g>')
    for k, line in enumerate(cfg['name']):
        out.append(f'<text x="{px:.0f}" y="{py + 66 + k * 43:.0f}" text-anchor="middle" font-family="Manrope, sans-serif" font-weight="600" font-size="31" letter-spacing="6" fill="{GREEN}">{line}</text>')
    out.append('</svg>')

    folder = os.path.join(ROOT, 'public', 'images', 'location', key)
    open(os.path.join(folder, f'komo-{key}-arrival-map.svg'), 'w').write('\n'.join(out) + '\n')
    print(key, 'destination', [round(v) for v in (px, py)],
          {k: [round(v) for v in xy(*p)] for k, p in cfg['points'].items()})


if len(sys.argv) != 2:
    sys.exit(__doc__)
for outlet in OUTLETS:
    main(outlet, sys.argv[1])
