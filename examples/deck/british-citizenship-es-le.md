# Ciudadanía británica

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## La pregunta

La sección 1 de la British Nationality Act 1981 da la ciudadanía británica a quien nace en el Reino Unido tras la entrada en vigor, si un progenitor era entonces ciudadano o estaba establecido allí. Un expósito recién nacido recibe el mismo trato, salvo prueba en contrario. ¿Cuáles de las diez personas tienen la ciudadanía?

## Respuesta intuitiva

Anna, Ben y Eve por estas reglas, y Gwen ya lo era. La ciudadanía se pasa como una antorcha. Farid estaba establecido,
así que Anna es ciudadana, y también su hijo Ben. A Eve la encontraron de bebé y nadie ha demostrado lo contrario, así
que tiene el beneficio de la duda. En el caso de Finn sí se ha demostrado. A los demás les falta algo: haber nacido
después de la entrada en vigor, haber nacido en el país, o un progenitor establecido a tiempo.

## Contexto histórico

La ley surtió efecto el 1 de enero de 1983. En 1986, Sergot, Sadri, Kowalski, Kriwaczek, Hammond y Cory publicaron su formalización como programa lógico. Este ejemplo sigue ese trabajo en Logical English, desarrollado por Kowalski y sus colegas. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Qué le decimos a eyemind

Cada apartado de la sección 1 es una regla. Un progenitor cualifica como ciudadano, o como establecido en la fecha del nacimiento o antes; la sangría agrupa las alternativas. Gwen tiene la ciudadanía según una ley anterior, dada como hecho.

## Qué concluye eyemind

```text
Eve tiene la ciudadanía británica.
Gwen tiene la ciudadanía británica.
Anna tiene la ciudadanía británica.
Ben tiene la ciudadanía británica.
Farid es progenitor cualificado de Anna.
Gwen es progenitor cualificado de Hugo.
Anna es progenitor cualificado de Ben.
Anna es progenitor cualificado de Jo.
```

## Qué establece la prueba

El veredicto **checked** confirma que cada ciudadanía se sigue de una de las dos reglas, la de Ben a través de la ciudadanía derivada de Anna, y que para Eve no consta prueba en contrario.

## Pruébalo

```sh
node bin/eyemind.js examples/british-citizenship-es.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-es-le.jsonld examples/british-citizenship-es.le
```

Cambie la fecha de establecimiento de Ivan a `1999-01-01`: Dara obtiene entonces la ciudadanía, y la salida señala una diferencia con las respuestas esperadas.
