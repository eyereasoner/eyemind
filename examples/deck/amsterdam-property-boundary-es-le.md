# Lindero de finca en Ámsterdam en Español Lógico

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## La pregunta

Un expediente trata de un árbol en la zona postal 1012. Un segundo expediente está en 1019. ¿Qué distancia mínima al lindero da el modelo, y qué datos hacen falta para las cuestiones posteriores?

## Respuesta intuitiva

Un metro para el árbol de 1012 y dos metros para el de 1019. La ley dice dos metros, salvo que una regla local diga
otra cosa. La regla local de este ejemplo solo vale en 1012. Pregunte, pues, primero si se aplica la regla especial, y
si no, vuelva a la general. Para las demás preguntas falta algo todavía, y cada expediente nombra lo primero.

## Contexto histórico

Los Países Bajos tuvieron su propio Código Civil en 1838, con una fuerte
influencia francesa. El Libro 5 actual, sobre los derechos reales, está en
vigor desde el 1 de enero de 1992. Su artículo 42 mantiene los árboles a dos
metros del límite y permite que una norma local reduzca esa distancia. Por
eso el expediente de un árbol de Ámsterdam empieza por la dirección. Las
zonas postales y la norma de Ámsterdam del ejemplo son ficticias.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Libro 5, artículo 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Qué le decimos a eyemind

La regla ficticia rige desde el 1 de enero de 2024 para árboles en el municipio de Ámsterdam con código postal de 1011 hasta 1018, ambos incluidos. Donde rige esa regla, ella da la distancia; si no, eyemind usa la distancia nacional. Las cuestiones posteriores piden el consentimiento, la altura respecto del muro medianero y la fecha del requerimiento.

## Qué concluye eyemind

En 1012 la regla ficticia da **100 centímetros**. En 1019 el artículo 42 da **200 centímetros**. Para las demás evaluaciones, eyemind indica en cada expediente el primer dato que falta.

```text
árbol-centro recibe una distancia mínima de 100 centímetros en virtud de fictieve APV 2.75.
árbol-exterior recibe una distancia mínima de 200 centímetros en virtud de BW 5:42 lid 2.
árbol-centro recibe una distancia mínima en metros de 1.
árbol-exterior recibe una distancia mínima en metros de 2.
árbol-centro carece para licitud del dato consentimiento-vecino.
árbol-centro carece para derecho-de-oposición del dato más-alto-que-muro-medianero.
árbol-centro carece para indemnización del dato fecha-requerimiento.
árbol-exterior carece para licitud del dato consentimiento-vecino.
árbol-exterior carece para derecho-de-oposición del dato más-alto-que-muro-medianero.
árbol-exterior carece para indemnización del dato fecha-requerimiento.
```

## Qué establece la prueba

El veredicto **checked** confirma que la regla ficticia corresponde al municipio, la fecha de referencia y el código postal del primer expediente, y que el segundo expediente queda fuera de su zona postal. Los datos que faltan se siguen de los hechos indicados para cada expediente.

## Pruébalo

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-es.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-es-le.jsonld examples/amsterdam-property-boundary-es.le
```

Cambia el código postal de `árbol-exterior` de 1019 a 1018. La distancia local de un metro rige entonces en los dos expedientes.
