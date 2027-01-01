# Pasos de una cadena de Márkov

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## La pregunta

¿Cómo cambia la distribución en tres pasos? ¿Qué sucede si una fila suma solo el 99 por ciento?

## Respuesta intuitiva

Alfa pasa del 60 a cerca del 47 por ciento, beta del 30 al 35 y gamma del 10 al 17. Piense en tres depósitos de agua
unidos por tubos. En cada paso, una parte fija de cada depósito pasa a los otros. En total sigue siendo el 100 por
ciento. Si una fila suma solo 99, hay una fuga en algún sitio. El plano no es correcto, y eyemind no sigue calculando.

## Contexto histórico

En 1913 Márkov estudió la dependencia entre letras sucesivas de Eugenio Oneguin. En esta cadena, las probabilidades del paso siguiente dependen del estado actual. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Qué le decimos a eyemind

Empezamos con pesos 60, 30 y 10 sobre 100. En cada paso multiplicamos los pesos por la matriz. Una fila válida tiene pesos no negativos que suman 100.

## Qué concluye eyemind

```text
alpha tiene la fila válida [80, 15, 5].
beta tiene la fila válida [10, 70, 20].
gamma tiene la fila válida [25, 25, 50].
en el paso 0 los pesos son [60, 30, 10] sobre 100.
en el paso 1 los pesos son [5350, 3250, 1400] sobre 10000.
en el paso 2 los pesos son [495500, 342750, 161750] sobre 1000000.
en el paso 3 los pesos son [47111250, 35468750, 17420000] sobre 100000000.
alpha tiene la fila válida [80, 15, 5].
gamma tiene la fila válida [25, 25, 50].
en el paso 0 los pesos son [60, 30, 10] sobre 100.
```

## Qué establece la prueba

El veredicto **checked** confirma las tres actualizaciones con la matriz válida. Con una fila incompleta solo se obtiene la distribución inicial.

## Pruébalo

```sh
node bin/eyemind.js examples/markov-chain-es.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-es-le.jsonld examples/markov-chain-es.le
```
