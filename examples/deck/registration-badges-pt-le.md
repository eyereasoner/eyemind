# Crachás de visitantes

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## A pergunta

Que crachá recebe cada visitante registado? Quem tem o crachá de Bob?

## Resposta intuitiva

Alice recebe o crachá de Alice, e Bob o de Bob. O crachá é feito a partir do nome, como a etiqueta que se usa num
congresso. Lê-se nele, pois, de quem é, e dois visitantes nunca recebem o mesmo. O de Bob tem-no Bob e mais ninguém.

## Contexto histórico

O lógico norueguês Thoralf Skolem publicou em 1920 uma demonstração
influente sobre a lógica de primeira ordem. O seu nome perdura na
skolemização: em vez de «existe um cartão», escreve-se um nome construído a
partir do valor de que esse cartão depende. Aqui é o nome do visitante. Cada
visitante recebe assim o seu próprio cartão.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## O que dizemos ao eyemind

Alice e Bob estão registados. A regra atribui a cada um um crachá formado pela etiqueta badge e pelo respetivo nome.

## O que o eyemind conclui

```text
Alice tem o crachá [badge, Alice].
Bob tem o crachá [badge, Bob].
Bob tem o crachá [badge, Bob].
```

## O que a prova estabelece

O veredicto **checked** confirma os dois crachás e associa Bob ao seu. Alice não tem um crachá azul.

## Experimente

```sh
node bin/eyemind.js examples/registration-badges-pt.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-pt-le.jsonld examples/registration-badges-pt.le
```
