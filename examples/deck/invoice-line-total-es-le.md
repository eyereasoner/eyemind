# Total de la factura

[programa](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-es.le) · [respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-es.le) · [prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-es-le.jsonld) · [informe de comprobación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-es-le.jsonld) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## La pregunta

¿Cuál es el total de la Factura-A?

## Respuesta intuitiva

Son 5,80 euros: 2,35 y 2,35 y 1,10. Dos líneas tienen el mismo importe, pero son dos líneas. Si cada importe se
escribiera una sola vez, el total saldría demasiado bajo. En la caja también se pagan dos veces dos panes iguales.

## Contexto histórico

Peppol comenzó en mayo de 2008 como un proyecto europeo de once países, para
que una empresa pudiera tratar por vía electrónica también con la
administración de otro país. Sus reglas de facturación fijan cómo se
relacionan los importes. El total de las líneas es la suma de sus importes
netos, y esa es la suma de este ejemplo.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
node bin/eyemind.js examples/invoice-line-total-es.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-es-le.jsonld examples/invoice-line-total-es.le
```
