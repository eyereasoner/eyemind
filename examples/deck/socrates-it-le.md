# Socrate è mortale

[programma](https://github.com/eyereasoner/eyemind/blob/main/examples/socrates-it.le) · [risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/socrates-it.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/socrates-it-le.jsonld) · [rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/socrates-it-le.jsonld) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=socrates-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le)

## La domanda

Socrate è un essere umano, e la classe degli umani è una sottoclasse dei mortali. A quali classi appartiene Socrate? Le versioni in Logic Script, Notation3 e SPARQL RL pongono la stessa domanda con la stessa struttura: una regola generale segue la gerarchia delle classi.

## Risposta intuitiva

Agli umani, come è scritto, e anche ai mortali. Pensate a una scatola dentro una scatola più grande: ciò che è nella
piccola è anche nella grande. Socrate è nella scatola degli umani, e quella è nella scatola dei mortali. Una sola
frase lo dice per qualunque cosa e per due scatole qualunque.

## Contesto storico

Aristotele sistematizzò lo studio dei sillogismi. L’esempio di Socrate applica una regola generale a una persona. [Aristotele](https://plato.stanford.edu/entries/aristotle-logic/)

## Che cosa diciamo a eyemind

I modelli `*una cosa* è un tipo di *una classe*` e `*una classe* è una sottoclasse di *una classe*` danno le due forme di frase. La regola dice che una cosa X è un tipo di una classe B se X è un tipo di una classe A e A è una sottoclasse di B; gli id X, A e B nominano le variabili. I fatti dicono che Socrate è un tipo di Umano e che Umano è una sottoclasse di Mortale.

## Che cosa conclude eyemind

La regola segue la gerarchia: Socrate è un tipo di Umano, e quindi anche di Mortale.

```text
% interrogazione mortali
Socrate è un tipo di Mortale.
Socrate è un tipo di Umano.
```

## Che cosa stabilisce la prova

La prova applica la regola ai due fatti, come nella versione in Logic Script. La verifica conferma le risposte nel programma con il verdetto **checked**.

## Provalo

Esegui il programma e verifica la prova salvata.

```sh
node bin/eyemind.js examples/socrates-it.le
node bin/eyemind.js --check-proof examples/proof/socrates-it-le.jsonld examples/socrates-it.le
```
