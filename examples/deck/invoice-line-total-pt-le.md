# Total da fatura

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-pt.le) · [respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-pt.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-pt-le.jsonld) · [relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-pt-le.jsonld) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## A pergunta

Qual é o total da Fatura-A?

## Resposta intuitiva

São 5,80 euros: 2,35 e 2,35 e 1,10. Duas linhas têm o mesmo valor, mas são duas linhas. Se cada valor se escrevesse só
uma vez, o total ficaria baixo demais. Na caixa também se pagam duas vezes dois pães iguais.

## Contexto histórico

O Peppol começou em maio de 2008 como um projeto europeu de onze países,
para que uma empresa pudesse tratar por via eletrónica também com a
administração de outro país. As suas regras de faturação fixam a relação
entre os montantes. O total das linhas é a soma dos seus montantes líquidos,
e é essa a soma deste exemplo.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
node bin/eyemind.js examples/invoice-line-total-pt.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-pt-le.jsonld examples/invoice-line-total-pt.le
```
