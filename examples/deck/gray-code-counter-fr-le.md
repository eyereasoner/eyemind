# Compteur en code Gray

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## La question

Quels états parcourt un compteur Gray à trois bits ? Que se passe-t-il quand le signal d’horloge vaut zéro ?

## Contexte historique

Frank Gray a décrit un code binaire réfléchi qui change un seul bit à chaque passage à l’état suivant. Le circuit de l’exemple reprend celui de William F. Clocksin. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Ce que nous indiquons à eyemind

Le signal 1 met à jour les trois bits selon les équations des portes. Le signal 0 conserve l’état. La règle parcourt les signaux dans l’ordre de la liste.

## Ce qu’eyemind conclut

```text
cycle complet produit la suite [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
horloge intermittente produit la suite [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
cycle complet change un bit par étape.
```

## Ce que la preuve établit

Le verdict **checked** confirme que le cycle visite huit états et change un bit à chaque étape. Avec l’horloge intermittente, chaque zéro répète l’état courant.

## Essayez

```sh
node bin/eyemind.js examples/gray-code-counter-fr.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-fr-le.jsonld examples/gray-code-counter-fr.le
```
