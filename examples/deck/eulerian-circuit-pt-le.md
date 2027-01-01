# Circuito euleriano

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## A pergunta

Quais dos três grafos admitem um percurso fechado que usa cada aresta uma vez?

## Resposta intuitiva

Só o primeiro. Cada vez que se passa por um ponto é precisa uma aresta para entrar e outra para sair. Por isso cada
ponto precisa de um número par de arestas. A cadeia tem pontas soltas, e aí fica-se preso. Os dois triângulos estão
bem cada um por si, mas nenhum caminho leva de um ao outro.

## Contexto histórico

Euler investigou os percursos pelas pontes de Königsberg. O grau de um vértice conta as arestas que nele incidem. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## O que dizemos ao eyemind

Partimos do vértice inicial e contamos os vizinhos de cada vértice. Um circuito euleriano exige conexidade e graus pares.

## O que o eyemind conclui

```text
v1 tem grau 4.
v2 tem grau 4.
v3 tem grau 4.
v4 tem grau 4.
v5 tem grau 2.
v6 tem grau 4.
o grafo tem veredicto circuito existe.
v1 tem grau 1.
v2 tem grau 2.
v3 tem grau 1.
o grafo tem veredicto grau ímpar.
v1 tem grau 2.
v2 tem grau 2.
v3 tem grau 2.
v4 tem grau 2.
v5 tem grau 2.
v6 tem grau 2.
o grafo tem veredicto desconexo.
```

## O que a prova estabelece

O veredicto **checked** confirma o circuito no grafo de seis vértices. A cadeia aberta tem graus ímpares e os dois triângulos são desconexos.

## Experimente

```sh
node bin/eyemind.js examples/eulerian-circuit-pt.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-pt-le.jsonld examples/eulerian-circuit-pt.le
```
