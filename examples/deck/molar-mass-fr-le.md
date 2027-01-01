# Masses molaires

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## La question

Quelle est la masse molaire de chaque composé ? Quelle fraction de la masse de l’eau provient de l’oxygène ?

## Réponse intuitive

L’eau a 18,015 grammes par mole, le glucose est le plus lourd avec 180,156, et 89 pour cent de l’eau vient de
l’oxygène. Une formule est une liste de courses : H2O, c’est deux fois l’hydrogène et une fois l’oxygène. Cherchez ce
que pèse chacun et additionnez. L’oxygène est lourd. Il fait donc presque tout le poids, alors qu’il n’est qu’un atome
sur trois.

## Contexte historique

Le BIPM retrace l’évolution de la mole et de l’échelle des masses atomiques. L’exemple utilise des masses atomiques standard arrondies en milligrammes par mole. [BIPM](https://www.bipm.org/en/history-si/mole)

## Ce que nous indiquons à eyemind

Pour chaque élément, on multiplie le nombre d’atomes par la masse atomique, puis on additionne les produits. Une division entière donne la part de chaque élément en millièmes.

## Ce qu’eyemind conclut

```text
la masse molaire de eau est 18015 mg par mole.
la masse molaire de dioxyde de carbone est 44009 mg par mole.
la masse molaire de méthane est 16043 mg par mole.
la masse molaire de ammoniac est 17031 mg par mole.
la masse molaire de chlorure de sodium est 58443 mg par mole.
la masse molaire de glucose est 180156 mg par mole.
oxygène représente 888 pour mille de la masse de eau.
oxygène représente 727 pour mille de la masse de dioxyde de carbone.
oxygène représente 532 pour mille de la masse de glucose.
glucose est le composé le plus lourd.
méthane a une masse molaire inférieure à eau.
ammoniac a une masse molaire inférieure à eau.
```

## Ce que la preuve établit

Le verdict **checked** confirme la masse molaire de l’eau de 18 015 mg par mole et une part d’oxygène de 888 millièmes. Le glucose est le composé le plus lourd de l’échantillon.

## Essayez

```sh
node bin/eyemind.js examples/molar-mass-fr.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-fr-le.jsonld examples/molar-mass-fr.le
```
