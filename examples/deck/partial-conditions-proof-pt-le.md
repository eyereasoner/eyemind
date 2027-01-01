# Condições parciais com prova em Português Lógico

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## A pergunta

Para um cartão de desconto fictício é preciso ter mais de 65 anos a 1 de
julho de 2026 e ter ganho menos de 20.000 € em 2025. É possível demonstrá-lo
mantendo a privacidade?

## Resposta intuitiva

Sim. Há duas maneiras de demonstrar uma coisa: pôr os dados na mesa, ou trazer uma confirmação de alguém que os viu.
Ada mostra uma data de nascimento e um rendimento. Bo mostra só dois papéis: «mais de 65» e «abaixo do limite». Os
dois pedidos cumprem, e de Bo não sabemos mais nada. Claro que os papéis têm de ser para Bo e para estas condições.

## Contexto histórico

Em 1982, Andrew Yao perguntou como podem dois milionários descobrir qual
deles é mais rico sem revelar quanto possuem. Desse enigma nasceu a
investigação sobre o cálculo com números que permanecem secretos. A pergunta
de Bo tem a mesma forma. Um rendimento oculto está abaixo de um limite, e
uma data de nascimento oculta é anterior a certo dia?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## O que dizemos ao eyemind

A Ada dá ao eyemind a sua data de nascimento e o seu rendimento. O Bo entrega
duas provas a um verificador. Do Bo, o eyemind recebe apenas as duas
confirmações. A demonstração usa para isso factos de teste fictícios.

Cada condição tem um nome. A mesma regra do cartão pergunta, para a Ada e para
o Bo, se ambas as condições estão demonstradas. Para cada condição, o
fundamento pode ser um cálculo ou uma confirmação.

## O que o eyemind conclui

A Ada e o Bo cumprem ambos as condições. As respostas indicam os dados usados
para a Ada e as duas confirmações para o Bo.

```text
pedido-Ada de Ada demonstra mais-de-65 através de data-de-nascimento.
pedido-Ada de Ada demonstra rendimento-abaixo-do-limite através de dado-de-rendimento.
pedido-Bo de Bo demonstra mais-de-65 através de confirmação-de-prova.
pedido-Bo de Bo demonstra rendimento-abaixo-do-limite através de confirmação-de-prova.
pedido-Ada de Ada cumpre as condições do cartão de desconto.
pedido-Bo de Bo cumpre as condições do cartão de desconto.
```

## O que a prova estabelece

O relatório dá `verdict('checked')`. O eyemind verifica os cálculos para a
Ada, e que as confirmações para o Bo correspondem ao seu pedido e aos dois
testes. A verificação criptográfica cabe ao verificador externo.

## Experimente

```sh
node bin/eyemind.js examples/partial-conditions-proof-pt.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-pt-le.jsonld examples/partial-conditions-proof-pt.le
```

Retire a confirmação de rendimento do Bo. Então só a Ada continua a cumprir
as condições.
