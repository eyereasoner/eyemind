# Sócrates é mortal

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-pt.le) · [respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-pt.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-pt-le.jsonld) · [relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-pt-le.jsonld) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=socrates-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## A pergunta

Sócrates é um ser humano, e a classe dos humanos é uma subclasse dos mortais. A que classes pertence Sócrates? As versões em Logic Script, Notation3 e SPARQL RL fazem a mesma pergunta com a mesma estrutura: uma regra geral segue a hierarquia de classes.

## Resposta intuitiva

Aos humanos, como está escrito, e também aos mortais. Pense numa caixa dentro de outra maior: o que está na pequena
está também na grande. Sócrates está na caixa dos humanos, e essa caixa está na dos mortais. Uma só frase di-lo para
qualquer coisa e para duas caixas quaisquer.

## Contexto histórico

Aristóteles sistematizou o estudo dos silogismos. O exemplo de Sócrates aplica uma regra geral a uma pessoa. [Aristóteles](https://plato.stanford.edu/entries/aristotle-logic/)

## O que dizemos ao eyemind

Os modelos `*uma coisa* é um tipo de *uma classe*` e `*uma classe* é uma subclasse de *uma classe*` dão as duas formas de frase. A regra diz que uma coisa é um tipo de uma superclasse se a coisa é um tipo de uma classe e a classe é uma subclasse da superclasse. Os factos dizem que Sócrates é um tipo de Humano e que Humano é uma subclasse de Mortal.

## O que o eyemind conclui

A regra segue a hierarquia: Sócrates é um tipo de Humano e, portanto, também de Mortal.

```text
% consulta mortais
Sócrates é um tipo de Mortal.
Sócrates é um tipo de Humano.
```

## O que a prova estabelece

A prova aplica a regra aos dois factos, tal como na versão em Logic Script. A verificação confirma as respostas no programa com o veredicto **checked**.

## Experimente

Execute o programa e verifique a prova guardada.

```sh
node bin/eyemind.js examples/socrates-pt.le
node bin/eyemind.js --check-proof examples/proof/socrates-pt-le.jsonld examples/socrates-pt.le
```
