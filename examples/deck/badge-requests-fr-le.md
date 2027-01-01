# Demandes d’accès dans un flux Jelly

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-fr.le) · [Données](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-fr.ttl) · [Données](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-fr.jelly) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-fr.le) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## La question

Quelles demandes donnent accès au service demandé ?

## Réponse intuitive

La première et la troisième. Chaque demande est examinée pour elle-même. Cette personne a-t-elle au moins le niveau
que cette porte exige ? Sinon, la porte reste fermée. Ce que demande une porte est écrit sur une liste au mur, et la
liste y reste pour chaque demande.

## Contexte historique

Le 14 août 1973, Charles A. Walton obtint un brevet américain pour un
système dans lequel un détecteur reconnaît un objet proche sans le toucher.
Le brevet cite les serrures et les clés parmi ses usages. Un lecteur de
badges près d’une porte est un tel détecteur. Il dit seulement qui est là.
Ce sont les règles qui décident si la porte s’ouvre.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Ce que nous indiquons à eyemind

Une demande est acceptée si le niveau du badge atteint le minimum du service. Les exigences des services s’appliquent à chaque message.

## Ce qu’eyemind conclut

Les demandes d’Alice et de Dave sont acceptées. Celles de Bob et d’Erin sont refusées.

```text
ex:request1 est acceptée.
ex:request2 est refusée.
ex:request3 est acceptée.
ex:request4 est refusée.
```

## Essayez

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-fr.le examples/data/badge-requests-fr.ttl examples/data/badge-requests-fr.jelly
```
