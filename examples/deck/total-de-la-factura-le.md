# Total de la factura

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/total-de-la-factura-le.le) · [respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/total-de-la-factura-le.le) · [prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/total-de-la-factura-le.js) · [informe de comprobación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/total-de-la-factura-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=total-de-la-factura-le)

## La pregunta

¿Cuál es el total de la Factura-A?

## Contexto histórico

La especificación Peppol BIS Billing distingue los importes de cada línea y su total. El ejemplo realiza esa suma en una factura pequeña. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Qué le decimos a eyemind

La factura tiene dos líneas de 2,35 euros y una de 1,1 euros. Sumamos el importe de cada línea.

## Qué concluye eyemind

Tres líneas, dos con el mismo importe, dan un total exacto de 5,8 euros.

```text
Factura-A suma 5,8 euros.
```

## Qué establece la prueba

La prueba recoge los tres importes y conserva las dos líneas de 2,35 euros como contribuciones distintas a la suma. El verificador da el resultado **checked** para las respuestas y el programa.

## Pruébalo

Ejecuta el programa y comprueba la prueba guardada.

```sh
node bin/eyemind.js examples/total-de-la-factura-le.le
node bin/eyemind.js --check-proof examples/proof/total-de-la-factura-le.js examples/total-de-la-factura-le.le
```
