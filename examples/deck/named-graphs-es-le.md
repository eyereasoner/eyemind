# Grafos con nombre

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-es.le) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-es.trig) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## La pregunta

¿En qué grafo se registró cada puntuación de marcha de Milan?

## Respuesta intuitiva

El 4 está en el informe original y el 6 en la corrección. Cada grafo es una carpeta con un nombre. eyemind lee la
puntuación *y* el nombre de la carpeta donde estaba. Así los dos números no chocan: son lo que dicen dos documentos.

## Contexto histórico

El W3C publicó TriG como recomendación en 2014. En este conjunto de datos RDF, cada informe da nombre a su grafo. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Qué le decimos a eyemind

El informe original registra un 4 y la corrección, un 6. La plantilla pide la persona, la puntuación y el nombre del grafo. El 9 figura en el grafo predeterminado, que carece de nombre.

## Qué concluye eyemind

```text
ex:milan tiene la puntuación de marcha 4 en el grafo ex:original.
ex:milan tiene la puntuación de marcha 6 en el grafo ex:corrected.
```

## Qué establece la prueba

El veredicto **checked** valida las dos puntuaciones con los nombres de sus grafos.

## Pruébalo

```sh
node bin/eyemind.js examples/named-graphs-es.le examples/data/named-graphs-es.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-es-le.jsonld examples/named-graphs-es.le examples/data/named-graphs-es.trig
```
