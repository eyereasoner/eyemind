# Questions de compétence d’une ontologie

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-fr.le) · [Données](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-fr.ttl) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## La question

À quelles questions le catalogue de recherche peut-il répondre ?

## Réponse intuitive

À six, par exemple : qu’est-ce qui distingue une réplication d’une étude ? Une ontologie dit quelles sortes de choses
existent et comment elles sont liées. De chacune de ces phrases on peut faire une question. Si l’on ne sait pas
répondre, il manque quelque chose ou ce n’est pas clair. Un bon professeur fait de même avec une leçon.

## Contexte historique

Grüninger et Fox ont utilisé des questions de compétence pour préciser ce qu’une ontologie doit permettre de demander. Les déclarations RDF en produisent ici des exemples. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Ce que nous indiquons à eyemind

Les classes, sous-classes, domaines, portées et propriétés inverses remplissent les paramètres des questions.

## Ce qu’eyemind conclut

```text
l’ontologie propose la question [instances de, ex:Study] avec la forme de réponse individus.
l’ontologie propose la question [instances de, ex:Replication] avec la forme de réponse individus.
l’ontologie propose la question [instances de, ex:Dataset] avec la forme de réponse individus.
l’ontologie propose la question [distinguer, ex:Replication, ex:Study] avec la forme de réponse définition.
l’ontologie propose la question [couples liés, ex:Study, ex:uses, ex:Dataset] avec la forme de réponse couples.
l’ontologie propose la question [liens inverses, ex:uses, ex:usedBy] avec la forme de réponse couples correspondants.
```

## Ce que la preuve établit

Le verdict **checked** confirme six questions et leurs formes de réponse.

## Essayez

```sh
node bin/eyemind.js examples/ontology-questions-fr.le examples/data/ontology-questions-fr.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-fr-le.jsonld examples/ontology-questions-fr.le examples/data/ontology-questions-fr.ttl
```
