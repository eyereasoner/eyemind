# Sócrates es mortal

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-es.le) · [respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-es.le) · [prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-es-le.jsonld) · [informe de comprobación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-es-le.jsonld) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=socrates-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## La pregunta

Sócrates es un ser humano, y la clase de los humanos es una subclase de los mortales. ¿A qué clases pertenece Sócrates? Las versiones en Logic Script, Notation3 y SPARQL RL hacen la misma pregunta con la misma estructura: una regla general sigue la jerarquía de clases.

## Respuesta intuitiva

A los humanos, como está escrito, y también a los mortales. Piense en una caja dentro de otra mayor: lo que está en la
pequeña está también en la grande. Sócrates está en la caja de los humanos, y esa caja está en la de los mortales. Una
sola frase lo dice para cualquier cosa y para dos cajas cualesquiera.

## Contexto histórico

Aristóteles sistematizó el estudio de los silogismos. El ejemplo de Sócrates aplica una regla general a una persona. [Aristóteles](https://plato.stanford.edu/entries/aristotle-logic/)

## Qué le decimos a eyemind

Las plantillas `*una cosa* es un tipo de *una clase*` y `*una clase* es una subclase de *una clase*` dan las dos formas de frase. La regla dice que una cosa es un tipo de una superclase si la cosa es un tipo de una clase y la clase es una subclase de la superclase. Los hechos dicen que Sócrates es un tipo de Humano y que Humano es una subclase de Mortal.

## Qué concluye eyemind

La regla sigue la jerarquía: Sócrates es un tipo de Humano y, por tanto, también de Mortal.

```text
% consulta mortales
Sócrates es un tipo de Mortal.
Sócrates es un tipo de Humano.
```

## Qué establece la prueba

La prueba aplica la regla a los dos hechos, igual que en la versión en Logic Script. La comprobación confirma las respuestas en el programa con el veredicto **checked**.

## Pruébalo

Ejecuta el programa y comprueba la prueba guardada.

```sh
node bin/eyemind.js examples/socrates-es.le
node bin/eyemind.js --check-proof examples/proof/socrates-es-le.jsonld examples/socrates-es.le
```
