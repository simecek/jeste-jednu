// Otázky do kvízu. Správná odpověď je „dobre“ (0 = a, 1 = b, 2 = c, 3 = d).
const KVIZ = [
  {q: 'Co stálo v telegramu pro spiritistu?', o: ['„Nejezděte. Tady nestraší.“', '„Přijeďte ihned. Ženě nic neříkejte.“', '„Přijeďte i s manželkou.“', '„Vezměte si přezůvky.“'], dobre: 1},
  {q: 'Co Růžena s Josefem tajně tkali?', o: ['Svatební šaty', 'Obal na žebřík', 'Ponožky pro pana ředitele', 'Prapor pro hasiče'], dobre: 3},
  {q: 'Kdo v noci tkal v zamčené továrně?', o: ['Anna, která je dvacet let mrtvá', 'Hlídač, aby se nebál', 'Tajemnice ze služebních důvodů', 'Teta'], dobre: 0},
  {q: 'Co po sobě noční tkadlena nechala na látce?', o: ['Modrý knoflík', 'Dva zelené křížky', 'Tři červené stehy, poslední s očkem', 'Mastný flek'], dobre: 2},
  {q: 'Novináři se stalo přesně to, co bylo na utkaném obrázku. Co?', o: ['Upadl mu knoflík', 'Zlomilo se mu pero', 'Sebral se mu klobouk', 'Došel mu inkoust'], dobre: 0},
  {q: 'Čeho se pan ředitel celý den bál nejvíc?', o: ['Že továrna zkrachuje', 'Tety', 'Že ho uvidí duch', 'Že bude v dílně hořet'], dobre: 3},
  {q: 'Kdo je ten kluk, co se drží vrat?', o: ['Karel, novinář', 'Josef, strojník', 'Emanuel, spiritista', 'Václav, když byl mladý'], dobre: 1, obr: 'vrata'},
  {q: 'Václav kdysi na noc zamkl v dílně Annu. Co mu odpověděla, když zavolal, jestli tam někdo není?', o: ['„Nikdo tu není.“', '„Přines bramboru.“', '„Ještě jednu řadu.“', '„Vašku, zhasni.“'], dobre: 2},
  {q: 'Růžena v dílně čekala na Josefa. Co ale řekla hlídači, když se jí ptal?', o: ['„Mám hotovo.“', '„Mám hlad.“', '„Mám strach.“', '„Mám čas.“'], dobre: 0},
  {q: 'Proč hlídač nechtěl pustit Josefa zpátky dovnitř?', o: ['Nepoznal ho', 'Ztratil klíče', 'Ředitel mu to zakázal', 'Josef neměl kladivo'], dobre: 2},
  {q: 'Od čeho v dílně nakonec začalo hořet?', o: ['Od jiskry ze stavu', 'Od petrolejové lampy', 'Od svíčkové', 'Od novinářovy cigarety'], dobre: 1},
  {q: 'A co Růžena? Jak to s ní dopadlo?', o: ['Zůstala v dílně a tká tam s Annou', 'Utekla oknem do Liberce', 'To se nikdo nikdy nedozvěděl', 'Druhý den ráno šla s Josefem přes náměstí a nesli, co zbylo z praporu'], dobre: 3},
  // Těžší: je potřeba spojit dvě různé scény.
  {q: 'Kolik korun stál celý telegram pro spiritistu?', o: ['Dvě', 'Tři', 'Pět', 'Deset'], dobre: 2, tezka: true, proc: 'Jedno slovo stojí korunu. „Přijeďte ihned. Ženě nic neříkejte.“ je pět slov.', spor: [
    ['Marie přece říkala tři koruny.', 'Ano, ale jen za „Ženě nic neříkejte“. Před tím ještě stálo „Přijeďte ihned“ a to jsou další dvě.'],
    ['A co adresa a podpis?', 'O těch se ve hře nemluvilo. Počítáme to, co Emanuel přečetl na radnici.'],
    ['Kde to padlo?', 'Text telegramu na radnici (1A). Cena za slovo na náměstí (2C).']]},
  {q: 'Komu Růžena slíbila, že v dílně nebude sama? A kdo tam s ní potom byl, když se převrhla lampa?', o: ['Slíbila to Marii a byla s ní Anna', 'Slíbila to Marii a byl s ní Josef', 'Slíbila to tetě a byla s ní Anna', 'Slíbila to Josefovi a nebyl s ní nikdo'], dobre: 0, tezka: true, proc: 'Marii to slíbila v hospodě. Josef se k ní nestihl vrátit, ale Anna si vedle ní sedla.', spor: [
    ['Josef tam s ní byl!', 'Byl, ale dřív, když skládali prapor (9A). Pak šel vypnout proud a pověsit ceduli. Když spadla lampa, stál venku za vraty (10D).'],
    ['Byl tam hlídač.', 'Přinesl jí lampu a zase odešel (10A). A mezi odpověďmi není.'],
    ['Slíbila to Josefovi.', 'Naopak. Josefovi řekla, že to slíbila paní ředitelové (6A). Něco slíbil Josef, a to Marii: že Růženu odvede domů (8B).'],
    ['Duch se nepočítá.', 'Růžena s Annou mluvila a Anna ji vzala za ruku. A odpověď „Marii a nikdo“ tam není.'],
    ['Kde to padlo?', 'Slib v hospodě (5A). Anna u Růženy v tkalcovně (10A).']]},
  {q: 'Jen jeden z téhle čtveřice věděl ještě před zhasnutím obojí: že Anna utkala oheň i že Růžena zůstane v dílně. Kdo?', o: ['Růžena', 'Václav, hlídač', 'Josef, strojník', 'Karel, novinář'], dobre: 3, tezka: true, proc: 'O ohni mu řekla Anna, o Růženě Josef. A Karel slíbil, že bude mlčet.', spor: [
    ['Hlídač to věděl taky.', 'Věděl jen o Růženě. Emanuel mu řekl, že na obrázku je kolem dívky „všechno červené“. Slovo oheň neřekl a Václav si myslel, že je to západ slunce (7D).'],
    ['Josef věděl o obrázku.', 'Marie mu řekla jen, že viděla „ošklivý obrázek“ a že ho nebude strašit (8B). O ohni nic.'],
    ['Růžena věděla, že tam může hořet.', 'Zdenka jí řekla, že se pan ředitel bojí jiskry (8A). Že Anna utkala oheň, jí neřekl nikdo. Ještě u stavu se ptá: „Na jakém obrázku?“ (10A)'],
    ['Věděli to i jiní!', 'Pravda, třeba Vilém, Marie, Zdenka a Albína. Ti ale nejsou na výběr.'],
    ['Kde to padlo?', 'O ohni v tkalcovně (6E). O Růženě na chodbě (7B). Že to ví, přizná Karel u vrat (10D).']]},
];
// Rozstřel při shodě bodů, čte ho organizátor. Vyhrává nejbližší tip.
const TIP = {q: 'Kolik slov má text všech deseti postav dohromady?', dobre: 7199};
// Poslední otázka nemá správnou odpověď.
const KDO = [
  ['Vilém', 'Celý den věděl, že na obrázku je Růžena. Neřekl jí to, aby se nebála.'],
  ['Marie', 'Řekla Růženě, ať není v dílně sama. Neřekla jí proč.'],
  ['Růžena', 'Měla hotovo. Že ještě čeká na Josefa, to neřekla.'],
  ['Josef', 'Pověsil ceduli a pak šel pro Růženu. Obráceně by to bylo lepší.'],
  ['Václav', 'Zeptal se, jestli má hotovo. Ne, jestli jde domů. A nechal jí lampu.'],
  ['Anna', 'Řekla to všem, kdo ji slyšeli. Růžena ji neslyšela.'],
  ['Zdenka', 'Měla to napsané v seznamu. Dokonce podtržené.'],
  ['Albína', 'Poradila Růženě, ať řekne, že má hotovo.'],
  ['Emanuel', 'Hlídači řekl, že viděl něco červeného. Oheň to nenazval.'],
  ['Karel', 'Věděl to a mlčel, protože to slíbil.'],
];
