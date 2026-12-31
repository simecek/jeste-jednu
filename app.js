'use strict';
const {postavy: P, sceny: S} = HRA, PORADI = 'RJVMHAZBEK'.split('');
const $ = s => document.querySelector(s), app = $('#app');
const esc = t => t.replace(/[&<>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[c]));
const bezHacku = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
const krestni = k => P[k].jmeno.split(' ')[0], slug = k => bezHacku(krestni(k));
// „Václav, hlídač (Pekari)“
const plne = k => esc(`${krestni(k)}, ${P[k].kratce}${P[k].hraje ? ` (${P[k].hraje})` : ''}`);
const uloz = (k, v) => { try { v == null ? localStorage.removeItem('rada.'+k) : localStorage.setItem('rada.'+k, JSON.stringify(v)); } catch {} };
const nacti = k => { try { return JSON.parse(localStorage.getItem('rada.'+k)); } catch { return null; } };

/* ---------- čas ---------- */
const KONEC = 60; // kdy se časovače samy zastaví, v minutách od začátku
let start = null, zdroj = '', blokMin = 5, rychlost = 1;
// "14:00" = dnes ve 14:00, jinak datum "2027-01-02T14:00"
function cti(t) {
  if (!t) return null;
  const m = String(t).trim().match(/^(\d{1,2})[:.](\d{2})$/);
  if (m) { const d = new Date(); d.setHours(+m[1], +m[2], 0, 0); return d.getTime(); }
  const d = new Date(t).getTime(); return isNaN(d) ? null : d;
}
let webStart = null, webKdy = 0;
// Platí ten začátek, který byl zadaný naposled: na webu, nebo v telefonu.
// Zkouška má přednost, ale dvě minuty před začátkem z webu sama skončí.
const bezi = (t, x) => (Date.now() - t)/60000*(x || 1)/blokMin*5 < KONEC;
const zkouskaPlati = z => bezi(z.t, z.x) && !(webStart && webStart > z.t && Date.now() > webStart - 120000 && bezi(webStart));
function prepocti() {
  const r = nacti('start');
  rychlost = 1; start = null; zdroj = '';
  if (r && r.zk && zkouskaPlati(r)) { start = r.t; rychlost = r.x || 1; zdroj = 'zkouška'; return; }
  const web = webStart && bezi(webStart) && !(r && r.stop === webStart), tel = r && r.t && !r.zk && bezi(r.t);
  if (web && !(tel && (r.kdy || 0) > webKdy)) { start = webStart; zdroj = 'web'; }
  else if (tel) { start = r.t; zdroj = 'telefon'; }
}
// minuty hry od začátku, přepočtené na pětiminutové bloky; null = nehraje se
const minuta = () => start == null ? null : (Date.now() - start)/60000*rychlost/blokMin*5;
const nazivo = () => { const m = minuta(); return m != null && m < KONEC; };
const mmss = min => { const s = Math.max(0, Math.ceil(min*60*blokMin/5 - 1e-6)); return Math.floor(s/60)+':'+String(s%60).padStart(2,'0'); };
const hod = t => new Date(t).toLocaleTimeString('cs', {hour:'numeric', minute:'2-digit'});
// Když je na webu novější verze, telefon si ji před začátkem hry sám načte
let overeno = null; // true = máme nejnovější, false = na webu je novější, null = nejde ověřit
async function novaVerze() {
  try {
    const { verze } = await (await fetch('verze.json?t='+Date.now(), {cache:'no-store'})).json(), m = minuta();
    overeno = verze === HRA.verze; tik();
    if (overeno || (m != null && m > -1 && m < KONEC) || $('#nastaveni').open) return;
    if (Date.now() - (nacti('obnova') || 0) < 45000) return;
    uloz('obnova', Date.now()); location.reload();
  } catch { overeno = null; tik(); }
}
const doZacatku = min => { const s = Math.max(0, Math.ceil(min*60*blokMin/5 - 1e-6)), d = n => String(n).padStart(2, '0'); return s >= 3600 ? Math.floor(s/3600)+':'+d(Math.floor(s/60)%60)+':'+d(s%60) : Math.floor(s/60)+':'+d(s%60); };
const odpocet = m => `<div class="odpocet"><p>Začínáme v ${hod(start)}</p><strong>${doZacatku(-m)}</strong><p>${overeno ? '✓ Máš nejnovější verzi ('+HRA.verze.slice(0, -3)+')' : overeno === false ? 'Načítám novější verzi, chvilku vydrž…' : 'Nejde ověřit verze, zkontroluj internet'}</p></div>`;
async function nactiWeb() {
  novaVerze();
  if (nacti('start') && !nazivo() && start) { prepocti(); if (start) kresli(); }
  try {
    const j = await (await fetch('start.json?t='+Date.now(), {cache:'no-store'})).json();
    const w = cti(j.start), b = +j.minutBlok || 5, vim = nacti('web') || {};
    if (vim.w !== w) uloz('web', {w, kdy: 'w' in vim ? Date.now() : 0});
    const k = Math.max(new Date(j.zapsano || 0).getTime() || 0, (nacti('web') || {}).kdy || 0);
    if (w !== webStart || b !== blokMin || k !== webKdy) { webStart = w; webKdy = k; blokMin = b; prepocti(); kresli(); }
  } catch {}
}

/* ---------- co je na obrazovce ---------- */
let kdo = null, krok = 0, sleduj = true, pohled = 'uvod';
const krokTed = k => { const m = minuta(), t = P[k].trasa; const i = t.findIndex(([, a, b]) => m < b); return m < 0 ? 0 : i < 0 ? t.length-1 : i; };
function radek(t) { return esc(t).replace(/\(([^)]*)\)/g, '<i>($1)</i>'); }

function text(s, ja) {
  let od = 0, konec = s.radky.length;
  s.radky.forEach(([a, k], i) => { if (k === ja && a === '@in') od = i; if (k === ja && a === '@out') konec = i; });
  const narazka = i => { const p = s.radky.slice(0, i).reverse().find(([a]) => a.length === 1 && a !== '*'); return p ? `Počkej, až ${plne(p[0])} řekne: „${esc(p[1].replace(/\([^)]*\)\s*/g, ''))}“` : ''; };
  const h = (r, i) => {
    const [a, t] = r;
    if (a === '@konec') return `<div class="vstup">Na hodinách 1:00: otoč se k dětem. Už nehraješ, jen vyprávíš, jak to bylo.</div>`;
    if (a === '*') return `<p class="pozn">${esc(t)}</p>`;
    if (a === '@in') return t === ja ? `<div class="vstup">Teď přicházíš ty. ${r[2] ? esc(r[2]) : narazka(i)}</div>` : `<p class="pozn">→ Přichází ${plne(t)}</p>`;
    if (a === '@out') return t === ja ? '' : `<p class="pozn">← Odchází ${plne(t)}</p>`;
    return `<p class="r ${a === ja ? 'ja' : ''}"><b>${plne(a)}</b>${radek(t)}</p>`;
  };
  const cast = (a, b) => s.radky.slice(a, b).map((r, i) => h(r, a+i)).join('');
  if (!ja) return cast(0, s.radky.length);
  return (od ? `<details class="predtim"><summary>Co se tu dělo, než přijdeš</summary>${cast(0, od)}</details>` : '') + cast(od, konec)
    + (konec < s.radky.length ? `<div class="vstup">Teď odcházíš ty</div>` : '');
}
function scena(k, i, tisk) {
  const t = P[k].trasa, [id, od, doo] = t[i], s = S[id], d = t[i+1], dal = d && S[d[0]];
  const vsichni = s.kdo.length > 9, spolu = vsichni ? 'všichni' : s.kdo.filter(x => x !== k).map(plne).join('; ');
  const posl = !d, stejne = dal && dal.misto === s.misto;
  return `<section class="scena"><h2>${esc(s.nazev)}</h2><p class="s">${id} · ${KDE[s.misto]} · ${spolu ? 'spolu: '+spolu : 'jsi tu s dětmi'}</p>
    ${mapa(s.misto)}
    ${text(s, k)}
    ${s.cas ? `<div class="box"><h3>Zbývá čas?</h3><p>${esc(s.cas)}</p></div>` : ''}
    ${s.cestou[k] ? `<div class="box cesta"><h3>${stejne ? 'Pak řekni dětem' : 'Cestou řekni dětem'}</h3><p>${esc(s.cestou[k])}</p></div>` : ''}
    <div class="dal"><h3>${posl ? 'Konec hry' : stejne ? 'Zůstaň tady' : 'Potom jdi '+NAZVY[dal.misto]}</h3>
    <p>${posl ? 'Pokloňte se. Potom Vilém ukáže týmům <a href="#kviz">kvíz</a>.' : (stejne ? '' : pres(s.misto, dal.misto).map(m => KDE[m]).join(' → ')+'<br>')+`Další scéna: „${esc(dal.nazev)}“. ${dal.kdo.length > 9 ? 'Hrají v ní všichni. Začne, až tam budou všechny děti.' : dal.kdo.length > 1 ? 'Hrají v ní '+dal.kdo.map(plne).join('; ')+'.' : 'Budeš tu s dětmi.'}`}</p>
    ${posl || tisk ? '' : `<button class="hl" data-krok="${i+1}">Další scéna</button>`}</div></section>`;
}
function kartaPostavy(k) {
  const p = P[k], obr = k === 'A' ? 'ruka' : k === 'V' ? 'vrata' : '';
  return `<h2>${esc(p.jmeno)}</h2><p style="color:var(--tise);margin:0 0 8px">${esc(p.role)}${p.hraje ? ', hraje '+esc(p.hraje) : ''}</p>${p.text.map(t => `<p>${esc(t)}</p>`).join('')}
    <div class="box"><h3>Vezmi si s sebou</h3><p>${esc(p.sebou[0].toUpperCase()+p.sebou.slice(1))}.</p></div>
    <div class="box"><h3>Když nevíš, co říct</h3><p>„${esc(p.ticho)}“</p></div>
    ${obr ? `<figure><img src="obrazky/${obr}.png" alt="${obr === 'ruka' ? 'Utkaná ruka s pavím perem, z rukávu visí knoflík' : 'Utkaná dívka v ohni za vraty, venku mladík, který se drží mříže'}"><figcaption>Tvůj obrázek. Můžeš ho ukazovat rovnou z telefonu, nebo si ho obkresli na papír.</figcaption></figure>` : ''}`;
}
const PRAVIDLA = `<h3>Jak se hraje</h3><ol style="padding-left:22px;margin:0">
  <li>Růžově je tvůj text. Čti ho klidně z telefonu, nikdo se neučí nazpaměť.</li>
  <li>Nemusí to být slovo od slova. Kurzíva a závorky se nečtou.</li>
  <li>Když scéna skončí, prostě jdi. Děti si vyberou, za kým půjdou.</li>
  <li>Další scéna začíná, až jste na místě oba a doběhne čas. Do té doby si povídej s dětmi.</li>
  <li>Partner nepřišel? Chvíli počkej, řekni dětem větu na cestu a pokračuj na další místo.</li>
  <li>Děti ti skočí do řeči? Odpověz jim a pokračuj.</li>
  <li>Hodiny nahoře ukazují všem hercům totéž. V posledních deseti minutách se jimi řiď, i když není všechno dořečeno.</li>
  <li>Oheň, tma i zamčená vrata jsou jen jako. Nikdo neběhá a dveře zůstávají otevřené.</li></ol>`;

function kresli() {
  document.body.classList.remove('spech'); $('#presun').hidden = true; tik.presun = '';
  if (pohled === 'uvod') {
    app.innerHTML = `<div class="uvod"><div><div><h1>Ještě jednu řadu</h1><p>Lomnice, prosinec 1936</p></div><img src="obrazky/stehy.png" alt="Tři červené stehy"></div></div>
      <main><div id="odpocet"></div><div class="stav" id="stav"></div><h2>Kdo jsi?</h2><div class="vyber">${PORADI.map(k => `<button data-kdo="${k}"><b>${krestni(k)}</b><span>${esc(P[k].kratce)}${P[k].hraje ? `<br>hraje ${esc(P[k].hraje)}` : ''}</span></button>`).join('')}</div>
      <h2>Pro organizátora</h2><div class="rada"><button data-jdi="hra">Celá hra</button><button data-jdi="rozpis">Kdo je kde</button><button data-jdi="obrazky">Obrázky</button><button data-jdi="kviz">Kvíz pro týmy</button><button data-nast>Začátek hry</button></div>
      <p style="color:var(--tise)">Pozor, prozrazuje konec.<br>Verze ${HRA.verze.slice(0, -3)}</p></main>`;
  } else if (pohled === 'hra') {
    app.innerHTML = listaOrg('Celá hra') + `<main>${Object.values(S).map(s => `<section class="scena" id="s${s.id}"><h2>${esc(s.nazev)}</h2><p class="s">${s.id} · ${KDE[s.misto]} · ${s.kdo.map(plne).join('; ')}</p>${text(s)}
      ${s.cas ? `<div class="box"><h3>Zbývá čas?</h3><p>${esc(s.cas)}</p></div>` : ''}${Object.keys(s.cestou).length ? `<div class="box cesta"><h3>Cestou</h3>${Object.entries(s.cestou).map(([k, t]) => `<p><b>${plne(k)}:</b> ${esc(t)}</p>`).join('')}</div>` : ''}</section>`).join('')}</main>`;
  } else if (pohled === 'rozpis') {
    const M = ['radnice','hospoda','náměstí','vrata','chodba','strojovna','ředitelna','tkalcovna'];
    app.innerHTML = listaOrg('Kdo je kde') + `<main style="max-width:1100px"><div class="rozpis"><table><tr><th>Blok</th>${M.map(m => `<th>${KDE[m]}</th>`).join('')}</tr>${[...Array(11)].map((_, b) => `<tr><th>${b < 10 ? b+1+'.' : 'Závěr'}</th>${M.map(m => `<td>${Object.values(S).filter(s => s.blok === b+1 && s.misto === m).map(s => `<b>${s.id}</b> ${s.kdo.length > 9 ? 'všichni' : s.kdo.length > 8 ? 'všichni kromě Anny' : s.kdo.map(krestni).join(', ')}`).join('<br>')}</td>`).join('')}</tr>`).join('')}</table></div></main>`;
  } else if (pohled === 'kviz') {
    app.innerHTML = listaOrg('Kvíz pro týmy') + `<main><p>Po hře ukaž týmům tenhle kód. Stačí jeden telefon na tým. Body jim aplikace spočítá sama a ty se jen zeptáš, kolik mají.</p>
      <figure style="text-align:center"><img src="obrazky/kviz-qr.svg" alt="QR kód s odkazem na kvíz" style="max-width:320px;margin:auto"><figcaption>simecek.github.io/jeste-jednu/kviz.html</figcaption></figure>
      <h2>Otázky a odpovědi</h2><p>Kdo nemá telefon, tomu je přečti.</p>${KVIZ.map((k, i) => `<div class="box"><h3>${i+1}. ${esc(k.q)}</h3>${k.o.map((o, j) => `<p>${j === k.dobre ? `<b>${'abcd'[j]}) ${esc(o)} ✓</b>` : `${'abcd'[j]}) ${esc(o)}`}</p>`).join('')}${k.proc ? `<p style="margin-top:6px">${esc(k.proc)}</p>` : ''}${k.spor ? `<h3 style="margin-top:14px">Když se budou hádat</h3>${k.spor.map(([a, b]) => `<p style="margin-top:8px"><b>${esc(a)}</b><br>${esc(b)}</p>`).join('')}` : ''}</div>`).join('')}
      <div class="box"><h3>Když mají dva týmy stejně</h3><p>Zeptej se: „${esc(TIP.q)}“ Je jich <b>${TIP.dobre.toLocaleString('cs-CZ')}</b> (každá scéna se počítá jednou). Vyhrává nejbližší tip.</p></div>
      <div class="box"><h3>Na závěr: Kdo to mohl zastavit?</h3>${KDO.map(([a, b]) => `<p><b>${a}:</b> ${b}</p>`).join('')}</div></main>`;
  } else if (pohled === 'obrazky') {
    app.innerHTML = listaOrg('Obrázky') + `<main><p>Klidně je ukazujte z telefonu, nebo si je obkreslete.</p>${[['ruka','Ruka s pavím perem. Má ho Anna, předá ho Emanuelovi.'],['vrata','Vrata a oheň. Má ho Vilém pod košilí nebo v kapse.'],['stehy','Tři červené stehy, poslední s očkem. Má je Růžena na látce, Zdenka na ústřižku a Albína v knize.']].map(([o, t]) => `<figure><img src="obrazky/${o}.png" alt=""><figcaption>${t}</figcaption></figure>`).join('')}</main>`;
  } else {
    if (nazivo() && sleduj) krok = krokTed(kdo);
    const t = P[kdo].trasa, s = S[t[krok][0]];
    app.innerHTML = `<div class="lista"><div><button data-jdi="uvod" aria-label="Zpět na výběr postav">‹</button><div class="kde">${krestni(kdo)}<b>${KDE[s.misto]}</b></div><div class="cas" id="cas"></div><button data-nast aria-label="Nastavení">⋯</button></div><div class="pruh"><i id="pruh"></i></div></div>
      <main><div id="odpocet"></div><div class="kroky">${t.map(([id], i) => `<button data-krok="${i}" class="${i === krok ? 'on' : ''}" aria-label="Scéna ${id}">${id}</button>`).join('')}</div>
      ${krok === 0 ? `<details class="box" ${nazivo() && minuta() > 0 ? '' : 'open'}><summary style="cursor:pointer"><b>Kdo jsi a jak se hraje</b></summary>${kartaPostavy(kdo)}${PRAVIDLA}<p><a href="pdf/${slug(kdo)}.pdf">Stáhni si záložní PDF</a>, kdyby aplikace nefungovala.</p></details>` : ''}
      ${scena(kdo, krok)}</main><button class="hl zpet" id="zpet" data-ted hidden>Zpět na scénu, která běží</button>`;
    const on = $('.kroky .on'); if (on) on.parentNode.scrollLeft = on.offsetLeft - 120;
  }
  tik();
}
const listaOrg = t => `<div class="lista"><div><button data-jdi="uvod" aria-label="Zpět">‹</button><div class="kde"><b>${t}</b></div><span></span><button data-nast aria-label="Nastavení">⋯</button></div></div>`;

/* ---------- každou chvíli ---------- */
function tik() {
  if (zdroj === 'zkouška') { const z = nacti('start'); if (z && z.zk && !zkouskaPlati(z)) { prepocti(); sleduj = true; delete $('#presun').dataset.zavreno; kresli(); return; } }
  const m = minuta(), st = $('#stav'), od = $('#odpocet');
  if (od) od.innerHTML = m != null && m < 0 ? odpocet(m) : '';
  if (st) st.innerHTML = m == null || m >= KONEC ? 'Nehraje se naostro. Vyber si postavu a v klidu si projdi svoje scény.'
    : m < 0 ? 'Vyber si postavu a nech aplikaci otevřenou. V čas začátku se rozběhne sama.' : `<b>Hraje se.</b> Běží ${m < 50 ? Math.floor(m/5)+1+'. blok' : 'závěr na radnici'}. Vyber si postavu a aplikace tě pustí rovnou do scény.`;
  if (pohled !== 'postava') return;
  const cas = $('#cas'), pr = $('#pruh'), t = P[kdo].trasa, box = $('#presun');
  if (!nazivo()) { cas.innerHTML = ''; pr.style.width = 0; box.hidden = true; $('#zpet').hidden = true; document.body.classList.remove('spech'); return; }
  const ted = krokTed(kdo);
  if (sleduj && ted !== krok) { krok = ted; kresli(); scrollTo(0, 0); return; }
  if (krok === ted) sleduj = true;
  $('#zpet').hidden = sleduj;
  document.querySelectorAll('.kroky button').forEach((b, i) => b.classList.toggle('ted', i === ted));
  const [id, a, b] = t[ted], dalsi = t[ted+1], zb = b - m, tady = S[id].misto, zaver = S[id].blok === 11, doBloku = (Math.floor(a/5)+1)*5 - m;
  if (m < 0) { cas.innerHTML = `<small>začátek za</small>${doZacatku(-m)}`; pr.style.width = 0; }
  else if (zaver) { cas.innerHTML = ''; pr.style.width = '100%'; }
  else { cas.innerHTML = `<small>zbývá</small>${mmss(doBloku)}`; pr.style.width = Math.min(100, (5-doBloku)/5*100)+'%'; } // všem stejně, do konce bloku
  const kratka = b - a < 3, minHry = (kratka ? .5 : 1)*5/blokMin, spech = m >= 0 && zb <= minHry;
  document.body.classList.toggle('spech', spech);
  let cil = null, nadpis = '', popis = '', odkud = tady, veta = '';
  if (zaver) {
    if (m < 52) { cil = 'radnice'; odkud = S[t[ted-1][0]].misto; nadpis = kdo === 'J' ? 'Počkej na Růženu' : kdo === 'R' ? 'Jdi jako poslední' : 'Jdi na radnici'; popis = kdo === 'J' ? 'Zůstaň u vrat. Až přijde, jděte spolu.' : kdo === 'R' ? 'Vezmi prapor. U vrat na tebe čeká Josef.' : 'Vezmi s sebou děti.'; }
  } else if (spech && dalsi && S[dalsi[0]].blok === 11) {
    nadpis = 'Vyprávěj dětem'; popis = 'Dohraj rozehranou větu a otoč se k dětem.'; const L = S[id].radky; veta = `<div class="veta">${L.slice(L.findIndex(([x]) => x === '@konec')+1).map(([x, y]) => x === '*' ? `<p class="pozn">${esc(y)}</p>` : `<p class="r ${x === kdo ? 'ja' : ''}"><b>${plne(x)}</b>${radek(y)}</p>`).join('')}</div>`;
  }
  else if (spech) {
    cil = S[dalsi[0]].misto;
    nadpis = cil === tady ? 'Zůstaň tady' : 'Jdi '+NAZVY[cil];
    popis = cil === tady ? `Za chvíli tu začne „${S[dalsi[0]].nazev}“.` : pres(tady, cil).map(x => KDE[x]).join(' → ');
  }
  const klic = nadpis+ted;
  if (nadpis && tik.presun !== klic) {
    tik.presun = klic; box.className = kratka && !veta ? 'maly' : '';
    box.innerHTML = `<div><h2><span>${nadpis}</span><button data-mensi>${veta || zaver ? 'Zavřít' : kratka ? 'Ukázat plánek' : 'Zmenšit'}</button></h2>${popis ? `<p>${esc(popis)}</p>` : ''}${veta}${cil ? mapa(odkud, cil) : ''}</div>`;
    try { navigator.userActivation?.hasBeenActive && navigator.vibrate?.(120); } catch {}
  }
  if (!nadpis) tik.presun = '';
  box.hidden = !nadpis || box.dataset.zavreno === klic;
}
setInterval(tik, 500);
setInterval(nactiWeb, 30000);
document.addEventListener('visibilitychange', () => { if (!document.hidden) { nactiWeb(); tik(); nespi(); } });

/* ---------- ovládání ---------- */
let zamek;
async function nespi() { try { if (nazivo() && !document.hidden) zamek = await navigator.wakeLock.request('screen'); } catch {} }
function nastaveni() {
  const d = $('#nastaveni'), m = minuta(), n = new Date(Date.now()+10*60000);
  d.innerHTML = `<h2>Nastavení</h2>
    <div class="stav">${m == null || m >= KONEC ? 'Nehraje se naostro, časovače stojí.' : `Začátek v <b>${hod(start)}</b>. ${zdroj === 'web' ? 'Je zapsaný na webu pro všechny.' : zdroj === 'zkouška' ? 'Běží zkouška, jen v tomhle telefonu.'+(webStart && webStart > Date.now() ? ' Dvě minuty před ostrým začátkem v '+hod(webStart)+' sama skončí.' : '') : 'Je nastavený v tomhle telefonu.'}`}</div>
    <h3>Velikost písma</h3><div class="rada"><button data-pismo="-1">A menší</button><button data-pismo="1">A větší</button></div>
    <h3>Začátek hry</h3><p style="margin:0 0 6px">Nastaví se jen v tomhle telefonu. Ostatním pošli odkaz.</p>
    <div class="rada"><input type="time" id="zac" aria-label="Čas začátku" value="${start && zdroj !== 'zkouška' ? new Date(start).toTimeString().slice(0,5) : n.toTimeString().slice(0,5)}"><button class="hl" data-start>Nastavit</button><button data-odkaz>Kopírovat odkaz pro ostatní</button></div><p id="odk" style="overflow-wrap:anywhere;margin:0"></p>
    <h3>Zkouška</h3><div class="rada"><button data-zkus="1">Začít za 10 vteřin</button><button data-zkus="10">Desetkrát rychleji</button><button data-stop>Zastavit časovače</button></div>
    <div class="rada" style="margin-top:20px"><button data-zavri>Zavřít</button></div>`;
  d.showModal();
}
const odkaz = () => location.origin+location.pathname+'?start='+$('#zac').value+'&k='+Date.now();
function pismo(o) { const v = Math.min(1.5, Math.max(.85, (nacti('pismo') || 1) + o*.1)); uloz('pismo', v); document.documentElement.style.setProperty('--v', v); }
function nastav(v) { uloz('start', v); prepocti(); sleduj = true; delete $('#presun').dataset.zavreno; $('#nastaveni').close(); kresli(); nespi(); }
document.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
  nespi();
  if ('kdo' in D) location.hash = slug(D.kdo);
  else if ('jdi' in D) location.hash = D.jdi === 'uvod' ? '' : D.jdi;
  else if ('krok' in D) { krok = +D.krok; sleduj = nazivo() && krok === krokTed(kdo); kresli(); scrollTo(0, 0); }
  else if ('ted' in D) { sleduj = true; kresli(); scrollTo(0, 0); }
  else if ('nast' in D) nastaveni();
  else if ('zavri' in D) $('#nastaveni').close();
  else if ('pismo' in D) pismo(+D.pismo);
  else if ('start' in D) { const t = cti($('#zac').value); if (t) nastav({t, kdy: Date.now()}); }
  else if ('zkus' in D) nastav({t: Date.now() + 10000, x: +D.zkus, zk: 1});
  else if ('stop' in D) { uloz('start', webStart && zdroj === 'web' && minuta() >= 0 ? {stop: webStart} : null); nastavStop(); }
  else if ('odkaz' in D) { const o = odkaz(); $('#odk').textContent = o; navigator.clipboard?.writeText(o).then(() => $('#odk').textContent = 'Zkopírováno: '+o, () => {}); }
  else if ('mensi' in D) { const x = $('#presun'); if (b.textContent === 'Zavřít') { x.dataset.zavreno = tik.presun; x.hidden = true; } else if (x.classList.contains('maly')) { x.classList.remove('maly'); b.textContent = 'Zmenšit'; } else { x.classList.add('maly'); b.textContent = 'Ukázat plánek'; } }
});
function nastavStop() { prepocti(); $('#nastaveni').close(); kresli(); }
function podleAdresy() {
  const h = decodeURIComponent(location.hash.slice(1)), k = PORADI.find(k => slug(k) === h);
  if (k) { if (kdo !== k) { krok = 0; sleduj = true; } kdo = k; pohled = 'postava'; } else pohled = ['hra','rozpis','obrazky','kviz'].includes(h) ? h : 'uvod';
  kresli(); scrollTo(0, 0);
}
addEventListener('hashchange', podleAdresy);

/* ---------- start ---------- */
{
  const q = new URLSearchParams(location.search);
  pismo(0);
  if (q.has('tisk')) {
    const k = PORADI.find(k => slug(k) === q.get('tisk'));
    document.body.classList.add('tisk'); document.title = P[k].jmeno;
    app.innerHTML = `<main>${kartaPostavy(k)}<section class="scena">${PRAVIDLA}<h3 style="margin-top:14px">Tvoje cesta</h3>${P[k].trasa.map(([id, a]) => `<p style="margin:3px 0"><b>${Number.isInteger(a) ? a : Math.floor(a)+':30'}. minuta</b> · ${KDE[S[id].misto]} · ${id}</p>`.replace(':30. minuta', ':30')).join('')}</section>${P[k].trasa.map((_, i) => scena(k, i, true)).join('')}</main>`;
    document.querySelectorAll('details').forEach(d => d.open = true);
  } else {
    if (q.has('start')) { const t = cti(q.get('start')); if (t) uloz('start', {t, kdy: +q.get('k') || 0}); history.replaceState(null, '', location.pathname+location.hash); }
    prepocti(); podleAdresy(); nactiWeb();
    if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
  }
}
