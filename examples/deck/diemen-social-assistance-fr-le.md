# L’aide sociale à Diemen en Français Logique

*La norme nationale donne le montant de départ. Diemen fixe le pourcentage.*

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-fr-le.jsonld) · [Rapport de vérification](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-fr-le)

[Toutes les versions linguistiques](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## La question

Une personne isolée fictive de 35 ans habite à Diemen. Le dossier
relève de la catégorie de comportement 2. Quels sont le montant de la
réduction et celui de la prestation dans ce modèle ?

## Réponse intuitive

La réduction est de 30 pour cent pendant un mois : 327,51 € de moins, et il reste 764,20 €. La loi nationale dit qu’il
faut une réduction et laisse le montant à la commune. Trouvez donc d’abord la commune, cherchez ensuite la catégorie
dans sa propre règle, et calculez enfin. Une autre catégorie donne un autre pourcentage par le même chemin.

## Contexte historique

La loi néerlandaise sur la participation (Participatiewet) fixe à
l’article 21 une norme nationale et charge les communes, à l’article 8,
d’arrêter des règles sur les réductions. L’article 9 du règlement de
Diemen de 2015 associe la deuxième catégorie à 30 pour cent pendant un
mois.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Ce que nous indiquons à eyemind

La date de référence, le code de la commune et la catégorie de
comportement figurent dans le dossier. Le modèle utilise une norme de
109171 centimes d’euro. La réduction compte des centièmes de centime
d’euro, de sorte que la norme multipliée par le pourcentage est
directement un entier dans l’unité choisie. L’article 43 soustrait la
réduction de la norme dans la même unité.

## Ce qu’eyemind conclut

La catégorie 2 donne **30 pour cent pendant un mois**. Le calcul donne
une réduction de 32751,30 centimes d’euro et une prestation de
76419,70 centimes d’euro. Avec la catégorie 1, cela devient 5 pour cent
et une prestation de 103712,45 centimes d’euro. Les deux décisions
doivent être motivées (Awb 3:46) et laissent six semaines pour un
recours (Awb 6:7).

```text
dossier-Diemen remplit dans le modèle les conditions de l’article 21 de la Participatiewet.
dossier-Diemen reçoit au titre de l’article 8 via Diemen art. 9 une réduction de 30 pour cent pendant 1 mois.
dossier-Diemen reçoit au titre de l’article 43 une réduction de 3275130 centièmes de centime d’euro.
dossier-Diemen reçoit au titre de l’article 43 une prestation de 7641970 centièmes de centime d’euro.
dossier-Diemen doit être motivé sur la base de Awb 3:46.
dossier-Diemen a un délai de recours de 6 semaines sur la base de Awb 6:7.
dossier-lichter remplit dans le modèle les conditions de l’article 21 de la Participatiewet.
dossier-lichter reçoit au titre de l’article 8 via Diemen art. 9 une réduction de 5 pour cent pendant 1 mois.
dossier-lichter reçoit au titre de l’article 43 une réduction de 545855 centièmes de centime d’euro.
dossier-lichter reçoit au titre de l’article 43 une prestation de 10371245 centièmes de centime d’euro.
dossier-lichter doit être motivé sur la base de Awb 3:46.
dossier-lichter a un délai de recours de 6 semaines sur la base de Awb 6:7.
```

## Ce que la preuve établit

Le rapport de vérification se termine par `verdict('checked')`. La
preuve ramène la règle communale choisie au lieu, à la date et à la
catégorie, puis vérifie la multiplication et la soustraction en nombres
entiers.

## Essayez

```sh
node bin/eyemind.js examples/diemen-social-assistance-fr.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-fr-le.jsonld examples/diemen-social-assistance-fr.le
```

Dans le scénario `Diemen`, remplacez la catégorie de comportement 2 par
1. La prestation est alors la même que celle du second dossier.
