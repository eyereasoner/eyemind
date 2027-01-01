# Propiedad del diamante

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## La pregunta

¿Qué grafos tienen la propiedad del diamante al añadir bucles?

## Respuesta intuitiva

La bifurcación unida y la arista aislada, pero no la bifurcación abierta. Dos amigos se separan en un cruce. ¿Pueden
encontrarse después de un paso más cada uno? Con un bucle también se permite quedarse quieto. Eso ayuda cuando solo
había un camino, porque quien ya está allí puede esperar. No ayuda cuando dos caminos se alejan.

## Contexto histórico

Bezem formalizó en Isabelle la conservación de la propiedad del diamante bajo cierre reflexivo. Aquí comprobamos tres grafos finitos concretos. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Qué le decimos a eyemind

Dos pasos que parten del mismo nodo deben poder confluir en un nodo común con otro paso por rama. El cierre añade un bucle a cada nodo.

## Qué concluye eyemind

```text
original tiene veredicto de diamante se cumple.
cierre reflexivo tiene veredicto de diamante se cumple.
izquierda y derecha confluyen en punta en la relación cierre reflexivo.
cierre reflexivo tiene veredicto de diamante se cumple.
original tiene veredicto de diamante falla.
original tiene veredicto de diamante falla.
cierre reflexivo tiene veredicto de diamante falla.
```

## Qué establece la prueba

El veredicto **checked** confirma que el cierre repara una arista aislada, conserva la bifurcación unida y deja abierta la bifurcación sin unión.

## Pruébalo

```sh
node bin/eyemind.js examples/diamond-property-es.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-es-le.jsonld examples/diamond-property-es.le
```
