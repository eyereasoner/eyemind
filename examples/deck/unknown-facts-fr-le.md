# Faits inconnus en Français Logique

*Une case vide et une absence confirmée ont chacune leur propre sens.*

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## La question

Le registre pilote confirme qu’il n’y a pas de décision. Le loyer du
demandeur et celui du partenaire sont encore inconnus. Quels résultats
pouvons-nous déjà calculer ?

## Réponse intuitive

Deux. « Faux et quelque chose d’inconnu » est faux, quel que soit cet inconnu. « Vrai ou quelque chose d’inconnu » est
vrai. Les dix autres doivent attendre un loyer, et chacun dit lequel. La décision absente n’est pas une lacune : le
registre confirme qu’il n’y en a pas, et cela, nous le savons.

## Contexte historique

Jan Łukasiewicz publia en 1920 la première logique trivalente explicite. En
1938, Stephen Kleene utilisa une troisième valeur pour ce qu’aucun
algorithme ne peut décider comme vrai ou faux. Dans sa logique forte, vrai
OU inconnu vaut vrai, et faux ET inconnu vaut faux. SQL utilise une partie
de cette logique pour les comparaisons avec NULL. Cet exemple tranche une
conjonction et une disjonction de la même manière quand le loyer est
inconnu.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Ce que nous indiquons à eyemind

Un champ peut contenir une valeur ou être enregistré expressément comme
absent. Un champ sans aucun des deux enregistrements est inconnu. Le
test du loyer compare le loyer à 500. Quatre combinaisons utilisent en
outre une comparaison du nom connu du dossier avec lui-même ou sa
négation. Dans une conjonction, une valeur droite fausse tranche ; dans
une disjonction, une valeur droite vraie tranche.

## Ce qu’eyemind conclut

Le dossier ouvert a deux résultats logiques définitifs. La conjonction
avec faux donne faux et la disjonction avec vrai donne vrai. Les dix
autres résultats nomment les données manquantes. La comparaison avec le
loyer du partenaire nomme les deux champs de loyer. Dans le second
dossier, les deux loyers valent 650 : la majoration donne 750 et la
comparaison des deux loyers est vraie.

```text
% requête statut-registre dans le scénario champs-ouverts
dossier-ouvert a pour décision le statut de registre absent.
dossier-ouvert a pour code-partenaire le statut de registre connu.
dossier-ouvert a pour loyer le statut de registre inconnu.
dossier-ouvert a pour loyer-partenaire le statut de registre inconnu.

% requête valeurs dans le scénario champs-ouverts
dossier-ouvert obtient pour élevé-et-faux la valeur faux.
dossier-ouvert obtient pour élevé-ou-vrai la valeur vrai.

% requête valeurs dans le scénario champs-remplis
dossier-complet obtient pour loyer-élevé la valeur vrai.
dossier-complet obtient pour loyer-majoré la valeur 750.
```

## Ce que la preuve établit

Le rapport de vérification se termine par `verdict('checked')`. Le vérificateur contrôle quels
champs le dossier contient et quels calculs en dépendent. La valeur
décisive de la conjonction et de la disjonction figure dans la preuve,
même lorsque le loyer reste ouvert.

## Essayez

```sh
node bin/eyemind.js examples/unknown-facts-fr.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-fr-le.jsonld examples/unknown-facts-fr.le
```

Donnez un montant de loyer au dossier ouvert. Il en découle alors,
entre autres, la classe de loyer et la majoration. La comparaison avec
le partenaire a toujours besoin du loyer du partenaire.
