# Des preuves de recherche qui évoluent

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## La question

Une équipe de recherche fictive se demande si les toits réfléchissants abaissent les températures intérieures maximales. Un pilote rapporte un refroidissement, une réplication un effet incertain, et une correction de la réplication finalement un refroidissement. Comment l'évaluation change-t-elle, et quels rapports appuient chaque examen ?

## Réponse intuitive

Elle passe de « premier soutien » à « mitigé », puis à « soutien répété ». Un jugement appartient à une date. En mars,
on ne pouvait rien savoir de la correction d’avril. Chaque évaluation ne regarde donc que ce qui existait alors. La
correction prend la place de l’ancien rapport, mais ne l’efface pas. On voit encore pourquoi l’on doutait en mars.

## Contexte historique

L'expression crise de la réplication est apparue au début des années 2010, lorsque les chercheurs ont constaté que de nombreux résultats publiés ne tenaient pas une fois répétés. En 2015, le Reproducibility Project: Psychology, coordonné par Brian Nosek, a répété 100 études ; sur 97 études originales aux effets significatifs, 36 % ont été répliquées avec succès. L'exemple raisonne de la même façon sur une étude fictive. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Ce que nous indiquons à eyemind

Chaque rapport est un fait daté. Un examen retient pour chaque étude le dernier rapport publié à sa date, choisi par la négation. La politique d'examen compte les études qui rapportent un refroidissement et celles qui rapportent un effet incertain.

## Ce qu’eyemind conclut

```text
à la date du 2026-01-31 l'hypothèse reçoit l'évaluation aucun-résultat.
à la date du 2026-02-10 l'hypothèse reçoit l'évaluation soutien-préliminaire.
à la date du 2026-03-10 l'hypothèse reçoit l'évaluation résultats-mitigés.
à la date du 2026-04-10 l'hypothèse reçoit l'évaluation soutien-répliqué.
rapport-pilote fournit refroidissement pour pilote-toiture à la date du 2026-02-10.
rapport-pilote fournit refroidissement pour pilote-toiture à la date du 2026-03-10.
rapport-de-réplication fournit effet-incertain pour réplication-toiture à la date du 2026-03-10.
rapport-pilote fournit refroidissement pour pilote-toiture à la date du 2026-04-10.
rapport-corrigé fournit refroidissement pour réplication-toiture à la date du 2026-04-10.
```

## Ce que la preuve établit

Le verdict **checked** confirme que chaque examen a retenu les bons rapports du registre des publications et leur a appliqué la politique d'examen.

## Essayez

```sh
node bin/eyemind.js examples/research-evidence-fr.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-fr-le.jsonld examples/research-evidence-fr.le
```

Déplacez la correction au `2026-04-11` : l'examen du 10 avril reste en résultats-mitigés, et la sortie signale les écarts.
