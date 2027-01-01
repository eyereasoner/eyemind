# Algoritmo de Euclides

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=euclid-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## La pregunta

¿Cuál es el máximo común divisor de 1071 y 462? ¿Cómo se simplifica 84/126?

## Respuesta intuitiva

El divisor es 21, y 84/126 se convierte en 2/3. Imagine un suelo de 1071 por 462 que quiere cubrir con las baldosas
cuadradas más grandes posibles. Quite cuadrados de 462 hasta que quede una tira, y haga lo mismo con la tira. El
último cuadrado que encaja justo es su baldosa: 21. Divida una fracción arriba y abajo por un número así, y queda lo
más simple posible.

## Contexto histórico

En el libro VII de los Elementos, Euclides halla la mayor medida común mediante restas sucesivas. El ejemplo usa el resto de la división para agrupar esas restas. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Qué le decimos a eyemind

Cuando B es positivo, la regla sustituye A y B por B y el resto de dividir A entre B. Cuando B es cero, el resultado es A.

## Qué concluye eyemind

```text
el par 1071 y 462 tiene máximo común divisor 21 y mínimo común múltiplo 23562.
el par 35 y 64 tiene máximo común divisor 1 y mínimo común múltiplo 2240.
el par 48 y 180 tiene máximo común divisor 12 y mínimo común múltiplo 720.
35 y 64 son coprimos.
84 sobre 126 se reduce a 2 sobre 3.
1071 sobre 462 se reduce a 51 sobre 22.
17 sobre 51 se reduce a 1 sobre 3.
10 sobre 7 se reduce a 10 sobre 7.
```

## Qué establece la prueba

El veredicto **checked** confirma los divisores, los múltiplos y las fracciones reducidas. El máximo común divisor de 1071 y 462 es 21, y 84/126 se reduce a 2/3.

## Pruébalo

```sh
node bin/eyemind.js examples/euclid-es.le
node bin/eyemind.js --check-proof examples/proof/euclid-es-le.jsonld examples/euclid-es.le
```
