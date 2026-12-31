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
  {q: 'A co Růžena? Jak to s ní dopadlo?', o: ['Zůstala v dílně a tká tam s Annou', 'Utekla oknem do Liberce', 'To se nikdo nikdy nedozvěděl', 'Ráno šla s Josefem přes náměstí a nesli, co zbylo z praporu'], dobre: 3},
  // Těžší: je potřeba spojit dvě různé scény.
  {q: 'Kolik korun stál celý telegram pro spiritistu?', o: ['Dvě', 'Tři', 'Pět', 'Deset'], dobre: 2, tezka: true, proc: 'Jedno slovo stojí korunu. „Přijeďte ihned. Ženě nic neříkejte.“ je pět slov.'},
  {q: 'Komu Růžena slíbila, že v dílně nebude sama? A kdo tam s ní potom byl, když se převrhla lampa?', o: ['Slíbila to Marii a byla s ní Anna', 'Slíbila to Marii a byl s ní Josef', 'Slíbila to tetě a byla s ní Anna', 'Slíbila to Josefovi a nebyl s ní nikdo'], dobre: 0, tezka: true, proc: 'Marii to slíbila v hospodě. Josef se k ní nestihl vrátit, ale Anna si vedle ní sedla.'},
  {q: 'Jen jeden z téhle čtveřice věděl ještě před zhasnutím obojí: že v dílně má hořet i že tam Růžena zůstane. Kdo?', o: ['Růžena', 'Václav, hlídač', 'Josef, strojník', 'Karel, novinář'], dobre: 3, tezka: true, proc: 'O ohni mu řekla Anna, o Růženě Josef. A Karel slíbil, že bude mlčet.'},
];
// Rozstřel při shodě bodů, čte ho organizátor. Vyhrává nejbližší tip.
const TIP = {q: 'Kolik slov má text všech deseti postav dohromady?', dobre: 7196};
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
