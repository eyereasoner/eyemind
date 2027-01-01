# Het algoritme van Euclides in Logisch Nederlands

*Welke grootste gemene deler hebben 1071 en 462?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=euclid-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## De vraag

Wat zijn de grootste gemene deler en het kleinste gemene veelvoud van 1071
en 462, van 35 en 64 en van 48 en 180? Welke paren zijn relatief priem, en
wat is de eenvoudigste vorm van 84/126, 1071/462, 17/51 en 10/7?

## Intuïtief antwoord

De grootste gemene delers zijn 21, 1 en 12, dus alleen 35 en 64 zijn relatief priem. Stel je een vloer voor van 1071
bij 462, die je met zo groot mogelijke vierkante tegels wilt leggen. Haal er vierkanten van 462 af tot er een strook
overblijft, en doe met die strook hetzelfde. Het laatste vierkant dat precies past, is je tegel: 21. Deel een breuk
boven en onder door dat getal, en ze is zo eenvoudig als het kan: 84/126 wordt 2/3.

## Historische achtergrond

Boek VII van de *Elementen* van Euclides geeft de oude werkwijze van
herhaald aftrekken van het kleinere getal en vindt daarmee de grootste
gemene maat. Een rest berekenen voert een hele reeks van die aftrekkingen
in één keer uit.
[Euclides, *Elementen*, boek VII, propositie 2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Wat we eyemind vertellen

Twee regels geven de deler: het basisgeval met 0 en de recursieve stap met
`R = A mod B`. Het kleinste gemene veelvoud hergebruikt de deler in
`M = A * B // G`, en een breuk deelt teller en noemer door hun deler.

```text
de grootste gemene deler van een getal A en een getal B is een getal G
    als B > 0
    en R = A mod B
    en de grootste gemene deler van B en R is G.
```

## Wat eyemind besluit

```text
% vraag paren bij scenario getallen
het paar 1071 en 462 heeft grootste gemene deler 21 en kleinste gemene veelvoud 23562.
het paar 35 en 64 heeft grootste gemene deler 1 en kleinste gemene veelvoud 2240.
het paar 48 en 180 heeft grootste gemene deler 12 en kleinste gemene veelvoud 720.

% vraag priem bij scenario getallen
35 en 64 zijn relatief priem.

% vraag breuken bij scenario getallen
84 gedeeld door 126 vereenvoudigt tot 2 gedeeld door 3.
1071 gedeeld door 462 vereenvoudigt tot 51 gedeeld door 22.
17 gedeeld door 51 vereenvoudigt tot 1 gedeeld door 3.
10 gedeeld door 7 vereenvoudigt tot 10 gedeeld door 7.
```

```js
struct('le:answer', 'paren', 'getallen', 1071, 462, 21, 23562)
struct('le:answer', 'priem', 'getallen', 35, 64)
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. Het bewijs volgt de reeks resten
1071, 462, 147, 21, 0, en de controle rekent elke `mod` en elke gehele
deling opnieuw uit.

## Probeer het

```sh
node bin/eyemind.js examples/euclid-nl.le
node bin/eyemind.js --check-proof examples/proof/euclid-nl-le.jsonld examples/euclid-nl.le
node bin/eyemind.js --explain examples/euclid-nl.le
```
