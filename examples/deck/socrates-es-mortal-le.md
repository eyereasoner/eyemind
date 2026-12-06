# Sócrates es mortal

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-es-mortal-le.le) · [respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-es-mortal-le.le) · [prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-es-mortal-le.js) · [informe de comprobación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-es-mortal-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=socrates-es-mortal-le)

## La pregunta

¿Qué podemos concluir sobre Sócrates?

## Contexto histórico

Aristóteles sistematizó el estudio de los silogismos. El ejemplo de Sócrates aplica una regla general a una persona. [Aristóteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Qué le decimos a eyemind

Todo ser humano es mortal y Sócrates es un ser humano.

## Qué concluye eyemind

La regla general sobre los seres humanos permite concluir que Sócrates es mortal.

```text
Sócrates es mortal.
```

## Qué establece la prueba

La prueba aplica la regla de mortalidad al hecho de que Sócrates es un ser humano. El verificador da el resultado **checked** para las respuestas y el programa.

## Pruébalo

Ejecuta el programa y comprueba la prueba guardada.

```sh
node bin/eyemind.js examples/socrates-es-mortal-le.le
node bin/eyemind.js --check-proof examples/proof/socrates-es-mortal-le.js examples/socrates-es-mortal-le.le
```
