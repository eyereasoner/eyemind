# Retratação de uma compra online

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## A pergunta

Segundo a Diretiva da UE relativa aos direitos dos consumidores, quem compra à distância pode retratar-se no prazo de 14 dias sem indicar motivo. Uma loja online recebe sete retratações. Quando termina cada prazo, que retratações contam, que encomendas não têm direito de retratação, e o que deve a loja reembolsar e até quando?

## Resposta intuitiva

Três retratações contam, a do casaco chega dois dias tarde, e três encomendas não dão direito nenhum. Pense num
temporizador de 14 dias. Com as coisas, começa quando chegam. Com a máquina de café durou mais, porque a loja só falou
deste direito em abril. Um anel gravado, um creme aberto e uma reparação acabada não se podem voltar a vender. Aí o
temporizador nunca começa.

## Contexto histórico

A diretiva de 2011 reuniu num só instrumento as regras da venda à distância e fora do estabelecimento, revogando as Diretivas 97/7/CE e 85/577/CEE. O seu regime de retratação dá ao exemplo os prazos, exceções e obrigações de reembolso. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## O que dizemos ao eyemind

Cada regra é uma disposição: o início do prazo (artigo 9.º, n.º 2), o fim 14 dias de calendário depois (artigo 9.º, n.º 1), uma informação tardia (artigo 10.º, n.º 2), as exclusões (artigo 16.º), a validade (artigo 11.º, n.º 2) e o reembolso como soma de todos os montantes (artigo 13.º).

## O que o eyemind conclui

```text
o prazo de retratação de encomenda-auscultadores termina na data 2026-03-18.
o prazo de retratação de encomenda-casaco termina na data 2026-03-18.
o prazo de retratação de encomenda-curso-de-línguas termina na data 2026-03-16.
o prazo de retratação de encomenda-máquina-de-café termina na data 2026-04-24.
o direito de retratação de reparação-caldeira está excluído por artigo 16(a).
o direito de retratação de encomenda-anel-gravado está excluído por artigo 16(c).
o direito de retratação de encomenda-creme-facial está excluído por artigo 16(e).
a retratação de encomenda-auscultadores é válida.
a retratação de encomenda-máquina-de-café é válida.
a retratação de encomenda-curso-de-línguas é válida.
a retratação de encomenda-casaco é tardia.
o profissional deve reembolsar 125 por encomenda-auscultadores até 2026-03-29.
o profissional deve reembolsar 210 por encomenda-máquina-de-café até 2026-05-04.
o profissional deve reembolsar 300 por encomenda-curso-de-línguas até 2026-03-24.
o profissional pode reter o reembolso de encomenda-máquina-de-café.
```

## O que a prova estabelece

O veredicto **checked** confirma cada prazo, exclusão e reembolso a partir dos factos dados, e que não consta a devolução da máquina de café.

## Experimente

```sh
node bin/eyemind.js examples/consumer-withdrawal-pt.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-pt-le.jsonld examples/consumer-withdrawal-pt.le
```

Acrescente que os bens de `encomenda-máquina-de-café` foram devolvidos em `2026-04-25`: a loja deixa então de poder reter o reembolso.
