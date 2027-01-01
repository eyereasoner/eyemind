# Dioxyde d’azote heure par heure en français logique

*Quelles heures étaient au-dessus de la valeur limite horaire, et pourquoi une mesure manque-t-elle ?*

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-fr.le) · [Données Turtle](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-fr.ttl) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## La question

Trois stations de mesure fictives mesurent le dioxyde d’azote toutes les
heures, de 7 à 11 heures. Chaque station conserve ses valeurs horaires dans
un seul littéral RDF : une map SPARQL CDT de l’heure vers la valeur, avec
`null` pour une heure sans mesure. Quelles heures dépassent la valeur
limite horaire de 200 µg/m³, combien de fois cela arrive-t-il par station,
quelle est la valeur horaire la plus élevée, et une mesure manquante
coïncide-t-elle avec une maintenance ?

## Réponse intuitive

Stationsplein et Havenkade dépassent la limite deux fois chacune, et Parkweg jamais. La valeur la plus haute est 231,
à Stationsplein. Parcourez les heures et comparez chaque valeur à 200. Une case vide n’est pas un zéro. Elle veut dire
que nous ne savons pas. À chaque trou, on demande donc pourquoi : à Stationsplein il y avait un entretien, et pour
Parkweg personne ne le sait.

## Contexte historique

La directive 2008/50/CE fixe pour le dioxyde d’azote une valeur limite
horaire de 200 µg/m³, à ne pas dépasser plus de 18 fois par année civile.
L’exemple ne compte que les dépassements d’une seule matinée.
[Directive 2008/50/CE](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig et Gregory Todd Williams ont proposé les SPARQL CDTs : des
listes et des maps comme littéraux RDF avec les types de données
`cdt:List` et `cdt:Map`, avec des fonctions, l’agrégat FOLD et
l’opérateur UNFOLD en SPARQL. Une série de mesures reste ainsi une seule
valeur dans le graphe.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Ce que nous indiquons à eyemind

Les données Turtle donnent à chaque station une map et une liste :

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

Le français logique lit une `cdt:List` comme une liste et une `cdt:Map`
comme une liste de paires `[clé, valeur]`. `null` devient le nom
`null`. Les règles utilisent donc des conditions de liste ordinaires :

```text
une station S mesure à une heure T heures une concentration d’une valeur W µg par m3
    si S a pour valeurs horaires un tableau M
    et [T, W] est dans M
    et W est différent de null.
```

Une heure avec `[T, null]` dans le tableau n’a pas de mesure. Elle figure
parmi les heures de maintenance, ou la raison est inconnue.

## Ce qu’eyemind conclut

```text
% requête dépassements
ex:stationsplein dépasse à 8 heures la valeur limite horaire de 5 µg par m3.
ex:stationsplein dépasse à 9 heures la valeur limite horaire de 31 µg par m3.
ex:havenkade dépasse à 9 heures la valeur limite horaire de 14 µg par m3.
ex:havenkade dépasse à 10 heures la valeur limite horaire de 2 µg par m3.

% requête nombres
ex:stationsplein dépasse la valeur limite horaire 2 fois.
ex:parkweg dépasse la valeur limite horaire 0 fois.
ex:havenkade dépasse la valeur limite horaire 2 fois.

% requête maximums
ex:stationsplein mesure au plus 231 µg par m3.
ex:parkweg mesure au plus 81 µg par m3.
ex:havenkade mesure au plus 214 µg par m3.

% requête manquantes
ex:stationsplein n'a pas de mesure à 10 heures pour la raison maintenance.
ex:parkweg n'a pas de mesure à 9 heures pour la raison inconnue.
```

```js
struct('le:answer', 'nombres', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'manquantes', iri('https://example.org/lucht/parkweg'), 9, 'inconnue')
```

## Ce que la preuve établit

Le rapport donne `verdict('checked')`. Chaque réponse repose sur la map
telle qu’eyemind la lit dans les données Turtle. Le nombre et le maximum
rassemblent toutes les heures de tableaux complets.

## Essayez

```sh
node bin/eyemind.js examples/nitrogen-dioxide-fr.le examples/data/nitrogen-dioxide-fr.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-fr-le.jsonld examples/nitrogen-dioxide-fr.le examples/data/nitrogen-dioxide-fr.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-fr.le examples/data/nitrogen-dioxide-fr.ttl
```

Ajoutez `9` aux heures de maintenance de `ex:parkweg`. La mesure
manquante de 9 heures est alors expliquée par la maintenance.
