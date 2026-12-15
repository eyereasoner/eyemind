# Complément de revenu expérimental

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## La question

Quel complément est versé sous le seuil de revenu ? Que se passe-t-il au seuil même ?

## Contexte historique

La loi néerlandaise sur la participation, entrée en vigueur en 2015, prévoit de compléter le revenu jusqu’au minimum social. Le dispositif fictif illustre le calcul avec un seuil fixe. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Ce que nous indiquons à eyemind

Le seuil vaut 200000 centimes d’euro. Le revenu et le complément sont exprimés en centièmes de centime pour que la soustraction soit exacte.

## Ce qu’eyemind conclut

```text
dossier de test reçoit le verdict accordé.
dossier au seuil reçoit le verdict refusé.
dossier de test reçoit un complément de 1234568 centièmes de centime d’euro.
dossier au seuil reçoit un complément de 0 centièmes de centime d’euro.
```

## Ce que la preuve établit

Le verdict **checked** confirme 12345,68 centimes pour le dossier de test et un complément nul au seuil.

## Essayez

```sh
node bin/eyemind.js examples/pilot-allowance-fr.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-fr-le.jsonld examples/pilot-allowance-fr.le
```
