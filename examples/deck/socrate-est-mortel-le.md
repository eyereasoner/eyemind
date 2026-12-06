# Socrate est mortel

[programme](https://github.com/eyereasoner/eyemind/blob/main/examples/socrate-est-mortel-le.le) · [réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrate-est-mortel-le.le) · [preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrate-est-mortel-le.js) · [rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrate-est-mortel-le.js) · [éditeur](https://eyereasoner.github.io/eyemind/playground/#example=socrate-est-mortel-le)

## La question

Que peut-on conclure au sujet de Socrate ?

## Contexte historique

Aristote a systématisé l’étude des syllogismes. L’exemple de Socrate applique une règle générale à une personne. [Aristote](https://plato.stanford.edu/entries/aristotle-logic/)

## Ce que nous indiquons à eyemind

Tout être humain est mortel, et Socrate est un être humain.

## Ce qu’eyemind conclut

La règle sur les êtres humains permet de conclure que Socrate est mortel.

```text
Socrate est mortel.
```

## Ce que la preuve établit

La preuve applique la règle de mortalité au fait que Socrate est un être humain. Le vérificateur donne le verdict **checked** pour les réponses et le programme.

## Essayez

Exécutez le programme et vérifiez la preuve enregistrée.

```sh
node bin/eyemind.js examples/socrate-est-mortel-le.le
node bin/eyemind.js --check-proof examples/proof/socrate-est-mortel-le.js examples/socrate-est-mortel-le.le
```
