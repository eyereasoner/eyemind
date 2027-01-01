# Massas molares

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/molar-mass-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/molar-mass-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/molar-mass-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/molar-mass-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=molar-mass-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le)

## A pergunta

Qual é a massa molar de cada composto? Que fração da massa da água vem do oxigénio?

## Resposta intuitiva

A água tem 18,015 gramas por mol, a glicose é a mais pesada com 180,156, e 89 por cento da água é oxigénio. Uma
fórmula é uma lista de compras: H2O é duas vezes hidrogénio e uma vez oxigénio. Veja quanto pesa cada um e some. O
oxigénio é pesado. Por isso faz quase todo o peso, embora seja só um átomo em cada três.

## Contexto histórico

O BIPM documenta a evolução do mol e da escala de massas atómicas. O exemplo usa massas atómicas padrão arredondadas em miligramas por mol. [BIPM](https://www.bipm.org/en/history-si/mole)

## O que dizemos ao eyemind

Somamos o produto da massa atómica pelo número de átomos de cada elemento. A divisão inteira dá a contribuição de um elemento em partes por mil.

## O que o eyemind conclui

```text
a massa molar de água é 18015 mg por mol.
a massa molar de dióxido de carbono é 44009 mg por mol.
a massa molar de metano é 16043 mg por mol.
a massa molar de amoníaco é 17031 mg por mol.
a massa molar de cloreto de sódio é 58443 mg por mol.
a massa molar de glucose é 180156 mg por mol.
oxigénio representa 888 por mil da massa de água.
oxigénio representa 727 por mil da massa de dióxido de carbono.
oxigénio representa 532 por mil da massa de glucose.
glucose é o composto mais pesado.
metano tem massa molar menor que água.
amoníaco tem massa molar menor que água.
```

## O que a prova estabelece

O veredicto **checked** confirma que a água tem massa molar 18 015 mg por mol, com 888 partes por mil de oxigénio. A glucose é o composto mais pesado da amostra.

## Experimente

```sh
node bin/eyemind.js examples/molar-mass-pt.le
node bin/eyemind.js --check-proof examples/proof/molar-mass-pt-le.jsonld examples/molar-mass-pt.le
```
