# Flexión de vigas

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## La pregunta

¿Cuál de las cuatro vigas supera el límite de tensión de flexión?

## Respuesta intuitiva

La viga sobrecargada, con 22500 kPa. Ponga una regla sobre un hueco y apriete. Tumbada se dobla con facilidad; de
canto, casi nada. La altura cuenta doble. El doble de carga da el doble de tensión, y por eso la viga sobrecargada
pasa del límite. La más alta, con 5000, queda muy por debajo.

## Contexto histórico

La teoría de Euler y Bernoulli relaciona la flexión con la carga y la geometría de la viga. El ejemplo usa una viga simplemente apoyada con una carga puntual centrada. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Qué le decimos a eyemind

El momento máximo es P×L/4 y el módulo resistente de la sección rectangular es W×H²/6. La regla calcula la tensión en kPa y compara la fracción con el límite.

## Qué concluye eyemind

```text
estante ligero tiene tensión de flexión 8333,333333333334 kPa.
viga del suelo tiene tensión de flexión 11250 kPa.
viga sobrecargada tiene tensión de flexión 22500 kPa.
viga más alta tiene tensión de flexión 5000 kPa.
estante ligero tiene veredicto dentro del límite.
viga del suelo tiene veredicto dentro del límite.
viga más alta tiene veredicto dentro del límite.
viga sobrecargada tiene veredicto por encima del límite.
```

## Qué establece la prueba

El veredicto **checked** confirma que solo la carga de 10 000 N supera el límite de 12 000 kPa. La comparación se hace con multiplicación cruzada exacta.

## Pruébalo

```sh
node bin/eyemind.js examples/beam-bending-es.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-es-le.jsonld examples/beam-bending-es.le
```
