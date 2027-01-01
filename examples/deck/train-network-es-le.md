# Red ferroviaria con ciclos

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## La pregunta

¿A qué ciudades se puede llegar en tren desde Ámsterdam? ¿Se puede volver al origen?

## Respuesta intuitiva

A Bruselas, París y Lyon, y sí, también se puede volver a Ámsterdam. Siga los trenes y marque cada ciudad a la que
llegue. Cuando ningún tren lleva a una ciudad nueva, ha terminado. Londres no tiene marca, así que allí no se llega.

## Contexto histórico

El primer ferrocarril de los Países Bajos se abrió en 1839 en el corto
trayecto entre Ámsterdam y Haarlem. En 1847 llegaba a La Haya y Róterdam.
Desde entonces un viajero puede preguntar a qué ciudades lleva una cadena de
trenes. En matemáticas es la clausura transitiva de las conexiones directas,
y las reglas la calculan aquí.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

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
