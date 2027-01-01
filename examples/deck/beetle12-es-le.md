# El Escarabajo con alternativas anidadas

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## La pregunta

¿Es bello el Escarabajo si la rama verde se subdivide varias veces?

## Respuesta intuitiva

Sí. Imagine un camino que se bifurca una y otra vez. El azul lleva enseguida a «bello». El lado verde se divide tres
veces y acaba en ocho sitios, y todos se llaman «bello». Gire donde gire, llega allí. Así que no hace falta conocer el
camino para conocer el final.

## Contexto histórico

Gentzen describió cómo deducir una conclusión de una disyunción mediante una prueba en cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Qué le decimos a eyemind

Verde se divide en agradable y bonito, con cuatro ramas terminales cada uno. Azul y las ocho ramas terminales implican la belleza. `o` en una conclusión dice que se cumple al menos una de las dos, y `es seguro que` pregunta qué se cumple en todos los casos.

## Qué concluye eyemind

```text
% consulta bello
es seguro que el Escarabajo es bello.

% consulta caso abierto
queda abierto si el Escarabajo es agradable, como en [el Escarabajo es bello, el Escarabajo es bonito, el Escarabajo es bonito1, el Escarabajo es bonito11, el Escarabajo es bonito21, el Escarabajo es verde, nunca es el caso que el Escarabajo es agradable].
```

## Qué establece la prueba

El veredicto **checked** confirma que cada rama, incluida la azul, justifica la conclusión.

## Pruébalo

```sh
node bin/eyemind.js examples/beetle12-es.le
node bin/eyemind.js --check-proof examples/proof/beetle12-es-le.jsonld examples/beetle12-es.le
```
