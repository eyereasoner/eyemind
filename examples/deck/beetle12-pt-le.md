# O Carocha com alternativas encadeadas

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## A pergunta

O Carocha é belo quando as alternativas do verde voltam a ramificar-se?

## Resposta intuitiva

Sim. Imagine um caminho que se bifurca uma e outra vez. O azul leva logo a «belo». O lado verde divide-se três vezes e
acaba em oito sítios, e todos se chamam «belo». Vire-se para onde se virar, chega-se lá. Não é preciso, pois, conhecer
o caminho para conhecer o fim.

## Contexto histórico

Gentzen descreveu como concluir a partir de uma disjunção e de uma prova em cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## O que dizemos ao eyemind

Verde divide-se em agradável e bonito, cada um com quatro ramos terminais. Azul e os oito ramos terminais implicam a beleza. `ou` numa conclusão diz que pelo menos uma das duas vale, e `é certo que` pergunta o que vale em todos os casos.

## O que o eyemind conclui

```text
% consulta belo
é certo que o Carocha é belo.

% consulta caso aberto
está em aberto se o Carocha é agradável, como em [nunca é o caso que o Carocha é agradável, o Carocha é belo, o Carocha é bonito, o Carocha é bonito1, o Carocha é bonito11, o Carocha é bonito21, o Carocha é verde].
```

## O que a prova estabelece

O veredicto **checked** confirma que cada ramo, incluindo azul, sustenta a conclusão.

## Experimente

```sh
node bin/eyemind.js examples/beetle12-pt.le
node bin/eyemind.js --check-proof examples/proof/beetle12-pt-le.jsonld examples/beetle12-pt.le
```
