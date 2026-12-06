# Enlaces ferroviarios

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/enlaces-ferroviarios-le.le) · [respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/enlaces-ferroviarios-le.le) · [prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/enlaces-ferroviarios-le.js) · [informe de comprobación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/enlaces-ferroviarios-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=enlaces-ferroviarios-le)

## La pregunta

¿A qué lugares se puede llegar desde Norte?

## Contexto histórico

Euler representó las conexiones entre regiones en el problema de los puentes de Königsberg. Aquí una red de conexiones directas sirve para estudiar a qué lugares se puede llegar. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Qué le decimos a eyemind

Una red ficticia conecta Norte con Centro, Centro con Sur y Oeste con Sur. Una conexión directa basta y cualquier trayecto se puede prolongar con otra conexión.

## Qué concluye eyemind

Las conexiones directas y una regla recursiva permiten llegar del Norte al Centro y al Sur.

```text
Norte puede llegar a Centro.
Norte puede llegar a Sur.
```

## Qué establece la prueba

La prueba usa la conexión directa al Centro y prolonga ese trayecto para llegar al Sur. El verificador da el resultado **checked** para las respuestas y el programa.

## Pruébalo

Ejecuta el programa y comprueba la prueba guardada.

```sh
node bin/eyemind.js examples/enlaces-ferroviarios-le.le
node bin/eyemind.js --check-proof examples/proof/enlaces-ferroviarios-le.js examples/enlaces-ferroviarios-le.le
```
