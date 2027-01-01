# Circuit eulérien

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## La question

Quels graphes admettent un parcours fermé qui emprunte chaque arête une fois ?

## Réponse intuitive

Seulement le premier. Chaque fois qu’on passe par un point, il faut une arête pour entrer et une pour sortir. Chaque
point a donc besoin d’un nombre pair d’arêtes. La chaîne a des bouts libres, et on y reste coincé. Les deux triangles
sont bons chacun de leur côté, mais aucun chemin ne mène de l’un à l’autre.

## Contexte historique

Euler a étudié les parcours des ponts de Königsberg. Le degré d’un sommet compte les arêtes incidentes. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Ce que nous indiquons à eyemind

On cherche les sommets accessibles depuis le départ et on compte leurs voisins. Un circuit eulérien exige un graphe connexe et des degrés pairs.

## Ce qu’eyemind conclut

```text
v1 a pour degré 4.
v2 a pour degré 4.
v3 a pour degré 4.
v4 a pour degré 4.
v5 a pour degré 2.
v6 a pour degré 4.
le graphe reçoit le verdict circuit présent.
v1 a pour degré 1.
v2 a pour degré 2.
v3 a pour degré 1.
le graphe reçoit le verdict degré impair.
v1 a pour degré 2.
v2 a pour degré 2.
v3 a pour degré 2.
v4 a pour degré 2.
v5 a pour degré 2.
v6 a pour degré 2.
le graphe reçoit le verdict non connexe.
```

## Ce que la preuve établit

Le verdict **checked** confirme le circuit du graphe à six sommets. La chaîne ouverte a des degrés impairs et les deux triangles sont disjoints.

## Essayez

```sh
node bin/eyemind.js examples/eulerian-circuit-fr.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-fr-le.jsonld examples/eulerian-circuit-fr.le
```
