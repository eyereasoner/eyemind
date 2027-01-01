# Résolution dans une fenêtre glissante

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## La question

Quels messages entrent dans la fenêtre ou en sortent, et quand peut-on déterminer l’état de la porte ?

## Réponse intuitive

Les messages 5 et 6 entrent, 2 et 3 sortent, et à partir de 5 la porte est fermée. La fenêtre montre trois messages.
Quand il en arrive un, le plus ancien sort. S’ils se contredisent, celui qui a la plus haute priorité l’emporte. S’ils
sont à égalité, comme à 4, le système ne devine pas. Il dit qu’il ne sait pas encore.

## Contexte historique

Vers 2003 sont apparus des systèmes comme Aurora, qui répondent à des
questions sur des données arrivant sans cesse. Un tel flux n’a pas de fin,
et le système n’en regarde donc qu’une partie à la fois. Une fenêtre
glissante est une telle partie. Le message le plus récent y entre et le plus
ancien en sort. Cette surveillance de porte retient ainsi les trois derniers
messages.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Ce que nous indiquons à eyemind

Une fenêtre conserve trois messages. Tous les états de priorité maximale restent candidats. Une égalité laisse le résultat indéterminé.

## Ce qu’eyemind conclut

```text
la fenêtre 5 marque le message 5 comme entré.
la fenêtre 6 marque le message 6 comme entré.
la fenêtre 5 marque le message 2 comme expiré.
la fenêtre 6 marque le message 3 comme expiré.
la fenêtre 4 a des lectures contradictoires.
la fenêtre 5 a des lectures contradictoires.
la fenêtre 5 a pour verdict fermée.
la fenêtre 6 a pour verdict fermée.
la fenêtre 4 a pour verdict indéterminé.
```

## Ce que la preuve établit

Le verdict **checked** confirme l’égalité dans la fenêtre 4, la porte fermée à partir de la fenêtre 5 et la sortie de la lecture ouverte dans la fenêtre 6.

## Essayez

```sh
node bin/eyemind.js examples/sliding-window-repair-fr.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-fr-le.jsonld examples/sliding-window-repair-fr.le
```
