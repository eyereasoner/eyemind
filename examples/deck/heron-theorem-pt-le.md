# Fórmula de Herão

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## A pergunta

Que ternos de comprimentos formam um triângulo e que área têm?

## Resposta intuitiva

A maioria, e 3, 4, 5 tem área 6. Pegue em três pauzinhos. Se os dois curtos juntos são mais compridos do que o
comprido, formam um triângulo. Se são exatamente iguais, ficam deitados sobre ele e não há área. Se são mais curtos,
nunca se encontram. Quando é um triângulo, só os comprimentos já dizem o tamanho dele.

## Contexto histórico

Em Metrica I.8, Herão calcula a área a partir dos três lados. O exemplo retoma o seu triângulo de lados 7, 8 e 9. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## O que dizemos ao eyemind

Os comprimentos estão em décimos. O sinal de um produto de quatro fatores inteiros distingue triângulos válidos, degenerados e inválidos.

## O que o eyemind conclui

```text
retângulo tem estado válido.
equilátero tem estado válido.
isósceles tem estado válido.
escaleno tem estado válido.
lados fracionários tem estado válido.
colinear tem estado degenerado.
lado demasiado longo tem estado inválido.
lado nulo tem estado inválido.
retângulo tem área 6,0 unidades quadradas.
equilátero tem área 0,4330127018922193 unidades quadradas.
isósceles tem área 12,0 unidades quadradas.
escaleno tem área 26,832815729997478 unidades quadradas.
colinear tem área 0,0 unidades quadradas.
lados fracionários tem área 5,84605155211618 unidades quadradas.
retângulo satisfaz a verificação do quadrado da área.
equilátero satisfaz a verificação do quadrado da área.
isósceles satisfaz a verificação do quadrado da área.
escaleno satisfaz a verificação do quadrado da área.
colinear satisfaz a verificação do quadrado da área.
lados fracionários satisfaz a verificação do quadrado da área.
```

## O que a prova estabelece

O veredicto **checked** confirma seis áreas, incluindo zero no caso degenerado, e verifica o produto com uma segunda fórmula.

## Experimente

```sh
node bin/eyemind.js examples/heron-theorem-pt.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-pt-le.jsonld examples/heron-theorem-pt.le
```
