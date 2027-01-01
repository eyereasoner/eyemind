# Propriété du diamant

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## La question

Quels graphes ont la propriété du diamant quand on leur ajoute les boucles réflexives ?

## Réponse intuitive

La bifurcation jointe et l’arc isolé, mais pas la bifurcation ouverte. Deux amis se séparent à un carrefour.
Peuvent-ils se retrouver après un pas de plus chacun ? Avec une boucle, on a aussi le droit de rester sur place. Cela
aide quand il n’y avait qu’un chemin, car celui qui est déjà là peut attendre. Cela n’aide pas quand deux chemins
s’éloignent.

## Contexte historique

Bezem a formalisé dans Isabelle la préservation de la propriété du diamant par fermeture réflexive. Ici, on vérifie trois graphes finis précis. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Ce que nous indiquons à eyemind

Deux pas issus du même nœud doivent pouvoir rejoindre un nœud commun en un pas supplémentaire par branche. La fermeture ajoute une boucle à chaque nœud.

## Ce qu’eyemind conclut

```text
originale reçoit le verdict du diamant vérifiée.
fermeture réflexive reçoit le verdict du diamant vérifiée.
gauche et droite se rejoignent en pointe dans la relation fermeture réflexive.
fermeture réflexive reçoit le verdict du diamant vérifiée.
originale reçoit le verdict du diamant échoue.
originale reçoit le verdict du diamant échoue.
fermeture réflexive reçoit le verdict du diamant échoue.
```

## Ce que la preuve établit

Le verdict **checked** confirme que la fermeture répare un arc isolé, conserve la bifurcation jointe et laisse ouverte la bifurcation sans jonction.

## Essayez

```sh
node bin/eyemind.js examples/diamond-property-fr.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-fr-le.jsonld examples/diamond-property-fr.le
```
