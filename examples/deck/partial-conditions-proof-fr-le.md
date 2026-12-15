# Conditions partielles avec preuve en Français Logique

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## La question

Pour une carte de réduction fictive, il faut avoir plus de 65 ans le
1er juillet 2026 et avoir gagné moins de 20 000 € en 2025. Peut-on le
démontrer tout en préservant sa vie privée ?

## Contexte historique

Avec une preuve à divulgation nulle de connaissance, Bo peut montrer au
vérificateur qu'une condition est remplie sans révéler sa date de naissance
ni son revenu. Le test d'âge est aussi un exemple du guide du W3C.
[Le W3C sur les preuves de prédicats](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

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
