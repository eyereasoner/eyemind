# Algoritmo de Euclides

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=euclid-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## A pergunta

Qual é o máximo divisor comum de 1071 e 462? Como se simplifica a fração 84/126?

## Resposta intuitiva

O divisor é 21, e 84/126 passa a 2/3. Imagine um chão de 1071 por 462 para cobrir com os maiores ladrilhos quadrados
possíveis. Retire quadrados de 462 até ficar uma tira, e faça o mesmo com a tira. O último quadrado que cabe certo é o
seu ladrilho: 21. Divida uma fração em cima e em baixo por um número assim, e ela fica o mais simples possível.

## Contexto histórico

No livro VII dos Elementos, Euclides calcula a maior medida comum por subtrações sucessivas. O exemplo usa o resto da divisão para fazer essas subtrações de uma vez. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## O que dizemos ao eyemind

Quando B é positivo, a regra substitui A e B por B e pelo resto da divisão de A por B. Quando B é zero, o resultado é A.

## O que o eyemind conclui

```text
o par 1071 e 462 tem máximo divisor comum 21 e mínimo múltiplo comum 23562.
o par 35 e 64 tem máximo divisor comum 1 e mínimo múltiplo comum 2240.
o par 48 e 180 tem máximo divisor comum 12 e mínimo múltiplo comum 720.
35 e 64 são coprimos.
84 sobre 126 reduz-se a 2 sobre 3.
1071 sobre 462 reduz-se a 51 sobre 22.
17 sobre 51 reduz-se a 1 sobre 3.
10 sobre 7 reduz-se a 10 sobre 7.
```

## O que a prova estabelece

O veredicto **checked** confirma os divisores, os múltiplos e as frações reduzidas. 1071 e 462 têm máximo divisor comum 21, e 84/126 reduz-se a 2/3.

## Experimente

```sh
node bin/eyemind.js examples/euclid-pt.le
node bin/eyemind.js --check-proof examples/proof/euclid-pt-le.jsonld examples/euclid-pt.le
```
