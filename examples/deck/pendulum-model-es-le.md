# Un modelo de péndulo con magnitudes

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-es-le.jsonld) · [Informe](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-es-le)

[Todas las versiones](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## La pregunta

¿Qué tolerancia respecto a dos segundos cumple un péndulo de 100 cm cuando oscila con poca amplitud?

## Respuesta intuitiva

La de una centésima de segundo, sí; la de una milésima, no. El péndulo se aparta unas seis milésimas. Convierta
primero 100 centímetros en 1 metro, porque la fórmula quiere metros. Ponga después la longitud y la gravedad. Que sea
«bastante bueno» depende de lo exigente que se sea, y no del péndulo.

## Contexto histórico

En Horologium Oscillatorium (1673), Christiaan Huygens describió su reloj de péndulo para observaciones astronómicas. Estudió una trayectoria cicloidal para obtener períodos iguales con amplitudes distintas.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Qué le decimos a eyemind

La longitud L y la aceleración g, ambas positivas, determinan el período T. El cociente L / g tiene dimensión de tiempo al cuadrado.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Qué concluye eyemind

El período es de unos 2,00607 s. Cumple la tolerancia de 0,01 s y supera la de 0,001 s.

```text
magnitud T es 2,0060666807106475 s.
prueba 1 tiene estado superada.
prueba 2 tiene estado fallida.
```

## Qué establece la prueba

El veredicto **checked** confirma la conversión, el cálculo y las dos comprobaciones bajo las hipótesis del modelo.

## Pruébalo

```sh
node bin/eyemind.js examples/pendulum-model-es.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-es-le.jsonld examples/pendulum-model-es.le
```
