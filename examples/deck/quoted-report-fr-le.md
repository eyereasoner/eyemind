# Rapports cités

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-fr.le) · [Données](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-fr.n3) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## La question

Quel rapport attribue un score de marche de 4 à Milan ? Quel score a été enregistré ?

## Réponse intuitive

Le rapport d’origine indique 4, et le score enregistré est 6. Un rapport est une phrase entre guillemets. On peut lire
ce qu’elle dit sans la croire. Regardez donc dans la citation pour savoir qui affirme quoi, et en dehors pour savoir
ce qui a été enregistré.

## Contexte historique

Le guillemet double a commencé dans la marge. Dans les manuscrits du XVe
siècle, un signe accompagnait à l’extérieur chaque ligne d’un passage
important, qui n’était pas toujours une citation. Plus tard, les signes ont
voulu dire : ce sont les mots de quelqu’un d’autre. Les rapports ont ici
besoin de cette distinction. Un rapport peut affirmer un score de 4 alors
que la mesure dit autre chose.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Ce que nous indiquons à eyemind

La règle cherche le score dans le graphe cité. La mesure enregistrée figure hors de la citation.

## Ce qu’eyemind conclut

```text
ex:original indique le score de marche 4 pour ex:milan.
ex:milan a pour score de marche enregistré 6.
```

## Ce que la preuve établit

Le verdict **checked** confirme le score de 4 dans le rapport initial et celui de 6 dans les données hors citation.

## Essayez

```sh
node bin/eyemind.js examples/quoted-report-fr.le examples/data/quoted-report-fr.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-fr-le.jsonld examples/quoted-report-fr.le examples/data/quoted-report-fr.n3
```
