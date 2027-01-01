# Números alcanzables

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le)

## La pregunta

Cero es alcanzable y el sucesor de cada número alcanzable también lo es. ¿Es alcanzable el 3?

## Respuesta intuitiva

Sí: 3 viene de 2, 2 de 1 y 1 de 0. Es como una escalera de mano. Se está en el peldaño más bajo, y desde cada peldaño
se llega al siguiente. Lo difícil está en cómo pregunta la regla. Pregunta por *cualquier* número alcanzable, y esos
no se acaban. eyemind recuerda lo que ha encontrado, y para en cuanto tiene el 3.

## Contexto histórico

Tamaki y Sato describieron en 1986 cómo guardar las respuestas en tablas durante la búsqueda. El ejemplo usa esta técnica en una consulta recursiva sobre los números naturales. [Taisuke Sato, Program Transformation and OLDT](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## Qué le decimos a eyemind

La regla busca primero un número alcanzable y después le suma uno. Con `--tabling`, la búsqueda termina en cuanto responde a la consulta sobre 3.

## Qué concluye eyemind

```text
3 es alcanzable.
```

## Qué establece la prueba

El veredicto **checked** confirma la derivación de 3 a partir de 0.

## Pruébalo

```sh
node bin/eyemind.js --tabling examples/reachable-number-es.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-es-le.jsonld --tabling examples/reachable-number-es.le
```
