# Circuito euleriano

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## La pregunta

¿Qué grafos admiten un recorrido cerrado que usa cada arista una vez?

## Respuesta intuitiva

Solo el primero. Cada vez que se pasa por un punto hace falta una arista para entrar y otra para salir. Por eso cada
punto necesita un número par de aristas. La cadena tiene cabos sueltos, y allí uno se queda atascado. Los dos
triángulos están bien por separado, pero ningún camino lleva de uno al otro.

## Contexto histórico

Euler estudió los recorridos por los puentes de Königsberg. El grado de un vértice cuenta las aristas que llegan a él. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Qué le decimos a eyemind

Buscamos los vértices alcanzables desde el inicial y contamos sus vecinos. Un circuito euleriano exige conexión y grados pares.

## Qué concluye eyemind

```text
v1 tiene grado 4.
v2 tiene grado 4.
v3 tiene grado 4.
v4 tiene grado 4.
v5 tiene grado 2.
v6 tiene grado 4.
el grafo tiene veredicto existe circuito.
v1 tiene grado 1.
v2 tiene grado 2.
v3 tiene grado 1.
el grafo tiene veredicto grado impar.
v1 tiene grado 2.
v2 tiene grado 2.
v3 tiene grado 2.
v4 tiene grado 2.
v5 tiene grado 2.
v6 tiene grado 2.
el grafo tiene veredicto inconexo.
```

## Qué establece la prueba

El veredicto **checked** confirma el circuito del grafo de seis vértices. La cadena abierta tiene grados impares y los dos triángulos están desconectados.

## Pruébalo

```sh
node bin/eyemind.js examples/eulerian-circuit-es.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-es-le.jsonld examples/eulerian-circuit-es.le
```
