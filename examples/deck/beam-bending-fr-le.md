# Flexion de poutres

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## La question

Laquelle des quatre poutres dépasse la contrainte de flexion admissible ?

## Réponse intuitive

La poutre surchargée, avec 22500 kPa. Posez une règle au-dessus d’un vide et appuyez. À plat, elle plie facilement ;
sur la tranche, à peine. La hauteur compte double. Deux fois la charge donne deux fois la contrainte, et c’est
pourquoi la poutre surchargée dépasse la limite. La plus haute, avec 5000, reste bien en dessous.

## Contexte historique

La théorie d’Euler et Bernoulli relie la flexion à la charge et à la géométrie de la poutre. Ici, une poutre sur deux appuis reçoit une charge ponctuelle au milieu. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Ce que nous indiquons à eyemind

Le moment maximal vaut P×L/4 et le module de section rectangulaire vaut W×H²/6. La règle calcule la contrainte en kPa et compare la fraction à la limite.

## Ce qu’eyemind conclut

```text
étagère légère a une contrainte de flexion de 8333,333333333334 kPa.
poutre du plancher a une contrainte de flexion de 11250 kPa.
poutre surchargée a une contrainte de flexion de 22500 kPa.
poutre plus haute a une contrainte de flexion de 5000 kPa.
étagère légère reçoit le verdict dans la limite.
poutre du plancher reçoit le verdict dans la limite.
poutre plus haute reçoit le verdict dans la limite.
poutre surchargée reçoit le verdict au-dessus de la limite.
```

## Ce que la preuve établit

Le verdict **checked** confirme que seule la charge de 10 000 N entraîne une contrainte supérieure à 12 000 kPa. Les comparaisons utilisent des produits en croix exacts.

## Essayez

```sh
node bin/eyemind.js examples/beam-bending-fr.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-fr-le.jsonld examples/beam-bending-fr.le
```
