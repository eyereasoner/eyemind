# Números alcançáveis

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## A pergunta

Zero é alcançável e o sucessor de qualquer número alcançável também o é. O número 3 é alcançável?

## Resposta intuitiva

Sim: 3 vem de 2, 2 de 1 e 1 de 0. É como uma escada de mão. Está-se no degrau mais baixo, e de cada degrau chega-se ao
seguinte. A dificuldade está em como a regra pergunta. Pergunta por *qualquer* número alcançável, e esses nunca
acabam. O eyemind lembra-se do que encontrou, e para assim que tem o 3.

## Contexto histórico

Tamaki e Sato descreveram em 1986 como guardar em tabelas as respostas obtidas durante a pesquisa. O exemplo usa a técnica numa consulta recursiva sobre os números naturais. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## O que dizemos ao eyemind

A regra procura primeiro um número alcançável e depois soma um. Com `--tabling`, a pesquisa termina assim que responde à consulta sobre 3.

## O que o eyemind conclui

```text
3 é alcançável.
```

## O que a prova estabelece

O veredicto **checked** confirma a derivação de 3 a partir de 0.

## Experimente

```sh
node bin/eyemind.js --tabling examples/reachable-number-pt.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-pt-le.jsonld --tabling examples/reachable-number-pt.le
```
