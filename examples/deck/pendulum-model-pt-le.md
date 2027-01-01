# Um modelo de pêndulo com grandezas

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-pt-le.jsonld) · [Relatório](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-pt-le)

[Todas as versões](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## A pergunta

Qual tolerância em torno de dois segundos satisfaz um pêndulo de 100 cm com pequenas oscilações?

## Resposta intuitiva

A de um centésimo de segundo, sim; a de um milésimo, não. O pêndulo falha por cerca de seis milésimos. Transforme
primeiro 100 centímetros em 1 metro, porque a fórmula quer metros. Ponha depois o comprimento e a gravidade. Se é
«suficientemente bom» depende do rigor de quem mede, e não do pêndulo.

## Contexto histórico

Em Horologium Oscillatorium (1673), Christiaan Huygens descreveu seu relógio de pêndulo para observações astronômicas. Investigou a trajetória cicloidal para obter períodos iguais em amplitudes diferentes.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## O que dizemos ao eyemind

O comprimento L e a aceleração g, ambos positivos, determinam o período T. A razão L / g tem a dimensão de tempo ao quadrado.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## O que o eyemind conclui

O período é de cerca de 2,00607 s. A tolerância de 0,01 s é satisfeita e a de 0,001 s é excedida.

```text
grandeza T é 2,0060666807106475 s.
teste 1 tem estado aprovado.
teste 2 tem estado reprovado.
```

## O que a prova estabelece

O veredito **checked** confirma a conversão, o cálculo e os dois testes sob as hipóteses do modelo.

## Experimente

```sh
node bin/eyemind.js examples/pendulum-model-pt.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-pt-le.jsonld examples/pendulum-model-pt.le
```
