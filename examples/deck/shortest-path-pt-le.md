# Percursos mais rápidos

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## A pergunta

Quais são os percursos mais rápidos do átrio ao porto?

## Resposta intuitiva

Há dois empatados: pela biblioteca e pelo jardim, dez minutos cada um. O caminho direto parece mais curto, mas demora
quinze. Compare todos os percursos e fique com os que nenhum outro vence. O caminho de volta não conta, porque andar
às voltas nunca poupa tempo.

## Contexto histórico

Dijkstra estudou em 1959 os caminhos mínimos em grafos ponderados. Aqui um limite pequeno permite enumerar os percursos possíveis. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## O que dizemos ao eyemind

Cada percurso usa até quatro caminhos e evita regressar ao ponto de partida. O caminho direto demora quinze minutos.

## O que o eyemind conclui

```text
[átrio, biblioteca, porto] é um dos percursos mais rápidos de átrio a porto em 10 minutos.
[átrio, jardim, porto] é um dos percursos mais rápidos de átrio a porto em 10 minutos.
```

## O que a prova estabelece

O veredicto **checked** confirma dois percursos de dez minutos, um pela biblioteca e outro pelo jardim.

## Experimente

```sh
node bin/eyemind.js examples/shortest-path-pt.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-pt-le.jsonld examples/shortest-path-pt.le
```
