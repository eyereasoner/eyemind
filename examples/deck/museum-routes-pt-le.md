# Percursos no museu

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## A pergunta

O passe diário de Alex garante acesso à exposição por todos os percursos?

## Resposta intuitiva

Sim, enquanto todas as portas estiverem abertas. Raciocine para trás a partir da exposição. De cada uma das três salas
do fim pode-se entrar. O pátio e a galeria só levam a essas salas, por isso também servem. Então serve também a
entrada, vire-se para onde se virar. Feche uma porta e já não é certo: talvez se chegue, mas não está prometido.

## Contexto histórico

Gentzen formalizou a prova por casos. Neste exemplo há acesso garantido quando cada ramo do percurso dá acesso à exposição. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## O que dizemos ao eyemind

O pátio e a galeria levam ambos à sala oeste. O pátio também leva à sala leste e a galeria ao átrio.

## O que o eyemind conclui

```text
entrada leva a pátio ou a galeria.
pátio leva a sala leste ou a sala oeste.
galeria leva a sala oeste ou a átrio.
alex tem acesso garantido à exposição.
entrada leva a pátio ou a galeria.
pátio leva a sala leste ou a sala oeste.
galeria leva a sala oeste ou a átrio.
```

## O que a prova estabelece

O veredicto **checked** confirma o acesso quando as três salas têm portas abertas. Com a porta do átrio fechada, a garantia desaparece.

## Experimente

```sh
node bin/eyemind.js examples/museum-routes-pt.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-pt-le.jsonld examples/museum-routes-pt.le
```
