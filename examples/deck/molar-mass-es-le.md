# Masas molares

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-es.le) · [Respuestas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-es.le) · [Prueba](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-es-le.jsonld) · [Informe de verificación](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-es-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-es-le)

[Todas las versiones en otros idiomas](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## La pregunta

¿Cuál es la masa molar de cada compuesto? ¿Qué fracción de la masa del agua corresponde al oxígeno?

## Respuesta intuitiva

El agua tiene 18,015 gramos por mol, la glucosa es la más pesada con 180,156, y el 89 por ciento del agua es oxígeno.
Una fórmula es una lista de la compra: H2O es dos veces hidrógeno y una vez oxígeno. Mire cuánto pesa cada uno y sume.
El oxígeno es pesado. Por eso pone casi todo el peso, aunque es solo uno de cada tres átomos.

## Contexto histórico

El BIPM documenta la evolución del mol y de la escala de masas atómicas. El ejemplo usa masas atómicas estándar redondeadas en miligramos por mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## Qué le decimos a eyemind

Sumamos el producto de la masa atómica por la cantidad de átomos de cada elemento. La división entera da el aporte de un elemento en partes por mil.

## Qué concluye eyemind

```text
la masa molar de agua es 18015 mg por mol.
la masa molar de dióxido de carbono es 44009 mg por mol.
la masa molar de metano es 16043 mg por mol.
la masa molar de amoníaco es 17031 mg por mol.
la masa molar de cloruro de sodio es 58443 mg por mol.
la masa molar de glucosa es 180156 mg por mol.
oxígeno representa 888 por mil de la masa de agua.
oxígeno representa 727 por mil de la masa de dióxido de carbono.
oxígeno representa 532 por mil de la masa de glucosa.
glucosa es el compuesto más pesado.
metano tiene menor masa molar que agua.
amoníaco tiene menor masa molar que agua.
```

## Qué establece la prueba

El veredicto **checked** confirma que el agua tiene una masa molar de 18 015 mg por mol, con 888 partes por mil de oxígeno. La glucosa es el compuesto más pesado de la muestra.

## Pruébalo

```sh
node bin/eyemind.js examples/molar-mass-es.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-es-le.jsonld examples/molar-mass-es.le
```
