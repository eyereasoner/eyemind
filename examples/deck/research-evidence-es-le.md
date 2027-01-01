# Evidencia de investigación en evolución

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## La pregunta

Un equipo de investigación ficticio pregunta si los tejados reflectantes bajan las temperaturas interiores máximas. Un piloto registra enfriamiento, una replicación un efecto incierto, y una corrección de la replicación registra finalmente enfriamiento. ¿Cómo cambia la valoración y qué informes respaldan cada revisión?

## Respuesta intuitiva

Pasa de «apoyo preliminar» a «resultados mixtos», y después a «apoyo repetido». Un juicio pertenece a una fecha. En
marzo no se podía saber nada de la corrección de abril. Por eso cada valoración mira solo lo que había entonces. La
corrección ocupa el lugar del informe antiguo, pero no lo borra. Todavía se ve por qué se dudaba en marzo.

## Contexto histórico

El término crisis de replicación surgió a principios de la década de 2010, cuando los investigadores advirtieron que muchos resultados publicados no se sostenían al repetirse. En 2015, el Reproducibility Project: Psychology, coordinado por Brian Nosek, repitió 100 estudios; de 97 estudios originales con efectos significativos, el 36% se replicó con éxito. El ejemplo razona igual sobre un estudio ficticio. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Qué le decimos a eyemind

Cada informe es un hecho fechado. Una revisión usa, para cada estudio, el último informe publicado hasta su fecha, elegido con negación. La política de revisión cuenta los estudios con enfriamiento y con efecto incierto.

## Qué concluye eyemind

```text
a fecha de 2026-01-31 la hipótesis tiene la valoración sin-hallazgos.
a fecha de 2026-02-10 la hipótesis tiene la valoración apoyo-preliminar.
a fecha de 2026-03-10 la hipótesis tiene la valoración hallazgos-mixtos.
a fecha de 2026-04-10 la hipótesis tiene la valoración apoyo-replicado.
informe-piloto aporta enfriamiento para piloto-tejado a fecha de 2026-02-10.
informe-piloto aporta enfriamiento para piloto-tejado a fecha de 2026-03-10.
informe-de-replicación aporta efecto-incierto para replicación-tejado a fecha de 2026-03-10.
informe-piloto aporta enfriamiento para piloto-tejado a fecha de 2026-04-10.
informe-corregido aporta enfriamiento para replicación-tejado a fecha de 2026-04-10.
```

## Qué establece la prueba

El veredicto **checked** confirma que cada revisión eligió los informes correctos del registro de publicaciones y les aplicó la política de revisión.

## Pruébalo

```sh
node bin/eyemind.js examples/research-evidence-es.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-es-le.jsonld examples/research-evidence-es.le
```

Mueva la corrección a `2026-04-11`: la revisión del 10 de abril sigue en hallazgos-mixtos, y la salida señala las diferencias.
