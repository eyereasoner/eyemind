# La Coccinelle et les cas emboîtés

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## La question

La Coccinelle est-elle belle quand le cas vert se divise à plusieurs reprises ?

## Contexte historique

Gentzen a donné des règles pour tirer une conclusion d’une disjonction en la prouvant dans chacun des cas. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Ce que nous indiquons à eyemind

Verte se divise en sympathique et jolie, avec quatre cas terminaux chacun. Bleue et les huit cas terminaux impliquent la beauté.

## Ce qu’eyemind conclut

```text
la Coccinelle est belle.
```

## Ce que la preuve établit

Le verdict **checked** confirme que chaque branche, y compris bleue, conduit à la conclusion.

## Essayez

```sh
node bin/eyemind.js examples/beetle12-fr.le
node bin/eyemind.js --check-proof examples/proof/beetle12-fr-le.jsonld examples/beetle12-fr.le
```
