# Dossiers de mobilité

*Un seul modèle d’évaluation pour une place de stationnement réservée et une carte européenne du handicap.*

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## La question

Quels scores de mobilité contient chaque dossier ? Pour quelle prestation le
dossier est-il admissible selon les règles de démonstration ? Quel score
requis manque ?

## Réponse intuitive

Chaque dossier a ses propres scores, et ce sont eux qui disent quelle prestation convient. Une prestation est une
liste d’exigences, chacune avec un minimum. Posez le dossier à côté de la liste. Si un score est trop bas, la réponse
est non. S’il en *manque* un, ce n’est pas un non mais « incomplet », et la réponse dit quel score il faut encore.

## Contexte historique

Une recommandation de l’UE de 1998 a posé les bases de la reconnaissance
mutuelle des cartes de stationnement pour personnes handicapées. La directive
(UE) 2024/2841 a introduit une carte européenne du handicap et une carte
européenne de stationnement renouvelée. La démonstration utilise des scores et
des seuils fictifs pour montrer comment un seul modèle d’évaluation peut
traiter plusieurs prestations.
[Directive (UE) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Ce que nous indiquons à eyemind

Chaque scénario contient un dossier fictif avec au plus un score par rubrique.
Les critères relient une prestation à une rubrique et à un score minimal. Les
prestations et leurs exigences sont des faits : le même ensemble de règles
peut donc évaluer une autre prestation dès qu’on lui ajoute des critères. Les
dossiers, les scores et les seuils sont inventés pour la démonstration.

| Rubrique | Place de stationnement réservée | Carte européenne du handicap |
| --- | ---: | ---: |
| Distance de marche | 3 | |
| Déplacement autonome | 2 | 2 |
| Usage des transports | | 2 |

Un dossier est incomplet dès qu’un score requis manque. Pour un dossier
complet, un seul score sous le seuil suffit pour le verdict `non admissible`.
Si tous les scores requis atteignent le seuil, le verdict est `admissible`.

## Ce qu’eyemind conclut

```text
% requête scores dans le scénario dossier-Milan
dossier-Milan a pour distance de marche un score de 4.
dossier-Milan a pour déplacement autonome un score de 3.

% requête évaluation dans le scénario dossier-Milan
dossier-Milan reçoit pour carte européenne du handicap le verdict incomplet.
dossier-Milan reçoit pour place de stationnement réservée le verdict admissible.

% requête scores-manquants dans le scénario dossier-Milan
dossier-Milan est dépourvu pour carte européenne du handicap du score pour usage des transports.
```

## Ce que la preuve établit

Le rapport indique **checked**. La preuve justifie les scores, les verdicts et
les données manquantes qui découlent des critères de démonstration et des
scénarios fournis.

## Essayez

```sh
node bin/eyemind.js examples/mobility-dossiers-fr.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-fr-le.jsonld examples/mobility-dossiers-fr.le
```
