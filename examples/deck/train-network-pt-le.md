# Rede ferroviária com ciclos

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## A pergunta

A que cidades se pode chegar de comboio a partir de Amesterdão? É possível regressar à origem?

## Resposta intuitiva

A Bruxelas, Paris e Lyon, e sim, também se pode voltar a Amesterdão. Siga os comboios e assinale cada cidade a que
chega. Quando nenhum comboio leva a uma cidade nova, terminou. Londres não está assinalada, por isso não se chega lá.

## Contexto histórico

O primeiro caminho de ferro dos Países Baixos abriu em 1839 no curto trajeto
entre Amesterdão e Haarlem. Em 1847 chegava a Haia e a Roterdão. Desde
então, um viajante pode perguntar a que cidades leva uma cadeia de comboios.
Em matemática, é o fecho transitivo das ligações diretas, e as regras
calculam-no aqui.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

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
