# Condiciones parciales con prueba en Español Lógico

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## La pregunta

Para una tarjeta de descuento ficticia hay que tener más de 65 años el
1 de julio de 2026 y haber ganado menos de 20.000 € en 2025. ¿Se puede
demostrar sin renunciar a la privacidad?

## Respuesta intuitiva

Sí. Algo se puede demostrar de dos maneras: poner los datos sobre la mesa, o traer una confirmación de alguien que los
ha visto. Ada muestra una fecha de nacimiento y unos ingresos. Bo muestra solo dos notas: «mayor de 65» y «por debajo
del límite». Las dos solicitudes cumplen, y de Bo no sabemos nada más. Por supuesto, las notas tienen que ser para Bo
y para estas condiciones.

## Contexto histórico

En 1982 Andrew Yao preguntó cómo pueden dos millonarios averiguar cuál es
más rico sin decirse cuánto tienen. De ese acertijo surgió una investigación
sobre el cálculo con números que permanecen secretos. La pregunta de Bo
tiene la misma forma. ¿Está un ingreso oculto por debajo de un límite, y una
fecha de nacimiento oculta antes de cierto día?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Qué le decimos a eyemind

Ada da a eyemind su fecha de nacimiento y sus ingresos. Bo entrega dos
pruebas a un verificador. De Bo, eyemind solo recibe las dos confirmaciones.
La demostración usa para ello hechos de prueba ficticios.

Cada condición tiene un nombre. La misma regla de la tarjeta pregunta, para
Ada y para Bo, si ambas condiciones están demostradas. Para cada condición, el
fundamento puede ser un cálculo o una confirmación.

## Qué concluye eyemind

Ada y Bo cumplen ambos las condiciones. Las respuestas nombran los datos
usados para Ada y las dos confirmaciones para Bo.

```text
solicitud-Ada de Ada demuestra mayor-de-65 mediante fecha-de-nacimiento.
solicitud-Ada de Ada demuestra ingresos-bajo-límite mediante dato-de-ingresos.
solicitud-Bo de Bo demuestra mayor-de-65 mediante confirmación-de-prueba.
solicitud-Bo de Bo demuestra ingresos-bajo-límite mediante confirmación-de-prueba.
solicitud-Ada de Ada cumple las condiciones de la tarjeta de descuento.
solicitud-Bo de Bo cumple las condiciones de la tarjeta de descuento.
```

## Qué establece la prueba

El informe da `verdict('checked')`. eyemind comprueba los cálculos para Ada,
y que las confirmaciones para Bo corresponden a su solicitud y a las dos
comprobaciones. La verificación criptográfica corresponde al verificador
externo.

## Pruébalo

```sh
node bin/eyemind.js examples/partial-conditions-proof-es.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-es-le.jsonld examples/partial-conditions-proof-es.le
```

Elimina la confirmación de ingresos de Bo. Entonces solo Ada sigue cumpliendo
las condiciones.
