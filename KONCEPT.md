# KONCEPT – Livscykeln

**Mål (en sak):** eleven bygger i rätt ordning en produkts livscykel – råvara, tillverkning,
användning, insamling, återvinning/avfall – och får höra vad steget betyder för miljön.

**Målgrupp:** kemi åk 7–9. **Lgr22:** KE.7-9.1.8 ”Några produkters livscykler och påverkan på miljön.”

**Kärnmekanik (touch först):** två tryck. Tryck på ett steg i lådan → det hamnar i första tomma
rutan; tryck på en fylld ruta → steget går tillbaka. Nästa tomma ruta pulserar, och efter två fel
pulserar rätt bricka. Varje steg bär en fas (Råvara, Tillverkning, Användning, Insamling,
Återvinning, Avfall) så att livscykelns struktur syns medan kedjan byggs.

**Innehåll:** 12 produkter i tre nivåer.
- Nivå 1 (första steget ankrat): glasflaska, aluminiumburk, papperspåse, bomullst-shirt.
- Nivå 2 (fem steg utan hjälp): aluminiumburken blir ny, PET-flaskan blir ny, tidningen blir ny,
  matavfallet blir biogas.
- Nivå 3 (sex steg, hela livscykeln): mobiltelefon, jeans, engångsmugg, glasburk.

**5-minuterssession:** 12 kedjor, en stjärna per kedja byggd utan fel; fel kostar ingen stjärna.
Slutruta med ”X av 12 stjärnor” och en spel-igen-knapp.

**Belöning barnet kan berätta om:** att det kan förklara varför en pantad burk blir en ny burk och
att återvinning av aluminium sparar cirka 95 % av energin.

**Varför det funkar på iPad:** en kolumn med 4–6 rutor, stora brickor (≥56 px), inget som scrollar,
allt ritas i kod, rösten är förinspelad mp3 och allt står också skrivet (många klassrum har ljudet av).

## Testplan (mätbara krav)
1. `node verify.cjs` 0 fel: varje kedja mot handskrivet facit, unika steg, ankare först i nivå 1,
   fas i tillåten mängd, varje replik har mp3, ingen talsyntes i koden.
2. `scrollHeight - innerHeight = 0` och `scrollWidth - innerWidth = 0` i 1024×768, 768×1024,
   390×844, 1440×900 (start och spel).
3. Hela rundan 12/12 spelas med äkta touch på driftsatt URL; felvägen prövas (första felet ledtråd,
   andra felet puls, ingen stjärna förlorad).
4. Kottens hörn (80×80) tomt i start, spel och slut, i tre storlekar.
5. Minsta tryckyta ≥ 44 px, brickorna ≥ 56 px.
6. Kortbild 1200×900 från ett spelmoment.

## Validering (annan agent)
Se `VALIDERING.md` – go/no-go innan bygget.
