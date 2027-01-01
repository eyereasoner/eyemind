# Preguntas de competencia de una ontología

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-es.le) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-es.ttl) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## La pregunta

¿Qué preguntas puede responder el catálogo de investigación?

## Respuesta intuitiva

Son seis, por ejemplo: ¿en qué se distingue una replicación de un estudio? Una ontología dice qué clases de cosas hay
y cómo están unidas. De cada una de esas frases se puede hacer una pregunta. Si no se sabe responder, falta algo o
algo no está claro. Un buen maestro hace lo mismo con una lección.

## Contexto histórico

Grüninger y Fox usaron preguntas de competencia para indicar qué debe poder preguntarse a una ontología. Aquí las declaraciones RDF dan ejemplos de esas preguntas. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## Qué le decimos a eyemind

Clases, subclases, dominios, rangos y propiedades inversas rellenan las partes de las preguntas.

## Qué concluye eyemind

```text
la ontología propone la pregunta [instancias de, ex:Study] con forma de respuesta individuos.
la ontología propone la pregunta [instancias de, ex:Replication] con forma de respuesta individuos.
la ontología propone la pregunta [instancias de, ex:Dataset] con forma de respuesta individuos.
la ontología propone la pregunta [distinguir, ex:Replication, ex:Study] con forma de respuesta definición.
la ontología propone la pregunta [pares relacionados, ex:Study, ex:uses, ex:Dataset] con forma de respuesta pares.
la ontología propone la pregunta [enlaces inversos, ex:uses, ex:usedBy] con forma de respuesta pares correspondientes.
```

## Qué establece la prueba

El veredicto **checked** confirma seis preguntas con sus respectivas formas de respuesta.

## Pruébalo

```sh
node bin/eyemind.js examples/ontology-questions-es.le examples/data/ontology-questions-es.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-es-le.jsonld examples/ontology-questions-es.le examples/data/ontology-questions-es.ttl
```
