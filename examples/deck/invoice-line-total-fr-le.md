# Total de la facture

[programme](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-fr.le) · [réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-fr.le) · [preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-fr-le.jsonld) · [rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-fr-le.jsonld) · [éditeur](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## La question

Quel est le total de la Facture-A ?

## Réponse intuitive

Il est de 5,80 euros : 2,35 et 2,35 et 1,10. Deux lignes ont le même montant, mais ce sont deux lignes. Si l’on
n’écrivait chaque montant qu’une fois, le total serait trop bas. À la caisse aussi, on paie deux fois deux pains
identiques.

## Contexte historique

Peppol a commencé en mai 2008 comme un projet européen de onze pays, pour
qu’une entreprise puisse aussi traiter par voie électronique avec
l’administration d’un autre pays. Ses règles de facturation fixent les liens
entre les montants. Le total des lignes est la somme de leurs montants nets,
et c’est cette somme que calcule l’exemple.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Ce que nous indiquons à eyemind

La facture comporte deux lignes de 2,35 euros et une de 1,1 euro. Nous additionnons le montant de chaque ligne.

## Ce qu’eyemind conclut

Trois lignes, dont deux du même montant, donnent un total exact de 5,8 euros.

```text
Facture-A totalise 5,8 euros.
```

## Ce que la preuve établit

La preuve collecte les trois montants et compte séparément les deux lignes de 2,35 euros. Le vérificateur donne le verdict **checked** pour les réponses et le programme.

## Essayez

Exécutez le programme et vérifiez la preuve enregistrée.

```sh
node bin/eyemind.js examples/invoice-line-total-fr.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-fr-le.jsonld examples/invoice-line-total-fr.le
```
