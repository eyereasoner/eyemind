# O Carocha com alternativas encadeadas

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## A pergunta

O Carocha é belo quando as alternativas do verde voltam a ramificar-se?

## Contexto histórico

Gentzen descreveu como concluir a partir de uma disjunção e de uma prova em cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## O que dizemos ao eyemind

Verde divide-se em agradável e bonito, cada um com quatro ramos terminais. Azul e os oito ramos terminais implicam a beleza.

## O que o eyemind conclui

```text
o Carocha é belo.
```

## O que a prova estabelece

O veredicto **checked** confirma que cada ramo, incluindo azul, sustenta a conclusão.

## Experimente

```sh
node bin/eyemind.js examples/beetle12-pt.le
node bin/eyemind.js --check-proof examples/proof/beetle12-pt-le.jsonld examples/beetle12-pt.le
```
