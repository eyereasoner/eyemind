# La Coccinelle

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=beetle-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## La question

La Coccinelle est-elle belle si chacune des deux couleurs suffit à le montrer ?

## Réponse intuitive

Oui, quelle que soit sa couleur. Si elle est verte, elle est belle. Si elle est bleue, elle est belle aussi. Inutile
donc de sortir pour regarder. Dire qu’elle est verte est une autre affaire, car elle pourrait tout aussi bien être
bleue.

## Contexte historique

Gentzen a donné des règles pour tirer une conclusion d’une disjonction en la prouvant dans chacun des cas. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Ce que nous indiquons à eyemind

La Coccinelle est une voiture verte ou bleue. Chacune des couleurs implique la beauté. `ou` dans une conclusion dit qu’au moins l’une des deux est vraie, et `il est certain que` demande ce qui vaut dans tous les cas.

## Ce qu’eyemind conclut

```text
% requête belle
il est certain que la Coccinelle est belle.

% requête cas ouvert
il reste à savoir si la Coccinelle est verte, comme dans [la Coccinelle est belle, la Coccinelle est bleue, il n'est jamais vrai que la Coccinelle est verte].
```

## Ce que la preuve établit

Le verdict **checked** confirme la conclusion dans les deux cas de couleur.

## Essayez

```sh
node bin/eyemind.js examples/beetle-fr.le
node bin/eyemind.js --check-proof examples/proof/beetle-fr-le.jsonld examples/beetle-fr.le
```
