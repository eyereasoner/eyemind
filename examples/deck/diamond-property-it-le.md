# Proprietà del diamante

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## La domanda

Quali grafi soddisfano la proprietà del diamante dopo avere aggiunto i cappi riflessivi?

## Risposta intuitiva

La biforcazione unita e l’arco isolato, ma non la biforcazione aperta. Due amici si separano a un incrocio. Possono
ritrovarsi dopo un altro passo ciascuno? Con un cappio si può anche restare fermi. Aiuta quando c’era una sola strada,
perché chi è già lì può aspettare. Non aiuta quando due strade si allontanano.

## Contesto storico

Bezem formalizzò in Isabelle la conservazione della proprietà del diamante nella chiusura riflessiva. Qui verifichiamo tre grafi finiti concreti. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Che cosa diciamo a eyemind

Due passi dallo stesso nodo devono poter confluire in un nodo comune con un altro passo su ogni ramo. La chiusura aggiunge un cappio a ogni nodo.

## Che cosa conclude eyemind

```text
originale riceve il verdetto di diamante verificata.
chiusura riflessiva riceve il verdetto di diamante verificata.
sinistra e destra confluiscono in punta nella relazione chiusura riflessiva.
chiusura riflessiva riceve il verdetto di diamante verificata.
originale riceve il verdetto di diamante violata.
originale riceve il verdetto di diamante violata.
chiusura riflessiva riceve il verdetto di diamante violata.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che la chiusura ripara un arco isolato, conserva la biforcazione unita e lascia aperta quella senza confluenza.

## Provalo

```sh
node bin/eyemind.js examples/diamond-property-it.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-it-le.jsonld examples/diamond-property-it.le
```
