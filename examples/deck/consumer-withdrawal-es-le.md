# Desistimiento de una compra online

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## La pregunta

Según la Directiva de la UE sobre los derechos de los consumidores, quien compra a distancia puede desistir en 14 días sin indicar el motivo. Una tienda online recibe siete desistimientos. ¿Cuándo termina cada plazo, qué desistimientos cuentan, qué pedidos no tienen derecho de desistimiento, y qué debe reembolsar la tienda y cuándo?

## Respuesta intuitiva

Tres desistimientos cuentan, el de la chaqueta llega dos días tarde, y tres pedidos no dan ningún derecho. Piense en
un temporizador de 14 días. Con las cosas empieza cuando llegan. Con la cafetera duró más, porque la tienda no habló
de este derecho hasta abril. Un anillo grabado, una crema abierta y una reparación terminada no se pueden vender otra
vez. Allí el temporizador no empieza nunca.

## Contexto histórico

La directiva de 2011 reunió en un solo instrumento las normas de la venta a distancia y fuera del establecimiento, derogando las Directivas 97/7/CE y 85/577/CEE. Su régimen de desistimiento aporta al ejemplo los plazos, excepciones y obligaciones de reembolso. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Qué le decimos a eyemind

Cada regla es una disposición: el inicio del plazo (artículo 9, apartado 2), el fin 14 días naturales después (artículo 9, apartado 1), una información tardía (artículo 10, apartado 2), las exclusiones (artículo 16), la validez (artículo 11, apartado 2) y el reembolso como suma de todos los importes (artículo 13).

## Qué concluye eyemind

```text
el plazo de desistimiento de pedido-auriculares termina con fecha 2026-03-18.
el plazo de desistimiento de pedido-chaqueta termina con fecha 2026-03-18.
el plazo de desistimiento de pedido-curso-de-idiomas termina con fecha 2026-03-16.
el plazo de desistimiento de pedido-cafetera termina con fecha 2026-04-24.
el derecho de desistimiento de reparación-caldera queda excluido por artículo 16(a).
el derecho de desistimiento de pedido-anillo-grabado queda excluido por artículo 16(c).
el derecho de desistimiento de pedido-crema-facial queda excluido por artículo 16(e).
el desistimiento de pedido-auriculares es válido.
el desistimiento de pedido-cafetera es válido.
el desistimiento de pedido-curso-de-idiomas es válido.
el desistimiento de pedido-chaqueta es tardío.
el comerciante debe reembolsar 125 por pedido-auriculares a más tardar con fecha 2026-03-29.
el comerciante debe reembolsar 210 por pedido-cafetera a más tardar con fecha 2026-05-04.
el comerciante debe reembolsar 300 por pedido-curso-de-idiomas a más tardar con fecha 2026-03-24.
el comerciante puede retener el reembolso de pedido-cafetera.
```

## Qué establece la prueba

El veredicto **checked** confirma cada plazo, exclusión y reembolso a partir de los hechos dados, y que no consta la devolución de la cafetera.

## Pruébalo

```sh
node bin/eyemind.js examples/consumer-withdrawal-es.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-es-le.jsonld examples/consumer-withdrawal-es.le
```

Añada que los bienes de `pedido-cafetera` se devolvieron con fecha `2026-04-25`: la tienda ya no puede retener el reembolso.
