# Contador em código Gray

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## A pergunta

Que estados percorre um contador Gray de três bits? O que acontece quando o sinal do relógio é zero?

## Resposta intuitiva

Passa por 001, 011, 010, 110, 111, 101, 100 e 000, e quando o relógio é zero fica onde está. Pense em três
interruptores dos quais só se pode mexer num de cada vez. Assim nunca há dois a meio caminho, e ninguém lê um número
errado. Quando o relógio é zero, ninguém toca nos interruptores.

## Contexto histórico

Frank Gray descreveu um código binário refletido em que cada passagem ao estado seguinte altera um bit. O circuito do exemplo segue William F. Clocksin. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## O que dizemos ao eyemind

O sinal 1 atualiza os três bits pelas equações das portas. O sinal 0 mantém o estado. A regra percorre a lista de sinais na sua ordem.

## O que o eyemind conclui

```text
ciclo completo produz a sequência [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
relógio intermitente produz a sequência [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
ciclo completo muda um bit por passo.
```

## O que a prova estabelece

O veredicto **checked** confirma que o ciclo visita oito estados e muda um bit por passo. No ensaio intermitente, o sinal 0 repete o estado atual.

## Experimente

```sh
node bin/eyemind.js examples/gray-code-counter-pt.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-pt-le.jsonld examples/gray-code-counter-pt.le
```
