# Étapes d’une chaîne de Markov

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## La question

Comment la distribution évolue-t-elle en trois étapes ? Que se passe-t-il si une ligne ne totalise que 99 pour cent ?

## Réponse intuitive

Alpha passe de 60 à environ 47 pour cent, bêta de 30 à 35 et gamma de 10 à 17. Pensez à trois réservoirs d’eau reliés
par des tuyaux. À chaque étape, une part fixe de chaque réservoir coule vers les autres. Le tout reste à 100 pour
cent. Si une ligne ne fait que 99, il y a une fuite quelque part. Le plan n’est pas bon, et eyemind ne calcule pas
plus loin.

## Contexte historique

En 1913, Markov a étudié la dépendance entre lettres successives dans Eugène Onéguine. Dans cette chaîne, les probabilités de la prochaine étape dépendent de l’état courant. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Ce que nous indiquons à eyemind

On part de poids de 60, 30 et 10 sur 100. À chaque étape on multiplie les poids par la matrice. Une ligne valide contient des poids positifs ou nuls de somme 100.

## Ce qu’eyemind conclut

```text
alpha a pour ligne valide [80, 15, 5].
beta a pour ligne valide [10, 70, 20].
gamma a pour ligne valide [25, 25, 50].
à l’étape 0 les poids sont [60, 30, 10] sur 100.
à l’étape 1 les poids sont [5350, 3250, 1400] sur 10000.
à l’étape 2 les poids sont [495500, 342750, 161750] sur 1000000.
à l’étape 3 les poids sont [47111250, 35468750, 17420000] sur 100000000.
alpha a pour ligne valide [80, 15, 5].
gamma a pour ligne valide [25, 25, 50].
à l’étape 0 les poids sont [60, 30, 10] sur 100.
```

## Ce que la preuve établit

Le verdict **checked** confirme les trois mises à jour avec la matrice valide. Avec une ligne incomplète, seule la distribution initiale est obtenue.

## Essayez

```sh
node bin/eyemind.js examples/markov-chain-fr.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-fr-le.jsonld examples/markov-chain-fr.le
```
