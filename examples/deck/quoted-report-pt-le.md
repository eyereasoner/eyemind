# Relatórios citados

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-pt.le) · [Dados](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-pt.n3) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## A pergunta

Qual relatório atribui a Milan a pontuação de marcha 4? Que pontuação foi registada?

## Resposta intuitiva

O relatório original diz 4, e a pontuação registada é 6. Um relatório é uma frase entre aspas. Pode ler-se o que diz
sem acreditar. Olhe, pois, para dentro da citação para saber quem afirma o quê, e para fora dela para saber o que foi
registado.

## Contexto histórico

As aspas duplas começaram na margem. Nos manuscritos do século XV, um sinal
acompanhava por fora cada linha de uma passagem importante, que nem sempre
era uma citação. Mais tarde, os sinais passaram a dizer: estas são palavras
de outra pessoa. Os relatórios precisam aqui dessa distinção. Um relatório
pode afirmar uma pontuação de 4 enquanto a medição diz outra coisa.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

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
