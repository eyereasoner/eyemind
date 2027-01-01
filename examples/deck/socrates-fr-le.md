# Socrate est mortel

[programme](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-fr.le) · [réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-fr.le) · [preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-fr-le.jsonld) · [rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-fr-le.jsonld) · [éditeur](https://eyereasoner.github.io/eyemind/playground/#example=socrates-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## La question

Socrate est un être humain, et la classe des humains est une sous-classe des mortels. À quelles classes Socrate appartient-il ? Les versions en Logic Script, Notation3 et SPARQL RL posent la même question avec la même structure : une règle générale suit la hiérarchie des classes.

## Réponse intuitive

Aux humains, comme c’est écrit, et aussi aux mortels. Pensez à une boîte dans une boîte plus grande : ce qui est dans
la petite est aussi dans la grande. Socrate est dans la boîte des humains, et celle-ci est dans la boîte des mortels.
Une seule phrase le dit pour toute chose et pour deux boîtes quelconques.

## Contexte historique

Aristote a systématisé l’étude des syllogismes. L’exemple de Socrate applique une règle générale à une personne. [Aristote](https://plato.stanford.edu/entries/aristotle-logic/)

## Ce que nous indiquons à eyemind

Les modèles `*une chose* appartient à *une classe*` et `*une classe* est une sous-classe de *une classe*` donnent les deux formes de phrase. La règle dit qu’une chose appartient à une superclasse si la chose appartient à une classe et si la classe est une sous-classe de la superclasse. Les faits disent que Socrate appartient à Humain et que Humain est une sous-classe de Mortel.

## Ce qu’eyemind conclut

La règle suit la hiérarchie : Socrate appartient à Humain, et donc aussi à Mortel.

```text
% requête mortels
Socrate appartient à Mortel.
Socrate appartient à Humain.
```

## Ce que la preuve établit

La preuve applique la règle aux deux faits, comme dans la version en Logic Script. La vérification confirme les réponses dans le programme avec le verdict **checked**.

## Essayez

Exécutez le programme et vérifiez la preuve enregistrée.

```sh
node bin/eyemind.js examples/socrates-fr.le
node bin/eyemind.js --check-proof examples/proof/socrates-fr-le.jsonld examples/socrates-fr.le
```
