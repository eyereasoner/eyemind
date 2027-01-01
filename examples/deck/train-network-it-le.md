# Una rete ferroviaria con cicli

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=train-network-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## La domanda

Quali città si raggiungono in treno da Amsterdam? Si può tornare al punto di partenza?

## Risposta intuitiva

Bruxelles, Parigi e Lione, e sì, si può anche tornare ad Amsterdam. Seguite i treni e spuntate ogni città in cui
arrivate. Quando nessun treno porta in una città nuova, avete finito. Londra non ha la spunta, quindi lì non si
arriva.

## Contesto storico

La prima ferrovia dei Paesi Bassi aprì nel 1839 sul breve tratto tra
Amsterdam e Haarlem. Nel 1847 arrivava all’Aia e a Rotterdam. Da allora un
viaggiatore può chiedere quali città raggiunge una catena di treni. In
matematica è la chiusura transitiva dei collegamenti diretti, e qui la
calcolano le regole.
[Rail transport in the Netherlands](https://en.wikipedia.org/wiki/Rail_transport_in_the_Netherlands) · [Transitive closure](https://en.wikipedia.org/wiki/Transitive_closure)

## Che cosa diciamo a eyemind

I treni viaggiano in entrambi i sensi tra Amsterdam e Bruxelles e tra Bruxelles e Parigi. C’è anche un treno da Parigi a Lione e uno da Londra a Parigi.

## Che cosa conclude eyemind

```text
Amsterdam raggiunge Bruxelles.
Amsterdam raggiunge Amsterdam.
Amsterdam raggiunge Parigi.
Amsterdam raggiunge Lione.
Londra è irraggiungibile da Amsterdam.
```

## Che cosa stabilisce la prova

Il verdetto **checked** verifica la chiusura delle tratte, compreso il ritorno ad Amsterdam. Solo Londra resta irraggiungibile.

## Provalo

```sh
node bin/eyemind.js examples/train-network-it.le
node bin/eyemind.js --check-proof examples/proof/train-network-it-le.jsonld examples/train-network-it.le
```
