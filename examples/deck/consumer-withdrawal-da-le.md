# Fortrydelse af et onlinekøb

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-da.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-da.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-da-le.jsonld) · [Kontrolrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-da-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-da-le)

[Alle sprogversioner](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## Spørgsmålet

Efter EU's direktiv om forbrugerrettigheder kan den, der køber på afstand, fortryde inden for 14 dage uden at angive en grund. En webbutik modtager syv fortrydelser. Hvornår slutter hver frist, hvilke fortrydelser gælder, hvilke ordrer har ingen fortrydelsesret, og hvad skal butikken tilbagebetale og hvornår?

## Intuitivt svar

Tre tæller, jakken er to dage for sen, og tre ordrer giver slet ingen fortrydelsesret. Tænk på et æggeur på 14 dage.
For varer starter det, når de kommer frem. For kaffemaskinen løb det længere, for butikken fortalte først om retten i
april. En graveret ring, en åbnet ansigtscreme og en færdig reparation kan ikke sælges igen. Der starter uret aldrig.

## Historisk baggrund

Direktivet fra 2011 samlede reglerne om fjernsalg og salg uden for fast forretningssted i én retsakt og ophævede direktiv 97/7/EF og 85/577/EØF. Dets fortrydelsesregler giver eksemplet dets frister, undtagelser og tilbagebetalingspligter. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Hvad vi fortæller eyemind

Hver regel er én bestemmelse: fristens begyndelse (artikel 9, stk. 2), slutningen 14 kalenderdage senere (artikel 9, stk. 1), en sen oplysning (artikel 10, stk. 2), udelukkelserne (artikel 16), gyldigheden (artikel 11, stk. 2) og tilbagebetalingen som summen af alle beløb (artikel 13).

## Hvad eyemind konkluderer

```text
fortrydelsesfristen for hovedtelefonordre slutter den 2026-03-18.
fortrydelsesfristen for jakkeordre slutter den 2026-03-18.
fortrydelsesfristen for sprogkursusordre slutter den 2026-03-16.
fortrydelsesfristen for kaffemaskineordre slutter den 2026-04-24.
fortrydelsesretten for kedelreparation er udelukket ved artikel 16(a).
fortrydelsesretten for gravureret-ring-ordre er udelukket ved artikel 16(c).
fortrydelsesretten for ansigtscremeordre er udelukket ved artikel 16(e).
fortrydelsen af hovedtelefonordre er gyldig.
fortrydelsen af kaffemaskineordre er gyldig.
fortrydelsen af sprogkursusordre er gyldig.
fortrydelsen af jakkeordre er for sen.
sælgeren skal tilbagebetale 125 for hovedtelefonordre senest den 2026-03-29.
sælgeren skal tilbagebetale 210 for kaffemaskineordre senest den 2026-05-04.
sælgeren skal tilbagebetale 300 for sprogkursusordre senest den 2026-03-24.
sælgeren må tilbageholde tilbagebetalingen for kaffemaskineordre.
```

## Hvad beviset viser

Resultatet **checked** bekræfter hver frist, udelukkelse og tilbagebetaling ud fra de givne fakta, og at der ikke er registreret en returnering af kaffemaskinen.

## Prøv selv

```sh
node bin/eyemind.js examples/consumer-withdrawal-da.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-da-le.jsonld examples/consumer-withdrawal-da.le
```

Tilføj, at varerne i `kaffemaskineordre` blev sendt tilbage den `2026-04-25`: butikken må så ikke længere tilbageholde tilbagebetalingen.
