# Trois sur cinq

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## La question

Quels dossiers remplissent au moins trois des cinq critères ?

## Réponse intuitive

L’exemple, avec 3, et le dossier complet, avec 5. Celui qui y est presque en a 2, et le vide en a 0. Prenez la liste
et comptez les cases cochées. Seul compte ce qui est sur la liste : un atout de plus fait plaisir, mais ne donne pas
de point.

## Contexte historique

En 1943, McCulloch et Pitts ont décrit un neurone activé au franchissement d’un seuil. Ici, une règle compte les critères valides et fixe le seuil à trois. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Ce que nous indiquons à eyemind

Seuls les critères 1 à 5 comptent. Les quatre dossiers remplissent respectivement trois, deux, cinq et zéro critères valides.

## Ce qu’eyemind conclut

```text
le score de exemple est 3.
le score de presque est 2.
le score de complet est 5.
le score de vide est 0.
exemple est admissible.
complet est admissible.
```

## Ce que la preuve établit

Le verdict **checked** confirme les quatre scores et les deux dossiers qui atteignent le seuil.

## Essayez

```sh
node bin/eyemind.js examples/three-out-of-five-fr.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-fr-le.jsonld examples/three-out-of-five-fr.le
```
