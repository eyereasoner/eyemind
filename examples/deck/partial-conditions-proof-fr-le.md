# Conditions partielles avec preuve en Français Logique

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## La question

Pour une carte de réduction fictive, il faut avoir plus de 65 ans le
1er juillet 2026 et avoir gagné moins de 20 000 € en 2025. Peut-on le
démontrer tout en préservant sa vie privée ?

## Réponse intuitive

Oui. Il y a deux façons de démontrer quelque chose : mettre les données sur la table, ou apporter une confirmation de
quelqu’un qui les a vues. Ada montre une date de naissance et un revenu. Bo ne montre que deux billets : « plus de 65
ans » et « sous le plafond ». Les deux remplissent les conditions, et nous n’en savons pas plus sur Bo. Bien sûr, les
billets doivent être établis pour Bo et pour ces conditions.

## Contexte historique

En 1982, Andrew Yao demanda comment deux millionnaires peuvent savoir lequel
est le plus riche sans se révéler leur fortune. De cette énigme est née une
recherche sur le calcul avec des nombres qui restent secrets. La question de
Bo a la même forme. Un revenu caché est-il inférieur à une limite, et une
date de naissance cachée antérieure à un certain jour ?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Ce que nous indiquons à eyemind

Ada donne sa date de naissance et son revenu à eyemind. Bo remet deux preuves
à un vérificateur. Pour Bo, eyemind ne reçoit que les deux confirmations. La
démonstration utilise pour cela des faits de test fictifs.

Chaque condition a un nom. La même règle de carte demande, pour Ada comme pour
Bo, si les deux conditions sont démontrées. Pour chaque condition, le
fondement peut être un calcul ou une confirmation.

## Ce qu’eyemind conclut

Ada et Bo remplissent tous deux les conditions. Les réponses citent les
données utilisées pour Ada et les deux confirmations pour Bo.

```text
demande-Ada de Ada démontre plus-de-65-ans par date-de-naissance.
demande-Ada de Ada démontre revenu-sous-plafond par donnée-de-revenu.
demande-Bo de Bo démontre plus-de-65-ans par confirmation-de-preuve.
demande-Bo de Bo démontre revenu-sous-plafond par confirmation-de-preuve.
demande-Ada de Ada remplit les conditions de la carte de réduction.
demande-Bo de Bo remplit les conditions de la carte de réduction.
```

## Ce que la preuve établit

Le rapport donne `verdict('checked')`. eyemind vérifie les calculs pour Ada,
et que les confirmations pour Bo correspondent à sa demande et aux deux tests.
La vérification cryptographique revient au vérificateur externe.

## Essayez

```sh
node bin/eyemind.js examples/partial-conditions-proof-fr.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-fr-le.jsonld examples/partial-conditions-proof-fr.le
```

Supprimez la confirmation de revenu de Bo. Seule Ada remplit alors encore les
conditions.
