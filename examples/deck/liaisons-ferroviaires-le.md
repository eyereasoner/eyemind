# Liaisons ferroviaires

[programme](https://github.com/eyereasoner/eyemind/blob/main/examples/liaisons-ferroviaires-le.le) · [réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/liaisons-ferroviaires-le.le) · [preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/liaisons-ferroviaires-le.js) · [rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/liaisons-ferroviaires-le.js) · [éditeur](https://eyereasoner.github.io/eyemind/playground/#example=liaisons-ferroviaires-le)

## La question

Quels lieux peut-on atteindre depuis Nord ?

## Contexte historique

Euler a représenté les liaisons entre régions dans le problème des ponts de Königsberg. Ici, un réseau de liaisons directes sert à déterminer les destinations accessibles. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Ce que nous indiquons à eyemind

Le réseau fictif relie Nord à Centre, Centre à Sud et Ouest à Sud. Un trajet direct suffit et une autre liaison peut prolonger tout trajet.

## Ce qu’eyemind conclut

Les liaisons directes et une règle récursive montrent que le Centre et le Sud sont accessibles depuis le Nord.

```text
Nord permet d’atteindre Centre.
Nord permet d’atteindre Sud.
```

## Ce que la preuve établit

La preuve établit un trajet direct vers Centre et le prolonge par la liaison de Centre à Sud. Le vérificateur donne le verdict **checked** pour les réponses et le programme.

## Essayez

Exécutez le programme et vérifiez la preuve enregistrée.

```sh
node bin/eyemind.js examples/liaisons-ferroviaires-le.le
node bin/eyemind.js --check-proof examples/proof/liaisons-ferroviaires-le.js examples/liaisons-ferroviaires-le.le
```
