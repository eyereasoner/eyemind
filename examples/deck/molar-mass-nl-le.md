# Molaire massa in Logisch Nederlands

*Hoeveel weegt een mol glucose, exact tot op de milligram?*

[bron](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-nl.le) · [antwoorden](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-nl.le) · [bewijs](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-nl-le.jsonld) · [controlerapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-nl-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-nl-le)

[Alle taalversies](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## De vraag

De molaire massa van een verbinding is de som van de atoommassa's van haar
atomen. Met standaardatoommassa's in hele milligram per mol blijft elke som
exact. Wat zijn de molaire massa's van water, koolstofdioxide, methaan,
ammoniak, natriumchloride en glucose? Hoeveel daarvan is zuurstof, welke
verbinding is de zwaarste en welke zijn lichter dan water?

## Intuïtief antwoord

Glucose is de zwaarste, met 180,156 gram per mol, en methaan en ammoniak zijn lichter dan water. Een formule is een
boodschappenlijstje: H2O is twee keer waterstof en één keer zuurstof. Zoek op wat elk weegt en tel op. Zuurstof is een
zware jongen. Daarom is het goed voor 89 procent van het gewicht van water, al is het maar één atoom van de drie.

## Historische achtergrond

De mol werd in 1971 een SI-basiseenheid. Sinds 2019 legt de constante van
Avogadro het aantal deeltjes in een mol vast. Het voorbeeld gebruikt de
verwante berekening van de molaire massa: de bijdragen van de atomen in een
formule tellen op. [BIPM, geschiedenis van de mol](https://www.bipm.org/en/history-si/mole)

## Wat we eyemind vertellen

Een formule bestaat uit zinnen zoals `koolstof komt 6 keer voor in glucose.`
De molaire massa is een som met een product in haar voorwaarde:

```text
de massa is de som van elk deel waarvoor
    een element E komt een getal N keer voor in de verbinding
    en E een atoommassa van een getal W mg per mol heeft
    en het deel = N * W.
```

Het aandeel van een element is `1000 * N * W // de massa`, in promille en
naar beneden afgerond door gehele deling. De zwaarste verbinding weegt
`het maximum van elke M waarvoor de molaire massa van een verbinding is M mg per mol`.

## Wat eyemind besluit

```text
% vraag massa bij scenario laboratorium
de molaire massa van water is 18015 mg per mol.
de molaire massa van koolstofdioxide is 44009 mg per mol.
de molaire massa van methaan is 16043 mg per mol.
de molaire massa van ammoniak is 17031 mg per mol.
de molaire massa van natriumchloride is 58443 mg per mol.
de molaire massa van glucose is 180156 mg per mol.

% vraag zuurstof bij scenario laboratorium
zuurstof maakt 888 promille uit van water.
zuurstof maakt 727 promille uit van koolstofdioxide.
zuurstof maakt 532 promille uit van glucose.

% vraag zwaarste bij scenario laboratorium
glucose is de zwaarste verbinding.

% vraag lichter bij scenario laboratorium
methaan is lichter dan water.
ammoniak is lichter dan water.
```

Glucose, C6H12O6, weegt 6 × 12011 + 12 × 1008 + 6 × 15999 = 180156 mg/mol,
dus 180,156 g/mol.

```js
struct('le:answer', 'massa', 'laboratorium', 'glucose', 180156)
struct('le:answer', 'zwaarste', 'laboratorium', 'glucose')
```

## Wat het bewijs vaststelt

Het rapport geeft `verdict('checked')`. Elke molaire massa verzamelt alle
delen van haar formule. De controle beslist dat uit volledige tabellen, en
de gehele getallen houden elke som en elk aandeel exact.

## Probeer het

```sh
node bin/eyemind.js examples/molar-mass-nl.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-nl-le.jsonld examples/molar-mass-nl.le
node bin/eyemind.js --explain examples/molar-mass-nl.le
```

Voeg ethanol toe met `koolstof komt 2 keer voor in ethanol.`,
`waterstof komt 6 keer voor in ethanol.` en `zuurstof komt 1 keer voor in ethanol.`.
Ethanol weegt dan 46069 mg/mol, en de uitvoer meldt dat de massa's afwijken
van de verwachting totdat ethanol erbij staat.
