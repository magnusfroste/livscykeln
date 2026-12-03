/* data.js – Livscykeln.
   Tolv produkters väg från råvara till avfall och återvinning. Stegen är
   allmänna processteg; siffrorna (95 % för aluminium, ca 10 000 liter vatten
   per kilo bomull, ca 1500 grader för glas) är hämtade från Returpack,
   WWF/Världsnaturfonden och glasbranschen och står också i KALLOR.
   verify.cjs jämför varje kedja mot en handskriven facitlista. */
(function () {
  const G = (typeof window !== 'undefined') ? window : globalThis;

  const STEG = {
    /* --- glasflaska --- */
    sand:      { kort: 'Sand, soda och kalk',      fas: 'Råvara',      text: 'Glas görs av sand, soda och kalk – allt finns i marken.' },
    gsmalt:    { kort: 'Blandningen smälts',       fas: 'Tillverkning', text: 'Blandningen smälts i en ugn vid ungefär 1500 grader till glasmassa.' },
    gforma:    { kort: 'Glasmassan formas',        fas: 'Tillverkning', text: 'Glasmassan blåses eller pressas till en flaska.' },
    gfyll:     { kort: 'Flaskan fylls',            fas: 'Användning',   text: 'Flaskan fylls med dryck och skickas till butiken.' },
    /* --- aluminiumburk, tillverkning --- */
    bauxit:    { kort: 'Bauxit bryts',             fas: 'Råvara',      text: 'Aluminium görs av bauxit, en malm som bryts ur marken.' },
    oxid:      { kort: 'Aluminiumoxid utvinns',    fas: 'Tillverkning', text: 'Bauxiten renas till aluminiumoxid på ett raffinaderi.' },
    asmalt:    { kort: 'Aluminium smälts',         fas: 'Tillverkning', text: 'Aluminiumoxiden smälts i ett smältverk med mycket el till aluminium.' },
    vals:      { kort: 'Plåt valsas',              fas: 'Tillverkning', text: 'Aluminiumet valsas till tunn plåt.' },
    aburk:     { kort: 'Burken formas',            fas: 'Användning',   text: 'Plåten pressas till en burk som fylls med dryck.' },
    /* --- papperspåse --- */
    tall:      { kort: 'Tallar avverkas',          fas: 'Råvara',      text: 'Papper görs av ved från tall och gran.' },
    flis:      { kort: 'Ved blir flis',            fas: 'Tillverkning', text: 'Veden huggs till flis och kokas med kemikalier till pappersmassa.' },
    pmassa:    { kort: 'Massan blir papper',       fas: 'Tillverkning', text: 'Massan pressas och torkas till papper.' },
    pase:      { kort: 'Påsen limmas',             fas: 'Tillverkning', text: 'Pappret klipps och limmas till en påse.' },
    /* --- bomullst-shirt --- */
    bomull:    { kort: 'Bomull odlas',             fas: 'Råvara',      text: 'Bomull växer i fröna på bomullsplantan, som behöver mycket vatten.' },
    garn:      { kort: 'Bomullen blir garn',       fas: 'Tillverkning', text: 'Bomullen skördas, rensas och spinns till garn.' },
    tyg:       { kort: 'Garnet vävs',              fas: 'Tillverkning', text: 'Garnet vävs till ett tyg på en vävstol.' },
    tshirt:    { kort: 'Tröjan sys',               fas: 'Tillverkning', text: 'Tyget klipps och sys till en t-shirt.' },
    /* --- burk efter användning --- */
    adricks:   { kort: 'Burken dricks upp',        fas: 'Användning',   text: 'När burken är tom är den fortfarande gjord av aluminium.' },
    apantas:   { kort: 'Burken pantas',            fas: 'Insamling',    text: 'Burken lämnas i pantautomaten och pengarna betalas tillbaka.' },
    asamlas:   { kort: 'Burkar samlas',            fas: 'Återvinning',  text: 'Pantade burkar samlas ihop och krossas till små balar.' },
    asmalts:   { kort: 'Aluminium smälts om',      fas: 'Återvinning',  text: 'Burkarna smälts om till ny aluminium.' },
    anyburk:   { kort: 'Ny burk',                  fas: 'Återvinning',  text: 'Av det gamla aluminiumet blir det nya burkar.' },
    /* --- PET-flaska --- */
    ppantas:   { kort: 'Flaskan pantas',           fas: 'Användning',   text: 'Den tomma PET-flaskan lämnas i pantautomaten.' },
    psorteras: { kort: 'Flaskorna sorteras',       fas: 'Insamling',    text: 'Flaskorna sorteras efter färg på återvinningsanläggningen.' },
    pflingor:  { kort: 'Krossas till flingor',     fas: 'Återvinning',  text: 'Flaskorna krossas till flingor och tvättas rena.' },
    pgranulat: { kort: 'Flingorna smälts',         fas: 'Återvinning',  text: 'Flingorna smälts om till granulat, små plastkorn.' },
    pny:       { kort: 'Ny flaska',                fas: 'Återvinning',  text: 'Granulatet blir en ny flaska.' },
    /* --- tidning --- */
    tlas:      { kort: 'Tidningen läses',          fas: 'Användning',   text: 'Tidningen läses och blir sedan gammal.' },
    tinsaml:   { kort: 'Läggs i pappersinsamling', fas: 'Insamling',    text: 'Tidningen läggs i pappersinsamlingen i stället för i restavfallet.' },
    tlosas:    { kort: 'Returpapper löses upp',    fas: 'Återvinning',  text: 'Returpappret löses upp i vatten till en gröt.' },
    tsvarta:   { kort: 'Trycksvärta tas bort',     fas: 'Återvinning',  text: 'Trycksvärtan tas bort med luftbubblor innan pappret kan bli nytt.' },
    tnytt:     { kort: 'Nytt papper',              fas: 'Återvinning',  text: 'Massan blir nytt papper och nya tidningar.' },
    /* --- matavfall --- */
    mslangs:   { kort: 'Matavfallet slängs',       fas: 'Användning',   text: 'Matrester läggs i det bruna kärlet.' },
    mkors:     { kort: 'Körs till biogasanläggning', fas: 'Insamling',  text: 'En lastbil kör matavfallet till biogasanläggningen.' },
    mrotas:    { kort: 'Rötas utan syre',          fas: 'Återvinning',  text: 'Bakterier bryter ner maten i en syrefri tank.' },
    mbiogas:   { kort: 'Biogas',                   fas: 'Återvinning',  text: 'Gasen som bildas blir bränsle till bussar.' },
    mgodsel:   { kort: 'Biogödsel',                fas: 'Återvinning',  text: 'Resten blir biogödsel som åker tillbaka till åkern.' },
    /* --- mobiltelefon --- */
    malm:      { kort: 'Malmer bryts',             fas: 'Råvara',      text: 'En telefon innehåller koppar, guld, silver och litium som bryts ur marken.' },
    komp:      { kort: 'Delar tillverkas',         fas: 'Tillverkning', text: 'Metallerna blir komponenter, kretsar och ett batteri.' },
    mont:      { kort: 'Telefonen monteras',       fas: 'Tillverkning', text: 'Delarna sätts ihop till en telefon.' },
    manvands:  { kort: 'Används i flera år',       fas: 'Användning',   text: 'Telefonen används i många år – det är då miljövinsten blir stor.' },
    mlamnas:   { kort: 'Lämnas in',                fas: 'Avfall',       text: 'Den gamla telefonen lämnas till återvinning i stället för i soporna.' },
    mmetall:   { kort: 'Metaller tas tillvara',    fas: 'Återvinning',  text: 'Metallerna tas tillvara och kan användas i nya produkter.' },
    /* --- jeans --- */
    jodlas:    { kort: 'Bomull odlas',             fas: 'Råvara',      text: 'Bomull kräver mycket vatten – ungefär 10 000 liter per kilo bomull.' },
    jgarn:     { kort: 'Garn och tyg',             fas: 'Tillverkning', text: 'Bomullen spinns till garn och vävs till denim.' },
    jfargas:   { kort: 'Tyg färgas och sys',       fas: 'Tillverkning', text: 'Tyget färgas – det kräver mycket vatten – och sys till byxor.' },
    janvands:  { kort: 'Används och tvättas',      fas: 'Användning',   text: 'Varje tvätt sliter på tyget och använder vatten och el.' },
    jsecond:   { kort: 'Second hand',              fas: 'Användning',   text: 'Byxorna säljs vidare och används av någon annan.' },
    jfiber:    { kort: 'Blir ny fiber',            fas: 'Återvinning',  text: 'Det som inte kan användas blir ny fiber eller energi.' },
    /* --- engångsmugg --- */
    eskog:     { kort: 'Skog avverkas',            fas: 'Råvara',      text: 'Muggen börjar som ved från en avverkad skog.' },
    epapper:   { kort: 'Papper tillverkas',        fas: 'Tillverkning', text: 'Veden blir pappersmassa och sedan kartong.' },
    emugg:     { kort: 'Muggen formas',            fas: 'Tillverkning', text: 'Muggen formas och får en tunn plastfilm inuti så att den tål dryck.' },
    eanvands:  { kort: 'Används en kort stund',    fas: 'Användning',   text: 'Muggen används oftast bara några minuter.' },
    eavfall:   { kort: 'Blir avfall',              fas: 'Avfall',       text: 'Plastfilmen gör muggen svår att återvinna som papper.' },
    eforbranns:{ kort: 'Förbränns',                fas: 'Avfall',       text: 'Muggen blir oftast energi i en förbränningsanläggning.' },
    /* --- glasburk --- */
    gsand:     { kort: 'Sand smälts',              fas: 'Råvara',      text: 'Glasburken börjar som sand som smälts med soda och kalk.' },
    gforma2:   { kort: 'Burken formas',            fas: 'Tillverkning', text: 'Glasmassan formas till en burk.' },
    gfylls:    { kort: 'Fylls och används',        fas: 'Användning',   text: 'Burken fylls med mat och används i hemmet.' },
    ggaterv:   { kort: 'Lämnas i glasåtervinning', fas: 'Insamling',    text: 'Den tomma burken lämnas i glasåtervinningen.' },
    gsmalts2:  { kort: 'Krossas och smälts om',    fas: 'Återvinning',  text: 'Burken krossas och smälts om tillsammans med annat glas.' },
    gomigen:   { kort: 'Blir nytt glas',           fas: 'Återvinning',  text: 'Glas kan smältas om hur många gånger som helst utan att bli sämre.' }
  };

  const NIVAER = [
    { nr: 1, titel: 'Nivå 1 – Från råvara till färdig sak',
      uppdrag: [
        { titel: 'Glasflaska', scen: 'flaska', fraga: 'Bygg flaskans väg från råvara till fylld flaska.',
          ankare: ['sand'], kedja: ['sand', 'gsmalt', 'gforma', 'gfyll'],
          paverkan: 'Att smälta nytt glas kräver mycket energi. Återvunnet glas smälter vid lägre temperatur.' },
        { titel: 'Aluminiumburk', scen: 'burk', fraga: 'Bygg burkens väg från malm till fylld burk.',
          ankare: ['bauxit'], kedja: ['bauxit', 'oxid', 'asmalt', 'vals', 'aburk'],
          paverkan: 'Ny aluminium kräver mycket el. Återvinning sparar cirka 95 procent av energin.' },
        { titel: 'Papperspåse', scen: 'papper', fraga: 'Bygg påsens väg från skog till färdig påse.',
          ankare: ['tall'], kedja: ['tall', 'flis', 'pmassa', 'pase'],
          paverkan: 'Papper kommer från skog. En påse som används många gånger belastar mindre.' },
        { titel: 'Bomullst-shirt', scen: 'tyg', fraga: 'Bygg tröjans väg från planta till färdig tröja.',
          ankare: ['bomull'], kedja: ['bomull', 'garn', 'tyg', 'tshirt'],
          paverkan: 'Bomull behöver mycket vatten och ofta bekämpningsmedel att odla.' }
      ] },
    { nr: 2, titel: 'Nivå 2 – Efter användning',
      uppdrag: [
        { titel: 'Aluminiumburken blir ny', scen: 'burk', fraga: 'Bygg vägen från tom burk till ny burk.',
          ankare: [], kedja: ['adricks', 'apantas', 'asamlas', 'asmalts', 'anyburk'],
          paverkan: 'Varje pantad burk blir en ny burk – metallen går att återvinna om och om igen.' },
        { titel: 'PET-flaskan blir ny', scen: 'flaska', fraga: 'Bygg vägen från tom plastflaska till ny flaska.',
          ankare: [], kedja: ['ppantas', 'psorteras', 'pflingor', 'pgranulat', 'pny'],
          paverkan: 'En pantad PET-flaska kan bli en ny flaska. Plast som hamnar i naturen stannar länge.' },
        { titel: 'Tidningen blir ny', scen: 'papper', fraga: 'Bygg vägen från läst tidning till nytt papper.',
          ankare: [], kedja: ['tlas', 'tinsaml', 'tlosas', 'tsvarta', 'tnytt'],
          paverkan: 'Returpapper sparar skog, men varje återvinning gör fibrerna kortare.' },
        { titel: 'Matavfallet blir biogas', scen: 'mat', fraga: 'Bygg vägen från matrester till biogas och gödsel.',
          ankare: [], kedja: ['mslangs', 'mkors', 'mrotas', 'mbiogas', 'mgodsel'],
          paverkan: 'Biogas ersätter fossil bensin, och biogödseln gör att näringen kommer tillbaka till jorden.' }
      ] },
    { nr: 3, titel: 'Nivå 3 – Hela livscykeln och miljön',
      uppdrag: [
        { titel: 'Mobiltelefonen', scen: 'mobil', fraga: 'Bygg telefonens hela livscykel, från malm till återvunnen metall.',
          ankare: [], kedja: ['malm', 'komp', 'mont', 'manvands', 'mlamnas', 'mmetall'],
          paverkan: 'Det största miljöproblemet är utvinningen av metaller och att telefonen byts ut för ofta.' },
        { titel: 'Jeansen', scen: 'tyg', fraga: 'Bygg jeansens hela livscykel, från bomullsfält till ny fiber.',
          ankare: [], kedja: ['jodlas', 'jgarn', 'jfargas', 'janvands', 'jsecond', 'jfiber'],
          paverkan: 'Bomullsodling och färgning kräver mest vatten – att använda plagget länge är det bästa.' },
        { titel: 'Engångsmuggen', scen: 'mugg', fraga: 'Bygg engångsmuggens livscykel, från skog till avfall.',
          ankare: [], kedja: ['eskog', 'epapper', 'emugg', 'eanvands', 'eavfall', 'eforbranns'],
          paverkan: 'En engångsmugg används i minuter men tar resurser i anspråk. En mugg du diskar räcker länge.' },
        { titel: 'Glasburken', scen: 'burk', fraga: 'Bygg glasburkens livscykel, från sand till nytt glas.',
          ankare: [], kedja: ['gsand', 'gforma2', 'gfylls', 'ggaterv', 'gsmalts2', 'gomigen'],
          paverkan: 'Glas väger mycket, så transporterna kostar energi – men glaset kan återvinnas hur många gånger som helst.' }
      ] }
  ];

  const FRASER = {
    start: 'Bygg kedjan i rätt ordning: tryck på ett steg i lådan så hamnar det i första tomma rutan. Tryck på en fylld ruta om du vill ta bort steget.',
    ratt: 'Bra! Det steget hör hemma där.',
    felPos: 'Det här steget kommer senare. Ta bort det och lägg ett som hör hemma här.',
    fel2: 'Fundera: vad hände precis före det här steget? Jag visar rätt bricka.',
    tillbaka: 'Steget är tillbaka i lådan. Bygg vidare!',
    klarniva: 'Kedjan är rätt byggd!',
    klar: 'Du klarade alla nivåer! Du kan produkters livscykler.',
    klar1: 'Nivå 1 klar! Nu fem steg utan hjälp – vad händer efter användning?',
    klar2: 'Nivå 2 klar! Nu hela livscykeln med miljön, sex steg.'
  };

  const KALLOR = [
    'Returpack (returpack.se): återvinning av aluminium sparar cirka 95 procent av energin.',
    'WWF/Världsnaturfonden: cirka 10 000 liter vatten per kilo bomull.',
    'Naturvårdsverket (naturvardsverket.se): avfallstrappan och behandling av matavfall.',
    'Svensk Plaståtervinning (plastatervinning.se): PET-flaskans väg till ny flaska.'
  ];

  G.LVC = { STEG, NIVAER, FRASER, KALLOR };
})();
