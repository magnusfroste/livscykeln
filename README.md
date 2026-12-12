# Livscykeln – produkters väg från råvara till återvinning

Bygg kedjan från råvara och tillverkning via användning till avfall och återvinning – och hör vad varje steg betyder för miljön.

![Livscykeln – produkters väg från råvara till återvinning](public/kort.png)

**Spela:** https://livscykeln.skolappar.org · **På Skolappar:** [skolappar.org/app/livscykeln](https://www.skolappar.org/app/livscykeln) · öppen källkod (MIT)

## Om appen

Livscykeln tränar produkters livscykler i kemi åk 7–9 (Lgr22 KE.7-9.1.8). Tolv produkter i tre nivåer: glasflaska, aluminiumburk, papperspåse och bomullst-shirt (nivå 1, från råvara till färdig sak), aluminiumburken, PET-flaskan, tidningen och matavfallet som blir nytt igen (nivå 2, efter användning), samt mobiltelefon, jeans, engångsmugg och glasburk (nivå 3, hela livscykeln med miljöpåverkan). Eleven trycker på ett steg i lådan och det hamnar i första tomma rutan; nästa ruta pulserar, och varje steg bär en fas – Råvara, Tillverkning, Användning, Insamling, Återvinning eller Avfall – så att livscykelns struktur syns medan kedjan byggs. Rätt ordning ger en stjärna och en förklaring om miljön (att återvinna aluminium sparar cirka 95 procent av energin, att bomull kräver ungefär 10 000 liter vatten per kilo). Fel kostar ingen stjärna: första felet ger en ledtråd, andra felet visar rätt bricka med puls. 94 förinspelade röstfiler, ingen talsyntes, inga konton, ingen reklam och inga länkar ut.

## Läroplanen

Livscykeln följer Lgr22 och tränar det här centrala innehållet:

- **Kemi, åk 7–9 – Kemin i naturen, i samhället och i människokroppen:** Några produkters livscykler och påverkan på miljön. (KE.7-9.1.8)

## Om Skolappar

Livscykeln är en av apparna på [Skolappar](https://www.skolappar.org) – enkla pedagogiska appar som föräldrar bygger för att göra lärande tillgängligt för alla barn. Apparna följer svensk läroplan (Lgr22), är gratis att använda och är öppen källkod. Livscykeln körs på [Shipholm](https://shipholm.com), som driftar appar på servrar i EU.

## Kör lokalt

Vanlig HTML, CSS och JavaScript utan byggsteg. Servera mappen med valfri webbserver:

```bash
cd public && python3 -m http.server 8080
```

## Verktyg

```
python3 generate.py   # samlar appens repliker till stemmer.json
python3 mp3.py        # spelar in ljud/<hash>.mp3 + ljud/lines.js
python3 gor_ikon.py   # ikoner och favicon
node verify.cjs       # data, ordning, faser, rösttäckning, ingen talsyntes
```

Källor: Returpack (95 % aluminium), WWF (ca 10 000 l vatten per kg bomull),
Naturvårdsverket (avfallstrappan, matavfall), Svensk Plaståtervinning (PET).

## Bygg en egen app

Koppla din AI-agent (Claude, ChatGPT, Cursor med flera) till `https://www.skolappar.org/mcp`. Agenten får byggguiden, färdiga startmallar, maskoten Kotten och kontrollerna, och den skickar in den färdiga appen för granskning.

Appen kan publiceras var som helst med en publik https-adress. [Shipholm](https://shipholm.com) är gjort för det: agenten publicerar i ett steg, varje push till `main` blir en ny version och appen körs i Europa.

## Licens

Koden är öppen källkod under MIT-licensen – se [LICENSE](LICENSE).
