# Recorridos por el museo

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## La pregunta

¿El pase de día de Alex garantiza el acceso a la exposición por todos los recorridos?

## Respuesta intuitiva

Sí, mientras todas las puertas estén abiertas. Razone hacia atrás desde la exposición. Desde cada una de las tres
salas del final se puede entrar. El patio y la galería solo llevan a esas salas, así que también sirven. Entonces
sirve también la entrada, se gire donde se gire. Cierre una puerta y ya no es seguro: quizá se llegue, pero no está
prometido.

## Contexto histórico

Gentzen formalizó la demostración por casos. En el ejemplo se garantiza el acceso si todas las ramas del recorrido llevan a la exposición. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Qué le decimos a eyemind

El patio y la galería llevan a la sala oeste. También se puede ir del patio a la sala este y de la galería al atrio.

## Qué concluye eyemind

```text
entrada lleva a patio o a galería.
patio lleva a sala este o a sala oeste.
galería lleva a sala oeste o a atrio.
alex tiene acceso garantizado a la exposición.
entrada lleva a patio o a galería.
patio lleva a sala este o a sala oeste.
galería lleva a sala oeste o a atrio.
```

## Qué establece la prueba

El veredicto **checked** confirma el acceso si las tres salas tienen puertas abiertas. Con la puerta del atrio cerrada se pierde la garantía.

## Pruébalo

```sh
node bin/eyemind.js examples/museum-routes-es.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-es-le.jsonld examples/museum-routes-es.le
```
