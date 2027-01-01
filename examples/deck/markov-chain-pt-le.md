# Passos de uma cadeia de Markov

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## A pergunta

Como muda a distribuição em três passos? E se uma linha somar só 99 por cento?

## Resposta intuitiva

Alfa passa de 60 para cerca de 47 por cento, beta de 30 para 35 e gama de 10 para 17. Pense em três depósitos de água
ligados por tubos. Em cada passo, uma parte fixa de cada depósito corre para os outros. No total continua a ser 100
por cento. Se uma linha soma só 99, há uma fuga algures. O plano não está certo, e o eyemind não calcula mais.

## Contexto histórico

Em 1913 Markov estudou a dependência entre letras sucessivas de Eugénio Oneguin. Nesta cadeia, as probabilidades do próximo passo dependem do estado atual. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## O que dizemos ao eyemind

Começamos com pesos 60, 30 e 10 em 100. A cada passo multiplicamos os pesos pela matriz. Uma linha válida tem pesos não negativos com soma 100.

## O que o eyemind conclui

```text
alpha tem a linha válida [80, 15, 5].
beta tem a linha válida [10, 70, 20].
gamma tem a linha válida [25, 25, 50].
no passo 0 os pesos são [60, 30, 10] em 100.
no passo 1 os pesos são [5350, 3250, 1400] em 10000.
no passo 2 os pesos são [495500, 342750, 161750] em 1000000.
no passo 3 os pesos são [47111250, 35468750, 17420000] em 100000000.
alpha tem a linha válida [80, 15, 5].
gamma tem a linha válida [25, 25, 50].
no passo 0 os pesos são [60, 30, 10] em 100.
```

## O que a prova estabelece

O veredicto **checked** confirma as três atualizações da matriz válida. Com uma linha incompleta, só se obtém a distribuição inicial.

## Experimente

```sh
node bin/eyemind.js examples/markov-chain-pt.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-pt-le.jsonld examples/markov-chain-pt.le
```
