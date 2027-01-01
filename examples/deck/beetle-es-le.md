# El Escarabajo

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## La pregunta

¿Es bello el Escarabajo si lo es en cada uno de los dos colores posibles?

## Respuesta intuitiva

Sí, tenga el color que tenga. Si es verde, es bello. Si es azul, también es bello. Así que no hace falta salir a
mirar. Que sea verde es otra cosa, porque igual podría ser azul.

## Contexto histórico

Gentzen describió cómo deducir una conclusión de una disyunción mediante una prueba en cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Qué le decimos a eyemind

El Escarabajo es un coche verde o azul. Cada uno de esos colores implica la belleza. `o` en una conclusión dice que se cumple al menos una de las dos, y `es seguro que` pregunta qué se cumple en todos los casos.

## Qué concluye eyemind

```text
% consulta bello
es seguro que el Escarabajo es bello.

% consulta caso abierto
queda abierto si el Escarabajo es verde, como en [el Escarabajo es azul, el Escarabajo es bello, nunca es el caso que el Escarabajo es verde].
```

## Qué establece la prueba

El veredicto **checked** confirma la conclusión para ambos colores.

## Pruébalo

```sh
node bin/eyemind.js examples/beetle-es.le
node bin/eyemind.js --check-proof examples/proof/beetle-es-le.jsonld examples/beetle-es.le
```
