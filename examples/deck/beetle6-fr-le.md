# La Coccinelle et les possibilités exclues

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## La question

Quelles propriétés a la Coccinelle si une voiture ne peut pas être belle ?

## Contexte historique

Gentzen a donné des règles pour tirer une conclusion d’une disjonction en la prouvant dans chacun des cas. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Ce que nous indiquons à eyemind

Verte implique sympathique ou jolie. Bleue et jolie impliquent belle, propriété qu’une voiture ne peut pas avoir.

## Ce qu’eyemind conclut

```text
la Coccinelle est sympathique.
la Coccinelle possède la propriété verte.
la Coccinelle possède la propriété sympathique.
```

## Ce que la preuve établit

Le verdict **checked** confirme l’élimination de bleue, puis de jolie. Restent verte et sympathique.

## Essayez

```sh
node bin/eyemind.js examples/beetle6-fr.le
node bin/eyemind.js --check-proof examples/proof/beetle6-fr-le.jsonld examples/beetle6-fr.le
```
