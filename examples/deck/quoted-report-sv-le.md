# Citerade rapporter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-sv.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-sv.n3) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Frågan

Vilken rapport ger Milan gångpoängen 4? Vilken poäng registrerades?

## Intuitivt svar

Den ursprungliga rapporten anger 4, och den registrerade poängen är 6. En rapport är en mening inom citattecken. Man
kan läsa vad den säger utan att tro på den. Titta alltså i citatet för att se vem som påstår vad, och utanför för att
se vad som registrerades.

## Historisk bakgrund

Det dubbla citattecknet började i marginalen. I handskrifter från 1400-talet
stod ett tecken utanför vid varje rad av ett viktigt stycke, som inte alltid
var ett citat. Senare kom tecknen att säga: det här är någon annans ord. Den
skillnaden behöver rapporterna här. En rapport kan påstå poängen 4 medan
mätningen säger något annat.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Vad vi berättar för eyemind

Regeln söker efter poängen i den citerade grafen. Det registrerade mätvärdet finns utanför citatet.

## Vad eyemind drar för slutsats

```text
ex:original anger gångpoängen 4 för ex:milan.
ex:milan har den registrerade gångpoängen 6.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar poängen 4 i den ursprungliga rapporten och poängen 6 utanför citatet.

## Prova själv

```sh
node bin/eyemind.js examples/quoted-report-sv.le examples/data/quoted-report-sv.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-sv-le.jsonld examples/quoted-report-sv.le examples/data/quoted-report-sv.n3
```
