# Total da fatura

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/total-da-fatura-le.le) · [respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/total-da-fatura-le.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/total-da-fatura-le.js) · [relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/total-da-fatura-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=total-da-fatura-le)

## A pergunta

Qual é o total da Fatura-A?

## Contexto histórico

A especificação Peppol BIS Billing distingue os montantes de cada linha e o seu total. O exemplo usa essa soma em uma pequena fatura. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## O que dizemos ao eyemind

A fatura tem duas linhas de 2,35 euros e uma de 1,1 euros. Somamos o valor de cada linha.

## O que o eyemind conclui

Três linhas, duas com o mesmo valor, dão um total exato de 5,8 euros.

```text
Fatura-A totaliza 5,8 euros.
```

## O que a prova estabelece

A prova recolhe os três valores e mantém as duas linhas de 2,35 euros como contribuições distintas para a soma. O verificador dá o resultado **checked** para as respostas e o programa.

## Experimente

Execute o programa e verifique a prova guardada.

```sh
node bin/eyemind.js examples/total-da-fatura-le.le
node bin/eyemind.js --check-proof examples/proof/total-da-fatura-le.js examples/total-da-fatura-le.le
```
