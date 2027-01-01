# Empréstimos de biblioteca em RDF

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-pt.le) · [Dados](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-pt.ttl) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## A pergunta

Que empréstimo está em atraso em 28 de novembro de 2026 e quem recebe um aviso?

## Resposta intuitiva

O empréstimo 1 está em atraso, e Ann recebe o aviso. Um empréstimo está em atraso quando a data passou e o livro não
voltou. O segundo livro voltou. O terceiro ainda tem tempo. Só no de Ann se verificam as duas coisas.

## Contexto histórico

Robert Kowalski desenvolveu Logical English para escrever regras legíveis. Aqui as regras usam registos de empréstimos em RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## O que dizemos ao eyemind

Os dados RDF dão o leitor, o prazo e, se existir, a data de devolução. Um empréstimo está em atraso depois do prazo enquanto não houver devolução registada.

## O que o eyemind conclui

```text
lib:loan1 está em atraso em 2026-11-28.
Ann recebe um aviso em 2026-11-28.
```

## O que a prova estabelece

O veredicto **checked** confirma que só lib:loan1 está em atraso e que Ann recebe o aviso.

## Experimente

```sh
node bin/eyemind.js examples/library-loans-pt.le examples/data/library-loans-pt.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-pt-le.jsonld examples/library-loans-pt.le examples/data/library-loans-pt.ttl
```
