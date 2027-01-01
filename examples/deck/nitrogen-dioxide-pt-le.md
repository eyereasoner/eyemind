# Dióxido de azoto hora a hora em Português Lógico

*Que horas ficaram acima do valor-limite horário, e porque falta uma medição?*

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-pt.le) · [Dados Turtle](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-pt.ttl) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## A pergunta

Três estações de medição fictícias medem o dióxido de azoto a cada hora, das
7 às 11 horas. Cada estação guarda os seus valores horários como um único
literal RDF: um mapa SPARQL CDT de hora para valor, com `null` para uma
hora sem medição. Que horas ficam acima do valor-limite horário de
200 µg/m³, quantas vezes isso acontece por estação, qual é o valor horário
mais alto, e uma medição em falta coincide com a manutenção?

## Resposta intuitiva

Stationsplein e Havenkade passam o limite duas vezes cada uma, e Parkweg nunca. O valor mais alto é 231, em
Stationsplein. Percorra as horas e compare cada valor com 200. Uma casa vazia não é um zero. Quer dizer que não
sabemos. Por isso, em cada falha pergunta-se porquê: em Stationsplein havia manutenção, e de Parkweg ninguém sabe.

## Contexto histórico

A Diretiva 2008/50/CE fixa para o dióxido de azoto um valor-limite horário
de 200 µg/m³, que não pode ser excedido mais de 18 vezes por ano civil. O
exemplo conta apenas as excedências de uma manhã.
[Diretiva 2008/50/CE](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig e Gregory Todd Williams propuseram os SPARQL CDTs: listas e
mapas como literais RDF com os tipos de dados `cdt:List` e `cdt:Map`, com
funções, a agregação FOLD e o operador UNFOLD em SPARQL. Uma série de
medições fica assim um único valor no grafo.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## O que dizemos ao eyemind

Os dados Turtle dão a cada estação um mapa e uma lista:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

O Português Lógico lê uma `cdt:List` como lista e um `cdt:Map` como lista
de pares `[chave, valor]`. `null` torna-se o nome `null`. As regras usam
por isso condições de lista comuns:

```text
uma estação S mede na hora um horário T uma concentração de um valor W µg por m3
    se S tem os valores horários uma tabela M
    e [T, W] está em M
    e W é diferente de null.
```

Uma hora com `[T, null]` na tabela não tem medição. Está nas horas de
manutenção, ou o motivo é desconhecido.

## O que o eyemind conclui

```text
% consulta excedências
ex:stationsplein excede na hora 8 o valor limite horário em 5 µg por m3.
ex:stationsplein excede na hora 9 o valor limite horário em 31 µg por m3.
ex:havenkade excede na hora 9 o valor limite horário em 14 µg por m3.
ex:havenkade excede na hora 10 o valor limite horário em 2 µg por m3.

% consulta contagens
ex:stationsplein excede o valor limite horário 2 vezes.
ex:parkweg excede o valor limite horário 0 vezes.
ex:havenkade excede o valor limite horário 2 vezes.

% consulta máximos
ex:stationsplein mede no máximo 231 µg por m3.
ex:parkweg mede no máximo 81 µg por m3.
ex:havenkade mede no máximo 214 µg por m3.

% consulta faltas
ex:stationsplein não tem medição na hora 10 com o motivo manutenção.
ex:parkweg não tem medição na hora 9 com o motivo desconhecido.
```

```js
struct('le:answer', 'contagens', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'faltas', iri('https://example.org/lucht/parkweg'), 9, 'desconhecido')
```

## O que a prova estabelece

O relatório dá `verdict('checked')`. Cada resposta assenta no mapa tal como
o eyemind o lê dos dados Turtle. A contagem e o máximo recolhem todas as
horas de tabelas completas.

## Experimente

```sh
node bin/eyemind.js examples/nitrogen-dioxide-pt.le examples/data/nitrogen-dioxide-pt.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-pt-le.jsonld examples/nitrogen-dioxide-pt.le examples/data/nitrogen-dioxide-pt.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-pt.le examples/data/nitrogen-dioxide-pt.ttl
```

Acrescente `9` às horas de manutenção de `ex:parkweg`. A medição em falta
da hora 9 fica então explicada pela manutenção.
