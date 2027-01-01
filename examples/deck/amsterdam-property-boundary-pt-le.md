# Estrema de terreno em Amesterdão em Português Lógico

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## A pergunta

Um processo diz respeito a uma árvore na zona postal 1012. Um segundo processo fica em 1019. Que distância mínima à estrema dá o modelo, e que dados são necessários para as questões seguintes?

## Resposta intuitiva

Um metro para a árvore em 1012 e dois metros para a de 1019. A lei diz dois metros, a não ser que uma regra local diga
outra coisa. A regra local deste exemplo só vale em 1012. Pergunte, pois, primeiro se a regra especial se aplica, e se
não, volte à geral. Para as outras perguntas ainda falta algo, e cada processo diz qual é a primeira coisa.

## Contexto histórico

Os Países Baixos tiveram o seu próprio Código Civil em 1838, com forte
influência francesa. O atual Livro 5, sobre os direitos reais, está em vigor
desde 1 de janeiro de 1992. O artigo 42 mantém as árvores a dois metros do
limite e deixa que uma regra local reduza essa distância. Por isso, o
processo de uma árvore de Amesterdão começa pela morada. As zonas postais e
a regra de Amesterdão do exemplo são fictícias.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Livro 5, artigo 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## O que dizemos ao eyemind

A regra fictícia vigora desde 1 de janeiro de 2024 para árvores no município de Amesterdão com código postal de 1011 até 1018, inclusive. Onde essa regra vigora, é ela que dá a distância; caso contrário, o eyemind usa a distância nacional. As questões seguintes pedem o consentimento, a altura em relação ao muro divisório e a data da interpelação.

## O que o eyemind conclui

Em 1012 a regra fictícia dá **100 centímetros**. Em 1019 o artigo 42 dá **200 centímetros**. Para as restantes avaliações, o eyemind indica em cada processo o primeiro dado em falta.

```text
árvore-centro recebe uma distância mínima de 100 centímetros com base em fictieve APV 2.75.
árvore-exterior recebe uma distância mínima de 200 centímetros com base em BW 5:42 lid 2.
árvore-centro tem em falta para licitude o dado consentimento-vizinho.
```

## O que a prova estabelece

O veredicto **checked** confirma que a regra fictícia se aplica ao município, à data de referência e ao código postal do primeiro processo, e que o segundo processo fica fora da sua zona postal. Os dados em falta decorrem dos factos indicados para cada processo.

## Experimente

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-pt.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-pt-le.jsonld examples/amsterdam-property-boundary-pt.le
```

Altere o código postal de `árvore-exterior` de 1019 para 1018. A distância local de um metro passa então a valer para os dois processos.
