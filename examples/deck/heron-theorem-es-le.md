# Fórmula de Herón

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## La pregunta

¿Qué ternas de longitudes forman un triángulo y qué área tienen?

## Respuesta intuitiva

La mayoría, y 3, 4, 5 tiene un área de 6. Tome tres palitos. Si los dos cortos juntos son más largos que el largo,
forman un triángulo. Si son exactamente iguales, quedan tumbados sobre él y no hay área. Si son más cortos, no se
juntan nunca. Cuando es un triángulo, las longitudes solas dicen lo grande que es.

## Contexto histórico

En Metrica I.8, Herón calcula el área a partir de los tres lados. El ejemplo usa su triángulo de lados 7, 8 y 9. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Qué le decimos a eyemind

Las longitudes se expresan en décimas. El signo de un producto de cuatro factores enteros distingue triángulos válidos, degenerados e inválidos.

## Qué concluye eyemind

```text
rectángulo tiene estado válido.
equilátero tiene estado válido.
isósceles tiene estado válido.
escaleno tiene estado válido.
lados fraccionarios tiene estado válido.
colineal tiene estado degenerado.
lado demasiado largo tiene estado inválido.
lado nulo tiene estado inválido.
rectángulo tiene área 6,0 unidades cuadradas.
equilátero tiene área 0,4330127018922193 unidades cuadradas.
isósceles tiene área 12,0 unidades cuadradas.
escaleno tiene área 26,832815729997478 unidades cuadradas.
colineal tiene área 0,0 unidades cuadradas.
lados fraccionarios tiene área 5,84605155211618 unidades cuadradas.
rectángulo pasa la comprobación del cuadrado del área.
equilátero pasa la comprobación del cuadrado del área.
isósceles pasa la comprobación del cuadrado del área.
escaleno pasa la comprobación del cuadrado del área.
colineal pasa la comprobación del cuadrado del área.
lados fraccionarios pasa la comprobación del cuadrado del área.
```

## Qué establece la prueba

El veredicto **checked** confirma seis áreas, incluido cero en el caso degenerado, y verifica el producto con una segunda fórmula.

## Pruébalo

```sh
node bin/eyemind.js examples/heron-theorem-es.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-es-le.jsonld examples/heron-theorem-es.le
```
