# Badges de visiteurs

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## La question

Quel badge reçoit chaque visiteur inscrit ? Qui porte le badge de Bob ?

## Réponse intuitive

Alice reçoit le badge d’Alice, et Bob celui de Bob. Le badge est fait à partir du nom, comme l’étiquette que l’on
porte à un congrès. On y lit donc à qui il est, et deux visiteurs n’ont jamais le même. Le badge de Bob est ainsi
porté par Bob et par personne d’autre.

## Contexte historique

Le logicien norvégien Thoralf Skolem publia en 1920 une preuve influente sur
la logique du premier ordre. Son nom survit dans la skolémisation : au lieu
de « il existe un badge », on écrit un nom construit à partir de la valeur
dont ce badge dépend. Ici, c’est le nom du visiteur. Chaque visiteur reçoit
ainsi son propre badge.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Ce que nous indiquons à eyemind

Alice et Bob figurent au registre. La règle associe à chacun une liste qui contient l’étiquette badge et son nom.

## Ce qu’eyemind conclut

```text
Alice porte le badge [badge, Alice].
Bob porte le badge [badge, Bob].
Bob porte le badge [badge, Bob].
```

## Ce que la preuve établit

Le verdict **checked** confirme les deux badges et retrouve Bob à partir du sien. Alice ne porte aucun badge bleu.

## Essayez

```sh
node bin/eyemind.js examples/registration-badges-fr.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-fr-le.jsonld examples/registration-badges-fr.le
```
