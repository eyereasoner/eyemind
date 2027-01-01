# Algoritmo di Euclide

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=euclid-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## La domanda

Qual è il massimo comune divisore di 1071 e 462? Come si semplifica 84/126?

## Risposta intuitiva

Il divisore è 21, e 84/126 diventa 2/3. Immaginate un pavimento di 1071 per 462 da coprire con le piastrelle quadrate
più grandi possibili. Togliete quadrati di 462 finché resta una striscia, e fate lo stesso con la striscia. L’ultimo
quadrato che entra preciso è la vostra piastrella: 21. Dividete una frazione sopra e sotto per un numero così, e
diventa la più semplice possibile.

## Contesto storico

Nel libro VII degli Elementi, Euclide trova la massima misura comune con sottrazioni successive. Il resto della divisione permette di riunirle in una sola operazione. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Che cosa diciamo a eyemind

Quando B è positivo, la regola sostituisce A e B con B e il resto della divisione di A per B. Quando B è zero, il risultato è A.

## Che cosa conclude eyemind

```text
la coppia 1071 e 462 ha massimo comune divisore 21 e minimo comune multiplo 23562.
la coppia 35 e 64 ha massimo comune divisore 1 e minimo comune multiplo 2240.
la coppia 48 e 180 ha massimo comune divisore 12 e minimo comune multiplo 720.
35 e 64 sono coprimi.
84 su 126 si riduce a 2 su 3.
1071 su 462 si riduce a 51 su 22.
17 su 51 si riduce a 1 su 3.
10 su 7 si riduce a 10 su 7.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma divisori, multipli e frazioni ridotte. Il massimo comune divisore di 1071 e 462 è 21, e 84/126 si riduce a 2/3.

## Provalo

```sh
node bin/eyemind.js examples/euclid-it.le
node bin/eyemind.js --check-proof examples/proof/euclid-it-le.jsonld examples/euclid-it.le
```
