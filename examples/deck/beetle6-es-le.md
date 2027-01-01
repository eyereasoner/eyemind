# El Escarabajo con alternativas imposibles

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## La pregunta

¿Qué propiedades tiene el Escarabajo si ningún coche puede ser bello?

## Respuesta intuitiva

Es verde y agradable, y no es bonito. Vaya tachando, como hace un detective. Aquí los coches no son bellos. El azul lo
haría bello, así que no es azul, y entonces es verde. Uno verde es agradable o bonito. Bonito también lo haría bello,
así que es agradable.

## Contexto histórico

Gentzen describió cómo deducir una conclusión de una disyunción mediante una prueba en cada caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Qué le decimos a eyemind

Verde implica agradable o bonito. Azul y bonito implican bello, propiedad que un coche no puede tener. `o` en una conclusión dice que se cumple al menos una de las dos, y `es seguro que` pregunta qué se cumple en todos los casos.

## Qué concluye eyemind

```text
% consulta agradable
es seguro que el Escarabajo es agradable.

% consulta verde
es seguro que el Escarabajo es verde.

% consulta nunca bonito
es seguro que nunca es el caso que el Escarabajo es bonito.
```

## Qué establece la prueba

El veredicto **checked** confirma que se descartan primero azul y luego bonito. Quedan verde y agradable.

## Pruébalo

```sh
node bin/eyemind.js examples/beetle6-es.le
node bin/eyemind.js --check-proof examples/proof/beetle6-es-le.jsonld examples/beetle6-es.le
```
