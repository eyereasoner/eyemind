# Rutas más rápidas

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## La pregunta

¿Cuáles son las rutas más rápidas del atrio al puerto?

## Respuesta intuitiva

Hay dos empatadas: por la biblioteca y por el jardín, diez minutos cada una. El camino directo parece más corto, pero
tarda quince. Compare todas las rutas y quédese con las que ninguna otra supera. El camino de vuelta no importa,
porque dar vueltas nunca ahorra tiempo.

## Contexto histórico

En 1959 Dijkstra estudió los caminos mínimos en grafos ponderados. El límite pequeño de este ejemplo permite enumerar los recorridos posibles. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Qué le decimos a eyemind

Cada ruta usa hasta cuatro caminos y evita volver al origen. El camino directo tarda quince minutos.

## Qué concluye eyemind

```text
[atrio, biblioteca, puerto] es una ruta óptima de atrio a puerto en 10 minutos.
[atrio, jardín, puerto] es una ruta óptima de atrio a puerto en 10 minutos.
```

## Qué establece la prueba

El veredicto **checked** confirma dos rutas de diez minutos, una por la biblioteca y otra por el jardín.

## Pruébalo

```sh
node bin/eyemind.js examples/shortest-path-es.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-es-le.jsonld examples/shortest-path-es.le
```
