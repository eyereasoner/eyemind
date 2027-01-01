# La Coccinelle et les possibilités exclues

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## La question

Quelles propriétés a la Coccinelle si une voiture ne peut pas être belle ?

## Réponse intuitive

Elle est verte et sympathique, et elle n’est pas jolie. Rayez les possibilités, comme un détective. Ici, les voitures
ne sont pas belles. Le bleu la rendrait belle, donc elle n’est pas bleue, et alors elle est verte. Une verte est
sympathique ou jolie. Jolie, elle serait belle aussi, donc elle est sympathique.

## Contexte historique

Gentzen a donné des règles pour tirer une conclusion d’une disjonction en la prouvant dans chacun des cas. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Ce que nous indiquons à eyemind

Verte implique sympathique ou jolie. Bleue et jolie impliquent belle, propriété qu’une voiture ne peut pas avoir. `ou` dans une conclusion dit qu’au moins l’une des deux est vraie, et `il est certain que` demande ce qui vaut dans tous les cas.

## Ce qu’eyemind conclut

```text
% requête sympathique
il est certain que la Coccinelle est sympathique.

% requête verte
il est certain que la Coccinelle est verte.

% requête jamais jolie
il est certain qu’il n’est jamais vrai que la Coccinelle est jolie.
```

## Ce que la preuve établit

Le verdict **checked** confirme l’élimination de bleue, puis de jolie. Restent verte et sympathique.

## Essayez

```sh
node bin/eyemind.js examples/beetle6-fr.le
node bin/eyemind.js --check-proof examples/proof/beetle6-fr-le.jsonld examples/beetle6-fr.le
```
