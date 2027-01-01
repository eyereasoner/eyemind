# Nombres accessibles

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## La question

Zéro est accessible, ainsi que le successeur de chaque nombre accessible. Le nombre 3 est-il accessible ?

## Réponse intuitive

Oui : 3 vient de 2, 2 vient de 1, et 1 vient de 0. C’est comme une échelle. On est sur le barreau du bas, et de chaque
barreau on atteint le suivant. La difficulté est dans la façon dont la règle pose la question. Elle demande *un*
nombre accessible quelconque, et il y en a sans fin. eyemind se souvient de ce qu’il a trouvé, et s’arrête dès qu’il
tient le 3.

## Contexte historique

Tamaki et Sato ont décrit en 1986 une méthode qui conserve les réponses dans des tables pendant la recherche. Cet exemple l’utilise pour une requête récursive sur les entiers naturels. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Ce que nous indiquons à eyemind

La règle cherche d’abord un nombre accessible et lui ajoute un. Avec `--tabling`, la recherche s’arrête dès que la requête sur 3 a reçu une réponse.

## Ce qu’eyemind conclut

```text
3 est accessible.
```

## Ce que la preuve établit

Le verdict **checked** confirme la dérivation de 3 à partir de 0.

## Essayez

```sh
node bin/eyemind.js --tabling examples/reachable-number-fr.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-fr-le.jsonld --tabling examples/reachable-number-fr.le
```
