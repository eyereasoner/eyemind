# Red ferroviaria con ciclos

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## La pregunta

¿A qué ciudades se puede llegar en tren desde Ámsterdam? ¿Se puede volver al origen?

## Contexto histórico

Roy y Warshall estudiaron el cierre transitivo, que reúne las conexiones que resultan de encadenar enlaces directos. El ejemplo expresa esa relación mediante reglas. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## Qué le decimos a eyemind

Los trenes circulan en ambos sentidos entre Ámsterdam y Bruselas y entre Bruselas y París. También hay un tren de París a Lyon y otro de Londres a París.

## Qué concluye eyemind

```text
Ámsterdam alcanza Bruselas.
Ámsterdam alcanza Ámsterdam.
Ámsterdam alcanza París.
Ámsterdam alcanza Lyon.
Londres es inaccesible desde Ámsterdam.
```

## Qué establece la prueba

El veredicto **checked** verifica el cierre de las conexiones, incluido el regreso a Ámsterdam. Solo Londres queda fuera.

## Pruébalo

```sh
node bin/eyemind.js examples/train-network-es.le
node bin/eyemind.js --check-proof examples/proof/train-network-es-le.jsonld examples/train-network-es.le
```
