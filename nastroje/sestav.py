#!/usr/bin/env python3
"""Z textů ve složce scenar/ vyrobí data.js pro aplikaci a zkontroluje, že sedí."""
import json, re, sys, pathlib, datetime, zoneinfo
KOREN = pathlib.Path(__file__).resolve().parent.parent
MISTA = ['radnice','hospoda','náměstí','vrata','chodba','strojovna','ředitelna','tkalcovna']
KODY = 'VMRJHAZBEK'
# Kdo v bloku mění scénu uprostřed: postava -> [(scéna, od, do)] v minutách od začátku
VYJIMKY = {
  'J': {9: [('9A',40,43.5),('9B',43.5,45)], 10: [('10B',45,47),('10D',47,50)]},
  'H': {10: [('10A',45,47),('10D',47,50)]},
  'E': {10: [('10B',45,47),('10C',47,50)]},
}
chyby = []

postavy = {}
kod = None
for r in (KOREN/'scenar/postavy.txt').read_text('utf-8').splitlines():
    if not r.strip() or r.startswith('#'): continue
    m = re.match(r'\[(\w)\] ([^,]+), (.+)', r)
    if m:
        kod = m[1]; postavy[kod] = dict(jmeno=m[2], role=m[3], text=[], sebou='', ticho='', kratce='', hraje='')
    elif r.startswith('s sebou:'): postavy[kod]['sebou'] = r[8:].strip()
    elif r.startswith('krátce:'): postavy[kod]['kratce'] = r[7:].strip()
    elif r.startswith('hraje:'): postavy[kod]['hraje'] = r[6:].strip()
    elif r.startswith('ticho:'): postavy[kod]['ticho'] = r[6:].strip()
    else: postavy[kod]['text'].append(r)

sceny, s = {}, None
for c, r in enumerate((KOREN/'scenar/hra.txt').read_text('utf-8').splitlines(), 1):
    if not r.strip() or (r.startswith('#') and not r.startswith('## ')): continue
    if r.startswith('## '):
        i, misto, nazev, kdo = [x.strip() for x in r[3:].split('|')]
        kdo = kdo.split(',')
        if misto not in MISTA: chyby.append(f'řádek {c}: neznámé místo {misto}')
        s = sceny[i] = dict(id=i, blok=int(re.match(r'\d+', i)[0]), misto=misto, nazev=nazev, kdo=kdo, radky=[], cas='', cestou={})
        continue
    m = re.match(r'([A-Z]): (.+)', r)
    if m:
        if m[1] not in s['kdo']: chyby.append(f'řádek {c}: {m[1]} ve scéně {s["id"]} nehraje')
        s['radky'].append([m[1], m[2]])
    elif r.startswith('* '): s['radky'].append(['*', r[2:]])
    elif r.startswith('? '): s['cas'] = r[2:]
    elif r.startswith('> '):
        k, t = r[2:].split(': ', 1); s['cestou'][k] = t
    elif r == '@konec': s['radky'].append(['@konec', ''])
    elif r.startswith('@'):
        a, _, pokyn = r[1:].partition('|'); a, k = a.split()
        s['radky'].append(['@'+a, k] + ([pokyn.strip()] if pokyn else []))
    else: chyby.append(f'řádek {c}: nerozumím „{r[:40]}“')

for k, p in postavy.items():
    p['trasa'] = []
    for b in range(1, 11):
        if b in VYJIMKY.get(k, {}):
            kroky = VYJIMKY[k][b]
        else:
            moje = [x for x in sceny.values() if x['blok'] == b and k in x['kdo']]
            if len(moje) != 1: chyby.append(f'{p["jmeno"]}: v bloku {b} má {len(moje)} scén')
            kroky = [(x['id'], (b-1)*5, b*5) for x in moje]
        for i, od, do in kroky:
            if k not in sceny[i]['kdo']: chyby.append(f'{p["jmeno"]} není ve scéně {i}')
            p['trasa'].append([i, od, do])
for k, p in postavy.items():
    p['trasa'].append(['11A', 50, 60])
    if k not in sceny['11A']['kdo']: chyby.append(f'{p["jmeno"]} chybí v závěru')
for x in sceny.values():
    if x['blok'] == 10 and x['id'] != '10B' and ['@konec', ''] not in x['radky']: chyby.append(f'{x["id"]}: chybí @konec')
for b in range(1, 10):
    m = [x['misto'] for x in sceny.values() if x['blok'] == b]
    if len(m) != len(set(m)): chyby.append(f'blok {b}: dvě scény na jednom místě')
if set(postavy) != set(KODY): chyby.append('chybí některá postava')
for x in sceny.values():
    if x['blok'] < 9 and x['blok'] > 1 and (not x['cas'] or set(x['cestou']) != set(x['kdo'])):
        chyby.append(f'{x["id"]}: chybí věta na cestu nebo „zbývá čas“')

if chyby:
    print('CHYBY:'); [print(' -', x) for x in chyby]; sys.exit(1)
verze = datetime.datetime.now(zoneinfo.ZoneInfo('Europe/Prague')).strftime('%-d. %-m. %H:%M:%S')
data = dict(verze=verze, postavy=postavy, sceny=sceny)
(KOREN/'verze.json').write_text(json.dumps(dict(verze=verze)), 'utf-8')
(KOREN/'data.js').write_text('// Tenhle soubor se vyrábí sám: python3 nastroje/sestav.py\nwindow.HRA = '
    + json.dumps(data, ensure_ascii=False, indent=1) + ';\n', 'utf-8')
print('V pořádku.', len(sceny), 'scén, verze', verze)
for x in sceny.values() if '--slova' in sys.argv else []:
    print(x['id'], x['misto'], sum(len(re.sub(r'\([^)]*\)', '', t).split()) for a, t, *_ in x['radky'] if a in KODY), 'slov', end=' · ')
