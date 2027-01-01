# Resolución con ventana deslizante

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## La pregunta

¿Qué mensajes entran o salen de la ventana y cuándo se resuelve el estado de la puerta?

## Respuesta intuitiva

Entran los mensajes 5 y 6, salen el 2 y el 3, y desde el 5 la puerta está cerrada. La ventana muestra tres mensajes.
Cuando llega uno nuevo, sale el más antiguo. Si se contradicen, gana el de mayor prioridad. Si empatan, como en el 4,
el sistema no adivina. Dice que todavía no lo sabe.

## Contexto histórico

Hacia 2003 aparecieron sistemas como Aurora, que responden preguntas sobre
datos que no dejan de llegar. Un flujo así no tiene fin, y el sistema mira
solo una parte cada vez. Una ventana deslizante es una de esas partes. Entra
el mensaje más reciente y sale el más antiguo. Este control de una puerta
recuerda así los tres últimos mensajes.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Qué le decimos a eyemind

Cada ventana conserva tres mensajes. Todos los estados de prioridad máxima continúan como candidatos. Un empate deja el resultado indeterminado.

## Qué concluye eyemind

```text
la ventana 5 marca el mensaje 5 como incluido.
la ventana 6 marca el mensaje 6 como incluido.
la ventana 5 marca el mensaje 2 como vencido.
la ventana 6 marca el mensaje 3 como vencido.
la ventana 4 contiene lecturas en conflicto.
la ventana 5 contiene lecturas en conflicto.
la ventana 5 tiene el veredicto cerrada.
la ventana 6 tiene el veredicto cerrada.
la ventana 4 tiene el veredicto indeterminado.
```

## Qué establece la prueba

El veredicto **checked** confirma el empate en la ventana 4, la puerta cerrada desde la 5 y la salida de la lectura abierta en la 6.

## Pruébalo

```sh
node bin/eyemind.js examples/sliding-window-repair-es.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-es-le.jsonld examples/sliding-window-repair-es.le
```
