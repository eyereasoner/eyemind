# Resolução numa janela deslizante

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## A pergunta

Que mensagens entram ou saem da janela e quando se resolve o estado da porta?

## Contexto histórico

O processamento de fluxos usa janelas para guardar dados recentes. Neste exemplo a janela é limitada pelo número de mensagens. [Fonte histórica](https://en.wikipedia.org/wiki/Data_stream_management_system)

## O que dizemos ao eyemind

Cada janela conserva três mensagens. Conservam-se todos os estados de prioridade máxima. Um empate deixa o resultado indeterminado.

## O que o eyemind conclui

```text
a janela 5 marca a mensagem 5 como incluída.
a janela 6 marca a mensagem 6 como incluída.
a janela 5 marca a mensagem 2 como expirada.
a janela 6 marca a mensagem 3 como expirada.
a janela 4 tem leituras em conflito.
a janela 5 tem leituras em conflito.
a janela 5 tem veredicto fechada.
a janela 6 tem veredicto fechada.
a janela 4 tem veredicto indeterminado.
```

## O que a prova estabelece

O veredicto **checked** confirma o empate na janela 4, a porta fechada a partir da janela 5 e a expiração da leitura aberta na janela 6.

## Experimente

```sh
node bin/eyemind.js examples/sliding-window-repair-pt.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-pt-le.jsonld examples/sliding-window-repair-pt.le
```
