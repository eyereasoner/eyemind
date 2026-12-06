# Ligações ferroviárias

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/ligacoes-ferroviarias-le.le) · [respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ligacoes-ferroviarias-le.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ligacoes-ferroviarias-le.js) · [relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ligacoes-ferroviarias-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=ligacoes-ferroviarias-le)

## A pergunta

A que lugares se pode chegar a partir do Norte?

## Contexto histórico

Euler representou as ligações entre regiões no problema das pontes de Königsberg. Aqui, uma rede de ligações diretas permite estudar a possibilidade de chegar a outro lugar. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## O que dizemos ao eyemind

A rede fictícia liga Norte a Centro, Centro a Sul e Oeste a Sul. Uma ligação direta basta; também é possível prolongar um trajeto com outra ligação.

## O que o eyemind conclui

As ligações diretas e uma regra recursiva mostram que do Norte se chega ao Centro e ao Sul.

```text
Norte pode chegar a Centro.
Norte pode chegar a Sul.
```

## O que a prova estabelece

A prova usa a ligação direta para o Centro e prolonga esse trajeto para chegar ao Sul. O verificador dá o resultado **checked** para as respostas e o programa.

## Experimente

Execute o programa e verifique a prova guardada.

```sh
node bin/eyemind.js examples/ligacoes-ferroviarias-le.le
node bin/eyemind.js --check-proof examples/proof/ligacoes-ferroviarias-le.js examples/ligacoes-ferroviarias-le.le
```
