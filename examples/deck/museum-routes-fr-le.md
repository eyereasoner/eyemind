# Parcours au musée

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## La question

Le billet journalier d’Alex garantit-il l’accès à l’exposition quel que soit le parcours ?

## Réponse intuitive

Oui, tant que toutes les portes sont ouvertes. Raisonnez à rebours depuis l’exposition. De chacune des trois salles du
bout, on peut entrer. La cour et la galerie ne mènent qu’à ces salles, elles conviennent donc aussi. Alors l’entrée
convient également, où que l’on tourne. Fermez une porte, et ce n’est plus sûr : on y arrivera peut-être, mais ce
n’est pas promis.

## Contexte historique

Gentzen a formalisé le raisonnement par cas. Ici, l’accès est garanti si chaque branche du parcours mène à l’exposition. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Ce que nous indiquons à eyemind

La cour et la galerie mènent toutes les deux à la salle ouest. La cour mène aussi à la salle est, et la galerie à l’atrium.

## Ce qu’eyemind conclut

```text
entrée mène à cour ou à galerie.
cour mène à salle est ou à salle ouest.
galerie mène à salle ouest ou à atrium.
alex bénéficie d’un accès garanti à l’exposition.
entrée mène à cour ou à galerie.
cour mène à salle est ou à salle ouest.
galerie mène à salle ouest ou à atrium.
```

## Ce que la preuve établit

Le verdict **checked** confirme la garantie lorsque les trois salles ont une porte ouverte. L’accès cesse d’être garanti quand la porte de l’atrium est fermée.

## Essayez

```sh
node bin/eyemind.js examples/museum-routes-fr.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-fr-le.jsonld examples/museum-routes-fr.le
```
