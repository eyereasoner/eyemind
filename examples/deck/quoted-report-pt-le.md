# Relatórios citados

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-pt.le) · [Dados](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-pt.n3) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## A pergunta

Qual relatório atribui a Milan a pontuação de marcha 4? Que pontuação foi registada?

## Contexto histórico

Dörthe Arndt e Pierre-Antoine Champin descrevem como Notation3 usa grafos citados como valores. Neste exemplo cada relatório cita um grafo com a sua afirmação. [Arndt & Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## O que dizemos ao eyemind

A regra procura a pontuação dentro do grafo citado. A medição registada está fora do grafo citado.

## O que o eyemind conclui

```text
ex:original afirma que a pontuação de marcha é 4 para ex:milan.
ex:milan tem a pontuação de marcha registada 6.
```

## O que a prova estabelece

O veredicto **checked** confirma o 4 no relatório original e o 6 nos dados externos à citação.

## Experimente

```sh
node bin/eyemind.js examples/quoted-report-pt.le examples/data/quoted-report-pt.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-pt-le.jsonld examples/quoted-report-pt.le examples/data/quoted-report-pt.n3
```
