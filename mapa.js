// Plánek podlaží. Tvar odpovídá původní mapě školy, není v měřítku.
const BODY = { // místa v pořadí, jak jdou za sebou, a zatáčky mezi nimi
  cesta: [[410,470,'radnice'],[368,600],[368,780,'hospoda'],[368,1090,'náměstí'],[368,1232],[690,1232,'vrata'],[1060,1232,'chodba'],
          [1382,1232],[1382,1010,'strojovna'],[1382,650,'ředitelna'],[1382,396],[1080,396,'tkalcovna']]
};
const MISTNOSTI = {
  radnice:'M160,432 L655,330 L655,652 L160,652Z', hospoda:'M160,655H655V900H410V940H328V900H160Z',
  'náměstí':'M328,942H410V1183H690V1280H70V1020H180V1183H328Z', vrata:'M600,1183H790V1280H600Z',
  chodba:'M690,1183H1333V885H1430V1280H690Z', strojovna:'M1208,932H1333V900H1430V1120H1333V1045H1208Z',
  'ředitelna':'M1333,470H1430V885H1333Z', tkalcovna:'M957,347H1430V470H1333V443H957Z'
};
const NAZVY = {radnice:'na radnici',hospoda:'do hospody','náměstí':'na náměstí',vrata:'k vratům',chodba:'do tovární chodby',strojovna:'do strojovny','ředitelna':'do ředitelny',tkalcovna:'do tkalcovny'};
const KDE = {radnice:'Radnice',hospoda:'Hospoda','náměstí':'Náměstí',vrata:'Vrata',chodba:'Tovární chodba',strojovna:'Strojovna','ředitelna':'Ředitelna',tkalcovna:'Tkalcovna'};
const iMista = m => BODY.cesta.findIndex(b => b[2] === m);
// Přes která místa se jde
function pres(a, b) {
  const i = iMista(a), j = iMista(b), u = BODY.cesta.slice(Math.min(i,j), Math.max(i,j)+1).filter(x => x[2]).map(x => x[2]);
  return i <= j ? u : u.reverse();
}
function mapa(tady, dal) {
  const bod = m => BODY.cesta[iMista(m)];
  let sipka = '';
  if (dal && dal !== tady) {
    const i = iMista(tady), j = iMista(dal), us = BODY.cesta.slice(Math.min(i,j), Math.max(i,j)+1);
    if (i > j) us.reverse();
    const c = us.map(p => p[0]+','+p[1]).join(' ');
    const [x, y] = us.at(-1), [px, py] = us.at(-2), u = Math.atan2(y-py, x-px)*180/Math.PI;
    sipka = `<polyline points="${c}" fill="none" stroke="var(--bg)" stroke-width="30" stroke-linejoin="round"/>
      <polyline class="sipka" points="${c}" fill="none" stroke="var(--sipka)" stroke-width="16" stroke-dasharray="38 22" stroke-linejoin="round"/>
      <path d="M34,0L-26,-36V36Z" transform="translate(${x} ${y}) rotate(${u})" fill="var(--sipka)" stroke="var(--bg)" stroke-width="6"/>`;
  }
  const [x, y] = bod(tady), t = (x, y, s, k = '', a = 'middle') => `<text x="${x}" y="${y}" text-anchor="${a}" class="${k}">${s}</text>`;
  return `<div class="mapa"><svg viewBox="40 185 1420 1190" role="img" aria-label="Plánek. Jsi tady: ${KDE[tady]}${dal ? '. Půjdeš '+NAZVY[dal] : ''}">
    ${Object.entries(MISTNOSTI).map(([m, d]) => m === 'vrata' || m === 'strojovna' ? '' : `<path d="${d}" fill="var(--plocha)" stroke="var(--zed)" stroke-width="7" stroke-linejoin="round"/>`).join('')}
    <path d="M160,200H655V330L160,432Z" fill="none" stroke="var(--cara)" stroke-width="5"/>
    <path d="${MISTNOSTI[tady]}" fill="var(--tady)" stroke="var(--zed)" stroke-width="7" stroke-linejoin="round"/>
    ${dal && dal !== tady ? `<path d="${MISTNOSTI[dal]}" fill="none" stroke="var(--sipka)" stroke-width="12" stroke-linejoin="round"/>` : ''}
    ${[[525,1072,125,111],[1208,932,125,113]].map(([a,b,w,h]) => `<rect x="${a}" y="${b}" width="${w}" height="${h}" fill="var(--bg)" stroke="var(--zed)" stroke-width="5"/>`+[1,2,3,4,5].map(i => `<path d="M${a+6},${b+i*h/6}h${w-12}" stroke="var(--cara)" stroke-width="5"/>`).join('')).join('')}
    <path d="M690,1178V1206M690,1257V1285" stroke="var(--sipka)" stroke-width="16"/>
    <rect x="985" y="352" width="150" height="20" fill="#85533c"/>
    ${sipka}
    <circle class="puls" cx="${x}" cy="${y}" r="26" fill="var(--sipka)" stroke="var(--bg)" stroke-width="8"/>
    ${t(410,580,'Radnice')}${t(400,745,'Hospoda','','start')}${t(305,985,'Náměstí','','end')}
    ${t(660,1345,'Vrata')}${t(1110,1345,'Tovární chodba')}${t(1190,1010,'Strojovna','','end')}${t(1310,700,'Ředitelna','','end')}${t(1130,310,'Tkalcovna')}${t(930,400,'ptáci','maly','end')}
    </svg></div>`;
}
