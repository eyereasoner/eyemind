# Graphes nommés

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-fr.le) · [Données](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-fr.trig) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## La question

Dans quel graphe figure chacun des scores de marche de Milan ?

## Réponse intuitive

Le 4 figure dans le rapport d’origine et le 6 dans la correction. Chaque graphe est un classeur avec un nom dessus.
eyemind lit le score *et* le nom du classeur où il se trouvait. Les deux nombres ne se contredisent donc pas : c’est
ce que disent deux documents.

## Contexte historique

Le W3C a publié TriG comme recommandation en 2014. Chaque rapport de cet exemple donne son nom à un graphe du jeu de données RDF. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Ce que nous indiquons à eyemind

Le rapport initial indique 4 et la correction indique 6. Le modèle demande la personne, le score et le nom du graphe. Le graphe par défaut contient le score de 9 et ne porte aucun nom.

## Ce qu’eyemind conclut

```text
ex:milan obtient le score de marche 4 dans le graphe ex:original.
ex:milan obtient le score de marche 6 dans le graphe ex:corrected.
```

## Ce que la preuve établit

Le verdict **checked** confirme les deux scores et les noms de graphes associés.

## Essayez

```sh
node bin/eyemind.js examples/named-graphs-fr.le examples/data/named-graphs-fr.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-fr-le.jsonld examples/named-graphs-fr.le examples/data/named-graphs-fr.trig
```
