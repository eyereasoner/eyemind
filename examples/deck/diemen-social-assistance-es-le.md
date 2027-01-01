# Asistencia social en Diemen en Español Lógico

*La norma nacional da el importe inicial. Diemen fija el porcentaje.*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## La pregunta

Una persona sola ficticia de 35 años vive en Diemen. El expediente
está en la categoría de conducta 2. ¿Cuánto son la reducción y la
prestación en este modelo?

## Respuesta intuitiva

La reducción es del 30 por ciento durante un mes: 327,51 € menos, y quedan 764,20 €. La ley nacional dice que tiene
que haber una reducción y deja la cuantía al municipio. Busque, pues, primero el municipio, mire después la categoría
en su propia regla, y calcule al final. Otra categoría da otro porcentaje por el mismo camino.

## Contexto histórico

La ley neerlandesa de participación (Participatiewet) fija en el
artículo 21 una norma nacional y obliga a los municipios, en el
artículo 8, a dictar reglas sobre reducciones. El artículo 9 del
reglamento de Diemen de 2015 vincula la segunda categoría a un 30 por
ciento durante un mes.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Qué le decimos a eyemind

La fecha de referencia, el código del municipio y la categoría de
conducta constan en el expediente. El modelo usa una norma de 109171
céntimos de euro. La reducción cuenta centésimas de céntimo de euro, de
modo que la norma por el porcentaje es directamente un número entero en
la unidad elegida. El artículo 43 resta la reducción de la norma en la
misma unidad.

## Qué concluye eyemind

La categoría 2 da **un 30 por ciento durante un mes**. El cálculo da
una reducción de 32751,30 céntimos de euro y una prestación de
76419,70 céntimos de euro. Con la categoría 1 queda en un 5 por ciento
y una prestación de 103712,45 céntimos de euro. Ambas resoluciones
exigen motivación (Awb 3:46) y dejan seis semanas para recurrir
(Awb 6:7).

```text
dossier-Diemen cumple en el modelo el artículo 21 de la Participatiewet.
dossier-Diemen recibe en virtud del artículo 8 mediante Diemen art. 9 una reducción del 30 por ciento durante 1 mes.
dossier-Diemen recibe en virtud del artículo 43 una reducción de 3275130 centésimas de céntimo de euro.
dossier-Diemen recibe en virtud del artículo 43 una prestación de 7641970 centésimas de céntimo de euro.
dossier-Diemen debe motivarse con base en Awb 3:46.
dossier-Diemen tiene un plazo de recurso de 6 semanas con base en Awb 6:7.
dossier-lichter cumple en el modelo el artículo 21 de la Participatiewet.
dossier-lichter recibe en virtud del artículo 8 mediante Diemen art. 9 una reducción del 5 por ciento durante 1 mes.
dossier-lichter recibe en virtud del artículo 43 una reducción de 545855 centésimas de céntimo de euro.
dossier-lichter recibe en virtud del artículo 43 una prestación de 10371245 centésimas de céntimo de euro.
dossier-lichter debe motivarse con base en Awb 3:46.
dossier-lichter tiene un plazo de recurso de 6 semanas con base en Awb 6:7.
```

## Qué establece la prueba

El informe de verificación termina con `verdict('checked')`. La
prueba remonta la regla municipal elegida al lugar, la fecha y la
categoría, y comprueba después la multiplicación y la resta con números
enteros.

## Pruébalo

```sh
node bin/eyemind.js examples/diemen-social-assistance-es.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-es-le.jsonld examples/diemen-social-assistance-es.le
```

En el escenario `Diemen`, cambie la categoría de conducta 2 por 1. La
prestación coincide entonces con la del segundo expediente.
