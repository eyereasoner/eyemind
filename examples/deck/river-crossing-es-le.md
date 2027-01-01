# El lobo, la cabra y la col

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/river-crossing-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/river-crossing-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/river-crossing-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/river-crossing-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=river-crossing-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le)

## La pregunta

¿Cómo lleva el granjero al lobo, la cabra y la col a la orilla izquierda en siete cruces?

## Respuesta intuitiva

Hay dos maneras. El problema es la cabra, que no puede quedarse ni con el lobo ni con la col. Por eso pasa la primera.
El truco es traerla *de vuelta* una vez, cuando llega el siguiente. Que sea el lobo o la col da igual, y por eso hay
dos planes.

## Contexto histórico

El problema 18 de la colección medieval Propositiones ad acuendos iuvenes contiene el acertijo del lobo, la cabra y la col. [Propositiones, 18](https://la.wikisource.org/wiki/Propositiones_ad_juvenes_acuendos)

## Qué le decimos a eyemind

Un estado indica la orilla donde está cada viajero. El bote admite como máximo una carga además del granjero. Sin él, la cabra no puede quedar con el lobo ni con la col.

## Qué concluye eyemind

```text
[cabra, nada, lobo, cabra, col, nada, cabra] lleva a todos desde [derecha, derecha, derecha, derecha] hasta la orilla izquierda en un máximo de 7 cruces.
[cabra, nada, col, cabra, lobo, nada, cabra] lleva a todos desde [derecha, derecha, derecha, derecha] hasta la orilla izquierda en un máximo de 7 cruces.
```

## Qué establece la prueba

El veredicto **checked** confirma dos planes de siete cruces. En ambos la cabra viaja primero y al final.

## Pruébalo

```sh
node bin/eyemind.js examples/river-crossing-es.le
node bin/eyemind.js --check-proof examples/proof/river-crossing-es-le.jsonld examples/river-crossing-es.le
```
