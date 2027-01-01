# Perguntas de competência de uma ontologia

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/ontology-questions-pt.le) · [Dados](https://github.com/eyereasoner/eyemind/blob/main/examples/data/ontology-questions-pt.ttl) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/ontology-questions-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/ontology-questions-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/ontology-questions-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=ontology-questions-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le)

## A pergunta

Que perguntas pode responder o catálogo de investigação?

## Resposta intuitiva

São seis, por exemplo: o que distingue uma replicação de um estudo? Uma ontologia diz que tipos de coisas há e como
estão ligados. De cada uma dessas frases pode fazer-se uma pergunta. Se não se sabe responder, falta alguma coisa ou
alguma coisa não está clara. Um bom professor faz o mesmo com uma lição.

## Contexto histórico

Grüninger e Fox usaram perguntas de competência para indicar o que uma ontologia deve permitir perguntar. Aqui as declarações RDF fornecem exemplos dessas perguntas. [Michael Grüninger & Mark S. Fox (1995)](https://eil.mie.utoronto.ca/wp-content/uploads/enterprise-modelling/papers/gruninger-ijcai95.pdf)

## O que dizemos ao eyemind

Classes, subclasses, domínios, alcances e propriedades inversas preenchem os campos das perguntas.

## O que o eyemind conclui

```text
a ontologia sugere a pergunta [instâncias de, ex:Study] com forma de resposta indivíduos.
a ontologia sugere a pergunta [instâncias de, ex:Replication] com forma de resposta indivíduos.
a ontologia sugere a pergunta [instâncias de, ex:Dataset] com forma de resposta indivíduos.
a ontologia sugere a pergunta [distinguir, ex:Replication, ex:Study] com forma de resposta definição.
a ontologia sugere a pergunta [pares ligados, ex:Study, ex:uses, ex:Dataset] com forma de resposta pares.
a ontologia sugere a pergunta [ligações inversas, ex:uses, ex:usedBy] com forma de resposta pares correspondentes.
```

## O que a prova estabelece

O veredicto **checked** confirma seis perguntas com as respetivas formas de resposta.

## Experimente

```sh
node bin/eyemind.js examples/ontology-questions-pt.le examples/data/ontology-questions-pt.ttl
node bin/eyemind.js --check-proof examples/proof/ontology-questions-pt-le.jsonld examples/ontology-questions-pt.le examples/data/ontology-questions-pt.ttl
```
