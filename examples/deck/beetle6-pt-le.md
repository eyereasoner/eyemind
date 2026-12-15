# O Carocha com alternativas impossíveis

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## A pergunta

Que propriedades tem o Carocha se nenhum automóvel pode ser belo?

## Contexto histórico

Gentzen descreveu como concluir a partir de uma disjunção e de uma prova em cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## O que dizemos ao eyemind

O verde implica agradável ou bonito. Azul e bonito implicam belo, propriedade que um automóvel não pode ter.

## O que o eyemind conclui

```text
o Carocha é agradável.
o Carocha tem a propriedade verde.
o Carocha tem a propriedade agradável.
```

## O que a prova estabelece

O veredicto **checked** confirma que se exclui primeiro azul e depois bonito. Restam verde e agradável.

## Experimente

```sh
node bin/eyemind.js examples/beetle6-pt.le
node bin/eyemind.js --check-proof examples/proof/beetle6-pt-le.jsonld examples/beetle6-pt.le
```
