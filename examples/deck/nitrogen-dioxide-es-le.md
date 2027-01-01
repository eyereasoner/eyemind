# Dióxido de nitrógeno hora a hora en Español Lógico

*¿Qué horas superaron el valor límite horario, y por qué falta una medición?*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-es.le) · [Datos Turtle](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-es.ttl) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## La pregunta

Tres estaciones de medición ficticias miden el dióxido de nitrógeno cada
hora, de las 7 a las 11. Cada estación guarda sus valores horarios como un
único literal RDF: un mapa SPARQL CDT de hora a valor, con `null` para una
hora sin medición. ¿Qué horas superan el valor límite horario de
200 µg/m³, cuántas veces ocurre por estación, cuál es el valor horario más
alto, y coincide una medición que falta con el mantenimiento?

## Respuesta intuitiva

Stationsplein y Havenkade pasan del límite dos veces cada una, y Parkweg nunca. El valor más alto es 231, en
Stationsplein. Recorra las horas y compare cada valor con 200. Una casilla vacía no es un cero. Quiere decir que no lo
sabemos. Por eso en cada hueco se pregunta por qué: en Stationsplein había mantenimiento, y de Parkweg nadie lo sabe.

## Contexto histórico

La Directiva 2008/50/CE fija para el dióxido de nitrógeno un valor límite
horario de 200 µg/m³, que no puede superarse más de 18 veces por año civil.
El ejemplo solo cuenta las superaciones de una mañana.
[Directiva 2008/50/CE](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig y Gregory Todd Williams propusieron los SPARQL CDTs: listas y
mapas como literales RDF con los tipos de datos `cdt:List` y `cdt:Map`,
con funciones, la agregación FOLD y el operador UNFOLD en SPARQL. Una serie
de mediciones sigue siendo así un único valor en el grafo.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Qué le decimos a eyemind

Los datos Turtle dan a cada estación un mapa y una lista:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

El Español Lógico lee una `cdt:List` como lista y un `cdt:Map` como lista
de pares `[clave, valor]`. `null` se convierte en el nombre `null`. Por
eso las reglas usan condiciones de lista corrientes:

```text
una estación S mide a la hora un horario T una concentración de un valor W µg por m3
    si S tiene los valores horarios una tabla M
    y [T, W] está en M
    y W es diferente de null.
```

Una hora con `[T, null]` en la tabla no tiene medición. Está en las horas
de mantenimiento, o el motivo es desconocido.

## Qué concluye eyemind

```text
% consulta excesos
ex:stationsplein supera a la hora 8 el valor límite horario en 5 µg por m3.
ex:stationsplein supera a la hora 9 el valor límite horario en 31 µg por m3.
ex:havenkade supera a la hora 9 el valor límite horario en 14 µg por m3.
ex:havenkade supera a la hora 10 el valor límite horario en 2 µg por m3.

% consulta recuentos
ex:stationsplein supera el valor límite horario 2 veces.
ex:parkweg supera el valor límite horario 0 veces.
ex:havenkade supera el valor límite horario 2 veces.

% consulta máximos
ex:stationsplein mide como máximo 231 µg por m3.
ex:parkweg mide como máximo 81 µg por m3.
ex:havenkade mide como máximo 214 µg por m3.

% consulta faltantes
ex:stationsplein no tiene medición a la hora 10 con el motivo mantenimiento.
ex:parkweg no tiene medición a la hora 9 con el motivo desconocido.
```

```js
struct('le:answer', 'recuentos', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'faltantes', iri('https://example.org/lucht/parkweg'), 9, 'desconocido')
```

## Qué establece la prueba

El informe da `verdict('checked')`. Cada respuesta se basa en el mapa tal
como eyemind lo lee de los datos Turtle. El recuento y el máximo reúnen
todas las horas de tablas completas.

## Pruébalo

```sh
node bin/eyemind.js examples/nitrogen-dioxide-es.le examples/data/nitrogen-dioxide-es.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-es-le.jsonld examples/nitrogen-dioxide-es.le examples/data/nitrogen-dioxide-es.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-es.le examples/data/nitrogen-dioxide-es.ttl
```

Añade `9` a las horas de mantenimiento de `ex:parkweg`. La medición que
falta a la hora 9 queda entonces explicada por el mantenimiento.
