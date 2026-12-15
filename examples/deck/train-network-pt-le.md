# Rede ferroviária com ciclos

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## A pergunta

A que cidades se pode chegar de comboio a partir de Amesterdão? É possível regressar à origem?

## Contexto histórico

Roy e Warshall estudaram o fecho transitivo, que reúne as ligações formadas por ligações diretas sucessivas. O exemplo formula essa relação com regras. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## O que dizemos ao eyemind

Há comboios nos dois sentidos entre Amesterdão e Bruxelas e entre Bruxelas e Paris. Há ainda um comboio de Paris para Lyon e outro de Londres para Paris.

## O que o eyemind conclui

```text
Amesterdão alcança Bruxelas.
Amesterdão alcança Amesterdão.
Amesterdão alcança Paris.
Amesterdão alcança Lyon.
Londres é inacessível a partir de Amesterdão.
```

## O que a prova estabelece

O veredicto **checked** confirma o fecho das ligações, incluindo o regresso a Amesterdão. Só Londres fica fora.

## Experimente

```sh
node bin/eyemind.js examples/train-network-pt.le
node bin/eyemind.js --check-proof examples/proof/train-network-pt-le.jsonld examples/train-network-pt.le
```
