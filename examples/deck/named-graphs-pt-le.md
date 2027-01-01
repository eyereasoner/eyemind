# Grafos nomeados

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-pt.le) · [Dados](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-pt.trig) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## A pergunta

Qual dos grafos regista cada pontuação de marcha de Milan?

## Resposta intuitiva

O 4 está no relatório original e o 6 na correção. Cada grafo é uma pasta com um nome. O eyemind lê a pontuação *e* o
nome da pasta onde ela estava. Assim os dois números não chocam: são o que dizem dois documentos.

## Contexto histórico

O W3C publicou TriG como recomendação em 2014. Cada relatório do exemplo dá nome ao seu grafo no conjunto de dados RDF. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## O que dizemos ao eyemind

O relatório original regista 4 e a correção regista 6. O modelo pede a pessoa, a pontuação e o nome do grafo. A pontuação 9 está no grafo predefinido, sem nome.

## O que o eyemind conclui

```text
ex:milan tem a pontuação de marcha 4 no grafo ex:original.
ex:milan tem a pontuação de marcha 6 no grafo ex:corrected.
```

## O que a prova estabelece

O veredicto **checked** confirma os dois resultados com os nomes dos respetivos grafos.

## Experimente

```sh
node bin/eyemind.js examples/named-graphs-pt.le examples/data/named-graphs-pt.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-pt-le.jsonld examples/named-graphs-pt.le examples/data/named-graphs-pt.trig
```
