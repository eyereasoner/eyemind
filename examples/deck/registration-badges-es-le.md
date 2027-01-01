# Credenciales de visitantes

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## La pregunta

¿Qué credencial recibe cada visitante registrado? ¿Quién tiene la credencial de Bob?

## Respuesta intuitiva

Alice recibe la credencial de Alice, y Bob la de Bob. La credencial se hace con el nombre, como la etiqueta que se
lleva en un congreso. Por eso se lee en ella de quién es, y dos visitantes nunca reciben la misma. La de Bob la tiene
Bob y nadie más.

## Contexto histórico

El lógico noruego Thoralf Skolem publicó en 1920 una demostración influyente
sobre la lógica de primer orden. Su nombre pervive en la skolemización: en
lugar de «existe una tarjeta» se escribe un nombre construido con el valor
del que depende esa tarjeta. Aquí es el nombre del visitante. Cada visitante
recibe así su propia tarjeta.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Qué le decimos a eyemind

Alice y Bob figuran en el registro. La regla asigna a cada uno una credencial formada por la etiqueta badge y su nombre.

## Qué concluye eyemind

```text
Alice tiene la credencial [badge, Alice].
Bob tiene la credencial [badge, Bob].
Bob tiene la credencial [badge, Bob].
```

## Qué establece la prueba

El veredicto **checked** confirma ambas credenciales y encuentra a Bob a partir de la suya. Alice no tiene credencial azul.

## Pruébalo

```sh
node bin/eyemind.js examples/registration-badges-es.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-es-le.jsonld examples/registration-badges-es.le
```
