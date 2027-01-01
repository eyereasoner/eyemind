# Pedidos de acesso num fluxo Jelly

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-pt.le) · [Dados](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-pt.ttl) · [Dados](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-pt.jelly) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-pt.le) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## A pergunta

Que pedidos dão acesso ao departamento solicitado?

## Resposta intuitiva

O primeiro e o terceiro. Cada pedido é visto por si. Esta pessoa tem pelo menos o nível que esta porta exige? Se não,
a porta continua fechada. O que uma porta exige está numa lista na parede, e a lista fica lá para todos os pedidos.

## Contexto histórico

Em 14 de agosto de 1973, Charles A. Walton obteve uma patente
norte-americana para um sistema em que um detetor reconhece um objeto
próximo sem lhe tocar. A patente refere fechaduras e chaves entre as
utilizações. Um leitor de cartões junto a uma porta é um detetor desse tipo.
Diz apenas quem está ali. Se a porta se abre, decidem-no as regras.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## O que dizemos ao eyemind

Um pedido é autorizado quando o nível do cartão atinge o mínimo do departamento. Os requisitos dos departamentos aplicam-se a cada mensagem.

## O que o eyemind conclui

Os pedidos de Alice e Dave são autorizados. Os de Bob e Erin são recusados.

```text
ex:request1 é autorizado.
ex:request2 é recusado.
ex:request3 é autorizado.
ex:request4 é recusado.
```

## Experimente

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-pt.le examples/data/badge-requests-pt.ttl examples/data/badge-requests-pt.jelly
```
