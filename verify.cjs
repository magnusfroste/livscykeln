#!/usr/bin/env node
/* verify.cjs – Livscykeln. Kör: node verify.cjs
   Jämför varje kedja mot en handskriven facitlista (oberoende av appens data),
   kontrollerar att stegen är unika, att första steget är ankrat i nivå 1,
   att varje replik har en mp3-fil och att koden inte använder talsyntes. */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rot = __dirname;
const ctx = { window: {}, console };
vm.createContext(ctx);
vm.runInContext(fs.readFileSync(path.join(rot, 'public/data.js'), 'utf8'), ctx);
const D = ctx.window.LVC;

let fel = [];
const ok = (c, m) => { if (!c) fel.push(m); };

ok(D && D.NIVAER && D.NIVAER.length === 3, 'tre nivåer');
const uppdrag = D.NIVAER.reduce((a, n) => a + n.uppdrag.length, 0);
ok(uppdrag === 12, 'tolv uppdrag, fick ' + uppdrag);

/* Handskrivet facit: produkt → stegen i rätt ordning (korttext).
   Skrivet för hand ur processtegen, inte genererat ur data.js. */
const FACIT = {
  'Glasflaska': ['Sand, soda och kalk', 'Blandningen smälts', 'Glasmassan formas', 'Flaskan fylls'],
  'Aluminiumburk': ['Bauxit bryts', 'Aluminiumoxid utvinns', 'Aluminium smälts', 'Plåt valsas', 'Burken formas'],
  'Papperspåse': ['Tallar avverkas', 'Ved blir flis', 'Massan blir papper', 'Påsen limmas'],
  'Bomullst-shirt': ['Bomull odlas', 'Bomullen blir garn', 'Garnet vävs', 'Tröjan sys'],
  'Aluminiumburken blir ny': ['Burken dricks upp', 'Burken pantas', 'Burkar samlas', 'Aluminium smälts om', 'Ny burk'],
  'PET-flaskan blir ny': ['Flaskan pantas', 'Flaskorna sorteras', 'Krossas till flingor', 'Flingorna smälts', 'Ny flaska'],
  'Tidningen blir ny': ['Tidningen läses', 'Läggs i pappersinsamling', 'Returpapper löses upp', 'Trycksvärta tas bort', 'Nytt papper'],
  'Matavfallet blir biogas': ['Matavfallet slängs', 'Körs till biogasanläggning', 'Rötas utan syre', 'Biogas', 'Biogödsel'],
  'Mobiltelefonen': ['Malmer bryts', 'Delar tillverkas', 'Telefonen monteras', 'Används i flera år', 'Lämnas in', 'Metaller tas tillvara'],
  'Jeansen': ['Bomull odlas', 'Garn och tyg', 'Tyg färgas och sys', 'Används och tvättas', 'Second hand', 'Blir ny fiber'],
  'Engångsmuggen': ['Skog avverkas', 'Papper tillverkas', 'Muggen formas', 'Används en kort stund', 'Blir avfall', 'Förbränns'],
  'Glasburken': ['Sand smälts', 'Burken formas', 'Fylls och används', 'Lämnas i glasåtervinning', 'Krossas och smälts om', 'Blir nytt glas']
};

const FASER = ['Råvara', 'Tillverkning', 'Användning', 'Insamling', 'Återvinning', 'Avfall'];
const sedda = new Set();
const meningar = new Set(Object.values(D.FRASER));

for (const nv of D.NIVAER) {
  for (const u of nv.uppdrag) {
    ok(!!FACIT[u.titel], 'okänd titel: ' + u.titel);
    const facit = FACIT[u.titel] || [];
    const kort = u.kedja.map(id => {
      const s = D.STEG[id];
      ok(!!s, 'steg saknas: ' + id);
      return s ? s.kort : '???';
    });
    ok(JSON.stringify(kort) === JSON.stringify(facit), u.titel + ': ordningen stämmer inte med facit\n  fick: ' + kort.join(' → ') + '\n  facit: ' + facit.join(' → '));
    ok(new Set(u.kedja).size === u.kedja.length, u.titel + ': dubbelt steg i kedjan');
    ok(u.kedja.length >= 4 && u.kedja.length <= 6, u.titel + ': kedjelängd ' + u.kedja.length);
    ok(u.ankare.length <= 1, u.titel + ': högst ett ankare');
    if (u.ankare.length) ok(u.ankare[0] === u.kedja[0], u.titel + ': ankaret är inte första steget');
    ok(nv.nr === 1 || u.ankare.length === 0, u.titel + ': bara nivå 1 får ha ankare');
    ok(!!u.paverkan && u.paverkan.length > 30, u.titel + ': miljöpåverkan saknas');
    ok(!!u.fraga && u.fraga.length > 15, u.titel + ': frågan saknas');
    ok(!!u.scen, u.titel + ': scen saknas');
    meningar.add(u.fraga);
    meningar.add(D.FRASER.klarniva + ' ' + u.paverkan);
    for (const id of u.kedja) {
      const s = D.STEG[id];
      ok(s && s.kort.length <= 32, id + ': kort text för lång för brickan');
      ok(s && s.text.length > 25, id + ': förklarande text saknas');
      ok(s && FASER.includes(s.fas), id + ': okänd fas ' + (s && s.fas));
      sedda.add(id);
      meningar.add(s.text);
      meningar.add(D.FRASER.ratt + ' ' + s.text);
    }
  }
}

/* varje STEG ska användas av någon kedja (inga döda steg) */
for (const id of Object.keys(D.STEG)) ok(sedda.has(id), 'steget används inte: ' + id);

/* varje mening appen säger ska ha en mp3-fil */
const ctx2 = { window: {}, console };
vm.createContext(ctx2);
vm.runInContext(fs.readFileSync(path.join(rot, 'public/ljud/lines.js'), 'utf8'), ctx2);
const ROST = ctx2.window.__ROST || {};
let saknar = 0;
for (const m of meningar) {
  if (!ROST[m]) { saknar++; fel.push('saknar mp3: ' + m.slice(0, 70)); }
  else if (!fs.existsSync(path.join(rot, 'public/ljud', ROST[m] + '.mp3'))) fel.push('mp3-fil saknas: ' + ROST[m]);
}
ok(Object.keys(ROST).length >= meningar.size, 'lines.js har färre nycklar än meningar');

/* ingen talsyntes i koden */
for (const f of ['app.js', 'data.js', 'index.html', 'styles.css']) {
  const t = fs.readFileSync(path.join(rot, 'public', f), 'utf8');
  ok(!/speechSynthesis|SpeechSynthesisUtterance/.test(t), f + ' använder talsyntes');
}

console.log('meningar som sägs:', meningar.size, '· mp3-nycklar:', Object.keys(ROST).length, '· saknade:', saknar);
if (fel.length) { console.log('FEL (' + fel.length + '):'); fel.forEach(f => console.log(' -', f)); process.exit(1); }
console.log('0 fel');
