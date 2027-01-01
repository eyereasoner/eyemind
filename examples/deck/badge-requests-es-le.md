# Solicitudes de acceso en un flujo Jelly

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-es.le) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-es.ttl) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-es.jelly) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-es.le) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## La pregunta

¿Qué solicitudes permiten acceder al departamento indicado?

## Respuesta intuitiva

La primera y la tercera. Cada solicitud se mira por sí sola. ¿Tiene esta persona al menos el nivel que pide esta
puerta? Si no, la puerta sigue cerrada. Lo que pide una puerta está en una lista en la pared, y la lista sigue allí
para cada solicitud.

## Contexto histórico

El 14 de agosto de 1973 Charles A. Walton obtuvo una patente estadounidense
para un sistema en el que un detector reconoce un objeto cercano sin
tocarlo. La patente menciona cerraduras y llaves entre sus usos. Un lector
de tarjetas junto a una puerta es un detector de ese tipo. Solo dice quién
está ahí. Si la puerta se abre, lo deciden las reglas.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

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
