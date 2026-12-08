# Solicitudes de acceso en un flujo Jelly

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-es.le) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-es.ttl) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-es.jelly) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-es.le) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## La pregunta

¿Qué solicitudes permiten acceder al departamento indicado?

## Contexto histórico

Jelly se creó como formato binario RDF para flujos y otros usos. Cada mensaje del ejemplo contiene una o varias solicitudes de acceso. [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Qué le decimos a eyemind

Una solicitud se autoriza si el nivel de la credencial alcanza el mínimo del departamento. Los requisitos del departamento se aplican a cada mensaje.

## Qué concluye eyemind

Se autorizan las solicitudes de Alice y Dave. Se deniegan las de Bob y Erin.

```text
ex:request1 está autorizada.
ex:request2 está denegada.
ex:request3 está autorizada.
ex:request4 está denegada.
```

## Pruébalo

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-es.le examples/data/badge-requests-es.ttl examples/data/badge-requests-es.jelly
```
