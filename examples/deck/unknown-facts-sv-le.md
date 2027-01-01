# Okända fakta i Logisk svenska

*En tom ruta och en bekräftad frånvaro har var sin egen betydelse.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## Frågan

Provregistret bekräftar att det inte finns något beslut. Sökandens
hyra och partnerns hyra är fortfarande okända. Vilka utfall kan vi
redan beräkna?

## Intuitivt svar

Två. ”Falskt och något okänt” är falskt, vad det okända än visar sig vara. ”Sant eller något okänt” är sant. De andra
tio måste vänta på en hyra, och vart och ett säger vilken. Beslutet som saknas är ingen lucka: registret bekräftar att
det inte finns, och det vet vi alltså.

## Historisk bakgrund

Jan Łukasiewicz publicerade 1920 den första uttryckliga trevärda logiken. År
1938 använde Stephen Kleene ett tredje värde för det som ingen algoritm kan
avgöra som sant eller falskt. I hans starka logik är sant ELLER okänt sant,
och falskt OCH okänt falskt. SQL använder en del av den logiken för
jämförelser med NULL. Det här exemplet avgör en konjunktion och en
disjunktion på samma sätt när hyran är okänd.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Vad vi berättar för eyemind

Ett fält kan innehålla ett värde eller uttryckligen vara registrerat
som frånvarande. Ett fält utan någon av de två registreringarna är
okänt. Hyrestestet jämför hyran med 500. Fyra kombinationer använder
dessutom en jämförelse av det kända ärendenamnet med sig självt eller
dess negation. I en konjunktion avgör ett falskt högervärde, i en
disjunktion avgör ett sant högervärde.

## Vad eyemind drar för slutsats

Det öppna ärendet har två slutgiltiga logiska utfall. Konjunktionen med
falskt ger falskt och disjunktionen med sant ger sant. De övriga tio
utfallen nämner vilka uppgifter som saknas. Jämförelsen med
partnerhyran nämner båda hyresfälten. I det andra ärendet är båda
hyrorna 650, så höjningen ger 750 och jämförelsen av hyrorna är sann.

```text
% fråga registerstatus i scenariot öppna-fält
öppet-ärende har för beslut registerstatusen frånvarande.
öppet-ärende har för partnerkod registerstatusen känd.
öppet-ärende har för hyra registerstatusen okänd.
öppet-ärende har för partnerhyra registerstatusen okänd.

% fråga värden i scenariot öppna-fält
öppet-ärende får för hög-och-falskt värdet falskt.
öppet-ärende får för hög-eller-sant värdet sant.

% fråga värden i scenariot ifyllda-fält
ifyllt-ärende får för hyra-hög värdet sant.
ifyllt-ärende får för höjd-hyra värdet 750.
```

## Vad beviset visar

Kontrollrapporten slutar med `verdict('checked')`. Kontrollen granskar vilka fält ärendet
innehåller och vilka beräkningar som beror på dem. Det avgörande värdet
för konjunktionen och disjunktionen står i beviset, även när hyran
fortfarande är öppen.

## Prova själv

```sh
node bin/eyemind.js examples/unknown-facts-sv.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-sv-le.jsonld examples/unknown-facts-sv.le
```

Ge det öppna ärendet ett hyresbelopp. Då följer bland annat
hyresklassen och höjningen. Jämförelsen med partnern behöver fortfarande
partnerhyran.
