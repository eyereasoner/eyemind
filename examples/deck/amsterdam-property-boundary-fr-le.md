# Limite de propriété à Amsterdam en Français Logique

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## La question

Un dossier concerne un arbre de la zone postale 1012. Un second dossier se trouve en 1019. Quelle distance minimale à la limite de propriété le modèle donne-t-il, et quelles données faut-il pour les questions suivantes ?

## Réponse intuitive

Un mètre pour l’arbre en 1012 et deux mètres pour celui en 1019. La loi dit deux mètres, sauf si une règle locale en
décide autrement. La règle locale de cet exemple ne vaut qu’en 1012. Demandez donc d’abord si la règle particulière
s’applique, et sinon revenez à la règle générale. Pour la suite, il manque encore quelque chose, et chaque dossier
nomme le premier élément.

## Contexte historique

Les Pays-Bas ont reçu leur propre Code civil en 1838, sous une forte
influence française. L’actuel Livre 5, sur les droits réels, est en vigueur
depuis le 1er janvier 1992. Son article 42 tient les arbres à deux mètres de
la limite et permet à une règle locale de réduire cette distance. C’est
pourquoi un dossier sur un arbre d’Amsterdam commence par l’adresse. Les
zones postales et la règle d’Amsterdam de l’exemple sont fictives.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Livre 5, article 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Ce que nous indiquons à eyemind

La règle fictive s’applique depuis le 1er janvier 2024 aux arbres de la commune d’Amsterdam dont le code postal va de 1011 à 1018 inclus. Là où cette règle s’applique, elle fournit la distance ; sinon eyemind utilise la distance nationale. Les questions suivantes demandent l’accord du voisin, la hauteur par rapport au mur mitoyen et la date de la mise en demeure.

## Ce qu’eyemind conclut

En 1012, la règle fictive donne **100 centimètres**. En 1019, l’article 42 donne **200 centimètres**. Pour les autres évaluations, eyemind nomme pour chaque dossier la première donnée manquante.

```text
arbre-centre reçoit une distance minimale de 100 centimètres en vertu de fictieve APV 2.75.
arbre-extérieur reçoit une distance minimale de 200 centimètres en vertu de BW 5:42 lid 2.
arbre-centre reçoit une distance minimale en mètres de 1.
arbre-extérieur reçoit une distance minimale en mètres de 2.
arbre-centre requiert encore pour licéité la donnée accord-voisin.
arbre-centre requiert encore pour droit-opposition la donnée plus-haut-que-mur-mitoyen.
arbre-centre requiert encore pour indemnisation la donnée date-mise-en-demeure.
arbre-extérieur requiert encore pour licéité la donnée accord-voisin.
arbre-extérieur requiert encore pour droit-opposition la donnée plus-haut-que-mur-mitoyen.
arbre-extérieur requiert encore pour indemnisation la donnée date-mise-en-demeure.
```

## Ce que la preuve établit

Le verdict **checked** confirme que la règle fictive correspond à la commune, à la date de référence et au code postal du premier dossier, et que le second dossier se trouve hors de sa zone postale. Les données manquantes découlent des faits fournis pour chaque dossier.

## Essayez

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-fr.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-fr-le.jsonld examples/amsterdam-property-boundary-fr.le
```

Remplacez le code postal de `arbre-extérieur` 1019 par 1018. La distance locale d’un mètre s’applique alors aux deux dossiers.
