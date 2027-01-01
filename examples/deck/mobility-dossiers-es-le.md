# Expedientes de movilidad

*Un único modelo de evaluación para una plaza de aparcamiento reservada y una Tarjeta Europea de Discapacidad.*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## La pregunta

¿Qué puntuaciones de movilidad contiene cada expediente? ¿Para qué prestación
es apto el expediente según las reglas de demostración? ¿Qué puntuación
exigida falta?

## Respuesta intuitiva

Cada expediente tiene sus propias puntuaciones, y ellas deciden qué prestación encaja. Una prestación es una lista de
exigencias, cada una con un mínimo. Ponga el expediente al lado de la lista. Si una puntuación es demasiado baja, la
respuesta es no. Si *falta* una, no es un no sino «incompleto», y se dice qué puntuación hace falta todavía.

## Contexto histórico

Una recomendación de la UE de 1998 sentó las bases del reconocimiento mutuo
de las tarjetas de estacionamiento para personas con discapacidad. La
Directiva (UE) 2024/2841 introdujo una Tarjeta Europea de Discapacidad y una
Tarjeta Europea de Estacionamiento renovada. La demostración usa puntuaciones
y umbrales ficticios para mostrar cómo un único modelo de evaluación puede
tratar varias prestaciones.
[Directiva (UE) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Qué le decimos a eyemind

Cada escenario contiene un expediente ficticio con como máximo una
puntuación por componente. Los criterios vinculan una prestación con un
componente y una puntuación mínima. Las prestaciones y sus requisitos son
hechos, así que el mismo conjunto de reglas puede evaluar otra prestación en
cuanto se le añaden criterios. Los expedientes, las puntuaciones y los
umbrales son inventados para la demostración.

| Componente | Plaza de aparcamiento reservada | Tarjeta Europea de Discapacidad |
| --- | ---: | ---: |
| Distancia de marcha | 3 | |
| Desplazamiento autónomo | 2 | 2 |
| Uso del transporte | | 2 |

Un expediente queda incompleto en cuanto falta una puntuación exigida. En un
expediente completo, basta una puntuación por debajo del umbral para el
dictamen `no apto`. Si todas las puntuaciones exigidas alcanzan el umbral, el
dictamen es `apto`.

## Qué concluye eyemind

```text
% consulta puntuaciones en el escenario dossier-Milan
dossier-Milan tiene para distancia de marcha una puntuación de 4.
dossier-Milan tiene para desplazamiento autónomo una puntuación de 3.

% consulta evaluación en el escenario dossier-Milan
dossier-Milan recibe para Tarjeta Europea de Discapacidad el dictamen incompleto.
dossier-Milan recibe para plaza de aparcamiento reservada el dictamen apto.

% consulta puntuaciones-que-faltan en el escenario dossier-Milan
dossier-Milan carece para Tarjeta Europea de Discapacidad de la puntuación para uso del transporte.
```

## Qué establece la prueba

El informe indica **checked**. La prueba justifica las puntuaciones, los
dictámenes y los datos que faltan que se siguen de los criterios de
demostración y de los escenarios dados.

## Pruébalo

```sh
node bin/eyemind.js examples/mobility-dossiers-es.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-es-le.jsonld examples/mobility-dossiers-es.le
```
