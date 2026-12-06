# Sócrates é mortal

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-e-mortal-le.le) · [respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-e-mortal-le.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-e-mortal-le.js) · [relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-e-mortal-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=socrates-e-mortal-le)

## A pergunta

Que conclusão podemos tirar sobre Sócrates?

## Contexto histórico

Aristóteles sistematizou o estudo dos silogismos. O exemplo de Sócrates aplica uma regra geral a uma pessoa. [Aristóteles](https://plato.stanford.edu/entries/aristotle-logic/)

## O que dizemos ao eyemind

A regra diz que todo ser humano é mortal; o facto diz que Sócrates é um ser humano.

## O que o eyemind conclui

Sócrates é mortal pela regra geral sobre os seres humanos.

```text
Sócrates é mortal.
```

## O que a prova estabelece

A prova liga o facto de Sócrates ser um ser humano à regra que conclui a sua mortalidade. O verificador dá o resultado **checked** para as respostas e o programa.

## Experimente

Execute o programa e verifique a prova guardada.

```sh
node bin/eyemind.js examples/socrates-e-mortal-le.le
node bin/eyemind.js --check-proof examples/proof/socrates-e-mortal-le.js examples/socrates-e-mortal-le.le
```
