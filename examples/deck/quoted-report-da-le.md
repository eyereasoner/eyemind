# Citerede rapporter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-da.le) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-da.n3) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Spørgsmålet

Hvilken rapport giver Milan gangscoren 4? Hvilken score blev registreret?

## Intuitivt svar

Den oprindelige rapport angiver 4, og den registrerede score er 6. En rapport er en sætning i anførselstegn. Man kan
læse, hvad den siger, uden at tro på den. Se altså inde i citatet for at finde ud af, hvem der påstår hvad, og uden
for det for at se, hvad der blev registreret.

## Historisk baggrund

Det dobbelte citationstegn begyndte i margenen. I håndskrifter fra
1400-tallet stod der et tegn udenfor ud for hver linje i et vigtigt afsnit,
som ikke altid var et citat. Senere kom tegnene til at sige: det er en
andens ord. Den forskel har rapporterne her brug for. En rapport kan hævde
en score på 4, mens målingen siger noget andet.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Hvad vi fortæller eyemind

Reglen søger efter scoren i den citerede graf. Den registrerede måling står uden for citatet.

## Hvad eyemind konkluderer

```text
ex:original angiver gangscoren 4 for ex:milan.
ex:milan har den registrerede gangscore 6.
```

## Hvad beviset viser

Resultatet **checked** bekræfter scoren 4 i den oprindelige rapport og scoren 6 uden for citatet.

## Prøv selv

```sh
node bin/eyemind.js examples/quoted-report-da.le examples/data/quoted-report-da.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-da-le.jsonld examples/quoted-report-da.le examples/data/quoted-report-da.n3
```
