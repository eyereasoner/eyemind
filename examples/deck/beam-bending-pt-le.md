# Flexão de vigas

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## A pergunta

Qual das quatro vigas ultrapassa o limite de tensão de flexão?

## Resposta intuitiva

A viga sobrecarregada, com 22500 kPa. Ponha uma régua sobre um vão e carregue. Deitada dobra facilmente; de lado,
quase nada. A altura conta a dobrar. O dobro da carga dá o dobro da tensão, e por isso a viga sobrecarregada passa do
limite. A mais alta, com 5000, fica muito abaixo.

## Contexto histórico

A teoria de Euler e Bernoulli relaciona a flexão com a carga e a geometria da viga. O exemplo usa uma viga simplesmente apoiada com uma carga pontual no centro. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## O que dizemos ao eyemind

O momento máximo é P×L/4 e o módulo de resistência da secção retangular é W×H²/6. A regra calcula a tensão em kPa e compara a fração com o limite.

## O que o eyemind conclui

```text
prateleira leve tem tensão de flexão 8333,333333333334 kPa.
viga do piso tem tensão de flexão 11250 kPa.
viga sobrecarregada tem tensão de flexão 22500 kPa.
viga mais alta tem tensão de flexão 5000 kPa.
prateleira leve tem veredicto dentro do limite.
viga do piso tem veredicto dentro do limite.
viga mais alta tem veredicto dentro do limite.
viga sobrecarregada tem veredicto acima do limite.
```

## O que a prova estabelece

O veredicto **checked** confirma que apenas a carga de 10 000 N excede o limite de 12 000 kPa. Os veredictos usam multiplicação cruzada exata.

## Experimente

```sh
node bin/eyemind.js examples/beam-bending-pt.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-pt-le.jsonld examples/beam-bending-pt.le
```
