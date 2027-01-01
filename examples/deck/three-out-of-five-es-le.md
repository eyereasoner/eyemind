# Tres de cinco

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## La pregunta

¿Qué solicitudes cumplen al menos tres de los cinco criterios?

## Respuesta intuitiva

La muestra, con 3, y la completa, con 5. La que casi llega tiene 2, y la vacía tiene 0. Tome la lista y cuente las
casillas marcadas. Solo cuenta lo que está en la lista: algo extra está bien, pero no da puntos.

## Contexto histórico

En 1943, McCulloch y Pitts describieron una neurona que se activa al alcanzar un umbral. Aquí una regla cuenta los criterios válidos y fija el umbral en tres. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Qué le decimos a eyemind

Solo cuentan los criterios 1 a 5. Las cuatro solicitudes cumplen respectivamente tres, dos, cinco y cero criterios válidos.

## Qué concluye eyemind

```text
la puntuación de muestra es 3.
la puntuación de casi es 2.
la puntuación de completa es 5.
la puntuación de vacía es 0.
muestra cumple el mínimo.
completa cumple el mínimo.
```

## Qué establece la prueba

El veredicto **checked** confirma las cuatro puntuaciones y las dos solicitudes que alcanzan el mínimo.

## Pruébalo

```sh
node bin/eyemind.js examples/three-out-of-five-es.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-es-le.jsonld examples/three-out-of-five-es.le
```
