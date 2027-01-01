# Complemento experimental de ingresos

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## La pregunta

¿Qué complemento se paga por debajo del límite de ingresos? ¿Qué ocurre justo en el límite?

## Respuesta intuitiva

Se paga lo que falta hasta el límite, aquí 12345,68 céntimos de euro, y justo en el límite, nada. Es como llenar un
vaso hasta una raya: se echa lo que falta. Si el vaso ya llega a la raya, no hay nada que echar, y la solicitud se
deniega. eyemind cuenta en centésimas de céntimo, para que no se pierda nada al redondear.

## Contexto histórico

La ley neerlandesa de participación de 2015 prevé complementar los ingresos hasta un mínimo social. Este programa ficticio ilustra el cálculo con un límite fijo. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Qué le decimos a eyemind

El límite es de 200000 céntimos de euro. Registramos ingresos y complemento en centésimas de céntimo para restar con exactitud.

## Qué concluye eyemind

```text
solicitud de prueba recibe el veredicto concedido.
caso en el límite recibe el veredicto denegado.
solicitud de prueba recibe un complemento de 1234568 centésimas de céntimo de euro.
caso en el límite recibe un complemento de 0 centésimas de céntimo de euro.
```

## Qué establece la prueba

El veredicto **checked** confirma 12345,68 céntimos para la solicitud de prueba y un complemento de cero en el límite.

## Pruébalo

```sh
node bin/eyemind.js examples/pilot-allowance-es.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-es-le.jsonld examples/pilot-allowance-es.le
```
