# Ångra ett köp på nätet

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## Frågan

Enligt EU:s konsumenträttsdirektiv kan den som köper på distans frånträda avtalet inom 14 dagar utan att ange skäl. En webbutik tar emot sju frånträden. När slutar varje frist, vilka frånträden gäller, vilka beställningar saknar ångerrätt, och vad ska butiken återbetala och när?

## Intuitivt svar

Tre räknas, jackan är två dagar för sen, och tre beställningar ger ingen ångerrätt alls. Tänk på en äggklocka på 14
dagar. För varor börjar den när de kommer fram. För kaffemaskinen gick den längre, för butiken berättade om rätten
först i april. En graverad ring, en öppnad ansiktskräm och en färdig reparation går inte att sälja igen. Där börjar
klockan aldrig.

## Historisk bakgrund

Direktivet från 2011 samlade reglerna för distansförsäljning och hemförsäljning i en rättsakt och upphävde direktiven 97/7/EG och 85/577/EEG. Dess ångerrättsregler ger exemplet dess frister, undantag och återbetalningsskyldigheter. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Vad vi berättar för eyemind

Varje regel är en bestämmelse: fristens början (artikel 9.2), slutet 14 kalenderdagar senare (artikel 9.1), en sen information (artikel 10.2), undantagen (artikel 16), giltigheten (artikel 11.2) och återbetalningen som summan av alla belopp (artikel 13).

## Vad eyemind drar för slutsats

```text
ångerfristen för hörlursbeställning slutar den 2026-03-18.
ångerfristen för jackbeställning slutar den 2026-03-18.
ångerfristen för språkkursbeställning slutar den 2026-03-16.
ångerfristen för kaffebryggarbeställning slutar den 2026-04-24.
ångerrätten för pannreparation är undantagen genom artikel 16(a).
ångerrätten för gravyrringsbeställning är undantagen genom artikel 16(c).
ångerrätten för ansiktskrämsbeställning är undantagen genom artikel 16(e).
frånträdet av hörlursbeställning är giltigt.
frånträdet av kaffebryggarbeställning är giltigt.
frånträdet av språkkursbeställning är giltigt.
frånträdet av jackbeställning är för sent.
näringsidkaren ska återbetala 125 för hörlursbeställning senast den 2026-03-29.
näringsidkaren ska återbetala 210 för kaffebryggarbeställning senast den 2026-05-04.
näringsidkaren ska återbetala 300 för språkkursbeställning senast den 2026-03-24.
näringsidkaren får hålla inne återbetalningen för kaffebryggarbeställning.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar varje frist, varje undantag och varje återbetalning utifrån de givna fakta, och att ingen retur av kaffebryggaren finns registrerad.

## Prova själv

```sh
node bin/eyemind.js examples/consumer-withdrawal-sv.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-sv-le.jsonld examples/consumer-withdrawal-sv.le
```

Lägg till att varorna i `kaffebryggarbeställning` skickades tillbaka den `2026-04-25`: butiken får då inte längre hålla inne återbetalningen.
