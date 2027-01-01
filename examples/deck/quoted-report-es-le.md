# Informes citados

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-es.le) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-es.n3) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## La pregunta

¿Qué informe atribuye a Milan una puntuación de marcha de 4? ¿Qué puntuación se registró?

## Respuesta intuitiva

El informe original dice 4, y la puntuación registrada es 6. Un informe es una frase entre comillas. Se puede leer lo
que dice sin creerlo. Mire, pues, dentro de la cita para saber quién afirma qué, y fuera de ella para saber qué se
registró.

## Contexto histórico

Las comillas dobles empezaron en el margen. En los manuscritos del siglo XV,
un signo acompañaba por fuera cada línea de un pasaje importante, que no
siempre era una cita. Más tarde los signos pasaron a decir: estas son
palabras de otra persona. Los informes necesitan aquí esa distinción. Un
informe puede afirmar una puntuación de 4 mientras la medición dice otra
cosa.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Qué le decimos a eyemind

La regla busca la puntuación en el grafo citado. La medición registrada figura fuera de la cita.

## Qué concluye eyemind

```text
ex:original indica la puntuación de marcha 4 para ex:milan.
ex:milan tiene la puntuación de marcha registrada 6.
```

## Qué establece la prueba

El veredicto **checked** confirma el 4 en el informe original y el 6 en los datos externos a la cita.

## Pruébalo

```sh
node bin/eyemind.js examples/quoted-report-es.le examples/data/quoted-report-es.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-es-le.jsonld examples/quoted-report-es.le examples/data/quoted-report-es.n3
```
