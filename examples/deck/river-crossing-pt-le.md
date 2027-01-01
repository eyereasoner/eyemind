# O lobo, a cabra e a couve

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## A pergunta

Como pode o agricultor levar o lobo, a cabra e a couve à margem esquerda em sete travessias?

## Resposta intuitiva

Há duas maneiras. O problema é a cabra, que não pode ficar nem com o lobo nem com a couve. Por isso passa primeiro. O
truque é trazê-la *de volta* uma vez, quando chega o seguinte. Se é o lobo ou a couve, tanto faz, e por isso há dois
planos.

## Contexto histórico

O problema 18 da coleção medieval Propositiones ad acuendos iuvenes contém o enigma do lobo, da cabra e da couve. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## O que dizemos ao eyemind

Um estado indica a margem de cada viajante. O barco leva até uma carga além do agricultor. Sem ele, a cabra não pode ficar com o lobo nem com a couve.

## O que o eyemind conclui

```text
[cabra, nada, lobo, cabra, couve, nada, cabra] leva todos de [direita, direita, direita, direita] à margem esquerda em até 7 travessias.
[cabra, nada, couve, cabra, lobo, nada, cabra] leva todos de [direita, direita, direita, direita] à margem esquerda em até 7 travessias.
```

## O que a prova estabelece

O veredicto **checked** confirma dois planos de sete travessias. A cabra faz a primeira e a última travessia em ambos.

## Experimente

```sh
node bin/eyemind.js examples/river-crossing-pt.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-pt-le.jsonld examples/river-crossing-pt.le
```
