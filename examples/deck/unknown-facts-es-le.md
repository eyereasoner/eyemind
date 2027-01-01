# Hechos desconocidos en Español Lógico

*Una casilla vacía y una ausencia confirmada tienen cada una su propio significado.*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## La pregunta

El registro piloto confirma que no hay resolución. El alquiler del
solicitante y el de la pareja todavía son desconocidos. ¿Qué resultados
podemos calcular ya?

## Respuesta intuitiva

Dos. «Falso y algo desconocido» es falso, sea lo que sea lo desconocido. «Verdadero o algo desconocido» es verdadero.
Los otros diez tienen que esperar un alquiler, y cada uno dice cuál. La resolución que falta no es una laguna: el
registro confirma que no la hay, y eso sí lo sabemos.

## Contexto histórico

Jan Łukasiewicz publicó en 1920 la primera lógica trivalente explícita. En
1938 Stephen Kleene usó un tercer valor para lo que ningún algoritmo puede
decidir como verdadero o falso. En su lógica fuerte, verdadero O desconocido
es verdadero, y falso Y desconocido es falso. SQL usa parte de esa lógica en
las comparaciones con NULL. Este ejemplo decide una conjunción y una
disyunción del mismo modo cuando el alquiler es desconocido.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Qué le decimos a eyemind

Un campo puede contener un valor o estar registrado expresamente como
ausente. Un campo sin ninguno de los dos registros es desconocido. La
prueba del alquiler compara el alquiler con 500. Cuatro combinaciones
usan además una comparación del nombre conocido del expediente consigo
mismo o su negación. En una conjunción decide un valor derecho falso, en
una disyunción decide un valor derecho verdadero.

## Qué concluye eyemind

El expediente abierto tiene dos resultados lógicos definitivos. La
conjunción con falso da falso y la disyunción con verdadero da
verdadero. Los otros diez resultados nombran los datos que faltan. La
comparación con el alquiler de la pareja nombra ambos campos de
alquiler. En el segundo expediente ambos alquileres son 650, así que el
aumento da 750 y la comparación de ambos alquileres es verdadera.

```text
% consulta estado-registro en el escenario campos-abiertos
expediente-abierto tiene para resolución el estado de registro ausente.
expediente-abierto tiene para código-pareja el estado de registro conocido.
expediente-abierto tiene para alquiler el estado de registro desconocido.
expediente-abierto tiene para alquiler-pareja el estado de registro desconocido.

% consulta valores en el escenario campos-abiertos
expediente-abierto obtiene para alto-y-falso el valor falso.
expediente-abierto obtiene para alto-o-verdadero el valor verdadero.

% consulta valores en el escenario campos-completos
expediente-completo obtiene para alquiler-alto el valor verdadero.
expediente-completo obtiene para alquiler-aumentado el valor 750.
```

## Qué establece la prueba

El informe de verificación termina con `verdict('checked')`. El verificador comprueba qué campos
contiene el expediente y qué cálculos dependen de ellos. El valor
decisivo de la conjunción y la disyunción está en la prueba, aunque el
alquiler siga abierto.

## Pruébalo

```sh
node bin/eyemind.js examples/unknown-facts-es.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-es-le.jsonld examples/unknown-facts-es.le
```

Dé al expediente abierto un importe de alquiler. Entonces se siguen,
entre otros, la clase de alquiler y el aumento. Para la comparación con
la pareja sigue haciendo falta el alquiler de la pareja.
