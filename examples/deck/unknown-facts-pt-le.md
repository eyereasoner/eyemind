# Factos desconhecidos em Português Lógico

*Uma casa em branco e uma ausência confirmada têm cada uma o seu significado.*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## A pergunta

O registo piloto confirma que não há decisão. A renda do requerente e
a renda do parceiro ainda são desconhecidas. Que resultados podemos já
calcular?

## Resposta intuitiva

Dois. «Falso e algo desconhecido» é falso, seja o que for o desconhecido. «Verdadeiro ou algo desconhecido» é
verdadeiro. Os outros dez têm de esperar por uma renda, e cada um diz qual. A decisão que falta não é uma lacuna: o
registo confirma que não existe, e isso sabemos.

## Contexto histórico

Jan Łukasiewicz publicou em 1920 a primeira lógica trivalente explícita. Em
1938, Stephen Kleene usou um terceiro valor para o que nenhum algoritmo pode
decidir como verdadeiro ou falso. Na sua lógica forte, verdadeiro OU
desconhecido é verdadeiro, e falso E desconhecido é falso. O SQL usa parte
dessa lógica nas comparações com NULL. Este exemplo decide uma conjunção e
uma disjunção da mesma forma quando a renda é desconhecida.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## O que dizemos ao eyemind

Um campo pode conter um valor ou estar registado expressamente como
ausente. Um campo sem nenhum dos dois registos é desconhecido. O teste
da renda compara a renda com 500. Quatro combinações usam ainda uma
comparação do nome conhecido do processo consigo mesmo ou a sua negação.
Numa conjunção decide um valor direito falso, numa disjunção decide um
valor direito verdadeiro.

## O que o eyemind conclui

O processo aberto tem dois resultados lógicos definitivos. A conjunção
com falso dá falso e a disjunção com verdadeiro dá verdadeiro. Os outros
dez resultados indicam os dados em falta. A comparação com a renda do
parceiro indica os dois campos de renda. No segundo processo as duas
rendas são 650, pelo que o aumento dá 750 e a comparação das duas rendas
é verdadeira.

```text
% consulta estado-registo no cenário campos-abertos
processo-aberto tem para decisão o estado de registo ausente.
processo-aberto tem para código-parceiro o estado de registo conhecido.
processo-aberto tem para renda o estado de registo desconhecido.
processo-aberto tem para renda-parceiro o estado de registo desconhecido.

% consulta valores no cenário campos-abertos
processo-aberto obtém para alta-e-falsa o valor falso.
processo-aberto obtém para alta-ou-verdadeira o valor verdadeiro.

% consulta valores no cenário campos-preenchidos
processo-preenchido obtém para renda-alta o valor verdadeiro.
processo-preenchido obtém para renda-aumentada o valor 750.
```

## O que a prova estabelece

O relatório de verificação termina com `verdict('checked')`. O verificador confirma que campos o
processo contém e que cálculos dependem deles. O valor decisivo da
conjunção e da disjunção está na prova, mesmo enquanto a renda continua
em aberto.

## Experimente

```sh
node bin/eyemind.js examples/unknown-facts-pt.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-pt-le.jsonld examples/unknown-facts-pt.le
```

Dê ao processo aberto um montante de renda. Seguem-se então, entre
outros, a classe da renda e o aumento. Para a comparação com o parceiro
continua a ser precisa a renda do parceiro.
