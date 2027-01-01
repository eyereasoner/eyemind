# Un réseau ferroviaire avec des cycles

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=train-network-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## La question

Quelles villes peut-on rejoindre en train depuis Amsterdam ? Peut-on revenir au point de départ ?

## Réponse intuitive

Bruxelles, Paris et Lyon, et oui, on peut aussi revenir à Amsterdam. Suivez les trains et cochez chaque ville où vous
arrivez. Quand aucun train ne mène à une ville nouvelle, c’est fini. Londres n’est pas cochée, on ne peut donc pas y
aller.

## Contexte historique

Le premier chemin de fer des Pays-Bas a ouvert en 1839 sur le court trajet
entre Amsterdam et Haarlem. En 1847, il atteignait La Haye et Rotterdam.
Depuis, un voyageur peut demander quelles villes une suite de trains permet
d’atteindre. En mathématiques, c’est la fermeture transitive des liaisons
directes, et les règles la calculent ici.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

## Ce que nous indiquons à eyemind

Les trains circulent dans les deux sens entre Amsterdam et Bruxelles et entre Bruxelles et Paris. Un train va aussi de Paris à Lyon et un autre de Londres à Paris.

## Ce qu’eyemind conclut

```text
Amsterdam permet de rejoindre Bruxelles.
Amsterdam permet de rejoindre Amsterdam.
Amsterdam permet de rejoindre Paris.
Amsterdam permet de rejoindre Lyon.
Londres est inaccessible depuis Amsterdam.
```

## Ce que la preuve établit

Le verdict **checked** vérifie la fermeture des liaisons, y compris le retour à Amsterdam. Londres est la seule ville inaccessible.

## Essayez

```sh
node bin/eyemind.js examples/train-network-fr.le
node bin/eyemind.js --check-proof examples/proof/train-network-fr-le.jsonld examples/train-network-fr.le
```
