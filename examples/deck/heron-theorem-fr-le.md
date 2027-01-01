# Formule de Héron

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## La question

Quels triplets de longueurs définissent un triangle et quelle est son aire ?

## Réponse intuitive

La plupart, et 3, 4, 5 a une aire de 6. Prenez trois baguettes. Si les deux courtes ensemble sont plus longues que la
grande, elles forment un triangle. Si elles sont juste aussi longues, elles se couchent sur elle et il n’y a pas
d’aire. Si elles sont plus courtes, elles ne se rejoignent jamais. Quand c’est un triangle, les longueurs seules
disent sa taille.

## Contexte historique

Dans Metrica I.8, Héron calcule l’aire à partir des trois côtés. L’exemple reprend son triangle de côtés 7, 8 et 9. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Ce que nous indiquons à eyemind

Les longueurs sont en dixièmes. Le signe du produit de quatre facteurs entiers distingue les triangles valides, dégénérés et invalides.

## Ce qu’eyemind conclut

```text
rectangle a pour état valide.
équilatéral a pour état valide.
isocèle a pour état valide.
scalène a pour état valide.
côtés fractionnaires a pour état valide.
aligné a pour état dégénéré.
côté trop long a pour état invalide.
côté nul a pour état invalide.
rectangle a une aire de 6,0 unités carrées.
équilatéral a une aire de 0,4330127018922193 unités carrées.
isocèle a une aire de 12,0 unités carrées.
scalène a une aire de 26,832815729997478 unités carrées.
aligné a une aire de 0,0 unités carrées.
côtés fractionnaires a une aire de 5,84605155211618 unités carrées.
rectangle vérifie l’identité du carré de l’aire.
équilatéral vérifie l’identité du carré de l’aire.
isocèle vérifie l’identité du carré de l’aire.
scalène vérifie l’identité du carré de l’aire.
aligné vérifie l’identité du carré de l’aire.
côtés fractionnaires vérifie l’identité du carré de l’aire.
```

## Ce que la preuve établit

Le verdict **checked** confirme six aires, dont zéro pour le triangle dégénéré, et vérifie le produit par une seconde formule.

## Essayez

```sh
node bin/eyemind.js examples/heron-theorem-fr.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-fr-le.jsonld examples/heron-theorem-fr.le
```
