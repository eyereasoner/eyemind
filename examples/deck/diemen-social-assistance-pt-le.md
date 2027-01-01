# Assistência social em Diemen em Português Lógico

*A norma nacional dá o montante inicial. Diemen preenche a percentagem.*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## A pergunta

Uma pessoa isolada fictícia de 35 anos vive em Diemen. O processo está
na categoria de conduta 2. Qual é o valor da redução e da prestação
neste modelo?

## Resposta intuitiva

A redução é de 30 por cento durante um mês: menos 327,51 €, e ficam 764,20 €. A lei nacional diz que tem de haver uma
redução e deixa o valor ao município. Procure, pois, primeiro o município, veja depois a categoria na regra dele, e só
então calcule. Outra categoria dá outra percentagem pelo mesmo caminho.

## Contexto histórico

A lei neerlandesa da participação (Participatiewet) fixa no artigo 21
uma norma nacional e obriga os municípios, no artigo 8, a estabelecer
regras sobre reduções. O artigo 9 do regulamento de Diemen de 2015 liga
a segunda categoria a 30 por cento durante um mês.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## O que dizemos ao eyemind

A data de referência, o código do município e a categoria de conduta
estão no processo. O modelo usa uma norma de 109171 cêntimos de euro. A
redução conta centésimos de cêntimo de euro, pelo que a norma vezes a
percentagem é logo um número inteiro na unidade escolhida. O artigo 43
subtrai a redução da norma na mesma unidade.

## O que o eyemind conclui

A categoria 2 dá **30 por cento durante um mês**. O cálculo dá uma
redução de 32751,30 cêntimos de euro e uma prestação de 76419,70
cêntimos de euro. Com a categoria 1 passa a ser 5 por cento e uma
prestação de 103712,45 cêntimos de euro. Ambas as decisões exigem
fundamentação (Awb 3:46) e seis semanas para reclamação (Awb 6:7).

```text
dossier-Diemen cumpre no modelo o artigo 21 da Participatiewet.
dossier-Diemen recebe ao abrigo do artigo 8 via Diemen art. 9 uma redução de 30 por cento durante 1 mês.
dossier-Diemen recebe ao abrigo do artigo 43 uma redução de 3275130 centésimos de cêntimo de euro.
dossier-Diemen recebe ao abrigo do artigo 43 uma prestação de 7641970 centésimos de cêntimo de euro.
dossier-Diemen deve ser fundamentado com base em Awb 3:46.
dossier-Diemen tem um prazo de reclamação de 6 semanas com base em Awb 6:7.
dossier-lichter cumpre no modelo o artigo 21 da Participatiewet.
dossier-lichter recebe ao abrigo do artigo 8 via Diemen art. 9 uma redução de 5 por cento durante 1 mês.
dossier-lichter recebe ao abrigo do artigo 43 uma redução de 545855 centésimos de cêntimo de euro.
dossier-lichter recebe ao abrigo do artigo 43 uma prestação de 10371245 centésimos de cêntimo de euro.
dossier-lichter deve ser fundamentado com base em Awb 3:46.
dossier-lichter tem um prazo de reclamação de 6 semanas com base em Awb 6:7.
```

## O que a prova estabelece

O relatório de verificação termina com `verdict('checked')`. A prova
reconduz a regra municipal escolhida ao local, à data e à categoria, e
verifica depois a multiplicação e a subtração com números inteiros.

## Experimente

```sh
node bin/eyemind.js examples/diemen-social-assistance-pt.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-pt-le.jsonld examples/diemen-social-assistance-pt.le
```

No cenário `Diemen`, mude a categoria de conduta 2 para 1. A prestação
passa então a ser igual à do segundo processo.
