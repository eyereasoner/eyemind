# O Carocha com alternativas impossíveis

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## A pergunta

Que propriedades tem o Carocha se nenhum automóvel pode ser belo?

## Resposta intuitiva

É verde e agradável, e não é bonito. Vá riscando, como faz um detetive. Aqui os automóveis não são belos. O azul
torná-lo-ia belo, por isso não é azul, e então é verde. Um verde é agradável ou bonito. Bonito também o tornaria belo,
por isso é agradável.

## Contexto histórico

Gentzen descreveu como concluir a partir de uma disjunção e de uma prova em cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## O que dizemos ao eyemind

O verde implica agradável ou bonito. Azul e bonito implicam belo, propriedade que um automóvel não pode ter. `ou` numa conclusão diz que pelo menos uma das duas vale, e `é certo que` pergunta o que vale em todos os casos.

## O que o eyemind conclui

```text
% consulta agradável
é certo que o Carocha é agradável.

% consulta verde
é certo que o Carocha é verde.

% consulta nunca bonito
é certo que nunca é o caso que o Carocha é bonito.
```

## O que a prova estabelece

O veredicto **checked** confirma que se exclui primeiro azul e depois bonito. Restam verde e agradável.

## Experimente

```sh
node bin/eyemind.js examples/beetle6-pt.le
node bin/eyemind.js --check-proof examples/proof/beetle6-pt-le.jsonld examples/beetle6-pt.le
```
