"""Tegner baggrunden med grillmærker, src/styles/grillmaerker.svg. Fliserne passer sammen på alle sider."""
import math, random
from pathlib import Path

random.seed(11)
AFSTAND, STRIBER, H, SKUB = 104, 12, 1040, 6   # efter H px er en stribe rykket SKUB pladser til venstre
W, TYK, TRIN = AFSTAND * STRIBER, 34, 52
haeld = -SKUB * AFSTAND / H

def maerke(x0, y0, laengde):
    n = max(4, round(laengde / TRIN)); v = h = 0; venstre, hoejre = [], []
    for i in range(n + 1):
        y = y0 + laengde * i / n
        t = min(i, n - i) / n * laengde / TYK               # smallere i enderne
        b = TYK / 2 * min(1, 0.45 + 0.4 * t)
        v, h = 0.5 * v + random.uniform(-2.6, 2.6), 0.5 * h + random.uniform(-2.6, 2.6)
        midt = x0 + haeld * y
        venstre.append((midt - b + v, y)); hoejre.append((midt + b + h, y))
    p = venstre + hoejre[::-1]
    m = [((a[0] + b[0]) / 2, (a[1] + b[1]) / 2) for a, b in zip(p, p[1:] + p[:1])]
    d = f'M{m[-1][0]:.0f} {m[-1][1]:.0f}' + ''.join(f'Q{a[0]:.0f} {a[1]:.0f} {b[0]:.0f} {b[1]:.0f}' for a, b in zip(p, m)) + 'z'
    return d, min(a[0] for a in p), max(a[0] for a in p), y0, y0 + laengde

start = [random.randint(0, H) for _ in range(SKUB)]
ud = []
for i in range(STRIBER):
    s, deling = start[i % SKUB], random.uniform(0.35, 0.65)
    hul1, hul2 = random.randint(50, 110), random.randint(50, 110)
    a = H * deling
    for y, l in ((s, a - hul1), (s + a, H - a - hul2)):
        d, x1, x2, y1, y2 = maerke(i * AFSTAND, y, l)
        for fx in range(-3, 4):
            for fy in range(-3, 3):
                if x2 + fx * W > 0 and x1 + fx * W < W and y2 + fy * H > 0 and y1 + fy * H < H:
                    ud.append(f'<path transform="translate({fx * W} {fy * H})" d="{d}"/>')
fil = Path(__file__).parent.parent / 'src/styles/grillmaerker.svg'
fil.write_text(f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}"><g fill="#4a4541" fill-opacity=".075">{"".join(ud)}</g></svg>\n')
print(fil.stat().st_size, 'bytes')
