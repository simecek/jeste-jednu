# Ještě jednu řadu

Imerzivní divadelní hra pro deset herců. Lomnice, prosinec 1936.

**Aplikace pro herce: https://simecek.github.io/jeste-jednu/** (pozor, prozrazuje konec)

## Jak spustit hru naostro

Dvě cesty, stačí jedna:

1. **Pro všechny najednou (nejlepší).** V souboru `start.json` přepiš `start`, třeba `"2026-12-31T19:10:00+01:00"`, a do `zapsano` dej čas, kdy to měníš. Do minuty či dvou se to dostane do všech otevřených telefonů, i když už hra běží.
2. **Odkazem.** V aplikaci klepni na ⋯, nastav čas a dej „Kopírovat odkaz pro ostatní“. Platí ten začátek, který byl zadaný naposled.

Zkouška (⋯, „Začít za 10 vteřin“) běží jen v jednom telefonu a dvě minuty před ostrým začátkem sama skončí.

`minutBlok` je délka jednoho bloku v minutách. Když budou scény kratší, dej tam třeba 4.

## Jak upravit text

Scénář je v `scenar/hra.txt`, postavy v `scenar/postavy.txt`. Po úpravě:

    python3 nastroje/sestav.py   # zkontroluje text a vyrobí data.js
    python3 nastroje/pdf.py      # znovu vyrobí záložní PDF

## Co je kde

- `index.html`, `app.js`, `mapa.js`, `styl.css`: aplikace
- `kviz.html`, `kviz.js`: kvíz pro týmy po hře (otázky se upravují v `kviz.js`)
- `pdf/`: záložní PDF pro každou postavu, ve velikosti na telefon
- `obrazky/`: utkané obrázky do hry
- `pisma/`: Josefin Sans, licence OFL
