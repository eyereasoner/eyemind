# Itinéraires les plus rapides

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## La question

Quels sont les itinéraires les plus rapides de l’atrium au port ?

## Réponse intuitive

Deux sont à égalité : par la bibliothèque et par le jardin, dix minutes chacun. Le chemin direct paraît plus court,
mais il en prend quinze. Comparez tous les itinéraires et gardez ceux qu’aucun autre ne bat. Le chemin du retour ne
compte pas, car tourner en rond ne fait jamais gagner de temps.

## Contexte historique

En 1959, Dijkstra a étudié les plus courts chemins dans les graphes pondérés. Ici, une petite borne permet d’énumérer les itinéraires possibles. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Ce que nous indiquons à eyemind

Chaque itinéraire emprunte au plus quatre chemins et évite de revenir au départ. Le chemin direct prend quinze minutes.

## Ce qu’eyemind conclut

```text
[atrium, bibliothèque, port] est un itinéraire optimal de atrium à port en 10 minutes.
[atrium, jardin, port] est un itinéraire optimal de atrium à port en 10 minutes.
```

## Ce que la preuve établit

Le verdict **checked** confirme deux itinéraires de dix minutes, par la bibliothèque et par le jardin.

## Essayez

```sh
node bin/eyemind.js examples/shortest-path-fr.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-fr-le.jsonld examples/shortest-path-fr.le
```
