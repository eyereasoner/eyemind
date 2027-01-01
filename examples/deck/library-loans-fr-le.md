# Prêts de bibliothèque en RDF

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-fr.le) · [Données](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-fr.ttl) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## La question

Quel prêt est en retard le 28 novembre 2026 et qui reçoit un rappel ?

## Réponse intuitive

Le prêt 1 est en retard, et Ann reçoit le rappel. Un prêt est en retard quand la date est passée et que le livre n’est
pas revenu. Le deuxième livre est revenu. Le troisième a encore du temps. Seul celui d’Ann remplit les deux
conditions.

## Contexte historique

Robert Kowalski a développé Logical English pour écrire des règles lisibles. Ici, les règles se fondent sur des données de prêt en RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Ce que nous indiquons à eyemind

Les données RDF donnent l’emprunteur, l’échéance et la date de retour si elle existe. Le prêt est en retard après l’échéance tant qu’aucun retour n’est enregistré.

## Ce qu’eyemind conclut

```text
lib:loan1 est en retard le 2026-11-28.
Ann reçoit un rappel le 2026-11-28.
```

## Ce que la preuve établit

Le verdict **checked** confirme que seul lib:loan1 est en retard et qu’Ann reçoit un rappel.

## Essayez

```sh
node bin/eyemind.js examples/library-loans-fr.le examples/data/library-loans-fr.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-fr-le.jsonld examples/library-loans-fr.le examples/data/library-loans-fr.ttl
```
