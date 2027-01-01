# Complemento experimental de rendimento

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## A pergunta

Quanto paga o complemento abaixo do limite de rendimento? O que acontece no limite?

## Resposta intuitiva

Paga o que falta até ao limite, aqui 12345,68 cêntimos de euro, e mesmo no limite, nada. É como encher um copo até um
risco: deita-se o que falta. Se o copo já chega ao risco, não há nada a deitar, e o pedido é recusado. O eyemind conta
em centésimos de cêntimo, para que nada se perca a arredondar.

## Contexto histórico

A lei neerlandesa de participação de 2015 prevê um complemento até ao mínimo social. O programa fictício ilustra o cálculo com um limite fixo. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## O que dizemos ao eyemind

O limite é de 200000 cêntimos de euro. O rendimento e o complemento são expressos em centésimos de cêntimo para que a subtração seja exata.

## O que o eyemind conclui

```text
pedido de teste recebe o veredicto concedido.
caso no limite recebe o veredicto recusado.
pedido de teste recebe um complemento de 1234568 centésimos de cêntimo de euro.
caso no limite recebe um complemento de 0 centésimos de cêntimo de euro.
```

## O que a prova estabelece

O veredicto **checked** confirma 12345,68 cêntimos no pedido de teste e um complemento nulo no limite.

## Experimente

```sh
node bin/eyemind.js examples/pilot-allowance-pt.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-pt-le.jsonld examples/pilot-allowance-pt.le
```
