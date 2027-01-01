# La Coccinelle et les cas emboîtés

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## La question

La Coccinelle est-elle belle quand le cas vert se divise à plusieurs reprises ?

## Réponse intuitive

Oui. Imaginez un chemin qui bifurque encore et encore. Le bleu mène tout de suite à « belle ». Le côté vert se divise
trois fois et finit en huit endroits, qui s’appellent tous « belle ». Où que l’on tourne, on y arrive. Il n’est donc
pas nécessaire de connaître le chemin pour connaître la fin.

## Contexte historique

Gentzen a donné des règles pour tirer une conclusion d’une disjonction en la prouvant dans chacun des cas. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Ce que nous indiquons à eyemind

Verte se divise en sympathique et jolie, avec quatre cas terminaux chacun. Bleue et les huit cas terminaux impliquent la beauté. `ou` dans une conclusion dit qu’au moins l’une des deux est vraie, et `il est certain que` demande ce qui vaut dans tous les cas.

## Ce qu’eyemind conclut

```text
% requête belle
il est certain que la Coccinelle est belle.

% requête cas ouvert
il reste à savoir si la Coccinelle est sympathique, comme dans [la Coccinelle est belle, la Coccinelle est jolie, la Coccinelle est jolie1, la Coccinelle est jolie11, la Coccinelle est jolie21, la Coccinelle est verte, il n'est jamais vrai que la Coccinelle est sympathique].
```

## Ce que la preuve établit

Le verdict **checked** confirme que chaque branche, y compris bleue, conduit à la conclusion.

## Essayez

```sh
node bin/eyemind.js examples/beetle12-fr.le
node bin/eyemind.js --check-proof examples/proof/beetle12-fr-le.jsonld examples/beetle12-fr.le
```
