# Prestiti di biblioteca in RDF

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-it.le) · [Dati](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-it.ttl) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## La domanda

Quale prestito è in ritardo il 28 novembre 2026 e chi riceve un promemoria?

## Risposta intuitiva

Il prestito 1 è in ritardo, e Ann riceve il promemoria. Un prestito è in ritardo quando la data è passata e il libro
non è tornato. Il secondo libro è tornato. Il terzo ha ancora tempo. Solo per quello di Ann valgono entrambe le cose.

## Contesto storico

Robert Kowalski ha sviluppato Logical English per scrivere regole leggibili. Qui le regole usano registri di prestiti in RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Che cosa diciamo a eyemind

I dati RDF indicano il lettore, la scadenza e l’eventuale data di restituzione. Il prestito è in ritardo dopo la scadenza finché non risulta restituito.

## Che cosa conclude eyemind

```text
lib:loan1 è in ritardo il 2026-11-28.
Ann riceve un promemoria il 2026-11-28.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che soltanto lib:loan1 è in ritardo e che Ann riceve un promemoria.

## Provalo

```sh
node bin/eyemind.js examples/library-loans-it.le examples/data/library-loans-it.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-it-le.jsonld examples/library-loans-it.le examples/data/library-loans-it.ttl
```
