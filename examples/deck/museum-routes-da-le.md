# Ruter gennem museet

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## Spørgsmålet

Når Alex udstillingen ad alle ruter med en dagsbillet?

## Intuitivt svar

Ja, så længe alle døre er åbne. Tænk baglæns fra udstillingen. Fra hvert af de tre rum for enden kan man komme ind.
Gården og galleriet fører kun til de rum, så de er også gode nok. Så er indgangen det også, hvordan man end drejer.
Luk en dør, og det er ikke længere sikkert: måske når man frem, men det er ikke lovet.

## Historisk baggrund

Gentzen formaliserede bevis ved opdeling i tilfælde. Her er adgangen sikret, hvis hver gren af ruten fører til udstillingen. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Hvad vi fortæller eyemind

Gården og galleriet fører begge til vestlige sal. Gården fører også til østlige sal og galleriet til atrium.

## Hvad eyemind konkluderer

```text
indgangen fører til gården eller til galleriet.
gården fører til østlige sal eller til vestlige sal.
galleriet fører til vestlige sal eller til atrium.
alex når udstillingen ad alle ruter.
indgangen fører til gården eller til galleriet.
gården fører til østlige sal eller til vestlige sal.
galleriet fører til vestlige sal eller til atrium.
```

## Hvad beviset viser

Resultatet **checked** bekræfter adgangen med åbne døre i alle tre sale. Med en lukket dør i atrium bortfalder garantien.

## Prøv selv

```sh
node bin/eyemind.js examples/museum-routes-da.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-da-le.jsonld examples/museum-routes-da.le
```
