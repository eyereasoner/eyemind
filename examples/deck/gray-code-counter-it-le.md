# Contatore in codice Gray

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/gray-code-counter-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/gray-code-counter-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/gray-code-counter-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/gray-code-counter-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=gray-code-counter-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le)

## La domanda

Quali stati percorre un contatore Gray a tre bit? Che cosa accade quando il segnale di clock vale zero?

## Risposta intuitiva

Passa per 001, 011, 010, 110, 111, 101, 100 e 000, e quando il clock vale zero resta dov’è. Pensate a tre interruttori
di cui se ne può muovere solo uno alla volta. Così non ce ne sono mai due a metà strada, e nessuno legge un numero
sbagliato. Quando il clock è zero, nessuno tocca gli interruttori.

## Contesto storico

Frank Gray descrisse un codice binario riflesso nel quale ogni passaggio allo stato successivo cambia un solo bit. Il circuito dell’esempio segue quello di William F. Clocksin. [Frank Gray, US 2632058](https://patents.google.com/patent/US2632058A/en)

## Che cosa diciamo a eyemind

Il segnale 1 aggiorna i tre bit tramite le equazioni delle porte. Il segnale 0 conserva lo stato. La regola percorre i segnali nell’ordine della lista.

## Che cosa conclude eyemind

```text
ciclo completo produce la sequenza [[0, 0, 1], [0, 1, 1], [0, 1, 0], [1, 1, 0], [1, 1, 1], [1, 0, 1], [1, 0, 0], [0, 0, 0], [0, 0, 1]].
clock intermittente produce la sequenza [[0, 0, 1], [0, 0, 1], [0, 1, 1], [0, 1, 1], [0, 1, 0]].
ciclo completo cambia un bit a ogni passo.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che il ciclo visita otto stati e cambia un bit a ogni passo. Con il clock intermittente, ogni zero ripete lo stato corrente.

## Provalo

```sh
node bin/eyemind.js examples/gray-code-counter-it.le
node bin/eyemind.js --check-proof examples/proof/gray-code-counter-it-le.jsonld examples/gray-code-counter-it.le
```
