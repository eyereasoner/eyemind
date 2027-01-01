# Dossiês de mobilidade

*Um único modelo de avaliação para um lugar de estacionamento reservado e um Cartão Europeu de Deficiência.*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## A pergunta

Que pontuações de mobilidade contém cada dossiê? Para que prestação é o
dossiê elegível segundo as regras de demonstração? Que pontuação exigida falta?

## Resposta intuitiva

Cada dossiê tem as suas pontuações, e são elas que decidem que prestação serve. Uma prestação é uma lista de
exigências, cada uma com um mínimo. Ponha o dossiê ao lado da lista. Se uma pontuação é demasiado baixa, a resposta é
não. Se *falta* uma, não é um não mas «incompleto», e diz-se que pontuação ainda é precisa.

## Contexto histórico

Uma recomendação da UE de 1998 lançou as bases do reconhecimento mútuo dos
cartões de estacionamento para pessoas com deficiência. A Diretiva (UE)
2024/2841 introduziu um Cartão Europeu de Deficiência e um Cartão Europeu de
Estacionamento renovado. A demonstração usa pontuações e limiares fictícios
para mostrar como um único modelo de avaliação pode tratar várias prestações.
[Diretiva (UE) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## O que dizemos ao eyemind

Cada cenário contém um dossiê fictício com no máximo uma pontuação por
componente. Os critérios ligam uma prestação a um componente e a uma
pontuação mínima. As prestações e as suas exigências são factos, por isso o
mesmo conjunto de regras pode avaliar outra prestação assim que lhe
acrescentar critérios. Os dossiês, as pontuações e os limiares são inventados
para a demonstração.

| Componente | Lugar de estacionamento reservado | Cartão Europeu de Deficiência |
| --- | ---: | ---: |
| Distância de marcha | 3 | |
| Deslocação autónoma | 2 | 2 |
| Uso de transportes | | 2 |

Um dossiê fica incompleto logo que falte uma pontuação exigida. Num dossiê
completo, basta uma pontuação abaixo do limiar para o parecer
`não elegível`. Se todas as pontuações exigidas atingirem o limiar, o parecer
é `elegível`.

## O que o eyemind conclui

```text
% consulta pontuações no cenário dossier-Milan
dossier-Milan tem para distância de marcha uma pontuação de 4.
dossier-Milan tem para deslocação autónoma uma pontuação de 3.

% consulta avaliação no cenário dossier-Milan
dossier-Milan recebe para Cartão Europeu de Deficiência o parecer incompleto.
dossier-Milan recebe para lugar de estacionamento reservado o parecer elegível.

% consulta pontuações-em-falta no cenário dossier-Milan
dossier-Milan carece para Cartão Europeu de Deficiência da pontuação para uso de transportes.
```

## O que a prova estabelece

O relatório indica **checked**. A prova justifica as pontuações, os pareceres
e os dados em falta que decorrem dos critérios de demonstração e dos cenários
fornecidos.

## Experimente

```sh
node bin/eyemind.js examples/mobility-dossiers-pt.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-pt-le.jsonld examples/mobility-dossiers-pt.le
```
