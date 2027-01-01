# Contador en código Gray

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## La pregunta

¿Qué estados recorre un contador Gray de tres bits? ¿Qué ocurre si la señal de reloj es cero?

## Respuesta intuitiva

Pasa por 001, 011, 010, 110, 111, 101, 100 y 000, y si el reloj es cero se queda donde está. Piense en tres
interruptores de los que solo se puede mover uno cada vez. Así nunca hay dos a medio camino, y nadie lee un número
equivocado. Cuando el reloj es cero, nadie toca los interruptores.

## Contexto histórico

Frank Gray describió un código binario reflejado que cambia un bit al pasar al estado siguiente. El circuito del ejemplo sigue el de William F. Clocksin. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Qué le decimos a eyemind

La señal 1 actualiza los tres bits según las ecuaciones de las puertas. La señal 0 conserva el estado. La regla recorre la lista de señales en orden.

## Qué concluye eyemind

```text
ciclo completo produce la secuencia [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
reloj intermitente produce la secuencia [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
ciclo completo cambia un bit por paso.
```

## Qué establece la prueba

El veredicto **checked** confirma que el ciclo pasa por ocho estados y cambia un bit por paso. Con el reloj intermitente, cada cero repite el estado actual.

## Pruébalo

```sh
node bin/eyemind.js examples/gray-code-counter-es.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-es-le.jsonld examples/gray-code-counter-es.le
```
