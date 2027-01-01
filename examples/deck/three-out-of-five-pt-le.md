# Três de cinco

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## A pergunta

Que candidaturas satisfazem pelo menos três dos cinco critérios?

## Resposta intuitiva

A amostra, com 3, e a completa, com 5. A que está quase lá tem 2, e a vazia tem 0. Pegue na lista e conte as casas
assinaladas. Só conta o que está na lista: algo a mais é bonito, mas não dá pontos.

## Contexto histórico

Em 1943, McCulloch e Pitts descreveram um neurónio que se ativa quando atinge um limiar. Aqui a regra conta os critérios válidos e usa o limiar três. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## O que dizemos ao eyemind

Contam apenas os critérios 1 a 5. As quatro candidaturas cumprem, respetivamente, três, dois, cinco e zero critérios válidos.

## O que o eyemind conclui

```text
a pontuação de amostra é 3.
a pontuação de quase é 2.
a pontuação de completa é 5.
a pontuação de vazia é 0.
amostra é elegível.
completa é elegível.
```

## O que a prova estabelece

O veredicto **checked** confirma as quatro pontuações e as duas candidaturas elegíveis.

## Experimente

```sh
node bin/eyemind.js examples/three-out-of-five-pt.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-pt-le.jsonld examples/three-out-of-five-pt.le
```
