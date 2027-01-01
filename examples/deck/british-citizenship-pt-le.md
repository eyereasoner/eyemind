# Cidadania britânica

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## A pergunta

A secção 1 da British Nationality Act 1981 dá a cidadania britânica a quem nasce no Reino Unido depois da entrada em vigor, se um progenitor era então cidadão ou aí residente. Uma criança exposta recém-nascida tem o mesmo tratamento, salvo prova em contrário. Quais das dez pessoas têm a cidadania?

## Resposta intuitiva

Anna, Ben e Eve por estas regras, e Gwen já o era. A cidadania passa-se como um facho. Farid estava estabelecido, por
isso Anna é cidadã, e também o filho, Ben. Eve foi encontrada em bebé e ninguém mostrou o contrário, por isso tem o
benefício da dúvida. No caso de Finn, mostrou-se. Aos outros falta alguma coisa: nasceram cedo demais, nasceram no
estrangeiro, ou o progenitor estabeleceu-se tarde demais.

## Contexto histórico

A lei produziu efeitos a 1 de janeiro de 1983. Em 1986, Sergot, Sadri, Kowalski, Kriwaczek, Hammond e Cory publicaram a sua formalização como programa lógico. Este exemplo segue esse trabalho em Logical English, desenvolvido por Kowalski e colegas. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## O que dizemos ao eyemind

Cada subsecção da secção 1 é uma regra. Um progenitor qualifica-se como cidadão, ou como residente na data do nascimento ou antes; a indentação agrupa as alternativas. Gwen tem a cidadania ao abrigo de legislação anterior, dada como facto.

## O que o eyemind conclui

```text
Eve tem a cidadania britânica.
Gwen tem a cidadania britânica.
Anna tem a cidadania britânica.
Ben tem a cidadania britânica.
Farid é progenitor qualificado de Anna.
Gwen é progenitor qualificado de Hugo.
Anna é progenitor qualificado de Ben.
Anna é progenitor qualificado de Jo.
```

## O que a prova estabelece

O veredicto **checked** confirma que cada cidadania decorre de uma das duas regras, a de Ben através da cidadania derivada de Anna, e que para Eve não consta prova em contrário.

## Experimente

```sh
node bin/eyemind.js examples/british-citizenship-pt.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-pt-le.jsonld examples/british-citizenship-pt.le
```

Mude a data de residência de Ivan para `1999-01-01`: Dara passa a ter a cidadania, e a saída assinala uma diferença face às respostas esperadas.
