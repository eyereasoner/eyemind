# Evidência de investigação em evolução

[Programa](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-pt.le) · [Respostas](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-pt.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-pt-le.jsonld) · [Relatório de verificação](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-pt-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-pt-le)

[Todas as versões linguísticas](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## A pergunta

Uma equipa de investigação fictícia pergunta se os telhados refletores baixam as temperaturas interiores máximas. Um piloto regista arrefecimento, uma replicação um efeito incerto, e uma correção da replicação regista afinal arrefecimento. Como muda a avaliação, e que relatórios apoiam cada revisão?

## Resposta intuitiva

Passa de «apoio preliminar» a «resultados mistos», e depois a «apoio repetido». Um juízo pertence a uma data. Em março
nada se podia saber da correção de abril. Por isso cada avaliação olha só para o que havia então. A correção toma o
lugar do relatório antigo, mas não o apaga. Ainda se vê por que razão se duvidava em março.

## Contexto histórico

A expressão crise de replicação surgiu no início da década de 2010, quando os investigadores perceberam que muitos resultados publicados não se mantinham quando repetidos. Em 2015, o Reproducibility Project: Psychology, coordenado por Brian Nosek, repetiu 100 estudos; dos 97 estudos originais com efeitos significativos, 36% foram replicados com êxito. O exemplo raciocina da mesma forma sobre um estudo fictício. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## O que dizemos ao eyemind

Cada relatório é um facto datado. Uma revisão usa, para cada estudo, o último relatório publicado até à sua data, escolhido com negação. A política de revisão conta os estudos com arrefecimento e com efeito incerto.

## O que o eyemind conclui

```text
à data de 2026-01-31 a hipótese tem a avaliação sem-resultados.
à data de 2026-02-10 a hipótese tem a avaliação apoio-preliminar.
à data de 2026-03-10 a hipótese tem a avaliação resultados-mistos.
à data de 2026-04-10 a hipótese tem a avaliação apoio-replicado.
relatório-piloto fornece arrefecimento para piloto-telhado à data de 2026-02-10.
relatório-piloto fornece arrefecimento para piloto-telhado à data de 2026-03-10.
relatório-de-replicação fornece efeito-incerto para replicação-telhado à data de 2026-03-10.
relatório-piloto fornece arrefecimento para piloto-telhado à data de 2026-04-10.
relatório-corrigido fornece arrefecimento para replicação-telhado à data de 2026-04-10.
```

## O que a prova estabelece

O veredicto **checked** confirma que cada revisão escolheu os relatórios certos do registo de publicações e lhes aplicou a política de revisão.

## Experimente

```sh
node bin/eyemind.js examples/research-evidence-pt.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-pt-le.jsonld examples/research-evidence-pt.le
```

Mude a correção para `2026-04-11`: a revisão de 10 de abril mantém resultados-mistos, e a saída assinala as diferenças.
