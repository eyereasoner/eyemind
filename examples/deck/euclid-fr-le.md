# Algorithme d’Euclide

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=euclid-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## La question

Quel est le plus grand commun diviseur de 1071 et 462 ? Comment simplifier 84/126 ?

## Réponse intuitive

Le diviseur est 21, et 84/126 devient 2/3. Imaginez un sol de 1071 sur 462, à couvrir avec les plus grands carreaux
carrés possibles. Enlevez des carrés de 462 jusqu’à ce qu’il reste une bande, et faites de même avec la bande. Le
dernier carré qui tombe juste est votre carreau : 21. Divisez le haut et le bas d’une fraction par un tel nombre, et
elle est aussi simple que possible.

## Contexte historique

Dans le livre VII des Éléments, Euclide trouve la plus grande mesure commune par soustractions successives. Le reste de la division permet de regrouper ces soustractions. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Ce que nous indiquons à eyemind

Pour B positif, la règle remplace A et B par B et le reste de la division de A par B. Si B vaut zéro, le résultat est A.

## Ce qu’eyemind conclut

```text
la paire 1071 et 462 a pour plus grand commun diviseur 21 et pour plus petit commun multiple 23562.
la paire 35 et 64 a pour plus grand commun diviseur 1 et pour plus petit commun multiple 2240.
la paire 48 et 180 a pour plus grand commun diviseur 12 et pour plus petit commun multiple 720.
35 et 64 sont premiers entre eux.
84 sur 126 se simplifie en 2 sur 3.
1071 sur 462 se simplifie en 51 sur 22.
17 sur 51 se simplifie en 1 sur 3.
10 sur 7 se simplifie en 10 sur 7.
```

## Ce que la preuve établit

Le verdict **checked** confirme les diviseurs, les multiples et les fractions simplifiées. Le plus grand commun diviseur de 1071 et 462 est 21, et 84/126 se simplifie en 2/3.

## Essayez

```sh
node bin/eyemind.js examples/euclid-fr.le
node bin/eyemind.js --check-proof examples/proof/euclid-fr-le.jsonld examples/euclid-fr.le
```
