# Rétractation d'un achat en ligne

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## La question

Selon la directive de l'UE relative aux droits des consommateurs, qui achète à distance peut se rétracter dans les 14 jours sans motif. Une boutique en ligne reçoit sept rétractations. Quand chaque délai expire-t-il, quelles rétractations comptent, quelles commandes n'ont pas de droit de rétractation, et que doit rembourser la boutique, et pour quand ?

## Réponse intuitive

Trois rétractations comptent, la veste arrive deux jours trop tard, et trois commandes n’ouvrent aucun droit. Pensez à
un minuteur de 14 jours. Pour un objet, il démarre à la livraison. Pour la machine à café, il a duré plus longtemps,
car la boutique n’a parlé de ce droit qu’en avril. Une bague gravée, une crème ouverte et une réparation terminée ne
peuvent pas être revendues. Là, le minuteur ne démarre jamais.

## Contexte historique

La directive de 2011 a réuni en un seul instrument les règles de la vente à distance et hors établissement, abrogeant les directives 97/7/CE et 85/577/CEE. Son régime de rétractation fournit à l'exemple les délais, les exceptions et les obligations de remboursement. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Ce que nous indiquons à eyemind

Chaque règle est une disposition : le début du délai (article 9, paragraphe 2), sa fin 14 jours calendaires plus tard (article 9, paragraphe 1), une information tardive (article 10, paragraphe 2), les exclusions (article 16), la validité (article 11, paragraphe 2) et le remboursement comme somme de tous les montants (article 13).

## Ce qu’eyemind conclut

```text
le délai de rétractation de commande-casque se termine en date du 2026-03-18.
le délai de rétractation de commande-veste se termine en date du 2026-03-18.
le délai de rétractation de commande-cours-de-langue se termine en date du 2026-03-16.
le délai de rétractation de commande-machine-à-café se termine en date du 2026-04-24.
le droit de rétractation pour réparation-chaudière est exclu par article 16(a).
le droit de rétractation pour commande-bague-gravée est exclu par article 16(c).
le droit de rétractation pour commande-crème-visage est exclu par article 16(e).
la rétractation de commande-casque est valable.
la rétractation de commande-machine-à-café est valable.
la rétractation de commande-cours-de-langue est valable.
la rétractation de commande-veste est tardive.
le professionnel doit rembourser 125 pour commande-casque au plus tard en date du 2026-03-29.
le professionnel doit rembourser 210 pour commande-machine-à-café au plus tard en date du 2026-05-04.
le professionnel doit rembourser 300 pour commande-cours-de-langue au plus tard en date du 2026-03-24.
le professionnel peut différer le remboursement pour commande-machine-à-café.
```

## Ce que la preuve établit

Le verdict **checked** confirme chaque délai, exclusion et remboursement à partir des faits donnés, et qu'aucun renvoi de la machine à café n'est consigné.

## Essayez

```sh
node bin/eyemind.js examples/consumer-withdrawal-fr.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-fr-le.jsonld examples/consumer-withdrawal-fr.le
```

Ajoutez que les biens de `commande-machine-à-café` ont été renvoyés en date du `2026-04-25` : la boutique ne peut alors plus différer le remboursement.
