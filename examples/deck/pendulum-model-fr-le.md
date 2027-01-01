# Un modèle de pendule avec des grandeurs

[Programme](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-fr.le) · [Réponses](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-fr.le) · [Preuve](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-fr-le.jsonld) · [Rapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-fr-le.jsonld) · [Éditeur](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-fr-le)

[Toutes les versions](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## La question

Quelle tolérance autour de deux secondes respecte un pendule de 100 cm aux petites oscillations ?

## Réponse intuitive

Celle d’un centième de seconde, oui ; celle d’un millième, non. Le pendule est à environ six millièmes du but.
Transformez d’abord 100 centimètres en 1 mètre, car la formule veut des mètres. Mettez-y ensuite la longueur et la
pesanteur. Que ce soit « assez bon » dépend de votre sévérité, et non du pendule.

## Contexte historique

Dans Horologium Oscillatorium (1673), Christiaan Huygens présente son horloge à pendule pour les observations astronomiques. Il étudie une trajectoire cycloïdale pour obtenir des périodes égales à différentes amplitudes.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Ce que nous indiquons à eyemind

La longueur L et l’accélération g, toutes deux positives, déterminent la période T. Le rapport L / g a la dimension d’un temps au carré.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Ce qu’eyemind conclut

La période vaut environ 2,00607 s. Elle respecte la tolérance de 0,01 s et dépasse celle de 0,001 s.

```text
grandeur T est 2,0060666807106475 s.
test 1 a pour résultat réussi.
test 2 a pour résultat échoué.
```

## Ce que la preuve établit

Le verdict **checked** confirme la conversion, le calcul et les deux tests sous les hypothèses du modèle.

## Essayez

```sh
node bin/eyemind.js examples/pendulum-model-fr.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-fr-le.jsonld examples/pendulum-model-fr.le
```
