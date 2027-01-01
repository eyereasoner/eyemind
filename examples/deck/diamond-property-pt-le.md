# Propriedade do diamante

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## A pergunta

Que grafos têm a propriedade do diamante depois de acrescentar laços?

## Resposta intuitiva

A bifurcação unida e a aresta isolada, mas não a bifurcação aberta. Dois amigos separam-se num cruzamento. Podem
reencontrar-se depois de mais um passo cada um? Com um laço também se pode ficar parado. Isso ajuda quando só havia um
caminho, porque quem já lá está pode esperar. Não ajuda quando dois caminhos se afastam.

## Contexto histórico

Bezem formalizou em Isabelle a preservação da propriedade do diamante no fecho reflexivo. Aqui verificamos três grafos finitos concretos. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## O que dizemos ao eyemind

Dois passos a partir do mesmo nó devem poder chegar a um nó comum com um passo adicional por ramo. O fecho acrescenta um laço a cada nó.

## O que o eyemind conclui

```text
original tem veredicto de diamante verifica.
fecho reflexivo tem veredicto de diamante verifica.
esquerda e direita unem-se em ponta na relação fecho reflexivo.
fecho reflexivo tem veredicto de diamante verifica.
original tem veredicto de diamante falha.
original tem veredicto de diamante falha.
fecho reflexivo tem veredicto de diamante falha.
```

## O que a prova estabelece

O veredicto **checked** confirma que o fecho repara uma aresta isolada, conserva a bifurcação unida e deixa aberta a bifurcação sem junção.

## Experimente

```sh
node bin/eyemind.js examples/diamond-property-pt.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-pt-le.jsonld examples/diamond-property-pt.le
```
