# Richieste di accesso in un flusso Jelly

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-it.le) · [Dati](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-it.ttl) · [Dati](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-it.jelly) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-it.le) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## La domanda

Quali richieste danno accesso al reparto indicato?

## Risposta intuitiva

La prima e la terza. Ogni richiesta si guarda per sé. Questa persona ha almeno il livello che questa porta richiede?
Se no, la porta resta chiusa. Ciò che una porta richiede è scritto in un elenco sulla parete, e l’elenco resta lì per
ogni richiesta.

## Contesto storico

Il 14 agosto 1973 Charles A. Walton ottenne un brevetto statunitense per un
sistema in cui un rilevatore riconosce un oggetto vicino senza toccarlo. Il
brevetto cita serrature e chiavi tra gli usi. Un lettore di badge accanto a
una porta è un rilevatore di questo tipo. Dice soltanto chi è lì. Se la
porta si apre, lo decidono le regole.
[US 3752960](https://patents.google.com/patent/US3752960A/en) · [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Che cosa diciamo a eyemind

Una richiesta è autorizzata se il livello del tesserino raggiunge il minimo del reparto. I requisiti del reparto si applicano a ogni messaggio.

## Che cosa conclude eyemind

Le richieste di Alice e Dave sono autorizzate. Quelle di Bob ed Erin sono respinte.

```text
ex:request1 è autorizzata.
ex:request2 è respinta.
ex:request3 è autorizzata.
ex:request4 è respinta.
```

## Provalo

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-it.le examples/data/badge-requests-it.ttl examples/data/badge-requests-it.jelly
```
