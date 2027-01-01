# Mobilitetssager

*Én vurderingsmodel for en reserveret parkeringsplads og et EU-handicapkort.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## Spørgsmålet

Hvilke mobilitetsscorer indeholder hver sag? Til hvilken ydelse er sagen
berettiget efter demoreglerne? Hvilken krævet score mangler?

## Intuitivt svar

Hver sag har sine egne scorer, og de afgør, hvilken ydelse der passer. En ydelse er en liste med krav, hvert med et
minimum. Læg sagen ved siden af listen. Er en score for lav, er svaret nej. *Mangler* der en score, er det ikke et
nej, men “ufuldstændig”, og der står, hvilken score der stadig skal bruges.

## Historisk baggrund

En EU-henstilling fra 1998 lagde grunden til gensidig anerkendelse af
parkeringskort for personer med handicap. Direktiv (EU) 2024/2841 indførte et
europæisk handicapkort og et fornyet europæisk parkeringskort. Demoen bruger
fiktive scorer og grænser til at vise, hvordan én vurderingsmodel kan
behandle flere ydelser.
[Direktiv (EU) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Hvad vi fortæller eyemind

Hvert scenarie indeholder én fiktiv sag med højst én score pr. punkt.
Kriterierne knytter en ydelse til et punkt og en minimumsscore. Ydelserne og
deres krav er fakta, så de samme regler kan vurdere en anden ydelse, så snart
man tilføjer kriterier for den. Sagerne, scorerne og grænserne er opdigtet til
demoen.

| Punkt | Reserveret parkeringsplads | EU-handicapkort |
| --- | ---: | ---: |
| Gangdistance | 3 | |
| Selvstændig færden | 2 | 2 |
| Brug af transportmidler | | 2 |

En sag er ufuldstændig, så snart en krævet score mangler. For en fuldstændig
sag er én score under grænsen nok til afgørelsen `ikke berettiget`. Når alle
krævede scorer når grænsen, bliver afgørelsen `berettiget`.

## Hvad eyemind konkluderer

```text
% forespørgsel scorer i scenariet dossier-Milan
dossier-Milan har for gangdistance scoren 4.
dossier-Milan har for selvstændig færden scoren 3.

% forespørgsel vurdering i scenariet dossier-Milan
dossier-Milan får for EU-handicapkort afgørelsen ufuldstændig.
dossier-Milan får for reserveret parkeringsplads afgørelsen berettiget.

% forespørgsel manglende-scorer i scenariet dossier-Milan
dossier-Milan mangler for EU-handicapkort scoren for brug af transportmidler.
```

## Hvad beviset viser

Rapporten siger **checked**. Beviset redegør for scorerne, afgørelserne og de
manglende oplysninger, der følger af de givne demokriterier og scenarier.

## Prøv selv

```sh
node bin/eyemind.js examples/mobility-dossiers-da.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-da-le.jsonld examples/mobility-dossiers-da.le
```
