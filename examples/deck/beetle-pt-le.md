# O Carocha

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## A pergunta

O Carocha é belo se ambas as cores possíveis garantem a beleza?

## Contexto histórico

Gentzen descreveu como concluir a partir de uma disjunção e de uma prova em cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## O que dizemos ao eyemind

O Carocha é um automóvel verde ou azul. Cada uma dessas cores implica a beleza.

## O que o eyemind conclui

```text
o Carocha é belo.
```

## O que a prova estabelece

O veredicto **checked** confirma que a conclusão vale para ambas as cores.

## Experimente

```sh
node bin/eyemind.js examples/beetle-pt.le
node bin/eyemind.js --check-proof examples/proof/beetle-pt-le.jsonld examples/beetle-pt.le
```
