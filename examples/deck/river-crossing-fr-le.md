# Le loup, la chèvre et le chou

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## La question

Comment le fermier peut-il faire passer le loup, la chèvre et le chou sur la rive gauche en sept traversées ?

## Réponse intuitive

Il y a deux façons. Le problème, c’est la chèvre : elle ne peut rester ni avec le loup ni avec le chou. Elle passe
donc en premier. L’astuce est de la *ramener* une fois, quand le suivant arrive. Que ce soit le loup ou le chou ne
change rien, et voilà pourquoi il y a deux plans.

## Contexte historique

Le problème 18 du recueil médiéval Propositiones ad acuendos iuvenes présente l’énigme du loup, de la chèvre et du chou. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Ce que nous indiquons à eyemind

Un état indique la rive de chaque voyageur. La barque transporte au plus une charge avec le fermier. En son absence la chèvre doit rester à l’écart du loup et du chou.

## Ce qu’eyemind conclut

```text
[chèvre, rien, loup, chèvre, chou, rien, chèvre] mène le groupe de [droite, droite, droite, droite] à la rive gauche en au plus 7 traversées.
[chèvre, rien, chou, chèvre, loup, rien, chèvre] mène le groupe de [droite, droite, droite, droite] à la rive gauche en au plus 7 traversées.
```

## Ce que la preuve établit

Le verdict **checked** confirme deux plans de sept traversées. La chèvre accompagne le fermier au premier et au dernier trajet dans les deux plans.

## Essayez

```sh
node bin/eyemind.js examples/river-crossing-fr.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-fr-le.jsonld examples/river-crossing-fr.le
```
