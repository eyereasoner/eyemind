# Ligações ferroviárias

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/rail-connections-pt.le) · [respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/rail-connections-pt.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/rail-connections-pt-le.js) · [relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/rail-connections-pt-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=rail-connections-pt-le)

[English](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-en-le) · [Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-nl-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-da-le) · [Norsk bokmål](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-no-le) · [Ελληνικά](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-el-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-pl-le)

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
node bin/eyemind.js examples/rail-connections-pt.le
node bin/eyemind.js --check-proof examples/proof/rail-connections-pt-le.js examples/rail-connections-pt.le
```
