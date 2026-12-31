# Ještě jednu řadu

Imerzivní divadelní hra pro deset herců. Lomnice, prosinec 1936.

**Aplikace pro herce: https://simecek.github.io/jeste-jednu/** (pozor, prozrazuje konec)

## Jak spustit hru naostro

Dvě cesty, stačí jedna:

1. **Odkazem (rychlejší).** Pošli hercům `https://simecek.github.io/jeste-jednu/?start=14:00`. Kdo ho otevře, má začátek nastavený na dnešních 14:00.
2. **Pro všechny najednou.** V souboru `start.json` přepiš `null` na čas, třeba `"start": "2027-01-02T14:00"`. Udělej to aspoň čtvrt hodiny předem, než se změna dostane do všech telefonů. Po hře tam vrať `null`.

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
