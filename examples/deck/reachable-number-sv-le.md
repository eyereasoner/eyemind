# Nåbara tal

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## Frågan

Noll är nåbart, liksom efterföljaren till varje nåbart tal. Är 3 nåbart?

## Intuitivt svar

Ja: 3 kommer från 2, 2 från 1 och 1 från 0. Det är som en stege. Man står på den lägsta pinnen, och från varje pinne
når man nästa. Det svåra är hur regeln frågar. Den frågar efter *något* nåbart tal, vilket som helst, och de tar
aldrig slut. eyemind minns vad det har hittat, och slutar så snart det har 3.

## Historisk bakgrund

Tamaki och Sato beskrev 1986 hur svar kan sparas i tabeller under sökningen. Exemplet använder tekniken för en rekursiv fråga om naturliga tal. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Vad vi berättar för eyemind

Regeln söker först efter ett nåbart tal och lägger sedan till ett. Med `--tabling` avslutas sökningen när frågan om 3 har besvarats.

## Vad eyemind drar för slutsats

```text
3 är nåbart.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar härledningen av 3 från 0.

## Prova själv

```sh
node bin/eyemind.js --tabling examples/reachable-number-sv.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-sv-le.jsonld --tabling examples/reachable-number-sv.le
```
