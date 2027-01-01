# Préstamos de biblioteca en RDF

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-es.le) · [Datos](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-es.ttl) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## La pregunta

¿Qué préstamo está atrasado el 28 de noviembre de 2026 y quién recibe el aviso?

## Respuesta intuitiva

El préstamo 1 está atrasado, y Ann recibe el aviso. Un préstamo está atrasado cuando la fecha ha pasado y el libro no
ha vuelto. El segundo libro ha vuelto. El tercero todavía tiene tiempo. Solo el de Ann cumple las dos cosas.

## Contexto histórico

Robert Kowalski desarrolló Logical English para escribir reglas legibles. Aquí las reglas usan registros de préstamos en RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Qué le decimos a eyemind

Los datos RDF dan el lector, la fecha de vencimiento y, si existe, la fecha de devolución. Un préstamo se atrasa después de vencer si no consta la devolución.

## Qué concluye eyemind

```text
lib:loan1 está atrasado el 2026-11-28.
Ann recibe un aviso el 2026-11-28.
```

## Qué establece la prueba

El veredicto **checked** confirma que solo lib:loan1 está atrasado y que Ann recibe el aviso.

## Pruébalo

```sh
node bin/eyemind.js examples/library-loans-es.le examples/data/library-loans-es.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-es-le.jsonld examples/library-loans-es.le examples/data/library-loans-es.ttl
```
