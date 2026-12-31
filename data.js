// Tenhle soubor se vyrábí sám: python3 nastroje/sestav.py
window.HRA = {
 "verze": "31. 12. 19:07:32",
 "postavy": {
  "J": {
   "jmeno": "Josef Berger",
   "role": "strojník",
   "text": [
    "Jsi Josef, strojník z Liberce. Doma mu říkáte Reichenberg. Česky umíš docela obstojně, jen ti sem tam ujede koncovka. Do tkalcovny v Lomnici tě pozvali, abys dal do pořádku stavy. Stavy už jsou v pořádku, ale ty jsi pořád tady.",
    "Tkadlena Růžena totiž řekla, že potřebuje strojníka. Tak s ní po práci tajně tkáš prapor pro hasiče. Neumíš lhát a máš přísný obličej, takže si všichni myslí, že se zlobíš. Růžena se ti líbí. Neřekl jsi jí to, ale spravil jsi jí třikrát stav, který byl v pořádku."
   ],
   "sebou": "cedule NEZAPÍNAT na papíře",
   "ticho": "Já hledám kladivo. Neviděli jste ho?",
   "kratce": "strojník",
   "hraje": "Šaman",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2A",
     5,
     10
    ],
    [
     "3B",
     10,
     15
    ],
    [
     "4A",
     15,
     20
    ],
    [
     "5B",
     20,
     25
    ],
    [
     "6A",
     25,
     30
    ],
    [
     "7B",
     30,
     35
    ],
    [
     "8B",
     35,
     40
    ],
    [
     "9A",
     40,
     43.5
    ],
    [
     "9B",
     43.5,
     45
    ],
    [
     "10B",
     45,
     47
    ],
    [
     "10D",
     47,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "R": {
   "jmeno": "Růžena Vítová",
   "role": "tkadlena",
   "text": [
    "Jsi Růžena a tkáš plátno v místní továrně. V práci jsi rychlá, v řeči ještě rychlejší a nápady máš rychlejší než rozum. Zrovna teď po práci tajně tkáš prapor pro hasiče, na továrním stavu a z tovární nitě. Pomáhá ti Josef, strojník z Liberce.",
    "Prapor musí být dneska večer u tvojí tety. Teta velí hasičskému plesu a bojí se jí i hasiči. Ty se bojíš jenom jí a pana ředitele. Když se tě někdo na něco zeptá, odpovíš dřív, než domyslíš co. Josef je fajn. Víc o tom nepřemýšlíš. Skoro."
   ],
   "sebou": "kousek bílé látky se třemi červenými stehy (třetí má na konci očko), bílé prostěradlo jako prapor (stačí ubrus nebo osuška). Koště nech před začátkem na náměstí. Lampu dostaneš od Václava",
   "ticho": "Vy mě sledujete kvůli tetě? Tak dobře.",
   "kratce": "tkadlena",
   "hraje": "Evička",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2A",
     5,
     10
    ],
    [
     "3A",
     10,
     15
    ],
    [
     "4A",
     15,
     20
    ],
    [
     "5A",
     20,
     25
    ],
    [
     "6A",
     25,
     30
    ],
    [
     "7A",
     30,
     35
    ],
    [
     "8A",
     35,
     40
    ],
    [
     "9A",
     40,
     45
    ],
    [
     "10A",
     45,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "V": {
   "jmeno": "Vilém Mastný",
   "role": "ředitel továrny",
   "text": [
    "Jsi Vilém a patří ti tkalcovna, ve které pracuje osmdesát lidí. Továrna má dluhy a ve městě se povídá, že ji zavřeš. Ty sám nevíš.",
    "Nejsi přísný ani nafoukaný. Jen málo spíš a špatně se ti mluví o tom, co tě trápí. Ostatním řekneš, že je všechno zařízené, a pak v noci chodíš po kuchyni. Tvoje žena Marie to na tobě pozná hned. Dnes máš starost, o které jsi jí ještě neřekl."
   ],
   "sebou": "projev složený na čtvrtky, obrázek vrat (najdeš ho tady v aplikaci, stačí ho obkreslit na papír). Obrázek nos složený pod košilí nebo v kapse",
   "ticho": "Dneska je všechno v pořádku. Opravdu všechno.",
   "kratce": "továrník",
   "hraje": "Petr Š.",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2B",
     5,
     10
    ],
    [
     "3C",
     10,
     15
    ],
    [
     "4E",
     15,
     20
    ],
    [
     "5C",
     20,
     25
    ],
    [
     "6B",
     25,
     30
    ],
    [
     "7C",
     30,
     35
    ],
    [
     "8C",
     35,
     40
    ],
    [
     "9B",
     40,
     45
    ],
    [
     "10E",
     45,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "M": {
   "jmeno": "Marie Mastná",
   "role": "ředitelova žena",
   "text": [
    "Jsi Marie, žena ředitele továrny. Tvůj muž má továrnu a ty máš na starosti všechno ostatní: Lomnici, večeři a jeho. Kdo má hlad, dostane polévku. Kdo něco tají, dostane polévku a pár otázek.",
    "Dnes jsi zjistila, že tvůj muž poslal telegram, ve kterém stojí „Ženě nic neříkejte“. To neměl dělat. Pustíš se do pátrání, vyslechneš každého, koho potkáš, a u toho stihneš uvařit svíčkovou. Lidem skáčeš do řeči, protože už víš, co chtějí říct. Většinou máš pravdu."
   ],
   "sebou": "nic. Ústřižek se třemi červenými stehy dostaneš od Zdenky",
   "ticho": "A co vy, jedli jste vůbec něco?",
   "kratce": "továrníkova žena",
   "hraje": "",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2C",
     5,
     10
    ],
    [
     "3D",
     10,
     15
    ],
    [
     "4D",
     15,
     20
    ],
    [
     "5A",
     20,
     25
    ],
    [
     "6B",
     25,
     30
    ],
    [
     "7E",
     30,
     35
    ],
    [
     "8B",
     35,
     40
    ],
    [
     "9D",
     40,
     45
    ],
    [
     "10F",
     45,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "H": {
   "jmeno": "Václav Hruška",
   "role": "noční hlídač",
   "text": [
    "Jsi Václav a továrnu zamykáš už tolik let, že bys trefil i poslepu. Vždycky vezmeš za kliku dvakrát. Co se v noci stane, zapíšeš do knihy i s přesným časem.",
    "Dvakrát bereš za kliku kvůli Anně. To byla tkadlena a ty jsi ji tu jednou omylem zamkl na celou noc. Je to dvacet let, Anna už nežije, ale lidi ti to připomínají pořád. Rád si z lidí děláš legraci, nejvíc když se sám trochu bojíš. A že se bojíš, poznají všichni, protože se bojíš nahlas."
   ],
   "sebou": "složený papír jako knihu obchůzek, tužku, lampu (baterka nebo papírová, nikdy ne opravdová), klíč (stačí naznačit)",
   "ticho": "Počkejte. Slyšeli jste něco? Ne? Tak dobře.",
   "kratce": "hlídač",
   "hraje": "Pekari",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2D",
     5,
     10
    ],
    [
     "3B",
     10,
     15
    ],
    [
     "4D",
     15,
     20
    ],
    [
     "5E",
     20,
     25
    ],
    [
     "6C",
     25,
     30
    ],
    [
     "7D",
     30,
     35
    ],
    [
     "8C",
     35,
     40
    ],
    [
     "9C",
     40,
     45
    ],
    [
     "10A",
     45,
     47
    ],
    [
     "10D",
     47,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "A": {
   "jmeno": "Anna Koutná",
   "role": "tkadlena",
   "text": [
    "Jsi Anna a už dvacet let jsi mrtvá. V neděli jsi měla pohřeb a v pondělí jsi šla do práce jako obvykle. Od té doby sedíš v dílně u svého stavu a tkáš.",
    "Nestrašíš a nenaříkáš, na to nemáš povahu. Mluvíš klidně a k věci, i když ostatní omdlévají. Někdo tě vidí a někdo ne. Na hlídače Václava máš spadeno: jednou tě tu zamkl a dodnes ti dluží snídani. Vlastně se těšíš, až ho zase uvidíš."
   ],
   "sebou": "složený obrázek ruky (najdeš ho tady v aplikaci), starý kapesník. Stav je obyčejný stůl",
   "ticho": "Já mám času dost. Povídejte vy.",
   "kratce": "duch",
   "hraje": "",
   "trasa": [
    [
     "1B",
     0,
     5
    ],
    [
     "2E",
     5,
     10
    ],
    [
     "3E",
     10,
     15
    ],
    [
     "4E",
     15,
     20
    ],
    [
     "5E",
     20,
     25
    ],
    [
     "6E",
     25,
     30
    ],
    [
     "7E",
     30,
     35
    ],
    [
     "8E",
     35,
     40
    ],
    [
     "9E",
     40,
     45
    ],
    [
     "10A",
     45,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "Z": {
   "jmeno": "Zdenka Šímová",
   "role": "tajemnice",
   "text": [
    "Jsi Zdenka a u pana ředitele pracuješ teprve druhý týden. Chceš všechno udělat správně, takže to občas popleteš. Po večerech čteš detektivky a doufáš, že se i v Lomnici jednou něco stane. Dneska se konečně něco děje!",
    "Vedeš si seznam podezřelých a máš na něm všechny kromě sebe. Mluvíš rychle a nadšeně. Tajemství udržet neumíš: nejdřív ho řekneš a teprve pak se lekneš. Kdo je pachatel, nevíš. Dokonce ani nevíš, co se stalo."
   ],
   "sebou": "tužku, pár papírů, seznam se sloupci „Má hotovo“ a „Odešla“, malý ústřižek látky se třemi červenými stehy",
   "ticho": "Kde jste byli včera ve čtvrt na osm? Jen se ptám.",
   "kratce": "tajemnice",
   "hraje": "Lenka K.",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2C",
     5,
     10
    ],
    [
     "3C",
     10,
     15
    ],
    [
     "4C",
     15,
     20
    ],
    [
     "5B",
     20,
     25
    ],
    [
     "6C",
     25,
     30
    ],
    [
     "7C",
     30,
     35
    ],
    [
     "8A",
     35,
     40
    ],
    [
     "9B",
     40,
     45
    ],
    [
     "10D",
     45,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "B": {
   "jmeno": "Albína Burešová",
   "role": "účetní",
   "text": [
    "Jsi Albína. Počítat tě naučil tatínek, který v účtárně seděl před tebou. Víš na korunu přesně, kolik továrna má, kolik dluží a kdo si půjčil tužku a nevrátil ji.",
    "Lidé si myslí, že jsi přísná. Občas jim ale něco odpustíš a do knihy to nenapíšeš. Novinářům nevěříš, ředitele máš ráda. Po tatínkovi se ti stýská a často si říkáš, jestli by s tebou byl spokojený."
   ],
   "sebou": "černý sešit jako výplatní knihu. Dovnitř nakresli ke jménu Anna Koutná tři červené čárky, poslední s očkem",
   "ticho": "Tak si to ještě jednou spočítáme. Kolik vás tu je?",
   "kratce": "účetní",
   "hraje": "Ilča",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2B",
     5,
     10
    ],
    [
     "3D",
     10,
     15
    ],
    [
     "4C",
     15,
     20
    ],
    [
     "5D",
     20,
     25
    ],
    [
     "6D",
     25,
     30
    ],
    [
     "7A",
     30,
     35
    ],
    [
     "8D",
     35,
     40
    ],
    [
     "9D",
     40,
     45
    ],
    [
     "10F",
     45,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "E": {
   "jmeno": "Emanuel Kříž",
   "role": "spiritista",
   "text": [
    "Jsi Emanuel a voláš duchy. Děláš to čtrnáct let. Máš na to hlubší hlas a slavnostní slova, jen se ti zatím žádný duch neozval. Lidem to neříkáš, ale mrzí tě to.",
    "Když zapomeneš být slavnostní, je z tebe milý a trochu popletený pán. Do Lomnice tě pozval ředitel tkalcovny, protože se tam prý v noci něco děje. Moc bys chtěl, aby to byla pravda. A taky se toho docela bojíš."
   ],
   "sebou": "papír a tužku. Obrázek ruky dostaneš od Anny",
   "ticho": "Tiše. Zdálo se mi, že něco slyším. …Ne, to byl žaludek.",
   "kratce": "spiritista",
   "hraje": "Jeník",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2E",
     5,
     10
    ],
    [
     "3E",
     10,
     15
    ],
    [
     "4B",
     15,
     20
    ],
    [
     "5C",
     20,
     25
    ],
    [
     "6D",
     25,
     30
    ],
    [
     "7D",
     30,
     35
    ],
    [
     "8E",
     35,
     40
    ],
    [
     "9E",
     40,
     45
    ],
    [
     "10B",
     45,
     47
    ],
    [
     "10C",
     47,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  },
  "K": {
   "jmeno": "Karel Vrána",
   "role": "novinář",
   "text": [
    "Jsi Karel a píšeš do novin v Praze. V jedné ruce máš sešit, v druhé paví pero a ptáš se i na to, na co se ostatní bojí zeptat. Do Lomnice jsi přijel kvůli továrně, která možná krachuje. Teď slyšíš, že v ní navíc straší.",
    "Na duchy nevěříš. Věříš tomu, co ti někdo dosvědčí. Chceš mít zprávu první, a tak píšeš rychle. Až potom ti někdy dojde, že jsi psal o skutečných lidech."
   ],
   "sebou": "papíry nebo sešit, paví pero (jen předstírej, že píšeš), obyčejnou tužku do kapsy a knoflík, který umíš upustit",
   "ticho": "A co si o tom myslíte vy? Můžu to napsat?",
   "kratce": "novinář",
   "hraje": "Filip",
   "trasa": [
    [
     "1A",
     0,
     5
    ],
    [
     "2D",
     5,
     10
    ],
    [
     "3A",
     10,
     15
    ],
    [
     "4B",
     15,
     20
    ],
    [
     "5D",
     20,
     25
    ],
    [
     "6E",
     25,
     30
    ],
    [
     "7B",
     30,
     35
    ],
    [
     "8D",
     35,
     40
    ],
    [
     "9C",
     40,
     45
    ],
    [
     "10D",
     45,
     50
    ],
    [
     "11A",
     50,
     60
    ]
   ]
  }
 },
 "sceny": {
  "1A": {
   "id": "1A",
   "blok": 1,
   "misto": "radnice",
   "nazev": "Továrna nekrachuje",
   "kdo": [
    "V",
    "Z",
    "M",
    "K",
    "B",
    "H",
    "E",
    "R",
    "J"
   ],
   "radky": [
    [
     "*",
     "Vilém a Zdenka stojí vpředu. Ostatní sedí mezi diváky, a kdo mluví, vstane."
    ],
    [
     "Z",
     "Dobrý den, prosím o klid. Promluví k vám ředitel zdejší tkalcovny, pan Vilém Mastný."
    ],
    [
     "V",
     "Děkuju. To byla moje tajemnice, slečna Zdenka. (čte projev) Vážení spoluobčané, vítám vás na prohlídce naší továrny. Nemáme co skrývat. (otočí list) Továrna nekrachuje."
    ],
    [
     "K",
     "Pardon. Ona krachuje?"
    ],
    [
     "V",
     "Nekrachuje. Teď jsem to řekl. Vy jste kdo?"
    ],
    [
     "K",
     "Karel Vrána, novinář. Pražský posel. A proč to říkáte?"
    ],
    [
     "V",
     "Protože se to povídá."
    ],
    [
     "K",
     "V Praze ne."
    ],
    [
     "V",
     "(k Marii) Oni to v Praze nevěděli."
    ],
    [
     "M",
     "Tak už čti dál, Viléme."
    ],
    [
     "V",
     "Moje žena Marie. (čte) Výplaty budou v pátek jako vždycky."
    ],
    [
     "B",
     "Tenhle pátek."
    ],
    [
     "V",
     "Slečno účetní, co mi to říkáte!"
    ],
    [
     "B",
     "Jen aby to bylo přesně."
    ],
    [
     "V",
     "(čte) A za třetí. V továrně nestraší."
    ],
    [
     "*",
     "Ticho. Karel si píše."
    ],
    [
     "K",
     "Ne… stra… ší."
    ],
    [
     "V",
     "To nepište!"
    ],
    [
     "K",
     "Vy jste to řekl."
    ],
    [
     "V",
     "Slečno tajemnice, kdo mi to sem napsal?"
    ],
    [
     "Z",
     "Vy. Já říkala, ať to vynecháte."
    ],
    [
     "H",
     "No, když už jsme u toho…"
    ],
    [
     "V",
     "Ne. To je náš noční hlídač a ten už si sedá."
    ],
    [
     "H",
     "Já jen, že tam v noci někdo tkal."
    ],
    [
     "V",
     "Nikdo tam netkal. Bylo zamčeno."
    ],
    [
     "H",
     "To jo. To jsem zamykal já."
    ],
    [
     "*",
     "Ticho. Karel obrátí list a píše dál."
    ],
    [
     "E",
     "(vstane, slavnostně) Přátelé, zachovejte klid!"
    ],
    [
     "K",
     "A vy jste kdo?"
    ],
    [
     "E",
     "Emanuel Kříž. Mluvím s duchy."
    ],
    [
     "V",
     "Pan Kříž je tu náhodou."
    ],
    [
     "E",
     "Dostal jsem telegram. „Přijeďte ihned. Ženě nic neříkejte.“"
    ],
    [
     "M",
     "Čí ženě?"
    ],
    [
     "*",
     "Všichni se podívají na Viléma. Ten složí projev."
    ],
    [
     "V",
     "Prohlídka začíná! Slečno tajemnice, rozdělte je."
    ],
    [
     "Z",
     "Do dílny vás vezme pan Kříž. K vratům jde hlídač s panem novinářem. Já jdu s paní ředitelovou na náměstí. Pan ředitel zůstává tady s účetní. A tkadlena Růžena a strojník Josef… kam jdete vy dva?"
    ],
    [
     "R",
     "Já do hospody."
    ],
    [
     "J",
     "Já taky do hospody."
    ],
    [
     "R",
     "Ale každý zvlášť."
    ],
    [
     "Z",
     "Tak do hospody. Vyberte si, za kým půjdete."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "1B": {
   "id": "1B",
   "blok": 1,
   "misto": "tkalcovna",
   "nazev": "Než přijdou",
   "kdo": [
    "A"
   ],
   "radky": [
    [
     "*",
     "Seď u stolu a tkej. Rytmus stavu: dvakrát ťukni, jednou přejeď dlaní po stole. Ťuk, ťuk, šššš."
    ],
    [
     "*",
     "Nejspíš tu budeš sama. První lidé přijdou až s Emanuelem. Text je pro ty, kdo se zatoulají."
    ],
    [
     "A",
     "Dobrý den. Vy mě vidíte? To je hezké."
    ],
    [
     "A",
     "Pojďte blíž. Já tu tkám. Ťuk, ťuk, šššš. Zkuste to taky."
    ],
    [
     "A",
     "Jen se mě neptejte, jaký je rok. Já bych to zase musela počítat."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "2A": {
   "id": "2A",
   "blok": 2,
   "misto": "hospoda",
   "nazev": "Každý zvlášť",
   "kdo": [
    "R",
    "J"
   ],
   "radky": [
    [
     "*",
     "Každý sedí u jiného stolu, zády k sobě."
    ],
    [
     "R",
     "Nedívej se na mě."
    ],
    [
     "J",
     "Nedívám."
    ],
    [
     "R",
     "Díváš."
    ],
    [
     "J",
     "Jak to víš?"
    ],
    [
     "R",
     "Protože jsem se podívala."
    ],
    [
     "J",
     "(dětem) Dobrý den. My se neznáme."
    ],
    [
     "R",
     "Vůbec. On mi jenom chodí spravovat stav. V pondělí, v úterý a včera."
    ],
    [
     "J",
     "Je to složitá stav."
    ],
    [
     "*",
     "Rozhlédnou se, jestli je nikdo neposlouchá. Josef si k ní přisedne."
    ],
    [
     "R",
     "(šeptem) Je schovaný?"
    ],
    [
     "J",
     "Pod stavem. V koši na prádlo."
    ],
    [
     "R",
     "(dětem) To jste neslyšeli. …Slyšeli. No dobře. My po práci tajně tkáme prapor pro hasiče. Na továrním stavu."
    ],
    [
     "J",
     "Z tovární nitě."
    ],
    [
     "R",
     "To jsi říkat nemusel!"
    ],
    [
     "J",
     "Z moc hezká tovární nitě."
    ],
    [
     "R",
     "V sobotu mají ples a prapor musí být dneska večer u mojí tety. Ona to má na starosti. A s tetou se nesmlouvá."
    ],
    [
     "J",
     "Ví tvoje teta, že prapor pro české hasiče dělá Němec?"
    ],
    [
     "R",
     "Teta ví, že ho dělá odborník."
    ],
    [
     "J",
     "Z Liberec."
    ],
    [
     "R",
     "To jsem jí zapomněla říct."
    ],
    [
     "*",
     "Růžena zvážní."
    ],
    [
     "R",
     "Ale hlídač říkal, že v noci někdo tkal. To byl náš stav! Byls to ty?"
    ],
    [
     "J",
     "Ne. Já z něj večer sundal řemen a zamkl ho do skříňka. Bez řemene stav nejede. To je jako kolo bez řetězu."
    ],
    [
     "R",
     "Tak kdo udělal tohle? (ukáže látku) Tři červené stehy. My přece žádnou červenou nemáme!"
    ],
    [
     "J",
     "Nemáme. Proto je ten oheň na praporu modrý."
    ],
    [
     "R",
     "Takže tu má někdo červenou nit a nic nám neřekl."
    ],
    [
     "J",
     "Já se podívám na ten řemen."
    ],
    [
     "R",
     "A když tam nebude?"
    ],
    [
     "J",
     "Tak ho někdo ukradl."
    ],
    [
     "R",
     "A když tam bude?"
    ],
    [
     "*",
     "Josef chce odpovědět, ale nic ho nenapadne. Odejde."
    ]
   ],
   "cas": "Růžena půjčí dětem látku. „Podívejte se na ten třetí steh. Má na konci očko. Vidíte?“",
   "cestou": {
    "J": "Kdyby se někdo ptal, seděli jsme každý zvlášť.",
    "R": "O tom praporu nikomu ani slovo. Hlavně ne panu řediteli."
   }
  },
  "2B": {
   "id": "2B",
   "blok": 2,
   "misto": "radnice",
   "nazev": "Tenhle pátek",
   "kdo": [
    "V",
    "B"
   ],
   "radky": [
    [
     "*",
     "Albína má výplatní knihu. Vilém si konečně sedne."
    ],
    [
     "V",
     "Slečno Burešová, když řeknu, že výplaty budou jako vždycky, tak vy neříkejte, že jenom tenhle pátek."
    ],
    [
     "B",
     "Ale ony budou jenom tenhle pátek."
    ],
    [
     "V",
     "Já vím!"
    ],
    [
     "B",
     "Pokud nám v pondělí zaplatí Jičín, budou i další."
    ],
    [
     "V",
     "A zaplatí?"
    ],
    [
     "B",
     "Napsali, že ano."
    ],
    [
     "V",
     "To napsali i minule."
    ],
    [
     "B",
     "Minule napsali, že možná."
    ],
    [
     "*",
     "Albína otevře knihu."
    ],
    [
     "B",
     "Osmdesát výplat. Na každého vyjde. Jenom na jednoho ne."
    ],
    [
     "V",
     "Na koho?"
    ],
    [
     "B",
     "Na vás."
    ],
    [
     "V",
     "Já zase nedostanu nic?"
    ],
    [
     "B",
     "Už druhý měsíc. Říkal jste, ať to dám ostatním a ať to nikdo neví."
    ],
    [
     "V",
     "No a ví to někdo?"
    ],
    [
     "B",
     "(podívá se na děti) Teď už ano. Mám tam aspoň napsat, kdy vám to vrátíme?"
    ],
    [
     "V",
     "Až budeme mít."
    ],
    [
     "B",
     "To není datum."
    ],
    [
     "V",
     "Tak napište „brzy“."
    ],
    [
     "B",
     "Na „brzy“ nemám kolonku. A máme zase větší odpad. Čtyři cívky modré."
    ],
    [
     "V",
     "To se stává."
    ],
    [
     "B",
     "Čtyři cívky nejsou odpad. To je prapor."
    ],
    [
     "V",
     "O žádném praporu nevím. A vy taky ne. Až mi to budou chtít říct, tak za mnou přijdou."
    ],
    [
     "*",
     "Albína to zapíše jako odpad."
    ],
    [
     "V",
     "Ještě něco mi spočítejte. Kolik by nás stálo, kdybych dneska v pět všechno zastavil? Celou továrnu."
    ],
    [
     "B",
     "V pět? My přece děláme do šesti."
    ],
    [
     "V",
     "Já vím."
    ],
    [
     "B",
     "To by nás stálo hodně. Kvůli čemu?"
    ],
    [
     "V",
     "Spočítejte to, prosím."
    ],
    [
     "B",
     "Osmdesát hodin mzdy a dva balíky plátna. Chcete to i s haléři?"
    ],
    [
     "V",
     "Stačí přibližně."
    ],
    [
     "B",
     "Přibližně neumím. A kdyby ty peníze z Jičína přišly hned teď? To byste taky zavřel?"
    ],
    [
     "V",
     "Taky."
    ],
    [
     "*",
     "Vilém vstane a odejde."
    ]
   ],
   "cas": "Albína zkouší děti: „Dvě výplaty po stu a tři po padesáti. Kolik to je? Správně, tři sta padesát. Můžete u mě začít v pondělí.“",
   "cestou": {
    "V": "Neříkejte mojí ženě, že nedostávám výplatu. Myslí si, že šetřím na dárek.",
    "B": "Tak ono to není kvůli penězům. Tak kvůli čemu?"
   }
  },
  "2C": {
   "id": "2C",
   "blok": 2,
   "misto": "náměstí",
   "nazev": "To vám nesmím říct",
   "kdo": [
    "Z",
    "M"
   ],
   "radky": [
    [
     "M",
     "Slečno Zdenko, kolik stojí v telegramu jedno slovo?"
    ],
    [
     "Z",
     "Korunu."
    ],
    [
     "M",
     "„Ženě nic neříkejte.“ To jsou tři koruny."
    ],
    [
     "Z",
     "Ano."
    ],
    [
     "M",
     "Takže můj muž zaplatil tři koruny, abych nic nevěděla. A teď to ví celá radnice."
    ],
    [
     "Z",
     "Vy vyšetřujete? (vytáhne seznam) Já taky! Jsem tu teprve druhý týden a už mám případ!"
    ],
    [
     "M",
     "Výborně. Tak proč zve spiritistu?"
    ],
    [
     "Z",
     "To vám nesmím říct. Že ráno našel v dílně ten obrázek."
    ],
    [
     "M",
     "Jaký obrázek?"
    ],
    [
     "*",
     "Zdenka si zakryje pusu."
    ],
    [
     "M",
     "Zdenko."
    ],
    [
     "Z",
     "Já ho neviděla! Byl utkaný na látce, na Růženině stavu. Vystřihl ho, dal si ho pod košili a nikomu ho neukáže."
    ],
    [
     "M",
     "Mně ho ukáže."
    ],
    [
     "Z",
     "Vám hlavně ne. To mi říkal dvakrát."
    ],
    [
     "M",
     "A jak vypadal? Můj muž, ne obrázek."
    ],
    [
     "Z",
     "Celý bílý. Ruce se mu třásly. A držel nůžky! V detektivce by to byl vrah."
    ],
    [
     "M",
     "V detektivce by uměl lhát."
    ],
    [
     "Z",
     "Nůžky jsem mu radši vzala. A tohle mu upadlo na zem. Důkaz číslo jedna!"
    ],
    [
     "*",
     "Dá Marii malý ústřižek. Jsou na něm tři červené stehy."
    ],
    [
     "M",
     "Tři stehy a u posledního očko… To dělala Anna."
    ],
    [
     "Z",
     "Která Anna? Žádnou Annu v seznamu podezřelých nemám."
    ],
    [
     "M",
     "Tkadlena. Když jsem byla malá, učila mě vyšívat."
    ],
    [
     "Z",
     "Tak ji vyslechneme!"
    ],
    [
     "M",
     "To nepůjde. Je dvacet let mrtvá."
    ],
    [
     "Z",
     "(nadšeně píše) Mrtvá! (zarazí se) Promiňte. Upřímnou soustrast."
    ],
    [
     "*",
     "Zdence teprve teď dojde, co všechno prozradila."
    ],
    [
     "Z",
     "Já jsem vám to neměla říkat."
    ],
    [
     "M",
     "Vy jste mi nic neřekla. Já to uhodla."
    ],
    [
     "Z",
     "Opravdu?"
    ],
    [
     "M",
     "Opravdu. A kdyby se můj muž ptal, bavily jsme se o počasí."
    ],
    [
     "Z",
     "A jaké bude?"
    ],
    [
     "M",
     "Doma? Dusno."
    ]
   ],
   "cas": "Marie si ověří u dětí: „Všimli jste si, že můj muž něco tají? Já taky. A jak se to na něm pozná?“",
   "cestou": {
    "Z": "Vy jste teď moji tajní pomocníci. Kdyby někdo vypadal podezřele, mrkněte na mě.",
    "M": "Tři koruny! Tak já se teď schválně dozvím úplně všechno. Začneme ve starých knihách."
   }
  },
  "2D": {
   "id": "2D",
   "blok": 2,
   "misto": "vrata",
   "nazev": "Jistý pán",
   "kdo": [
    "K",
    "H"
   ],
   "radky": [
    [
     "*",
     "Těsně za vraty, uvnitř továrny."
    ],
    [
     "K",
     "Můžu si napsat vaše jméno?"
    ],
    [
     "H",
     "Ne."
    ],
    [
     "K",
     "Tak napíšu „hlídač, který si nepřál být jmenován“."
    ],
    [
     "H",
     "To je dobrý. A kolik nás takových je?"
    ],
    [
     "K",
     "Hlídačů? Jeden."
    ],
    [
     "H",
     "Tak to všichni poznají, že jsem to já!"
    ],
    [
     "K",
     "Tak napíšu „jistý pán“. Co ten jistý pán včera slyšel?"
    ],
    [
     "H",
     "Jistý pán v šest zamkl. Tyhle vrata. A vzal za kliku. Dvakrát."
    ],
    [
     "K",
     "Proč dvakrát?"
    ],
    [
     "H",
     "Protože jednou nestačí. Zkuste si to."
    ],
    [
     "*",
     "Karel naznačí, že bere za kliku."
    ],
    [
     "H",
     "Ještě jednou."
    ],
    [
     "*",
     "Karel vezme za kliku podruhé."
    ],
    [
     "H",
     "Vidíte. A teď máte klid. No a ve čtvrt na osm slyším stav. Ťuk, ťuk, šššš."
    ],
    [
     "K",
     "A co jste dělal?"
    ],
    [
     "H",
     "Stál jsem."
    ],
    [
     "K",
     "A potom?"
    ],
    [
     "H",
     "Potom jsem ještě chvíli stál."
    ],
    [
     "K",
     "Šel jste se tam podívat?"
    ],
    [
     "H",
     "Jistý pán tam nešel."
    ],
    [
     "K",
     "Bál se?"
    ],
    [
     "H",
     "To tam nepište."
    ],
    [
     "K",
     "A jak to skončilo?"
    ],
    [
     "H",
     "Zavolal jsem na ni, ať toho nechá. A ona přestala."
    ],
    [
     "K",
     "Kdo ona?"
    ],
    [
     "H",
     "Kdo co?"
    ],
    [
     "K",
     "Řekl jste ona. Vy víte, kdo tam byl?"
    ],
    [
     "H",
     "Já už musím na obchůzku."
    ],
    [
     "*",
     "Rychle odejde."
    ]
   ],
   "cas": "Václav naučí děti rytmus stavu. Dvakrát ťuknout, jednou přejet dlaní.",
   "cestou": {
    "H": "Já řekl Anno. Ale ona je dvacet let mrtvá, tak co tu plácám.",
    "K": "Slyšeli jste to? Řekl ona. Kdo je ona?"
   }
  },
  "2E": {
   "id": "2E",
   "blok": 2,
   "misto": "tkalcovna",
   "nazev": "Dej znamení",
   "kdo": [
    "A",
    "E"
   ],
   "radky": [
    [
     "*",
     "Anna sedí a tká. Emanuel přijde, rozhlédne se a zvedne ruce."
    ],
    [
     "E",
     "Duchu této továrny! Jsi-li zde, dej znamení!"
    ],
    [
     "*",
     "Anna: ťuk, ťuk, šššš."
    ],
    [
     "E",
     "(dětem) Slyšeli jste to?"
    ],
    [
     "A",
     "To jsem já."
    ],
    [
     "E",
     "Slečno, prosím vás, já tu pracuju. Duchu! Dej znamení!"
    ],
    [
     "*",
     "Ťuk, ťuk, šššš."
    ],
    [
     "E",
     "Slečno! Nemohla byste na chvíli přestat?"
    ],
    [
     "A",
     "Můžu. Ale pak neuslyšíte nic."
    ],
    [
     "E",
     "Kdo jste?"
    ],
    [
     "A",
     "Anna. Já tu tkám."
    ],
    [
     "E",
     "A budete tu ještě dlouho?"
    ],
    [
     "A",
     "Jak dlouho potřebujete?"
    ],
    [
     "E",
     "Já tu čekám na ducha."
    ],
    [
     "A",
     "Tak si sedněte. To může trvat."
    ],
    [
     "E",
     "A neviděla jste tu ducha? Včera v noci tu prý někdo tkal."
    ],
    [
     "A",
     "To jsem byla já."
    ],
    [
     "E",
     "Ale bylo zamčeno."
    ],
    [
     "A",
     "Mně to nevadí."
    ],
    [
     "E",
     "A nebyla vám zima?"
    ],
    [
     "A",
     "Už dvacet let mi není zima."
    ],
    [
     "*",
     "Emanuel se pomalu otočí k dětem."
    ],
    [
     "E",
     "Vy ji taky vidíte, že ano?"
    ],
    [
     "A",
     "Vidí mě, kdo mě hledá. Vy jste mě přece hledal."
    ],
    [
     "E",
     "Čtrnáct let. Čtrnáct let volám duchy a nikdy žádný nepřišel."
    ],
    [
     "A",
     "A neříkal jste jim náhodou, ať na chvíli přestanou?"
    ],
    [
     "*",
     "Emanuel si musí sednout."
    ],
    [
     "A",
     "Pojďte, něco vám ukážu. U pana ředitele je lepší světlo."
    ]
   ],
   "cas": "Emanuel poprosí děti, ať mu ukážou, jak ten stav zní. Anna je opravuje.",
   "cestou": {
    "A": "Pan ředitel mě nevidí. Když tam bude, tak se nelekněte.",
    "E": "Ona je opravdová. Co se říká opravdovému duchovi?"
   }
  },
  "3A": {
   "id": "3A",
   "blok": 3,
   "misto": "náměstí",
   "nazev": "Jenom jednu otázku",
   "kdo": [
    "R",
    "K"
   ],
   "radky": [
    [
     "K",
     "Slečno, jenom jednu otázku."
    ],
    [
     "R",
     "Byla jsem v hospodě sama."
    ],
    [
     "K",
     "Na to jsem se neptal."
    ],
    [
     "R",
     "Tak dobře."
    ],
    [
     "K",
     "A s kým jste tam nebyla?"
    ],
    [
     "R",
     "S nikým. Chtěl jste jednu otázku."
    ],
    [
     "K",
     "Hlídač říká, že v noci jel nějaký stav. Nevíte čí?"
    ],
    [
     "R",
     "Můj. Podívejte. Tohle na něm ráno bylo. (ukáže tři červené stehy)"
    ],
    [
     "K",
     "Tři čárky. To mohl vyšít kdokoli."
    ],
    [
     "R",
     "Nemohl. To není vyšité. Je to utkané dovnitř, podívejte se zezadu. A červenou nit tu nikdo nemá. My celý týden tkáme jenom bílá prostěradla."
    ],
    [
     "K",
     "Jenom?"
    ],
    [
     "R",
     "Jenom. Proč? Co jiného bychom asi tkali?"
    ],
    [
     "K",
     "Já nevím. Já se jen ptám. A můžu si tu látku vzít do novin?"
    ],
    [
     "R",
     "Nemůžete. A na tom stavu je ustřižený celý konec. Prý si ho vzal pan ředitel."
    ],
    [
     "K",
     "Ředitel? K čemu?"
    ],
    [
     "R",
     "Mně nic neřekl. Dneska se mi vyhýbá."
    ],
    [
     "K",
     "Jak se vyhýbá?"
    ],
    [
     "R",
     "Ráno mě uviděl na schodech, otočil se a šel zpátky nahoru."
    ],
    [
     "K",
     "Třeba něco zapomněl."
    ],
    [
     "R",
     "Třikrát?"
    ],
    [
     "K",
     "Kdy jste šla včera domů?"
    ],
    [
     "R",
     "Před šestou. Můžete se zeptat tety."
    ],
    [
     "K",
     "Dobře. Kde ji najdu?"
    ],
    [
     "R",
     "Víte co, tety se radši neptejte."
    ],
    [
     "K",
     "Proč?"
    ],
    [
     "R",
     "Protože ona by se pak ptala mě."
    ],
    [
     "*",
     "Karel něco škrtne."
    ],
    [
     "K",
     "Teta škrtnuta."
    ]
   ],
   "cas": "Karel nakreslí ty tři stehy do sešitu a děti rozhodnou, jestli to má správně.",
   "cestou": {
    "K": "Ředitel něco vystřihl a mlčí o tom. To si zapíšu dvakrát.",
    "R": "Ustřihne kus látky a vyhýbá se mi. On o tom praporu ví!"
   }
  },
  "3B": {
   "id": "3B",
   "blok": 3,
   "misto": "strojovna",
   "nazev": "Kolo bez řetězu",
   "kdo": [
    "J",
    "H"
   ],
   "radky": [
    [
     "H",
     "Tak co? Je tam ten řemen?"
    ],
    [
     "J",
     "Je. Zamčený ve skříňce. Nikdo na něj nesahal."
    ],
    [
     "H",
     "No vidíte!"
    ],
    [
     "J",
     "Co vidím?"
    ],
    [
     "H",
     "Já nevím. Doufal jsem, že vy."
    ],
    [
     "J",
     "Pojďte sem. Ukažte ruku. Vy jste motor. Točte rukou, takhle. Já jsem stav. (natáhne vlastní ruku) A mezi námi je řemen. Když se točíte vy, točím se i já."
    ],
    [
     "*",
     "Oba točí rukou."
    ],
    [
     "J",
     "Teď ten řemen sundám. Vy se točíte. A já?"
    ],
    [
     "H",
     "Vy taky."
    ],
    [
     "J",
     "Ne! Já stojím."
    ],
    [
     "H",
     "Ale včera jste se točil."
    ],
    [
     "J",
     "Já ne. Ten stav."
    ],
    [
     "H",
     "No právě."
    ],
    [
     "*",
     "Oba přestanou."
    ],
    [
     "J",
     "Co jste slyšel? Úplně přesně."
    ],
    [
     "H",
     "Ťuk, ťuk, šššš. A to šššš o kousek později."
    ],
    [
     "J",
     "To je ta stav od Růženy. Od slečny Vítové. Ta se tak vždycky opozdí."
    ],
    [
     "H",
     "Slečna Vítová?"
    ],
    [
     "J",
     "Ten stav!"
    ],
    [
     "H",
     "A jak víte, že se opozdí?"
    ],
    [
     "J",
     "Já ho pořád spravuju."
    ],
    [
     "H",
     "A on se pořád opozdí?"
    ],
    [
     "J",
     "Já… já na tom pracuju."
    ],
    [
     "H",
     "Napíšete mi to sem do knihy? Že jste ten řemen opravdu sundal. Ať si nemyslí, že jsem blázen."
    ],
    [
     "J",
     "(píše) „Tři čtvrtě na šest, řemen sundán. Berger.“"
    ],
    [
     "H",
     "(píše) „Čtvrt na osm, stav jede. Hruška.“"
    ],
    [
     "J",
     "Teď vypadáme jako blázni oba."
    ],
    [
     "H",
     "To je lepší. Ve dvou."
    ]
   ],
   "cas": "Josef zopakuje řemen s dětmi. Jedno je motor, druhé stav a drží se za ruce. Pak se pustí.",
   "cestou": {
    "J": "Řemen tam je. A stav jel. Co já řeknu Růženě?",
    "H": "Já vím, co jsem slyšel. Já ten stav znám dvacet let."
   }
  },
  "3C": {
   "id": "3C",
   "blok": 3,
   "misto": "chodba",
   "nazev": "Neobvykle v pět",
   "kdo": [
    "Z",
    "V"
   ],
   "radky": [
    [
     "Z",
     "Pane řediteli, vyhláška na vrata. Můžu? „Dnes končíme jako obvykle v šest hodin.“"
    ],
    [
     "V",
     "V pět."
    ],
    [
     "Z",
     "Jako obvykle v pět?"
    ],
    [
     "V",
     "Ne. Neobvykle v pět."
    ],
    [
     "Z",
     "(píše) „Dnes končíme neobvykle v pět.“ To se budou ptát proč."
    ],
    [
     "V",
     "Tak to vynechte."
    ],
    [
     "Z",
     "Co? Neobvykle, nebo v pět?"
    ],
    [
     "V",
     "Neobvykle."
    ],
    [
     "Z",
     "„Dnes končíme v pět.“ A zaplatíte jim tu hodinu?"
    ],
    [
     "V",
     "Samozřejmě."
    ],
    [
     "Z",
     "Tak to tam napíšu! Budou mít radost."
    ],
    [
     "V",
     "Nebudou. Když ředitel platí za nic, tak se lidi leknou."
    ],
    [
     "Z",
     "A mají se leknout?"
    ],
    [
     "*",
     "Vilém neodpoví."
    ],
    [
     "Z",
     "(šeptem) Pane řediteli, jestli vás někdo vydírá, mrkněte."
    ],
    [
     "*",
     "Vilém mrkne."
    ],
    [
     "Z",
     "Já to věděla!"
    ],
    [
     "V",
     "Něco mi spadlo do oka. A potřebuju toho strojníka. Josefa Bergera. V pět vypne proud v celé továrně."
    ],
    [
     "Z",
     "V celé? To tu bude tma."
    ],
    [
     "V",
     "V pět už tu nikdo nebude. Nic mu nevysvětlujte. Já mu to pak řeknu sám."
    ],
    [
     "Z",
     "A co mám říkat ostatním?"
    ],
    [
     "V",
     "Že nic nevíte."
    ],
    [
     "Z",
     "To já nic nevím."
    ],
    [
     "V",
     "Výborně."
    ],
    [
     "Z",
     "A kdyby se někdo ptal, kdo mi řekl, že nic nevím?"
    ],
    [
     "V",
     "Já."
    ],
    [
     "Z",
     "(píše) „Nic nevím. Podepsán ředitel.“"
    ],
    [
     "V",
     "To nepište!"
    ]
   ],
   "cas": "Zdenka přečte vyhlášku dětem: „Kdybyste tohle četli na vratech, co byste si mysleli?“",
   "cestou": {
    "Z": "Vypnout proud v celé továrně! V detektivce se po tmě vždycky něco stane.",
    "V": "Jdu se tam podívat ještě jednou. Třeba se mi to jen zdálo."
   }
  },
  "3D": {
   "id": "3D",
   "blok": 3,
   "misto": "hospoda",
   "nazev": "Ta prostřední Anna",
   "kdo": [
    "B",
    "M"
   ],
   "radky": [
    [
     "*",
     "Albína počítá. Marie si přisedne a hned mluví."
    ],
    [
     "M",
     "Slečno Burešová, máte ty staré výplatní knihy?"
    ],
    [
     "B",
     "Sto dvacet sedm. Mám. Sto dvacet osm."
    ],
    [
     "M",
     "Ze šestnáctého roku?"
    ],
    [
     "B",
     "Sto dvacet… Paní ředitelová. Teď musím začít znovu."
    ],
    [
     "M",
     "Hledám jednu Annu."
    ],
    [
     "B",
     "Příjmení?"
    ],
    [
     "M",
     "To si nepamatuju. Voněla mýdlem."
    ],
    [
     "B",
     "To v knize nemám. (listuje) Anna Malá. Anna Velká."
    ],
    [
     "M",
     "Ta moje byla tak prostřední."
    ],
    [
     "B",
     "Anna Koutná."
    ],
    [
     "M",
     "To je ona! Co je to u ní namalované?"
    ],
    [
     "B",
     "Tři červené čárky. Ta poslední má očko."
    ],
    [
     "*",
     "Marie vedle knihy položí ústřižek. Je to stejné."
    ],
    [
     "B",
     "Kde jste to vzala?"
    ],
    [
     "M",
     "Můj muž to dneska ráno vystřihl ze stavu."
    ],
    [
     "B",
     "Dneska? Paní ředitelová, ona umřela v prosinci. Před dvaceti lety. Tady tatínek platil věnec."
    ],
    [
     "M",
     "Já vím. Půjčila jsem jí do rakve kapesník."
    ],
    [
     "B",
     "Půjčila?"
    ],
    [
     "M",
     "No, ještě mi ho nevrátila."
    ],
    [
     "*",
     "Ticho."
    ],
    [
     "B",
     "V knihách má všechno svůj řádek. Tohle ne. Kdo ještě ty stehy zná?"
    ],
    [
     "M",
     "Já. A hlídač. Ten ji znal."
    ],
    [
     "B",
     "Pan Hruška? Jak dobře?"
    ],
    [
     "M",
     "Zamkl ji tu."
    ],
    [
     "B",
     "Cože?"
    ],
    [
     "M",
     "Na celou noc. Omylem. Od té doby bere za kliku dvakrát."
    ],
    [
     "B",
     "To přece nedává smysl."
    ],
    [
     "M",
     "To mu říkala taky."
    ]
   ],
   "cas": "Albína dá dětem knihu a ústřižek: „Podívejte se vy, máte lepší oči. Je to stejné?“",
   "cestou": {
    "B": "Tkadlena, která je dvacet let mrtvá. Kam já to mám zapsat?",
    "M": "Jestli tu v noci tkala Anna, tak bych ráda věděla, kdo jí to platí. U nás totiž nikdo."
   }
  },
  "3E": {
   "id": "3E",
   "blok": 3,
   "misto": "ředitelna",
   "nazev": "Tady jsou dveře",
   "kdo": [
    "E",
    "A"
   ],
   "radky": [
    [
     "*",
     "Anna má složený obrázek ruky. Vilém tu teď není."
    ],
    [
     "E",
     "Slečno Anno, nezlobte se. Já bych potřeboval důkaz."
    ],
    [
     "A",
     "Čeho?"
    ],
    [
     "E",
     "Že jste duch. Mohla byste projít zdí?"
    ],
    [
     "A",
     "Proč? Tady jsou dveře."
    ],
    [
     "E",
     "Duchové přece chodí zdí."
    ],
    [
     "A",
     "A co je za tou zdí?"
    ],
    [
     "E",
     "To nevím."
    ],
    [
     "A",
     "Já taky ne. Ještě bych se tam ztratila."
    ],
    [
     "E",
     "Nebo zmizet."
    ],
    [
     "A",
     "A kdo by vám pak ukázal ten obrázek?"
    ],
    [
     "E",
     "Jaký obrázek?"
    ],
    [
     "*",
     "Anna mu ho podá. Emanuel ho rozloží a ukáže dětem."
    ],
    [
     "E",
     "Ruka. Drží paví pero. A tady z rukávu visí knoflík na niti."
    ],
    [
     "A",
     "Utkala jsem to včera v noci. Ten knoflík dneska upadne."
    ],
    [
     "E",
     "Jak to víte?"
    ],
    [
     "A",
     "Nevím. Já něco utkám a ono se to pak stane."
    ],
    [
     "E",
     "Pokaždé?"
    ],
    [
     "A",
     "Zatím ano."
    ],
    [
     "E",
     "A komu ten knoflík upadne?"
    ],
    [
     "A",
     "Zbytek pána se mi tam nevešel."
    ],
    [
     "E",
     "Nemohla byste utkat ještě kousek nahoru? Aspoň klobouk?"
    ],
    [
     "A",
     "Já si to nevybírám."
    ],
    [
     "E",
     "(dětem) Viděli jste dneska někoho s pavím perem?"
    ],
    [
     "*",
     "Počkej, co řeknou."
    ],
    [
     "A",
     "Utkala jsem dva obrázky. Tohle je ten hezčí."
    ],
    [
     "E",
     "A ten druhý?"
    ],
    [
     "A",
     "Ten má pan ředitel."
    ]
   ],
   "cas": "Emanuel prohlédne dětem rukávy, jestli jim taky nevisí knoflík.",
   "cestou": {
    "E": "Hledáme pána s pavím perem. A nic mu neříkejte, ať je to spravedlivé.",
    "A": "Ten druhý obrázek jsem tkát nechtěla. Ale ruce tkaly samy."
   }
  },
  "4A": {
   "id": "4A",
   "blok": 4,
   "misto": "náměstí",
   "nazev": "To je žebřík",
   "kdo": [
    "R",
    "J"
   ],
   "radky": [
    [
     "*",
     "Koště leží připravené na náměstí. Růžena ho vezme."
    ],
    [
     "R",
     "Drž to. Představ si, že je to ten prapor."
    ],
    [
     "J",
     "Je to koště."
    ],
    [
     "R",
     "Prapor má s žerdí dva metry. Musíme vymyslet, jak ho odneseme přes náměstí, aby si nikdo ničeho nevšiml."
    ],
    [
     "J",
     "Normálně. Na rameno."
    ],
    [
     "*",
     "Josef si dá koště na rameno, otočí se a málem s ním Růženu trefí."
    ],
    [
     "R",
     "Tak takhle ne."
    ],
    [
     "J",
     "A co když se někdo zeptá, co to je?"
    ],
    [
     "R",
     "Řekneme, že žebřík."
    ],
    [
     "J",
     "Zabalený v prostěradle?"
    ],
    [
     "R",
     "Aby mu nebyla zima."
    ],
    [
     "*",
     "Podívají se na sebe."
    ],
    [
     "J",
     "Já bych to řekl panu řediteli."
    ],
    [
     "R",
     "Ne! On ustřihl konec látky z mého stavu a celý den se mi vyhýbá. On to ví. A čeká, až se přiznáme."
    ],
    [
     "J",
     "Tak se přiznáme."
    ],
    [
     "R",
     "A víš, co udělá? Zavolá si tetu."
    ],
    [
     "J",
     "Dobře. Žebřík."
    ],
    [
     "*",
     "Jdou za sebou, koště nesou na ramenou a oba nahlas počítají kroky: jedna, dva, tři, čtyři, pět. Růžena uskočí a nechá v tom Josefa samotného."
    ],
    [
     "J",
     "Co je?"
    ],
    [
     "R",
     "Teta! …Ne. To není ona."
    ],
    [
     "J",
     "To je pán."
    ],
    [
     "R",
     "Ale koukal se úplně jako ona."
    ],
    [
     "J",
     "Já teď mám jít do strojovny. S koštětem?"
    ],
    [
     "R",
     "Nech ho tady. A tvař se, že jsi nic nenesl."
    ],
    [
     "J",
     "Já nic nenesl."
    ],
    [
     "R",
     "Vidíš, jak ti to jde."
    ]
   ],
   "cas": "Děti radí, za co by se ještě dal vydávat dvoumetrový balík v prostěradle. Růžena si vybere nejlepší nápad.",
   "cestou": {
    "J": "Ten řemen v té skříňce byl. To jsem jí v tom zmatku ani neřekl.",
    "R": "Pět kroků. K tetě je jich asi dvě stě."
   }
  },
  "4B": {
   "id": "4B",
   "blok": 4,
   "misto": "hospoda",
   "nazev": "Ještě ho tam máte",
   "kdo": [
    "K",
    "E"
   ],
   "radky": [
    [
     "*",
     "Karel píše pavím perem. V druhé ruce schovává knoflík. Emanuel si sedne naproti a dívá se mu na rukáv."
    ],
    [
     "K",
     "Hledáte něco?"
    ],
    [
     "E",
     "Ne, ne. Pište."
    ],
    [
     "*",
     "Karel píše. Emanuel se nakloní blíž."
    ],
    [
     "K",
     "Pane Kříži, vy se mi díváte na rukáv."
    ],
    [
     "E",
     "Máte tam knoflík."
    ],
    [
     "K",
     "To se u rukávů stává."
    ],
    [
     "E",
     "Ještě ho tam máte."
    ],
    [
     "K",
     "Žena mi ho ráno přišívala. Drží jako…"
    ],
    [
     "*",
     "Karel pustí knoflík na zem. Oba se na něj podívají."
    ],
    [
     "E",
     "Já to věděl!"
    ],
    [
     "K",
     "Že mám špatnou nit?"
    ],
    [
     "*",
     "Emanuel rozloží obrázek."
    ],
    [
     "K",
     "Ruka. Paví pero. Knoflík. To může být kdokoli."
    ],
    [
     "E",
     "Kolik lidí v Lomnici píše pavím perem?"
    ],
    [
     "K",
     "V Praze je to teď moderní. Stejně jste to nakreslil teď pod stolem."
    ],
    [
     "E",
     "To není kreslené. To je utkané! Od včerejška! Tady ti lidé to viděli dřív než vy."
    ],
    [
     "K",
     "(dětem) Je to pravda? Viděl to někdo z vás předtím?"
    ],
    [
     "*",
     "Počkejte, co děti řeknou."
    ],
    [
     "K",
     "Tak těm jste musel zaplatit."
    ],
    [
     "E",
     "Čím? Já mám jen chleba."
    ],
    [
     "K",
     "Kdo vám to dal?"
    ],
    [
     "E",
     "Slečna Anna v dílně. Tká věci, které se teprve stanou."
    ],
    [
     "K",
     "A co bude dál? Upadne mi celý rukáv?"
    ],
    [
     "E",
     "To nevím. U knoflíku ten obrázek končí."
    ],
    [
     "K",
     "Můžu s ní mluvit?"
    ],
    [
     "E",
     "Můžete. Jen jí neříkejte, ať projde zdí."
    ]
   ],
   "cas": "Karel chce, aby Emanuel uhodl, co má v kapse. Emanuel hádá: „Obyčejnou tužku?“ Karel ji neochotně vytáhne. „Tím pávem se totiž vůbec nedá psát.“",
   "cestou": {
    "K": "Je to trik. Musí to být trik. Nevíte, jak to udělal?",
    "E": "Tenhle obrázek se splnil. A pan ředitel má ještě jeden."
   }
  },
  "4C": {
   "id": "4C",
   "blok": 4,
   "misto": "radnice",
   "nazev": "Devět podezřelých",
   "kdo": [
    "Z",
    "B"
   ],
   "radky": [
    [
     "*",
     "Albína počítá. Zdenka přiběhne s vyhláškou a se seznamem."
    ],
    [
     "Z",
     "Slečno Burešová, já myslím, že tady jde o zločin!"
    ],
    [
     "B",
     "O jaký?"
    ],
    [
     "Z",
     "To ještě nevím. Ale podezřelých už mám devět."
    ],
    [
     "B",
     "Je nás tu deset."
    ],
    [
     "Z",
     "Sebe jsem vyloučila."
    ],
    [
     "B",
     "A mě?"
    ],
    [
     "Z",
     "Vás mám na prvním místě. Jste moc klidná."
    ],
    [
     "B",
     "Já jsem účetní."
    ],
    [
     "Z",
     "Právě."
    ],
    [
     "*",
     "Albína odloží tužku."
    ],
    [
     "B",
     "Tak co máte za stopy?"
    ],
    [
     "Z",
     "Pan ředitel ráno přiběhl z dílny celý bílý a řekl: „V pět musí být všichni venku.“"
    ],
    [
     "B",
     "Nebyl to dopis z banky?"
    ],
    [
     "Z",
     "Poštu ani neotevřel. Jen se díval na kus látky. A strojník má v pět vypnout proud. V celé továrně!"
    ],
    [
     "B",
     "Mně řekl, že by zavřel, i kdyby ty peníze měl."
    ],
    [
     "Z",
     "(píše) „Nejde o peníze.“ Tak to bude vážné."
    ],
    [
     "B",
     "A co napíšete na vrata?"
    ],
    [
     "Z",
     "„Z technických důvodů dnes končíme v pět.“"
    ],
    [
     "B",
     "Z jakých?"
    ],
    [
     "Z",
     "To se píše vždycky, když nikdo neví!"
    ],
    [
     "B",
     "Tak napište, že nikdo neví."
    ],
    [
     "Z",
     "„Z důvodů, které nikdo neví, dnes končíme v pět.“"
    ],
    [
     "B",
     "To je zatím nejpřesnější."
    ],
    [
     "Z",
     "To nemůžu dát na vrata!"
    ],
    [
     "B",
     "Kdo to nařídil?"
    ],
    [
     "Z",
     "Pan ředitel."
    ],
    [
     "B",
     "Tak napište, že pan ředitel."
    ],
    [
     "Z",
     "To pak vypadá, že neví proč."
    ],
    [
     "B",
     "A ví?"
    ],
    [
     "*",
     "Podívají se na sebe."
    ],
    [
     "Z",
     "Já se trochu bojím."
    ],
    [
     "B",
     "Já taky."
    ],
    [
     "Z",
     "Vy? Jak se to na vás pozná?"
    ],
    [
     "B",
     "Před chvílí jsem se přepočítala."
    ]
   ],
   "cas": "Zdenka vyslýchá děti: „Kde jste byli včera ve čtvrt na osm?“ Albína kontroluje, jestli jim vycházejí časy.",
   "cestou": {
    "Z": "Teď vyslechneme strojníka. Podezřelý číslo čtyři.",
    "B": "Není to kvůli penězům. Čeho se tak bojí?"
   }
  },
  "4D": {
   "id": "4D",
   "blok": 4,
   "misto": "chodba",
   "nazev": "Dlužíš mi snídani",
   "kdo": [
    "H",
    "M"
   ],
   "radky": [
    [
     "*",
     "Václav sedí a prsty ťuká rytmus stavu. Ťuk, ťuk, šššš."
    ],
    [
     "M",
     "To šššš má být delší."
    ],
    [
     "H",
     "Paní ředitelová! Vy jste mě vylekala."
    ],
    [
     "M",
     "Noční hlídač se lekne ve dne?"
    ],
    [
     "H",
     "V noci to čekám."
    ],
    [
     "M",
     "Mě to naučila Anna. Ta, co jste ji tu zamkl."
    ],
    [
     "H",
     "To bylo jednou!"
    ],
    [
     "M",
     "Na celou noc."
    ],
    [
     "H",
     "Já přece zavolal do dílny, jestli tu někdo není. A nikdo se neozval."
    ],
    [
     "M",
     "Ozvala se. Řekla: „Ještě jednu řadu.“"
    ],
    [
     "H",
     "Ale potichu!"
    ],
    [
     "M",
     "A co ráno?"
    ],
    [
     "H",
     "Ráno seděla tam, kde večer. A řekla: „Dlužíš mi snídani.“ Tak jsem jí přinesl horkou bramboru."
    ],
    [
     "M",
     "A?"
    ],
    [
     "H",
     "Že je přesolená. A že se to teda nepočítá."
    ],
    [
     "*",
     "Marie ukáže ústřižek."
    ],
    [
     "M",
     "Tohle bylo dneska ráno na stavu."
    ],
    [
     "H",
     "To jsou její stehy."
    ],
    [
     "M",
     "Pane Hruško, kdo tam včera v noci tkal?"
    ],
    [
     "H",
     "Já na ni zavolal: „Anno, nech toho.“ Jen tak. Ze zvyku."
    ],
    [
     "M",
     "A co ona?"
    ],
    [
     "H",
     "Nechala toho."
    ],
    [
     "M",
     "Takže vás poslechla?"
    ],
    [
     "H",
     "Poprvé v životě."
    ],
    [
     "M",
     "Tak se za ní běžte podívat!"
    ],
    [
     "H",
     "Když já se bojím."
    ],
    [
     "M",
     "Že vás bude strašit?"
    ],
    [
     "H",
     "Že bude chtít tu snídani."
    ]
   ],
   "cas": "Naučte děti rytmus. Půlka dělá „ťuk, ťuk“, druhá „šššš“.",
   "cestou": {
    "H": "Půjdete se mnou až dozadu, že jo? Já tam sám nechodím.",
    "M": "Duch, hlídač a brambora. A můj muž tvrdí, že se nic neděje."
   }
  },
  "4E": {
   "id": "4E",
   "blok": 4,
   "misto": "tkalcovna",
   "nazev": "Je tu nějak průvan",
   "kdo": [
    "V",
    "A"
   ],
   "radky": [
    [
     "*",
     "Vilém Annu nevidí ani neslyší. Mluví jen s dětmi. Anna sedí vedle něj a odpovídá mu."
    ],
    [
     "*",
     "Když děti řeknou, že tam někdo je, Vilém se podívá a řekne: „Kde? Tady nikdo není.“"
    ],
    [
     "V",
     "Pojďte ke mně. Něco vám ukážu, ale nikomu to neříkejte."
    ],
    [
     "A",
     "Dobrý den, pane řediteli."
    ],
    [
     "V",
     "(vytáhne obrázek) Tohle bylo dneska ráno tady na stavu. A nikdo to neutkal."
    ],
    [
     "A",
     "Já."
    ],
    [
     "V",
     "Prostě nikdo."
    ],
    [
     "A",
     "No dobře."
    ],
    [
     "V",
     "Vidíte? To jsou naše vrata. Poznal jsem je podle toho křivého prutu."
    ],
    [
     "A",
     "S tím byla práce."
    ],
    [
     "V",
     "Přišel jsem sem ráno první. Ještě byla tma."
    ],
    [
     "A",
     "Já vím. Lekl jste se a řekl jste ošklivé slovo."
    ],
    [
     "V",
     "Naštěstí mě nikdo neviděl."
    ],
    [
     "A",
     "Ne."
    ],
    [
     "V",
     "A tady za nimi je Růžena. Naše tkadlena. Všechno kolem ní je červené. Co to podle vás je?"
    ],
    [
     "*",
     "Počkejte, co děti řeknou."
    ],
    [
     "V",
     "Já si to myslím taky. Oheň."
    ],
    [
     "A",
     "Mně to taky nechtělo z prstů."
    ],
    [
     "V",
     "A tady venku je nějaký kluk. Drží se vrat a nemůže k ní. Kdo to je?"
    ],
    [
     "A",
     "Josef."
    ],
    [
     "V",
     "Kdybych aspoň věděl, kdo to je."
    ],
    [
     "A",
     "(nahlas) Josef!"
    ],
    [
     "V",
     "Je tu nějak průvan. (složí obrázek) Poslyšte, v pět nechám vypnout proud. Bez proudu nebude jiskra. A bez jiskry nebude oheň."
    ],
    [
     "A",
     "Ale bude tma."
    ],
    [
     "V",
     "Půjdu se zeptat toho spiritisty. Ten aspoň něco uslyší."
    ],
    [
     "*",
     "Anna se podívá na děti a pokrčí rameny."
    ]
   ],
   "cas": "Vilém se dětí ptá, co na obrázku ještě vidí. Anna přikyvuje, když mají pravdu.",
   "cestou": {
    "V": "Mojí ženě o tom ani slovo. Bála by se.",
    "A": "On není zlý. Jen mě neslyší."
   }
  },
  "5A": {
   "id": "5A",
   "blok": 5,
   "misto": "hospoda",
   "nazev": "Já vím všechno",
   "kdo": [
    "R",
    "M"
   ],
   "radky": [
    [
     "M",
     "Růženo, sedni si. Já vím všechno."
    ],
    [
     "R",
     "(vyděšeně) Všechno?"
    ],
    [
     "M",
     "V noci jel tvůj stav."
    ],
    [
     "R",
     "V noci? V noci ne! Jenom po práci!"
    ],
    [
     "M",
     "Co po práci?"
    ],
    [
     "R",
     "Nic. A co víte vy?"
    ],
    [
     "M",
     "Teď se ptám já. Ta nit…"
    ],
    [
     "R",
     "Já ji zaplatím!"
    ],
    [
     "M",
     "Jakou nit zaplatíš?"
    ],
    [
     "R",
     "A jakou nit myslíte vy?"
    ],
    [
     "M",
     "Červenou."
    ],
    [
     "R",
     "(oddechne si) Jo, červenou! Tu nemám. Kdybych ji měla, vypadá to úplně jinak."
    ],
    [
     "M",
     "Co vypadá jinak?"
    ],
    [
     "R",
     "Nic."
    ],
    [
     "*",
     "Marie se na ni dlouho dívá."
    ],
    [
     "M",
     "Ty něco tajíš."
    ],
    [
     "R",
     "Já ne."
    ],
    [
     "M",
     "Můj muž taky tvrdí, že ne. A tváří se u toho úplně stejně."
    ],
    [
     "*",
     "Marie ukáže ústřižek."
    ],
    [
     "M",
     "Tohle bylo ráno na tvém stavu."
    ],
    [
     "R",
     "Ty stehy! Já je mám taky. (ukáže látku) Kdo to dělal?"
    ],
    [
     "M",
     "Anna. Jedna tkadlena."
    ],
    [
     "R",
     "A ta má červenou nit?"
    ],
    [
     "M",
     "Ta je dvacet let mrtvá."
    ],
    [
     "*",
     "Chvíli nic."
    ],
    [
     "R",
     "A nevíte, kam ji dala?"
    ],
    [
     "M",
     "Růženo!"
    ],
    [
     "R",
     "Já se jen ptám."
    ],
    [
     "M",
     "Já nevím, co se tu děje, ale nebuď dneska v dílně sama. Slib mi to."
    ],
    [
     "R",
     "Slibuju. Sama tam nebudu."
    ]
   ],
   "cas": "Marie vyslýchá děti: „A co tajíte vy? Já to vidím na nose.“",
   "cestou": {
    "R": "Sama tam nebudu. Bude tam Josef. A koš na prádlo.",
    "M": "Tahle holka něco tají. Ale všechno popořadě. Napřed manžel."
   }
  },
  "5B": {
   "id": "5B",
   "blok": 5,
   "misto": "strojovna",
   "nazev": "Pro kladivo",
   "kdo": [
    "J",
    "Z"
   ],
   "radky": [
    [
     "Z",
     "Pane Bergere, já vám nesmím nic vysvětlovat. V pět vypnete proud. V celé továrně."
    ],
    [
     "J",
     "Proč?"
    ],
    [
     "Z",
     "Doufala jsem, že to víte vy."
    ],
    [
     "J",
     "Já ne. Kdo to chce?"
    ],
    [
     "Z",
     "Pan ředitel. Ještě vám to řekne sám."
    ],
    [
     "J",
     "On chce se mnou mluvit? O čem?"
    ],
    [
     "Z",
     "O proudu."
    ],
    [
     "J",
     "Jenom o proudu?"
    ],
    [
     "Z",
     "A o čem ještě?"
    ],
    [
     "J",
     "O ničem. Proud mi úplně stačí."
    ],
    [
     "Z",
     "A je to těžké?"
    ],
    [
     "J",
     "Ne. Tady je páka. Dolů, a je tma."
    ],
    [
     "Z",
     "Můžu si na ni sáhnout?"
    ],
    [
     "J",
     "Můžete. Ale ne dolů."
    ],
    [
     "*",
     "Zdenka se jí opatrně dotkne jedním prstem."
    ],
    [
     "Z",
     "Je studená."
    ],
    [
     "J",
     "(vytáhne ceduli) A pak pověsím tohle."
    ],
    [
     "Z",
     "(čte) „Nezapínat.“ Sem?"
    ],
    [
     "J",
     "Ne, ven na vrata. Tam je druhá vypínač. Kdyby ho někdo zapnul, je proud zpátky."
    ],
    [
     "Z",
     "(píše) Páka. Cedule na vrata. Konec."
    ],
    [
     "J",
     "Konec nepište. Já se pak ještě vrátím dovnitř."
    ],
    [
     "Z",
     "Pro co?"
    ],
    [
     "J",
     "Pro kladivo. Já se vždycky vracím pro kladivo."
    ],
    [
     "Z",
     "A proč si ho nevezmete rovnou?"
    ],
    [
     "J",
     "Protože ho vždycky zapomenu."
    ],
    [
     "*",
     "Zdenka se na něj podívá."
    ],
    [
     "Z",
     "Vy jste dneska nějaký nervózní."
    ],
    [
     "J",
     "Já takhle vypadám."
    ],
    [
     "Z",
     "Ne. Včera jste si celý den pískal."
    ],
    [
     "J",
     "Včera se mnou pan ředitel nechtěl mluvit."
    ],
    [
     "Z",
     "A kde jste byl včera ve čtvrt na osm?"
    ],
    [
     "J",
     "Doma. Psal jsem mamince."
    ],
    [
     "Z",
     "Může to někdo potvrdit?"
    ],
    [
     "J",
     "Maminka. V sobota. Až jí to přijde."
    ]
   ],
   "cas": "Josef ukáže dětem, kde je páka, a nechá je naznačit, jak se vypíná. „Ještě ne doopravdy. Až v pět.“",
   "cestou": {
    "J": "Páka, cedule a zpátky pro kladivo.",
    "Z": "Ten něco tají. A kladivo to nebude."
   }
  },
  "5C": {
   "id": "5C",
   "blok": 5,
   "misto": "ředitelna",
   "nazev": "To zní rozumně",
   "kdo": [
    "V",
    "E"
   ],
   "radky": [
    [
     "*",
     "Vilém má pod košilí nebo v kapse obrázek vrat. Emanuel má obrázek ruky."
    ],
    [
     "V",
     "Pane Kříži, vy jste odborník?"
    ],
    [
     "E",
     "Čtrnáct let."
    ],
    [
     "V",
     "Výborně. A jak to obvykle dopadá?"
    ],
    [
     "E",
     "Obvykle nikdo nepřijde a já jdu domů."
    ],
    [
     "V",
     "A co za to berete?"
    ],
    [
     "E",
     "Nic."
    ],
    [
     "V",
     "To je dobře. Já totiž nic nemám."
    ],
    [
     "*",
     "Vilém rozloží obrázek."
    ],
    [
     "E",
     "To jsou vrata. A za nimi… to je oheň?"
    ],
    [
     "V",
     "A v něm Růžena. Znám ji od malička. Nosila nám mléko."
    ],
    [
     "E",
     "Já mám dneska taky obrázek. (rozloží ho) Ruka, paví pero, knoflík. Ukázala mi ho slečna, která to tkala. A před chvílí ten knoflík panu novináři opravdu upadl."
    ],
    [
     "V",
     "Takže se to splní?"
    ],
    [
     "E",
     "Ten můj ano."
    ],
    [
     "V",
     "Já jsem doufal, že mi řeknete, že je to nesmysl."
    ],
    [
     "E",
     "Já taky."
    ],
    [
     "*",
     "Oba se dívají na obrázky."
    ],
    [
     "V",
     "Kde to začne hořet? Topit se v dílně nesmí. Kouřit taky ne. Zbývá elektřina. Jedna jiskra a bavlna chytne."
    ],
    [
     "E",
     "Co uděláte?"
    ],
    [
     "V",
     "V pět vypnu proud a všechny pošlu domů. A pak nechám hned zamknout. Když bude Růžena venku a vrata zamčená, nemůže se dostat dovnitř. A když není uvnitř, nemůže se jí nic stát."
    ],
    [
     "E",
     "To zní rozumně."
    ],
    [
     "V",
     "Že ano?"
    ],
    [
     "E",
     "Já bych to udělal taky tak."
    ],
    [
     "V",
     "Děkuju. To jsem potřeboval slyšet."
    ]
   ],
   "cas": "Vilém se dětí zeptá: „Co byste udělali vy? Vypnout, nebo nechat?“ Ať řeknou cokoli, poděkuje a vypne proud stejně.",
   "cestou": {
    "E": "Kdybych panu novináři o tom knoflíku řekl předem, upadl by mu taky?",
    "V": "Proud, domů, zamknout. To musí stačit."
   }
  },
  "5D": {
   "id": "5D",
   "blok": 5,
   "misto": "náměstí",
   "nazev": "Krach se píše s ch",
   "kdo": [
    "B",
    "K"
   ],
   "radky": [
    [
     "*",
     "Karel píše. Albína mu čte přes rameno."
    ],
    [
     "B",
     "Krach se píše s ch."
    ],
    [
     "K",
     "Já vím. Já to ještě nedopsal."
    ],
    [
     "B",
     "Tak to nedopisujte. My nejsme v krachu."
    ],
    [
     "K",
     "A v čem jste?"
    ],
    [
     "B",
     "Ve čtvrtku. V pátek máme na výplaty. V pondělí nám zaplatí Jičín. Mezitím je sobota a neděle a ty musíme nějak přežít."
    ],
    [
     "K",
     "A když nezaplatí?"
    ],
    [
     "B",
     "Tak je to krach."
    ],
    [
     "K",
     "Tak to můžu napsat!"
    ],
    [
     "B",
     "Když to napíšete zítra, Jičín si to přečte. Lekne se a nezaplatí. A bude to pravda. Ale kvůli vám."
    ],
    [
     "*",
     "Karel přestane psát."
    ],
    [
     "K",
     "To je teda zvláštní."
    ],
    [
     "B",
     "Tak to s penězi chodí."
    ],
    [
     "K",
     "A když nenapíšu nic?"
    ],
    [
     "B",
     "Tak možná zaplatí a za týden tu nebude o čem psát. Slíbíte mi, že do pondělí počkáte?"
    ],
    [
     "K",
     "Slíbím. (zavře sešit) A teď bez sešitu. Proč se dneska končí v pět?"
    ],
    [
     "B",
     "Nevím."
    ],
    [
     "K",
     "A kdybyste měla hádat?"
    ],
    [
     "B",
     "Já nehádám. Já počítám."
    ],
    [
     "K",
     "Kvůli penězům?"
    ],
    [
     "B",
     "Ptala jsem se ho. Prý by zavřel, i kdyby je měl."
    ],
    [
     "K",
     "Takže se bojí něčeho jiného."
    ],
    [
     "B",
     "To jste řekl vy."
    ]
   ],
   "cas": "Karel nechá děti vymyslet titulek, který nikomu neublíží.",
   "cestou": {
    "K": "Kdybych napsal, že zkrachují, tak zkrachují. To jsem ještě nezažil.",
    "B": "Vy jste to slyšeli. Slíbil to. Kdyby něco, jste svědci."
   }
  },
  "5E": {
   "id": "5E",
   "blok": 5,
   "misto": "tkalcovna",
   "nazev": "O dvacet let",
   "kdo": [
    "A",
    "H"
   ],
   "radky": [
    [
     "*",
     "Anna tká. Václav přijde a zastaví se daleko od ní."
    ],
    [
     "A",
     "Jdeš pozdě."
    ],
    [
     "H",
     "Anno?"
    ],
    [
     "A",
     "O dvacet let. A bez snídaně."
    ],
    [
     "H",
     "(sáhne do kapsy) Já nevěděl, že tu budeš."
    ],
    [
     "A",
     "Kde bych byla? Zamkl jsi."
    ],
    [
     "H",
     "To bylo jednou!"
    ],
    [
     "A",
     "Stačilo."
    ],
    [
     "*",
     "Václav přijde blíž a opatrně si sedne."
    ],
    [
     "H",
     "To včera jsi byla ty."
    ],
    [
     "A",
     "Byla. A ty jsi na mě křičel."
    ],
    [
     "H",
     "Já nekřičel. Já se bál."
    ],
    [
     "A",
     "Ty se bojíš nahlas."
    ],
    [
     "H",
     "Anno, tys umřela kvůli tomu, že jsem tě tu zamkl?"
    ],
    [
     "A",
     "Ale ne. Umřela jsem až v zimě. Na chřipku."
    ],
    [
     "H",
     "A já si to dvacet let vyčítám!"
    ],
    [
     "A",
     "Tu chřipku?"
    ],
    [
     "H",
     "Ne. Tu noc."
    ],
    [
     "A",
     "To je v pořádku. Tu noc si vyčítej."
    ],
    [
     "*",
     "Václav přikývne. Zaslouží si to."
    ],
    [
     "H",
     "Já ale tenkrát zavolal, jestli tu někdo není."
    ],
    [
     "A",
     "Ode dveří. A já řekla: „Ještě jednu řadu.“"
    ],
    [
     "H",
     "To jsem neslyšel."
    ],
    [
     "A",
     "Tak mi něco slib. Až budeš dneska zamykat, dojdi až sem dozadu. Když tu někdo sedí potichu, ode dveří ho nevidíš."
    ],
    [
     "H",
     "Dojdu. Slibuju. A zítra ti přinesu tu snídani."
    ],
    [
     "A",
     "Moc ji nesol."
    ],
    [
     "H",
     "Já ji nikdy moc nesolil."
    ],
    [
     "A",
     "Vašku. Vždycky."
    ]
   ],
   "cas": "Václav se dětí zeptá, jestli nemá někdo v kapse bramboru. Vezme cokoli k jídlu, Anna to pochválí a vrátí.",
   "cestou": {
    "H": "Vy jste ji taky viděli, že jo? Řekněte, že jo.",
    "A": "Dvacet let si vyčítá chřipku. To je celý on."
   }
  },
  "6A": {
   "id": "6A",
   "blok": 6,
   "misto": "náměstí",
   "nazev": "Generálka",
   "kdo": [
    "R",
    "J"
   ],
   "radky": [
    [
     "R",
     "Tak ještě jednou. Já nesu prapor a ty jsi hlídač."
    ],
    [
     "J",
     "Proč já jsem hlídač?"
    ],
    [
     "R",
     "Protože máš přísný obličej."
    ],
    [
     "J",
     "To je můj normální obličej."
    ],
    [
     "*",
     "Růžena nese pomyslný dvoumetrový balík. Josef se jí postaví do cesty."
    ],
    [
     "J",
     "Stát! Co to nesete?"
    ],
    [
     "R",
     "Žebřík."
    ],
    [
     "J",
     "Tak pojďte dál."
    ],
    [
     "R",
     "Josefe! Máš se zeptat, proč je v prostěradle!"
    ],
    [
     "J",
     "Já ti to věřil."
    ],
    [
     "R",
     "Ty jsi hrozný hlídač."
    ],
    [
     "J",
     "Ty jsi hrozný zloděj."
    ],
    [
     "*",
     "Oba si toho váží."
    ],
    [
     "R",
     "Dobře. Kdy to uděláme?"
    ],
    [
     "J",
     "V pět mám vypnout proud a pověsit ceduli na vrata. Všichni půjdou domů."
    ],
    [
     "R",
     "Tak to je ono! Teď ho nepronesu, Zdenka stojí u vrat a všechno si píše. Počkám v dílně, až budou pryč."
    ],
    [
     "J",
     "Potmě?"
    ],
    [
     "R",
     "Pět minut. Vypneš proud, pověsíš ceduli a vrátíš se pro mě. Já to sama neunesu."
    ],
    [
     "J",
     "A když tě tam někdo najde?"
    ],
    [
     "R",
     "Řeknu, že jsem dodělávala. A sama tam nebudu, to jsem slíbila paní ředitelové."
    ],
    [
     "J",
     "Ale pět minut tam sama budeš."
    ],
    [
     "R",
     "Pět minut se nepočítá."
    ],
    [
     "J",
     "A co za to dostanu?"
    ],
    [
     "R",
     "Lístek na hasičský ples."
    ],
    [
     "J",
     "Já neumím tancovat."
    ],
    [
     "R",
     "Hasiči taky ne."
    ],
    [
     "*",
     "Podají si na to ruce jako dva zloději. A oba se zapomenou pustit. Pak si toho všimnou."
    ]
   ],
   "cas": "Hlídače hrají děti. Ptají se Růženy, co to nese, a nesmějí se nechat odbýt.",
   "cestou": {
    "R": "Pět minut. Potřebuju tam zůstat jen o pět minut déle.",
    "J": "Vypnout, ceduli ven, zpátky pro Růženu a prapor. To si zapamatuju."
   }
  },
  "6B": {
   "id": "6B",
   "blok": 6,
   "misto": "ředitelna",
   "nazev": "Máš jednu košili",
   "kdo": [
    "V",
    "M"
   ],
   "radky": [
    [
     "M",
     "Tři koruny, Viléme."
    ],
    [
     "V",
     "Jaké tři koruny?"
    ],
    [
     "M",
     "„Ženě nic neříkejte.“ Za to jsme mohli mít dort. Ukaž mi ten obrázek."
    ],
    [
     "V",
     "Jaký obrázek?"
    ],
    [
     "M",
     "Ten, co máš pod košilí."
    ],
    [
     "V",
     "Pod kterou košilí?"
    ],
    [
     "M",
     "Viléme. Máš jednu košili."
    ],
    [
     "*",
     "Vilém jí obrázek dá. Marie ho rozloží a přestane se usmívat."
    ],
    [
     "M",
     "To je Růžena."
    ],
    [
     "V",
     "Ano."
    ],
    [
     "M",
     "A za ní hoří."
    ],
    [
     "V",
     "Ano."
    ],
    [
     "M",
     "Proč jsi mi to neřekl?"
    ],
    [
     "V",
     "Abys neměla strach."
    ],
    [
     "M",
     "A ty nemáš?"
    ],
    [
     "V",
     "Já ho mám od rána za oba."
    ],
    [
     "M",
     "Tak proto sis ráno osolil kávu."
    ],
    [
     "V",
     "Tys to viděla?"
    ],
    [
     "M",
     "Vypil jsi ji celou. Řekl jsi to Růženě?"
    ],
    [
     "V",
     "Jak? „Dobré ráno, slečno, mám o vás ošklivý obrázek“?"
    ],
    [
     "M",
     "Třeba tak!"
    ],
    [
     "V",
     "Nevím, co jí mám říct. Tak se jí celý den vyhýbám."
    ],
    [
     "M",
     "A kdo je ten kluk za vraty?"
    ],
    [
     "V",
     "Nevím. Někdo, kdo k ní chce a nemůže."
    ],
    [
     "M",
     "Co s tím uděláš?"
    ],
    [
     "V",
     "V pět vypnu proud, všichni půjdou domů a zamkneme. Kdo je venku, tomu se nic nestane."
    ],
    [
     "M",
     "A Růžena bude venku?"
    ],
    [
     "V",
     "Postarám se o to."
    ],
    [
     "M",
     "Já ji radši půjdu najít."
    ]
   ],
   "cas": "Marie ukáže obrázek dětem: „Neznáte toho kluka? Podívejte se mu na ruce.“",
   "cestou": {
    "M": "Ten kluk vypadá hodně nešťastně. Kdo to je?",
    "V": "Slíbil jsem jí to. Takže to teď musí vyjít."
   }
  },
  "6C": {
   "id": "6C",
   "blok": 6,
   "misto": "chodba",
   "nazev": "Hotovo není pryč",
   "kdo": [
    "Z",
    "H"
   ],
   "radky": [
    [
     "*",
     "Zdenka má seznam a tužku."
    ],
    [
     "Z",
     "Pane Hruško, potřebuju udělat rekonstrukci!"
    ],
    [
     "H",
     "Já na nic nesahal."
    ],
    [
     "Z",
     "V pět mají jít všichni domů a já musím vědět, kdo odešel. Vy budete tkadlena."
    ],
    [
     "H",
     "Já?"
    ],
    [
     "Z",
     "Paní Jandová. A já jsem vrata."
    ],
    [
     "H",
     "A jaká je ta paní Jandová?"
    ],
    [
     "Z",
     "Větší než vy. A víc mluví."
    ],
    [
     "H",
     "Víc než já? To bude dřina. (vysokým hlasem) Na shledanou, slečno! Mám hotovo!"
    ],
    [
     "Z",
     "Na shledanou, paní Jandová. (udělá čárku) Hotovo. Výborně."
    ],
    [
     "*",
     "Václav projde kolem ní, otočí se a po špičkách se jí vrátí za záda."
    ],
    [
     "Z",
     "To jde dobře. Kdo je další?"
    ],
    [
     "H",
     "(za ní) Zase já."
    ],
    [
     "Z",
     "Co tu děláte? Vy už jste doma!"
    ],
    [
     "H",
     "Zapomněla jsem si šátek."
    ],
    [
     "Z",
     "Ale já vás mám odškrtnutou!"
    ],
    [
     "H",
     "No a já jsem uvnitř."
    ],
    [
     "Z",
     "Tak to bych tu paní Jandovou zamkla."
    ],
    [
     "H",
     "Chudák ženská."
    ],
    [
     "Z",
     "Řekla, že má hotovo!"
    ],
    [
     "H",
     "Hotovo není pryč."
    ],
    [
     "*",
     "Zdenka se zarazí a zapíše si to."
    ],
    [
     "Z",
     "„Hotovo není pryč.“ To je jako z detektivky! Udělám dva sloupce. „Má hotovo“ a „Odešla“. Pamatujte si to taky."
    ],
    [
     "H",
     "Slečno, já to vymyslel."
    ]
   ],
   "cas": "Zkuste to s dětmi. Jsou tkadleny, říkají „mám hotovo“ a zkoušejí se vrátit tak, aby si jich Zdenka nevšimla.",
   "cestou": {
    "Z": "Dva sloupce. Že to nikoho nenapadlo dřív.",
    "H": "Hotovo není pryč. To je dobrý, co?"
   }
  },
  "6D": {
   "id": "6D",
   "blok": 6,
   "misto": "hospoda",
   "nazev": "Jeden kus",
   "kdo": [
    "B",
    "E"
   ],
   "radky": [
    [
     "B",
     "Pane Kříži, musím vás zapsat do výdajů. Co jste nás stál?"
    ],
    [
     "E",
     "Nic."
    ],
    [
     "B",
     "Jídlo?"
    ],
    [
     "E",
     "Přinesl jsem si chleba."
    ],
    [
     "B",
     "Cesta?"
    ],
    [
     "E",
     "Přišel jsem pěšky. Ze Semil."
    ],
    [
     "B",
     "To jste musel vyjít hned ráno."
    ],
    [
     "E",
     "V telegramu stálo „ihned“."
    ],
    [
     "B",
     "Tak vás nemám kam zapsat."
    ],
    [
     "E",
     "To se mi stává."
    ],
    [
     "B",
     "A mluvil jste tu s nějakým duchem? Mám tu kolonku „výsledek“."
    ],
    [
     "E",
     "S jedním."
    ],
    [
     "B",
     "(píše) „Jeden kus.“ Jméno?"
    ],
    [
     "E",
     "Anna. Tká tam vzadu v dílně. Podepisuje se takhle. (nakreslí prstem tři čárky, u poslední očko)"
    ],
    [
     "*",
     "Albína přestane psát. Otevře starou knihu."
    ],
    [
     "B",
     "Takhle?"
    ],
    [
     "E",
     "Přesně takhle!"
    ],
    [
     "B",
     "Anna Koutná, tkadlena. Umřela před dvaceti lety."
    ],
    [
     "E",
     "Ano. To by odpovídalo."
    ],
    [
     "*",
     "Ticho."
    ],
    [
     "B",
     "Pane Kříži, a byl tam ještě někdo?"
    ],
    [
     "E",
     "Koho hledáte?"
    ],
    [
     "B",
     "Tatínka. Dělal účetního přede mnou."
    ],
    [
     "E",
     "Neviděl jsem ho. Mrzí mě to."
    ],
    [
     "B",
     "On by se stejně ukázal jenom v pracovní době."
    ],
    [
     "E",
     "Teď je pracovní doba."
    ],
    [
     "*",
     "Albína se rozhlédne po hospodě. Nic."
    ],
    [
     "B",
     "To nic. Kdybyste ho potkal, řekněte mu, že mi to vychází."
    ]
   ],
   "cas": "Albína zapíše do výdajů i děti: „Jméno? A co jste nás stáli?“",
   "cestou": {
    "E": "Tři čárky a očko. Teď už to víme jistě.",
    "B": "Jeden duch, nula korun. Takhle levně nás ještě nikdo nenavštívil."
   }
  },
  "6E": {
   "id": "6E",
   "blok": 6,
   "misto": "tkalcovna",
   "nazev": "Zítřejší noviny",
   "kdo": [
    "K",
    "A"
   ],
   "radky": [
    [
     "K",
     "Dobrý den, hledám slečnu Annu."
    ],
    [
     "A",
     "Vám upadl knoflík."
    ],
    [
     "K",
     "Kdo vám to řekl?"
    ],
    [
     "A",
     "Nikdo. Já to utkala."
    ],
    [
     "K",
     "Dobře. Kolik vám za to pan Kříž platí?"
    ],
    [
     "A",
     "Nic. Já už výplatu neberu."
    ],
    [
     "K",
     "Tak mi taky něco předpovězte. Bude zítra pršet?"
    ],
    [
     "A",
     "To nevím."
    ],
    [
     "K",
     "Kdo vyhraje v neděli fotbal?"
    ],
    [
     "A",
     "To taky nevím."
    ],
    [
     "K",
     "Vy toho teda moc nevíte."
    ],
    [
     "A",
     "Vím, co utkám. Včera to byl váš knoflík a oheň."
    ],
    [
     "*",
     "Karel zvedne hlavu od sešitu."
    ],
    [
     "K",
     "Jaký oheň?"
    ],
    [
     "A",
     "Tady v dílně. Ten obrázek má pan ředitel."
    ],
    [
     "K",
     "Viděl ho ještě někdo?"
    ],
    [
     "A",
     "Pár lidí. Každý z nich to ví a nikdo to pořádně neřekl nahlas."
    ],
    [
     "K",
     "Proto dneska zavírá v pět!"
    ],
    [
     "A",
     "Ano."
    ],
    [
     "K",
     "A to se opravdu stane?"
    ],
    [
     "A",
     "To nevím. Tam mi obrázek končí. (chvíli mlčí) Napíšete to do novin?"
    ],
    [
     "K",
     "Nemůžu. Nemám důkaz."
    ],
    [
     "A",
     "Máte rukáv bez knoflíku."
    ],
    [
     "*",
     "Karel se na něj podívá."
    ],
    [
     "K",
     "Jak se jmenujete celým jménem?"
    ],
    [
     "A",
     "Anna Koutná. Napište to hezky, prosím. V novinách jsem ještě nebyla."
    ]
   ],
   "cas": "Karel se dětí zeptá, jestli slečně Anně věří, a hlasy si zapíše.",
   "cestou": {
    "K": "Mám svědkyni, které nikdo neuvěří. A já jí asi věřím.",
    "A": "Všichni se ptají, co bude. Nikdo se nezeptá, jak se mám."
   }
  },
  "7A": {
   "id": "7A",
   "blok": 7,
   "misto": "hospoda",
   "nazev": "Mám hotovo",
   "kdo": [
    "R",
    "B"
   ],
   "radky": [
    [
     "R",
     "Slečno Burešová, kolik mi strhnete, když budu pět minut jen tak sedět?"
    ],
    [
     "B",
     "Kde?"
    ],
    [
     "R",
     "U stavu."
    ],
    [
     "B",
     "Kdy?"
    ],
    [
     "R",
     "Dneska v pět. Až půjdou všichni domů."
    ],
    [
     "B",
     "Vy chcete zůstat v práci, když nemusíte?"
    ],
    [
     "R",
     "Já mám ten stav ráda."
    ],
    [
     "B",
     "To jsem si všimla. Od pondělí spotřeboval čtyři cívky modré. Na bílá prostěradla."
    ],
    [
     "*",
     "Růžena se zarazí. Albína se tváří dál přísně."
    ],
    [
     "R",
     "Vy to víte!"
    ],
    [
     "B",
     "Já jen počítám. Píšu to do odpadu."
    ],
    [
     "R",
     "A pan ředitel?"
    ],
    [
     "B",
     "Pan ředitel mi zakázal o tom mluvit."
    ],
    [
     "R",
     "Takže se zlobí!"
    ],
    [
     "B",
     "To jsem neřekla. A víc vám říct nemůžu, protože mi to zakázal."
    ],
    [
     "R",
     "Takže se zlobí hodně!"
    ],
    [
     "*",
     "Albína si povzdechne."
    ],
    [
     "B",
     "Poradím vám aspoň něco. Kdyby se vás někdo ptal, řekněte, že máte hotovo. To je pravda a nikdo se nebude ptát dál."
    ],
    [
     "R",
     "„Mám hotovo.“"
    ],
    [
     "B",
     "Vidíte, jak to jde."
    ],
    [
     "R",
     "A kdyby se ptali dvakrát?"
    ],
    [
     "B",
     "Tak to řekněte dvakrát."
    ],
    [
     "R",
     "Mám hotovo, mám hotovo."
    ],
    [
     "B",
     "Takhle ne. To je podezřelé."
    ],
    [
     "R",
     "Děkuju! Přijďte v sobotu na ples. Pro vás zadarmo."
    ],
    [
     "B",
     "Zadarmo? To nemám kam zapsat."
    ]
   ],
   "cas": "Růžena s dětmi zkouší říkat „mám hotovo“ tak, aby jim to Albína věřila.",
   "cestou": {
    "R": "Mám hotovo. To není lež. Já mám opravdu hotovo.",
    "B": "Pět minut. Co se může stát za pět minut?"
   }
  },
  "7B": {
   "id": "7B",
   "blok": 7,
   "misto": "chodba",
   "nazev": "Dvoumetrové kladivo",
   "kdo": [
    "J",
    "K"
   ],
   "radky": [
    [
     "*",
     "Josef nese ceduli Nezapínat a píská si."
    ],
    [
     "K",
     "Pane Bergere, může jet stav bez řemene?"
    ],
    [
     "J",
     "Nemůže."
    ],
    [
     "K",
     "A včera jel."
    ],
    [
     "J",
     "Jel."
    ],
    [
     "K",
     "Můžu to takhle napsat?"
    ],
    [
     "J",
     "Jestli vám to někdo vytiskne."
    ],
    [
     "K",
     "A co to nesete?"
    ],
    [
     "J",
     "V pět vypnu proud. A tohle pověsím ven na vrata."
    ],
    [
     "K",
     "A pak máte padla."
    ],
    [
     "J",
     "Pak se ještě vrátím dovnitř."
    ],
    [
     "K",
     "Pro co?"
    ],
    [
     "J",
     "Pro kladivo."
    ],
    [
     "K",
     "A to kladivo má náhodou dva metry?"
    ],
    [
     "*",
     "Josef přestane pískat."
    ],
    [
     "J",
     "Jak to víte?"
    ],
    [
     "K",
     "Půl města vidělo, jak na náměstí trénujete s koštětem."
    ],
    [
     "J",
     "(šeptem) Je to prapor pro hasiče. Děláme ho tajně. Růžena ho hlídá v dílna."
    ],
    [
     "K",
     "Proč tajně?"
    ],
    [
     "J",
     "Protože je z nitě pana ředitele. A protože její teta neví, že ho dělá Němec."
    ],
    [
     "K",
     "(píše) „Hasičský skandál v Lomnici!“ Konečně pořádná zpráva!"
    ],
    [
     "J",
     "Prosím vás, ne."
    ],
    [
     "*",
     "Karel se na něj podívá."
    ],
    [
     "K",
     "A co z toho máte vy?"
    ],
    [
     "J",
     "Nic. Růžena řekla, že potřebuje strojníka."
    ],
    [
     "K",
     "A to stačilo?"
    ],
    [
     "J",
     "Ano."
    ],
    [
     "*",
     "Karel to celé škrtne."
    ],
    [
     "K",
     "Tak já to nikomu neřeknu. Slibuju. Dneska už druhý slib, já se tady úplně zkazím. A budete tam dlouho?"
    ],
    [
     "J",
     "Pět minut."
    ],
    [
     "K",
     "Tak to se nic stát nemůže."
    ]
   ],
   "cas": "Karel nechá slíbit i děti: „Zvedněte ruku. O praporu nikomu ani slovo.“",
   "cestou": {
    "J": "Vypnout, ceduli ven, zpátky pro prapor. A pro Růženu.",
    "K": "Konečně veselá zpráva, a nesmím ji napsat."
   }
  },
  "7C": {
   "id": "7C",
   "blok": 7,
   "misto": "ředitelna",
   "nazev": "Příkaz",
   "kdo": [
    "V",
    "Z"
   ],
   "radky": [
    [
     "V",
     "Slečno, pište. „Příkaz.“"
    ],
    [
     "Z",
     "„Příkaz.“"
    ],
    [
     "V",
     "Ne, to zní moc přísně."
    ],
    [
     "Z",
     "„Prosba.“"
    ],
    [
     "V",
     "Příkaz. „V pět hodin vypnout proud v celé továrně.“"
    ],
    [
     "Z",
     "Proč?"
    ],
    [
     "V",
     "To nepište."
    ],
    [
     "Z",
     "To se ptám já."
    ],
    [
     "V",
     "„Ceduli Nezapínat pověsit na vrata. Potom hned zamknout a nikoho nepouštět dovnitř.“"
    ],
    [
     "Z",
     "Nikoho? Pan Berger se vždycky vrací pro kladivo."
    ],
    [
     "V",
     "Kladivo počká do zítřka."
    ],
    [
     "Z",
     "Pane řediteli, přiznejte se. Já vás celý den sleduju. Jste bílý, třesou se vám ruce a ráno jste měl nůžky."
    ],
    [
     "*",
     "Vilém se na ni podívá a sedne si."
    ],
    [
     "V",
     "Bojím se, že tu bude hořet."
    ],
    [
     "Z",
     "(zklamaně) Takže to není vražda?"
    ],
    [
     "V",
     "Cože?"
    ],
    [
     "Z",
     "Nic. Kde bude hořet?"
    ],
    [
     "V",
     "V dílně. Stačí jedna jiskra a bavlna chytne. Když vypnu proud, žádná jiskra nebude."
    ],
    [
     "Z",
     "Proč jste to neřekl?"
    ],
    [
     "V",
     "Protože byste se ptala, odkud to vím."
    ],
    [
     "Z",
     "Odkud to víte?"
    ],
    [
     "V",
     "Vidíte."
    ],
    [
     "Z",
     "Já se budu ptát, dokud mi to neřeknete."
    ],
    [
     "V",
     "Viděl jsem to na obrázku. A teď si myslíte, že jsem se zbláznil."
    ],
    [
     "Z",
     "To si myslím od rána. Ale píšu dál."
    ],
    [
     "V",
     "Hlavně ohlídejte ten seznam. V pět musí být každý venku."
    ],
    [
     "Z",
     "Mám na to dva sloupce."
    ],
    [
     "V",
     "To jsem rád. Jdu za hlídačem."
    ]
   ],
   "cas": "Zdenka přečte dětem celý příkaz: „Je v tom všechno? Nechybí tam něco?“",
   "cestou": {
    "V": "Bez jiskry nebude oheň. Je to tak, ne?",
    "Z": "Takže pachatel je jiskra. Tu jsem v seznamu vůbec neměla."
   }
  },
  "7D": {
   "id": "7D",
   "blok": 7,
   "misto": "strojovna",
   "nazev": "Petrolejka",
   "kdo": [
    "H",
    "E"
   ],
   "radky": [
    [
     "*",
     "Václav čistí petrolejovou lampu. Stačí baterka nebo papírová, nikdy ne opravdová."
    ],
    [
     "E",
     "Pane Hruško, co to máte?"
    ],
    [
     "H",
     "Petrolejku. V pět vypnou proud a bude tu tma jako v pytli."
    ],
    [
     "E",
     "A vy tu pak chodíte sám?"
    ],
    [
     "H",
     "Každou noc."
    ],
    [
     "E",
     "A nebojíte se?"
    ],
    [
     "H",
     "Bojím. Ale dostávám za to zaplaceno. A vy?"
    ],
    [
     "E",
     "Já se taky bojím. Ale zadarmo."
    ],
    [
     "H",
     "To jste si teda vybral povolání."
    ],
    [
     "E",
     "To říkala i maminka."
    ],
    [
     "*",
     "Václav mu ukáže lampu."
    ],
    [
     "H",
     "Tady je knot, tady petrolej. Drží se za ouško. A nikdy se nesmí postavit k látce."
    ],
    [
     "E",
     "Proč?"
    ],
    [
     "H",
     "Protože by chytla."
    ],
    [
     "E",
     "Aha. A půjčujete ji?"
    ],
    [
     "H",
     "Každému, kdo potmě něco hledá. Nikdo nemá zůstat potmě. To říkal můj táta."
    ],
    [
     "E",
     "To je hezké."
    ],
    [
     "*",
     "Emanuel se nadechne, jako by chtěl něco říct."
    ],
    [
     "E",
     "Pane Hruško, já viděl takový obrázek. Byla na něm dívka v dílně a kolem ní všechno červené."
    ],
    [
     "H",
     "To mohl být západ slunce."
    ],
    [
     "E",
     "To mohl."
    ],
    [
     "H",
     "Já se tam pro jistotu podívám. Až dozadu. Už jsem to dneska jedné slečně slíbil."
    ]
   ],
   "cas": "Děti zavřou oči a Václav je zkouší: „Kde jsou dveře? Ukažte. A teď se podívejte. Vidíte, proč nosím lampu?“",
   "cestou": {
    "H": "Nikdo nemá zůstat potmě.",
    "E": "Měl jsem mu říct, že to byl oheň. Proč jsem mu to neřekl?"
   }
  },
  "7E": {
   "id": "7E",
   "blok": 7,
   "misto": "tkalcovna",
   "nazev": "Mařenko, ty jsi vyrostla",
   "kdo": [
    "M",
    "A"
   ],
   "radky": [
    [
     "M",
     "Růženo? Jsi tu?"
    ],
    [
     "A",
     "Šla do hospody."
    ],
    [
     "M",
     "Děkuju. (chce odejít a zastaví se) Anno?"
    ],
    [
     "A",
     "Mařenko. Ty jsi vyrostla."
    ],
    [
     "M",
     "Já se asi zblázním."
    ],
    [
     "A",
     "To jsi říkala vždycky, když jsi ztratila kapesník."
    ],
    [
     "*",
     "Anna jí ukáže kapesník. Marie si sedne."
    ],
    [
     "M",
     "Ten jsem ti půjčila!"
    ],
    [
     "A",
     "Do rakve."
    ],
    [
     "M",
     "No a? Půjčila."
    ],
    [
     "A",
     "Ty stehy na něm máš křivé."
    ],
    [
     "M",
     "Bylo mi dvanáct!"
    ],
    [
     "*",
     "Zasmějí se."
    ],
    [
     "M",
     "A co tu celou dobu děláš?"
    ],
    [
     "A",
     "Tkám."
    ],
    [
     "M",
     "Dvacet let?"
    ],
    [
     "A",
     "Uteklo to."
    ],
    [
     "*",
     "Marie zvážní."
    ],
    [
     "M",
     "Anno, ten obrázek. Ten oheň. To jsi utkala ty?"
    ],
    [
     "A",
     "Já. Aby si toho někdo všiml."
    ],
    [
     "M",
     "Tak to řekni Růženě!"
    ],
    [
     "A",
     "Neslyší mě. Celý den na ni mluvím."
    ],
    [
     "M",
     "Kdo je ten kluk za vraty?"
    ],
    [
     "A",
     "Josef. Ten, co jí pořád spravuje stav."
    ],
    [
     "M",
     "Strojník! A co tam dělá? Zamkl ji?"
    ],
    [
     "A",
     "Ne. Vzpomeň si na jeho ruce. Chce dovnitř."
    ],
    [
     "M",
     "A dostane se tam?"
    ],
    [
     "A",
     "To nevím. Tam mi ten obrázek končí."
    ],
    [
     "M",
     "Tak já ho najdu."
    ],
    [
     "A",
     "Mařenko? Nekřič na něj."
    ],
    [
     "M",
     "(nahlas) Já nekřičím!"
    ],
    [
     "A",
     "Ne. Vůbec."
    ]
   ],
   "cas": "Anna naučí Marii a děti ten třetí steh s očkem. Stačí prstem na dlani.",
   "cestou": {
    "M": "Josef! Celou dobu tu chodil s cedulí pod paží a já ho neviděla.",
    "A": "Mařenka. Vždycky běžela dřív, než jsem domluvila."
   }
  },
  "8A": {
   "id": "8A",
   "blok": 8,
   "misto": "ředitelna",
   "nazev": "Dva sloupce",
   "kdo": [
    "R",
    "Z"
   ],
   "radky": [
    [
     "R",
     "Slečno Zdenko, mám čárku na tom seznamu?"
    ],
    [
     "Z",
     "Vítová… Máte. „Má hotovo.“"
    ],
    [
     "R",
     "A ten druhý sloupec?"
    ],
    [
     "Z",
     "„Odešla.“ Ten vyplním, až projdete vraty."
    ],
    [
     "R",
     "A jak to poznáte?"
    ],
    [
     "Z",
     "Podívám se na vás a udělám čárku."
    ],
    [
     "R",
     "A když se zrovna dívat nebudete?"
    ],
    [
     "Z",
     "Já se dívám pořád."
    ],
    [
     "R",
     "A kdybych procházela trochu později?"
    ],
    [
     "Z",
     "O kolik?"
    ],
    [
     "R",
     "O chvilku. Já budu totiž něco nést."
    ],
    [
     "Z",
     "Co?"
    ],
    [
     "R",
     "Žebřík."
    ],
    [
     "Z",
     "Jaký žebřík?"
    ],
    [
     "R",
     "V prostěradle."
    ],
    [
     "*",
     "Zdenka odloží tužku."
    ],
    [
     "Z",
     "Růženo, já čtu detektivky. Tohle je ta nejhorší výmluva, jakou jsem kdy slyšela."
    ],
    [
     "R",
     "(šeptem) Je to prapor pro hasiče. Pan ředitel o tom nesmí vědět. Počkám na Josefa a odneseme ho spolu."
    ],
    [
     "Z",
     "(zklamaně) Takže zase žádný zločin."
    ],
    [
     "R",
     "No, je z tovární nitě."
    ],
    [
     "Z",
     "(s nadějí) Takže trochu ano!"
    ],
    [
     "R",
     "Slečno Zdenko!"
    ],
    [
     "Z",
     "Dobře, dobře. A kde na něj počkáte?"
    ],
    [
     "R",
     "V dílně."
    ],
    [
     "Z",
     "Tam? Pan ředitel se bojí, že by tam mohlo chytnout od jiskry. (chvíli přemýšlí) Ale v pět nepůjde proud. A je to pro hasiče. Tak to snad nevadí."
    ],
    [
     "R",
     "Jen pět minut."
    ],
    [
     "Z",
     "Dobře. Napíšu si: „Vítová, hotovo, ještě uvnitř.“ A podtrhnu to."
    ],
    [
     "R",
     "A neřeknete to nikomu?"
    ],
    [
     "Z",
     "Jenom kdyby se někdo ptal."
    ],
    [
     "R",
     "Děkuju!"
    ]
   ],
   "cas": "Zdenka ukáže dětem seznam: „Najdete mi někoho, kdo má hotovo, ale ještě neodešel?“",
   "cestou": {
    "R": "Ví to účetní a ví to Zdenka. Do večera to ví i teta.",
    "Z": "Do spisu to nedám, je to pro hasiče. Hledáme přece něco důležitého."
   }
  },
  "8B": {
   "id": "8B",
   "blok": 8,
   "misto": "strojovna",
   "nazev": "Ukažte mi ruce",
   "kdo": [
    "J",
    "M"
   ],
   "radky": [
    [
     "M",
     "Vy jste Josef?"
    ],
    [
     "J",
     "Ano, paní ředitelová."
    ],
    [
     "M",
     "Ukažte mi ruce."
    ],
    [
     "J",
     "Jsou od olej."
    ],
    [
     "M",
     "Od modrého?"
    ],
    [
     "J",
     "V Liberec máme modrý."
    ],
    [
     "M",
     "Mně je to jedno. Teď se tady chyťte. Oběma rukama. Jako mříže."
    ],
    [
     "*",
     "Josef se chytí zábradlí. Marie poodejde a prohlíží si ho."
    ],
    [
     "M",
     "Ještě se tvařte nešťastně."
    ],
    [
     "J",
     "Já se tak tvářím celý den."
    ],
    [
     "M",
     "No vida. To jste vy!"
    ],
    [
     "J",
     "Kdo jsem?"
    ],
    [
     "M",
     "Kluk z obrázku."
    ],
    [
     "J",
     "Já nic neudělal!"
    ],
    [
     "M",
     "Zatím. Řekněte mi jedno. Kdyby byla Růžena uvnitř a vy venku za vraty, co uděláte?"
    ],
    [
     "J",
     "Půjdu pro ni."
    ],
    [
     "M",
     "A kdyby bylo zamčeno?"
    ],
    [
     "J",
     "Zavolám hlídače. Paní ředitelová, vy víte něco o prapor?"
    ],
    [
     "M",
     "O jakém praporu?"
    ],
    [
     "J",
     "O žádném."
    ],
    [
     "M",
     "Tohle je den! Každý, koho potkám, mi řekne, že nic."
    ],
    [
     "*",
     "Marie si dá ruce v bok."
    ],
    [
     "M",
     "Viděla jsem jeden ošklivý obrázek. Nebudu vás strašit. Jen mi slibte, že dneska Růženu odvedete domů."
    ],
    [
     "J",
     "To slíbím. Vypnu proud, pověsím ceduli a jdu pro ni."
    ],
    [
     "M",
     "A pak přijdete oba do hospody. Je svíčková."
    ],
    [
     "J",
     "Kolik knedlíků?"
    ],
    [
     "M",
     "Šest."
    ],
    [
     "J",
     "Tak to slibuju dvakrát."
    ]
   ],
   "cas": "Marie nechá děti, ať se taky chytí mříže a tváří se nešťastně. Josef vybere, komu to šlo nejlíp.",
   "cestou": {
    "J": "Šest knedlíků. Teď už ji odtamtud odvést musím.",
    "M": "Vidíte? Tak se to dělá. Žádný telegram, šest knedlíků."
   }
  },
  "8C": {
   "id": "8C",
   "blok": 8,
   "misto": "chodba",
   "nazev": "Projít, cedule, zamknout",
   "kdo": [
    "V",
    "H"
   ],
   "radky": [
    [
     "V",
     "Pane Hruško, dneska zamykáte v pět."
    ],
    [
     "H",
     "V šest."
    ],
    [
     "V",
     "V pět. Pan Berger vypne proud a pověsí na vrata ceduli. Jak bude viset, zamknete."
    ],
    [
     "H",
     "Hned?"
    ],
    [
     "V",
     "Hned."
    ],
    [
     "H",
     "On se vždycky ještě vrací pro kladivo."
    ],
    [
     "V",
     "Dneska se nikdo vracet nebude. Nikoho nepustíte dovnitř. Jeho ne. Mě taky ne."
    ],
    [
     "H",
     "A kdybyste něco chtěl?"
    ],
    [
     "V",
     "Tak mi řeknete, že jsem to zakázal."
    ],
    [
     "H",
     "To se mi nelíbí, pane řediteli."
    ],
    [
     "V",
     "Mně taky ne. Ale když bude zamčeno, nikdo se tam nedostane. A kdo tam není, tomu se nic nestane."
    ],
    [
     "H",
     "A co by se mělo stát?"
    ],
    [
     "V",
     "Na to se mě dneska ptá každý."
    ],
    [
     "H",
     "A co jim říkáte?"
    ],
    [
     "V",
     "Že nic."
    ],
    [
     "H",
     "Aha. Tak to bude něco velkého. A co když tam někdo zůstane?"
    ],
    [
     "V",
     "Od toho jste tu vy. Projdete celou dílnu, až dozadu. Pak cedule. Pak zamknout. Zopakujte to."
    ],
    [
     "H",
     "Zamknout, cedule, projít."
    ],
    [
     "V",
     "Obráceně!"
    ],
    [
     "H",
     "Projít, cedule, zamknout. A nikoho nepustit."
    ],
    [
     "V",
     "Kdybyste někoho pustil, musel bych vás vyhodit. Promiňte. Dneska to jinak nejde."
    ],
    [
     "*",
     "Václav se narovná."
    ],
    [
     "H",
     "Rozumím, pane řediteli."
    ]
   ],
   "cas": "Václav to nechá opakovat děti: „Projít, cedule, zamknout.“ Pak schválně prohodí pořadí a čeká, jestli ho opraví.",
   "cestou": {
    "V": "Neměl jsem mu vyhrožovat. Ale dneska se nesmí nic pokazit.",
    "H": "Projít, cedule, zamknout. Projít, cedule, zamknout."
   }
  },
  "8D": {
   "id": "8D",
   "blok": 8,
   "misto": "hospoda",
   "nazev": "Haló, Praha",
   "kdo": [
    "K",
    "B"
   ],
   "radky": [
    [
     "*",
     "Karel drží u ucha pomyslné sluchátko."
    ],
    [
     "K",
     "Haló, Praha? Tady Vrána! Vrána! Jako ten pták!"
    ],
    [
     "B",
     "Ten telefon nefunguje."
    ],
    [
     "K",
     "Cože?"
    ],
    [
     "B",
     "Od úterka."
    ],
    [
     "K",
     "A proč mi to nikdo neřekl?"
    ],
    [
     "B",
     "Neptal jste se."
    ],
    [
     "*",
     "Karel zavěsí."
    ],
    [
     "K",
     "Za hodinu mám uzávěrku. A mám jednu větu: „V Lomnici se dneska něco stane.“"
    ],
    [
     "B",
     "Co?"
    ],
    [
     "K",
     "To právě nevím! Jedna slečna mi řekla, že utkala oheň."
    ],
    [
     "B",
     "Která slečna?"
    ],
    [
     "K",
     "Anna Koutná."
    ],
    [
     "*",
     "Albína odloží tužku."
    ],
    [
     "B",
     "S tou jste mluvil?"
    ],
    [
     "K",
     "Před chvílí. Proč?"
    ],
    [
     "B",
     "Sedněte si."
    ],
    [
     "K",
     "Slečno Burešová?"
    ],
    [
     "B",
     "Tady ji mám v knize. Umřela před dvaceti lety."
    ],
    [
     "K",
     "To není možné. Já jsem s ní mluvil."
    ],
    [
     "B",
     "Pan Kříž taky."
    ],
    [
     "*",
     "Karel se podívá na svůj rukáv."
    ],
    [
     "K",
     "Tak ten knoflík nebyl trik."
    ],
    [
     "B",
     "Co vám ještě řekla?"
    ],
    [
     "K",
     "Že chce mít v novinách hezky napsané jméno."
    ],
    [
     "B",
     "Tak si ho opište odtud. Tatínek psal krásně."
    ],
    [
     "*",
     "Karel opisuje jméno z knihy."
    ],
    [
     "B",
     "Co budete dělat?"
    ],
    [
     "K",
     "Půjdu k vratům. Chci na vlastní oči vidět, že odejdou všichni."
    ],
    [
     "B",
     "To je první rozumná věta, kterou jste dneska řekl."
    ]
   ],
   "cas": "Karel nadiktuje dětem zprávu do Prahy a ony ji křičí do sluchátka, aby to Praha slyšela i bez telefonu.",
   "cestou": {
    "K": "Na duchy nevěřím. Jen si chci spočítat lidi.",
    "B": "Všichni s ní mluvili. Jen já ne."
   }
  },
  "8E": {
   "id": "8E",
   "blok": 8,
   "misto": "tkalcovna",
   "nazev": "Utečte",
   "kdo": [
    "A",
    "E"
   ],
   "radky": [
    [
     "A",
     "Postavte se tam. A chyťte se mříže."
    ],
    [
     "E",
     "Tady žádná mříž není."
    ],
    [
     "A",
     "Tady žádná slečna taky není, a mluvíte se mnou."
    ],
    [
     "*",
     "Emanuel zvedne ruce, jako by držel mříž. Pozor: „Utečte“ doopravdy nekřič, ať se nikdo na chodbě nelekne."
    ],
    [
     "E",
     "Takhle?"
    ],
    [
     "A",
     "Ano. Vy jste ten kluk z obrázku a já jsem Růžena. Co vidíte?"
    ],
    [
     "E",
     "Vás. A za vámi hoří."
    ],
    [
     "A",
     "Co uděláte?"
    ],
    [
     "E",
     "Zavolám: „Utečte!“"
    ],
    [
     "A",
     "To jsem skoro neslyšela."
    ],
    [
     "E",
     "Utečte!"
    ],
    [
     "A",
     "Ještě víc."
    ],
    [
     "E",
     "(co nejhlasitějším šeptem) Utečte!!!"
    ],
    [
     "A",
     "Proč?"
    ],
    [
     "E",
     "Protože za vámi hoří!"
    ],
    [
     "A",
     "Já to nevidím. Stojím k tomu zády."
    ],
    [
     "E",
     "Tak se otočte!"
    ],
    [
     "A",
     "Nemůžu. Čekám na vás. Řekl jste, že přijdete."
    ],
    [
     "*",
     "Emanuel pustí mříž."
    ],
    [
     "E",
     "Ona na něj čeká?"
    ],
    [
     "A",
     "Myslím, že ano."
    ],
    [
     "E",
     "Tak proč pro ni nejde?"
    ],
    [
     "A",
     "Je zamčeno."
    ],
    [
     "E",
     "Kdo to zamkl?"
    ],
    [
     "A",
     "Já ne."
    ],
    [
     "E",
     "(dětem) Kdo má od těch vrat klíče?"
    ],
    [
     "*",
     "Počkej, co děti řeknou."
    ],
    [
     "E",
     "Pan Hruška? Ten by nikoho nezamkl. Leda kdyby nevěděl, že tam někdo je."
    ],
    [
     "A",
     "Pojďte. Za chvíli přijde Růžena. Já bych vám ještě chtěla něco nadiktovat."
    ]
   ],
   "cas": "Vystřídejte se s dětmi: jedno je kluk za mříží, druhé dívka. Dívka se nesmí otočit.",
   "cestou": {
    "A": "Celý den mluvím a slyší mě vždycky ten, kdo s tím nic neudělá.",
    "E": "Kdyby nevěděl, že tam někdo je… To musím někomu říct."
   }
  },
  "9A": {
   "id": "9A",
   "blok": 9,
   "misto": "tkalcovna",
   "nazev": "Svatý Florián",
   "kdo": [
    "R",
    "J"
   ],
   "radky": [
    [
     "*",
     "Růžena má na klíně bílé prostěradlo. To je prapor. Josef nakoukne do dílny."
    ],
    [
     "J",
     "Heslo?"
    ],
    [
     "R",
     "Jaké heslo? Josefe, vždyť jsem tu sama."
    ],
    [
     "J",
     "Já jen zkoušel, jestli dáváš pozor."
    ],
    [
     "R",
     "Pomoz mi ho složit. A nezmačkej svatého Floriána."
    ],
    [
     "*",
     "Skládají spolu prapor."
    ],
    [
     "J",
     "On vypadá jako pan ředitel."
    ],
    [
     "R",
     "Já jiného pána kreslit neumím."
    ],
    [
     "J",
     "A ten oheň je modrý."
    ],
    [
     "R",
     "Protože nemáme červenou!"
    ],
    [
     "J",
     "Hasiči řeknou, že svatý Florián hasí potok."
    ],
    [
     "R",
     "Řekneme jim, že je to moderní."
    ],
    [
     "*",
     "Růžena uhladí poslední sklad."
    ],
    [
     "J",
     "Já bych to panu řediteli přece jen řekl."
    ],
    [
     "R",
     "Slečna Burešová o tom nesmí ani mluvit. Tak moc se zlobí."
    ],
    [
     "J",
     "Tak po plese."
    ],
    [
     "R",
     "Po plese. Půjdeme za ním spolu a mluvit budeš ty."
    ],
    [
     "J",
     "Proč já?"
    ],
    [
     "R",
     "Protože tobě bude hůř rozumět."
    ],
    [
     "J",
     "To je dobrý plán."
    ],
    [
     "R",
     "Tak běž vypnout ten proud, ať jsme v šest u tety."
    ],
    [
     "J",
     "Vypnout, cedule, zpátky. Paní ředitelová nám pak dá svíčkovou. Šest knedlíků."
    ],
    [
     "R",
     "Tak na co čekáš?"
    ],
    [
     "*",
     "Podají si na to ruce. Zase se zapomenou pustit."
    ],
    [
     "J",
     "Já teď ale musím jít s oběma."
    ],
    [
     "R",
     "S čím?"
    ],
    [
     "J",
     "S rukama."
    ],
    [
     "*",
     "Růžena ho pustí. Oba dělají, že nic."
    ],
    [
     "@out",
     "J"
    ],
    [
     "*",
     "Josef odejde za roh k ředitelně, nejpozději když má na hodinách 2:00. I když není dořečeno. Růžena zůstane sedět u stavu."
    ]
   ],
   "cas": "Až Josef odejde, Růžena se dětí zeptá: „Poznali byste, že je to svatý Florián? Buďte upřímní. Ale ne moc.“",
   "cestou": {}
  },
  "9B": {
   "id": "9B",
   "blok": 9,
   "misto": "ředitelna",
   "nazev": "Slyšel to?",
   "kdo": [
    "V",
    "Z",
    "J"
   ],
   "radky": [
    [
     "Z",
     "Pane řediteli, ten příkaz ještě musíte podepsat."
    ],
    [
     "V",
     "(podepíše) Jsou všichni venku?"
    ],
    [
     "Z",
     "Skoro."
    ],
    [
     "V",
     "Co je skoro?"
    ],
    [
     "Z",
     "Všichni mimo jedné."
    ],
    [
     "V",
     "Které?"
    ],
    [
     "Z",
     "Růženy Vítové."
    ],
    [
     "*",
     "Vilém si pomalu sedne."
    ],
    [
     "Z",
     "Ona má hotovo! Jen v dílně čeká na pana Bergera. Něco spolu odnášejí. Já to neměla říkat."
    ],
    [
     "V",
     "Ten prapor pro hasiče?"
    ],
    [
     "Z",
     "Vy o něm víte?"
    ],
    [
     "V",
     "Od pondělí. Čekal jsem, až mi to řeknou sami."
    ],
    [
     "Z",
     "Oni se vás bojí."
    ],
    [
     "V",
     "Mě? (chvíli nic) Počkejte. Na strojníka? (vytáhne obrázek) To je on! Ten kluk za vraty. To je Berger!"
    ],
    [
     "Z",
     "Jaký kluk?"
    ],
    [
     "V",
     "Kde je teď?"
    ],
    [
     "Z",
     "U ní. Slyším je, jak se hádají."
    ],
    [
     "V",
     "Tak jsou spolu. To je dobře. To je dobře, že ano? Půjdou spolu ven."
    ],
    [
     "Z",
     "Mám pro ně dojít?"
    ],
    [
     "V",
     "Nechte je. On musí jít tudy. Řeknu mu to."
    ],
    [
     "*",
     "Čekejte na Josefa. Když ho uvidíte, Vilém pokračuje. Když máte na hodinách 1:15 a Josef nikde, Vilém na něj zavolá za roh."
    ],
    [
     "V",
     "Josefe!"
    ],
    [
     "@in",
     "J",
     "Počkej za rohem, až Vilém zavolá: „Josefe!“"
    ],
    [
     "V",
     "Do strojovny! Vypněte proud! A ceduli ven!"
    ],
    [
     "J",
     "Proud a ceduli ven."
    ],
    [
     "*",
     "Josef kývne a rychle jde ke strojovně. Neotáčí se."
    ],
    [
     "@out",
     "J"
    ],
    [
     "*",
     "Vilém se skloní k papírům a mluví dál. Neví, že už tam Josef není."
    ],
    [
     "V",
     "A Růženu vezměte s sebou!"
    ],
    [
     "Z",
     "To už neslyšel."
    ],
    [
     "V",
     "Kývl."
    ],
    [
     "Z",
     "Kývl, když jste řekl ven."
    ],
    [
     "V",
     "Určitě?"
    ],
    [
     "Z",
     "Já ho u vrat počkám a řeknu mu to."
    ],
    [
     "V",
     "Běžte. Já zůstanu tady. Jinudy než kolem mě se z dílny jít nedá."
    ]
   ],
   "cas": "Než přijde Josef, Vilém ukáže dětem obrázek: „Poznáte ho taky? Podle rukou.“",
   "cestou": {
    "Z": "Kývl moc brzy. Vy jste to taky viděli?"
   }
  },
  "9C": {
   "id": "9C",
   "blok": 9,
   "misto": "chodba",
   "nazev": "Sliby se mají držet",
   "kdo": [
    "H",
    "K"
   ],
   "radky": [
    [
     "K",
     "Pane Hruško, já tu s vámi počkám, až budete zamykat."
    ],
    [
     "H",
     "Proč?"
    ],
    [
     "K",
     "Chci vidět, že jsou všichni venku."
    ],
    [
     "H",
     "To hlídám já."
    ],
    [
     "K",
     "Já vím. (tišeji) Ta ona, na kterou jste včera volal. To byla Anna Koutná?"
    ],
    [
     "H",
     "Jak to víte?"
    ],
    [
     "K",
     "Mluvil jsem s ní."
    ],
    [
     "H",
     "Vypadala dobře?"
    ],
    [
     "K",
     "Dobře. Chtěla, abych její jméno napsal hezky."
    ],
    [
     "H",
     "To je ona. (chvíli nic) A říkala něco?"
    ],
    [
     "K",
     "Že se dneska může něco stát. Máte strach?"
    ],
    [
     "H",
     "Já mám strach pořád. Proto teď vezmu lampu a dojdu až dozadu."
    ],
    [
     "K",
     "A je tam ještě někdo?"
    ],
    [
     "H",
     "Jen Růžena něco dodělává. Pošlu ji domů."
    ],
    [
     "K",
     "A opravdu ji pošlete domů?"
    ],
    [
     "H",
     "Opravdu. Hned jak tam dojdu."
    ],
    [
     "*",
     "Karel se nadechne, pak zase zavře pusu."
    ],
    [
     "H",
     "Copak?"
    ],
    [
     "K",
     "Nic. Slíbil jsem, že to nikomu neřeknu."
    ],
    [
     "H",
     "Tak to neříkejte. Sliby se mají držet."
    ],
    [
     "K",
     "To jo."
    ],
    [
     "H",
     "Stoupněte si ven před vrata. Dosvědčíte mi, že jsem zamkl."
    ],
    [
     "K",
     "Dvakrát?"
    ],
    [
     "H",
     "No vidíte, jak jste se to naučil."
    ]
   ],
   "cas": "Václav s Karlem zkoušejí s dětmi: „Projít, cedule, zamknout.“",
   "cestou": {
    "H": "Teď pomalu. Kdo pospíchá, ten nic neuvidí.",
    "K": "Měl jsem mu to říct? Já to slíbil."
   }
  },
  "9D": {
   "id": "9D",
   "blok": 9,
   "misto": "hospoda",
   "nazev": "Dva knedlíky za trest",
   "kdo": [
    "M",
    "B"
   ],
   "radky": [
    [
     "*",
     "Marie prostírá. Stačí ukazovat na prázdný stůl a srovnávat židle."
    ],
    [
     "M",
     "Šest knedlíků pro strojníka. Čtyři pro Růženu. Můj muž dostane dva. Za trest."
    ],
    [
     "B",
     "Strojník a Růžena přijdou na večeři?"
    ],
    [
     "M",
     "Slíbil mi to. Vypne proud, pověsí ceduli a jde pro ni."
    ],
    [
     "B",
     "Do dílny?"
    ],
    [
     "M",
     "Proč do dílny?"
    ],
    [
     "B",
     "To vám nesmím říct. Zakázal to pan ředitel."
    ],
    [
     "M",
     "Slečno Burešová, vy jste dneska čtvrtá."
    ],
    [
     "*",
     "Albína se rozhlédne a ztiší hlas."
    ],
    [
     "B",
     "Dodělali tajně prapor pro hasiče. Ptala se mě, jestli tam může po práci pět minut zůstat."
    ],
    [
     "M",
     "A co jste jí řekla?"
    ],
    [
     "B",
     "Že ji to nic nestojí."
    ],
    [
     "*",
     "Marie přestane prostírat."
    ],
    [
     "M",
     "Víte, proč dneska zavíráme v pět?"
    ],
    [
     "B",
     "To neví nikdo."
    ],
    [
     "M",
     "Vilém má obrázek. Je na něm Růžena v dílně a za ní hoří."
    ],
    [
     "B",
     "Kdo to nakreslil?"
    ],
    [
     "M",
     "Anna."
    ],
    [
     "B",
     "Ta Anna?"
    ],
    [
     "M",
     "Ta Anna."
    ],
    [
     "*",
     "Albína si sedne."
    ],
    [
     "B",
     "A já jí řekla, ať tam klidně sedí."
    ],
    [
     "M",
     "Já jí zas řekla, ať tam není sama."
    ],
    [
     "B",
     "Tak to jsme jí poradily pěkně."
    ],
    [
     "M",
     "Josef pro ni jde. Slíbil to dvakrát."
    ],
    [
     "B",
     "Vypnout, pověsit, vrátit se. To je tak osm minut."
    ],
    [
     "M",
     "Tak za osm minut jsou tady."
    ],
    [
     "B",
     "Teď už za sedm a půl."
    ],
    [
     "M",
     "Slečno Burešová."
    ],
    [
     "B",
     "Mně to pomáhá."
    ],
    [
     "*",
     "Přisunou ke stolu dvě prázdné židle."
    ]
   ],
   "cas": "Děti pomůžou prostřít a rozhodnou, kdo si dneska zaslouží kolik knedlíků.",
   "cestou": {
    "M": "Počkáme tady. Odtud uvidíme, až půjdou.",
    "B": "Osm minut. Já to budu počítat."
   }
  },
  "9E": {
   "id": "9E",
   "blok": 9,
   "misto": "strojovna",
   "nazev": "Málo soli",
   "kdo": [
    "A",
    "E"
   ],
   "radky": [
    [
     "A",
     "Řekl jste to někomu? O těch vratech?"
    ],
    [
     "E",
     "Ještě ne."
    ],
    [
     "A",
     "Proč?"
    ],
    [
     "E",
     "Já panu řediteli řekl, že je to rozumné. A on mi poděkoval. Za čtrnáct let mi ještě nikdo nepoděkoval."
    ],
    [
     "*",
     "Chvíli nic."
    ],
    [
     "A",
     "Vyřídil byste mi něco?"
    ],
    [
     "E",
     "Vzkaz ze záhrobí? Slečno Anno, na tohle čekám čtrnáct let! (hledá tužku) Prosím. Diktujte."
    ],
    [
     "A",
     "Je to pro pana Hrušku."
    ],
    [
     "E",
     "(píše) „Drahý Václave…“"
    ],
    [
     "A",
     "To ne. Jenom „Málo soli“."
    ],
    [
     "E",
     "„Málo soli.“ A dál?"
    ],
    [
     "A",
     "Nic."
    ],
    [
     "E",
     "To je všechno?"
    ],
    [
     "A",
     "Zítra mi přinese snídani. On ji vždycky přesolí."
    ],
    [
     "E",
     "A něco dojemnějšího by nebylo?"
    ],
    [
     "A",
     "Já jsem mrtvá. To snad stačí."
    ],
    [
     "*",
     "Emanuel papír pečlivě složí."
    ],
    [
     "E",
     "A proč mu to neřeknete sama? Vždyť vás vidí."
    ],
    [
     "A",
     "Dneska už nestihnu. Musím si sednout k Růženě. Ať tam není sama, až zhasnou."
    ],
    [
     "E",
     "Vždyť zhasnou kvůli tomu, aby nehořelo. Nebude jiskra."
    ],
    [
     "A",
     "Nebude."
    ],
    [
     "E",
     "Tak je to dobře."
    ],
    [
     "A",
     "Bude tma. A po tmě si lidi rozsvítí."
    ],
    [
     "*",
     "Anna odejde do dílny. Emanuel zůstane stát."
    ],
    [
     "E",
     "(dětem) Po tmě si lidi rozsvítí. Čím?"
    ]
   ],
   "cas": "Emanuel zkouší vzkaz přednést slavnostně jako báseň. „Málo… soli!“ Děti radí, jak lépe.",
   "cestou": {
    "A": "Vy ji uvidíte dřív než ona mě.",
    "E": "Počkáme tady na strojníka."
   }
  },
  "10A": {
   "id": "10A",
   "blok": 10,
   "misto": "tkalcovna",
   "nazev": "Ještě jednu řadu",
   "kdo": [
    "R",
    "A",
    "H"
   ],
   "radky": [
    [
     "*",
     "Růžena sedí u stavu a na klíně má složený prapor. Anna si sedne vedle ní, ale Růžena ji ještě nevidí. Václav čeká s lampou za rohem."
    ],
    [
     "R",
     "(zkouší si řeč) „Teto, tady je ten prapor. Dělal ho Němec.“ Ne."
    ],
    [
     "A",
     "Ne."
    ],
    [
     "R",
     "„Teto, hlavně se nelekni toho ohně.“"
    ],
    [
     "A",
     "To už je lepší."
    ],
    [
     "*",
     "Až budete mít na hodinách 4:00, zhaslo se. Růžena zvedne hlavu a šátrá před sebou."
    ],
    [
     "R",
     "Jé. Tma. Josefe? Jsi to ty?"
    ],
    [
     "@in",
     "H"
    ],
    [
     "*",
     "Václav přijde s lampou. Když ještě nejde, Růžena zavolá znovu."
    ],
    [
     "H",
     "To jsem já. Nelekejte se."
    ],
    [
     "R",
     "Pane Hruško! Já nic nevidím."
    ],
    [
     "H",
     "Tak si vezměte lampu. Nikdo nemá zůstat potmě. Jen ji nestavte k látce."
    ],
    [
     "R",
     "Děkuju."
    ],
    [
     "*",
     "Růžena si postaví lampu vedle sebe na stůl."
    ],
    [
     "H",
     "Máte hotovo?"
    ],
    [
     "R",
     "(zaváhá) Ano. Mám hotovo."
    ],
    [
     "H",
     "Tak pěkný večer. Lampu mi vraťte ráno."
    ],
    [
     "@out",
     "H"
    ],
    [
     "*",
     "Růžena počká, až Václav zmizí za rohem."
    ],
    [
     "R",
     "Jen ještě počkám na Josefa."
    ],
    [
     "A",
     "Já počkám s tebou."
    ],
    [
     "*",
     "Růžena se otočí a poprvé Annu uvidí."
    ],
    [
     "R",
     "Kdo jste?"
    ],
    [
     "A",
     "Anna. Neboj se."
    ],
    [
     "R",
     "Ta Anna? Vy máte tu červenou nit!"
    ],
    [
     "A",
     "Už ne. Včera mi došla. Hodně jsem jí spotřebovala."
    ],
    [
     "*",
     "Anna si prohlíží prapor."
    ],
    [
     "A",
     "Florián má na levé ruce šest prstů."
    ],
    [
     "R",
     "To víme jen my dvě."
    ],
    [
     "A",
     "A oheň je modrý."
    ],
    [
     "R",
     "Já vím!"
    ],
    [
     "A",
     "Mně to nevadí. Já utkala červený a taky z toho nikdo neměl radost."
    ],
    [
     "R",
     "Co tu děláte tak pozdě?"
    ],
    [
     "A",
     "Zvyk. Jednou mě tu Vašek zamkl. Zavolal ode dveří a já řekla: „Ještě jednu řadu.“ Moc potichu."
    ],
    [
     "R",
     "Dneska došel až sem."
    ],
    [
     "A",
     "Došel. A zeptal se, jestli máš hotovo."
    ],
    [
     "R",
     "A já řekla, že jo."
    ],
    [
     "*",
     "Chvíli mlčte. Zbývá-li čas, počítejte s dětmi Floriánovi prsty i na druhé ruce."
    ],
    [
     "*",
     "Až budete mít na hodinách 1:30, přitáhne si Růžena prapor pod bradu, protože je jí zima."
    ],
    [
     "A",
     "Počkej. Takhle přesně vypadáš na tom obrázku."
    ],
    [
     "R",
     "Na jakém obrázku?"
    ],
    [
     "A",
     "Hoří na něm. Růženo, kde máš tu lampu?"
    ],
    [
     "R",
     "Tady přece."
    ],
    [
     "*",
     "Růžena se po lampě otočí, strčí do ní loktem a lampa se převrhne na prapor."
    ],
    [
     "@konec",
     ""
    ],
    [
     "R",
     "Lampa se převrhla rovnou na prapor. A prapor chytl."
    ],
    [
     "A",
     "Vzala jsem Růženu za ruku. Tentokrát mě cítila."
    ],
    [
     "R",
     "A od vrat jsem slyšela Josefa. Volal na mě."
    ],
    [
     "A",
     "Pojďte se mnou na radnici. Růžena přijde hned za námi."
    ],
    [
     "*",
     "Anna odvede děti. Růžena vezme prapor a jde jako poslední."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "10B": {
   "id": "10B",
   "blok": 10,
   "misto": "strojovna",
   "nazev": "Páka",
   "kdo": [
    "J",
    "E"
   ],
   "radky": [
    [
     "J",
     "Pane Kříži, podržíte mi ceduli?"
    ],
    [
     "E",
     "Samozřejmě. „Nezapínat.“"
    ],
    [
     "J",
     "Teď pozor, bude tma."
    ],
    [
     "*",
     "Josef stáhne pomyslnou páku."
    ],
    [
     "J",
     "Hotovo. Proud je pryč."
    ],
    [
     "E",
     "V celé továrně?"
    ],
    [
     "J",
     "V celé. Teď nemůže přeskočit ani jiskra."
    ],
    [
     "E",
     "To je dobře. (nejistě) To je dobře?"
    ],
    [
     "J",
     "Ceduli, prosím. Pověsím ji a jdu pro Růženu."
    ],
    [
     "E",
     "Ona je ještě uvnitř?"
    ],
    [
     "J",
     "Jen pár minut. Čeká na mě."
    ],
    [
     "@out",
     "J"
    ],
    [
     "*",
     "Josef odejde s cedulí k vratům, nejpozději když má na hodinách 3:00. Emanuel se za ním dívá."
    ],
    [
     "E",
     "Viděli jste, jak držel tu ceduli? Oběma rukama. Vždyť to je ten kluk z obrázku! Pane Bergere! …Už je pryč."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "10C": {
   "id": "10C",
   "blok": 10,
   "misto": "strojovna",
   "nazev": "Co víme",
   "kdo": [
    "E"
   ],
   "radky": [
    [
     "*",
     "Zůstaň tu s dětmi. Mluv pomalu a nech je odpovídat."
    ],
    [
     "E",
     "Pojďte sem ke mně. Musíme si to srovnat."
    ],
    [
     "E",
     "Slečna Anna utkala dva obrázky. Na prvním byl knoflík. A ten knoflík opravdu upadl."
    ],
    [
     "E",
     "Na druhém je Růžena a kolem ní hoří. Takže to se asi stane taky."
    ],
    [
     "E",
     "Pan ředitel se bojí jiskry, a tak nechal vypnout proud. Jiskra nebude. Od čeho by tam mohlo začít hořet?"
    ],
    [
     "*",
     "Nech děti hádat. Když řeknou lampu, odpověz: „Lampu? Tu jsem dneska viděl u pana Hrušky.“"
    ],
    [
     "E",
     "Slečna Anna mi řekla: „Po tmě si lidi rozsvítí.“ Čím si rozsvítí, když nejde proud?"
    ],
    [
     "*",
     "Zase je nech hádat."
    ],
    [
     "E",
     "Pan Hruška má petrolejku. A půjčí ji každému, kdo zůstane potmě. To mi říkal sám."
    ],
    [
     "E",
     "A kdo je teď v dílně potmě?"
    ],
    [
     "*",
     "Počkej, až řeknou Růženu."
    ],
    [
     "E",
     "Ach jo."
    ],
    [
     "@konec",
     ""
    ],
    [
     "E",
     "Růžena si tu lampu opravdu půjčila. Lampa se převrhla a začalo hořet."
    ],
    [
     "E",
     "Já viděl ten obrázek. A panu Hruškovi jsem řekl jen to, že je na něm všechno červené."
    ],
    [
     "E",
     "Pojďte se mnou na radnici. Tam se dozvíme, jak to s Růženou dopadlo."
    ],
    [
     "*",
     "Odveď děti na radnici."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "10D": {
   "id": "10D",
   "blok": 10,
   "misto": "vrata",
   "nazev": "Z obou stran vrat",
   "kdo": [
    "K",
    "Z",
    "J",
    "H"
   ],
   "radky": [
    [
     "*",
     "Karel a Zdenka stojí venku, na straně náměstí. Dveře nechte otevřené, průchod musí zůstat volný."
    ],
    [
     "Z",
     "Pane novináři, nešel tudy pan Berger?"
    ],
    [
     "K",
     "Ještě ne. Proč?"
    ],
    [
     "Z",
     "Musím mu vyřídit, ať vezme Růženu s sebou."
    ],
    [
     "K",
     "Ona je pořád uvnitř?"
    ],
    [
     "Z",
     "Podívejte. „Má hotovo“, čárka. „Odešla“, nic."
    ],
    [
     "K",
     "On se pro ni vrátí."
    ],
    [
     "Z",
     "Jak to víte?"
    ],
    [
     "K",
     "Řekl mi to. Slíbil jsem, že to nikomu neřeknu."
    ],
    [
     "Z",
     "Já jí taky slíbila, že to nikomu neřeknu."
    ],
    [
     "K",
     "Tak to víme oba."
    ],
    [
     "Z",
     "A ví to pan Hruška?"
    ],
    [
     "K",
     "Ten? Ten to neví."
    ],
    [
     "*",
     "Čekejte na Josefa. Ptejte se dětí, koho dneska viděly odcházet."
    ],
    [
     "@in",
     "J",
     "Jdi s cedulí z továrny rovnou ven na náměstí. Zdenka na tebe zavolá."
    ],
    [
     "*",
     "Josef projde zevnitř ven s cedulí."
    ],
    [
     "Z",
     "Pane Bergere! Máte vzít Růženu s sebou! Pan ředitel to na vás ještě volal!"
    ],
    [
     "J",
     "To jsem neslyšel. Já pro ni stejně jdu. Jen pověsím tu cedule."
    ],
    [
     "*",
     "Josef věší ceduli na vrata, zvenku. Dělá to pomalu, dokud neuvidí Václava. Může si říct dětem o provázek. Když máte na hodinách 1:45 a Václav nikde, zavolejte na něj dovnitř."
    ],
    [
     "@in",
     "H",
     "Cestou kolem ředitelny řekni Vilémovi: „Růžena má hotovo, už se balí.“ A jdi dál, nezastavuj se. Počkej uvnitř u vrat, až bude cedule viset. Pak se postav do dveří."
    ],
    [
     "*",
     "Václav přijde zevnitř a postaví se do dveří."
    ],
    [
     "J",
     "Tak. Visí."
    ],
    [
     "H",
     "Projít. Cedule. Zamknout. (otočí pomyslným klíčem a dvakrát vezme za kliku)"
    ],
    [
     "J",
     "Pane Hruško, pusťte mě zpátky. Jdu pro Růženu."
    ],
    [
     "H",
     "Nemůžu. Nikoho dovnitř. Pan ředitel to zakázal."
    ],
    [
     "J",
     "Ale ona tam je!"
    ],
    [
     "H",
     "Není. Řekla mi, že má hotovo."
    ],
    [
     "Z",
     "Pane Hruško! Hotovo není pryč!"
    ],
    [
     "*",
     "Ticho."
    ],
    [
     "H",
     "Ježíšmarjá. A já jí tam nechal lampu."
    ],
    [
     "*",
     "Josef se oběma rukama chytí vrat, přesně jako na obrázku."
    ],
    [
     "J",
     "Růženo!"
    ],
    [
     "*",
     "Karel ukáže směrem do továrny."
    ],
    [
     "K",
     "Tam je světlo. Červené."
    ],
    [
     "@konec",
     ""
    ],
    [
     "Z",
     "V dílně začalo hořet. A já měla celou dobu v seznamu, že Růžena neodešla."
    ],
    [
     "K",
     "Já to věděl taky. A mlčel jsem, protože jsem to slíbil."
    ],
    [
     "H",
     "Já měl zakázáno otevřít. Tak jsem otevřel."
    ],
    [
     "J",
     "A já běžel pro Růženu."
    ],
    [
     "K",
     "Pojďte s námi na radnici. Tam se dozvíte, jak to dopadlo."
    ],
    [
     "*",
     "Karel, Zdenka a Václav odvedou děti. Josef zůstane u vrat a počká na Růženu."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "10E": {
   "id": "10E",
   "blok": 10,
   "misto": "ředitelna",
   "nazev": "Za rohem",
   "kdo": [
    "V"
   ],
   "radky": [
    [
     "*",
     "Jsi tu s dětmi sám. Máš dost času, mluv pomalu."
    ],
    [
     "V",
     "Sedněte si. Teď už jen počkáme. Josef přivede Růženu a půjdou tudy. Jinudy to nejde."
    ],
    [
     "V",
     "Já vám ukážu, čeho se celý den bojím. (rozloží obrázek) Poznáváte to?"
    ],
    [
     "*",
     "Nech děti mluvit."
    ],
    [
     "V",
     "Tohle je Růžena. A tohle je Josef. To vím teprve chvíli."
    ],
    [
     "V",
     "Znám ji od malička. Nosila nám mléko. Jednou mi ho nalila do klobouku. Já se smál a ona brečela."
    ],
    [
     "*",
     "Půjde kolem Václav a v chůzi ti řekne: „Růžena má hotovo, už se balí.“ Když nepřijde, další dvě věty vynech."
    ],
    [
     "V",
     "Zaplaťpánbůh."
    ],
    [
     "V",
     "Slyšeli jste. Už se balí."
    ],
    [
     "V",
     "Ona se mi celý den vyhýbá kvůli tomu praporu. A já jí kvůli obrázku. Přitom jsem ji za ten prapor chtěl pochválit."
    ],
    [
     "V",
     "Tak co jí řeknu, až půjde kolem? Poraďte mi."
    ],
    [
     "*",
     "Nech děti radit. Zkus některou větu nahlas."
    ],
    [
     "*",
     "Až budeš mít na hodinách 1:30, vstaň a podívej se k rohu."
    ],
    [
     "V",
     "Nikdo nejde. Je to za rohem. Dvacet kroků. Mohl bych tam dojít."
    ],
    [
     "*",
     "Udělej krok k rohu a zastav se."
    ],
    [
     "@konec",
     ""
    ],
    [
     "V",
     "Nedošel jsem tam. A za rohem začalo hořet."
    ],
    [
     "V",
     "Nechal jsem vypnout proud, aby nebyla jiskra. Jenže pak byla tma a Růžena si půjčila lampu."
    ],
    [
     "V",
     "Stačilo jí to ráno říct. Já se bál jí a ona se bála mě."
    ],
    [
     "V",
     "Pojďte se mnou na radnici. Tam se dozvíte, jak to s Růženou dopadlo."
    ],
    [
     "*",
     "Odveď děti na radnici. Tam začínáš ty."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "10F": {
   "id": "10F",
   "blok": 10,
   "misto": "hospoda",
   "nazev": "Šest knedlíků",
   "kdo": [
    "M",
    "B"
   ],
   "radky": [
    [
     "*",
     "Dvě prázdné židle stojí u stolu. Marie se dívá k oknu."
    ],
    [
     "M",
     "Za jak dlouho tu budou?"
    ],
    [
     "B",
     "Za pět minut."
    ],
    [
     "M",
     "Teď zhasli. Vidíte? V celé továrně je tma."
    ],
    [
     "B",
     "Páka. To sedí. Teď ponese ceduli."
    ],
    [
     "M",
     "Knedlíky vydrží pod utěrkou deset minut. Pak se sesednou."
    ],
    [
     "B",
     "To máme rezervu pět minut."
    ],
    [
     "M",
     "Jak poznáme, že už jdou?"
    ],
    [
     "B",
     "Podle kroků. Ponesou prapor, tak půjdou za sebou a do rytmu."
    ],
    [
     "M",
     "Zkusíme to. Vy jste Josef a vy jste Růžena."
    ],
    [
     "*",
     "Rozdělte děti na dvě půlky. Jedna klepe „raz“, druhá „dva“. Raz, dva, raz, dva, jako když dva nesou žebřík."
    ],
    [
     "M",
     "Takhle. Takhle to chci slyšet pod oknem."
    ],
    [
     "*",
     "Ticho. Poslouchejte. Pokračujte, až budete mít na hodinách 2:00."
    ],
    [
     "B",
     "Ještě dvě minuty."
    ],
    [
     "M",
     "Slyšíte něco?"
    ],
    [
     "B",
     "Ne."
    ],
    [
     "M",
     "Co když nepřijdou?"
    ],
    [
     "B",
     "Paní ředitelová, slíbil to. Za šest knedlíků."
    ],
    [
     "M",
     "Dneska něco slíbil každý."
    ],
    [
     "*",
     "Dívejte se k oknu. Děti nechte klepat potichu dál."
    ],
    [
     "@konec",
     ""
    ],
    [
     "M",
     "Kroky jsme neslyšely. Za oknem začalo svítit. Červeně."
    ],
    [
     "B",
     "V dílně hořelo. A já Růženě poradila, ať řekne, že má hotovo."
    ],
    [
     "M",
     "Já jí řekla, ať tam není sama. Ale neřekla jsem jí proč."
    ],
    [
     "B",
     "Hasiči vyběhli hned. Seděli zrovna na schůzi kvůli tomu praporu."
    ],
    [
     "M",
     "Pojďte s námi na radnici. Tam se dozvíte, jak to s Růženou dopadlo."
    ],
    [
     "*",
     "Odveďte děti na radnici."
    ]
   ],
   "cas": "",
   "cestou": {}
  },
  "11A": {
   "id": "11A",
   "blok": 11,
   "misto": "radnice",
   "nazev": "A druhý den ráno",
   "kdo": [
    "V",
    "Z",
    "H",
    "K",
    "B",
    "E",
    "M",
    "R",
    "J",
    "A"
   ],
   "radky": [
    [
     "*",
     "Vilém začne, až jsou tu všechny děti. Postavte se vedle sebe dopředu. Čtěte postupně, jak jdou věty za sebou."
    ],
    [
     "V",
     "Tak jsme tu skoro všichni. A teď vám řekneme, jak to dopadlo."
    ],
    [
     "Z",
     "V dílně hořelo a Růžena byla uvnitř."
    ],
    [
     "H",
     "Já měl zakázáno otevřít. Tak jsem otevřel."
    ],
    [
     "K",
     "Josef pro ni běžel."
    ],
    [
     "B",
     "A hasiči tam byli za čtyři minuty."
    ],
    [
     "E",
     "Nikomu se nic nestalo."
    ],
    [
     "M",
     "A druhý den ráno přišli oba sem."
    ],
    [
     "@in",
     "R",
     "Počkej, až Anna odvede děti, vezmi prapor a jdi jako poslední. U vrat čeká Josef. Před radnicí se vezměte za ruce a poslouchejte. Vejděte, až Marie řekne: „A druhý den ráno přišli oba sem.“"
    ],
    [
     "@in",
     "J",
     "Zůstaň u vrat, dokud nepřijde Růžena s praporem. Před radnicí se vezměte za ruce a poslouchejte. Vejděte, až Marie řekne: „A druhý den ráno přišli oba sem.“"
    ],
    [
     "*",
     "Růžena a Josef vejdou ruku v ruce a nesou prapor."
    ],
    [
     "V",
     "Co to nesete?"
    ],
    [
     "R",
     "Žebřík."
    ],
    [
     "J",
     "Prapor."
    ],
    [
     "R",
     "Josefe!"
    ],
    [
     "V",
     "Já vím, že prapor. Od pondělí."
    ],
    [
     "J",
     "On trochu ohořel."
    ],
    [
     "R",
     "Teta říká, že na hasičský prapor konečně vypadá opravdově."
    ],
    [
     "M",
     "A teď všichni ke stolu. Je svíčková."
    ],
    [
     "E",
     "Pane Hruško, ještě mám pro vás vzkaz. Od slečny Anny. „Málo soli.“"
    ],
    [
     "A",
     "Tak já jdu. Ještě jednu řadu."
    ],
    [
     "*",
     "Všichni se chytí za ruce a pokloní se. Potom Vilém ukáže týmům kvíz."
    ]
   ],
   "cas": "",
   "cestou": {}
  }
 }
};
