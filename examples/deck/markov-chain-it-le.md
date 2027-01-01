# Passi di una catena di Markov

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/markov-chain-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/markov-chain-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/markov-chain-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/markov-chain-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=markov-chain-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le)

## La domanda

Come cambia la distribuzione in tre passi? Che cosa accade se una riga totalizza solo il 99 per cento?

## Risposta intuitiva

Alfa passa dal 60 a circa il 47 per cento, beta dal 30 al 35 e gamma dal 10 al 17. Pensate a tre serbatoi d’acqua
uniti da tubi. A ogni passo una parte fissa di ogni serbatoio scorre negli altri. In tutto resta il 100 per cento. Se
una riga fa solo 99, da qualche parte c’è una perdita. Il piano non è giusto, ed eyemind non calcola oltre.

## Contesto storico

Nel 1913 Markov studiò la dipendenza tra lettere consecutive nell’Eugenio Onegin. In questa catena le probabilità del passo successivo dipendono dallo stato corrente. [Andrei Markov (1913)](https://doi.org/10.1017/s0269889706001074)

## Che cosa diciamo a eyemind

Si parte da pesi 60, 30 e 10 su 100. A ogni passo si moltiplicano i pesi per la matrice. Una riga valida ha pesi non negativi che sommano a 100.

## Che cosa conclude eyemind

```text
alpha ha la riga valida [80, 15, 5].
beta ha la riga valida [10, 70, 20].
gamma ha la riga valida [25, 25, 50].
al passo 0 i pesi sono [60, 30, 10] su 100.
al passo 1 i pesi sono [5350, 3250, 1400] su 10000.
al passo 2 i pesi sono [495500, 342750, 161750] su 1000000.
al passo 3 i pesi sono [47111250, 35468750, 17420000] su 100000000.
alpha ha la riga valida [80, 15, 5].
gamma ha la riga valida [25, 25, 50].
al passo 0 i pesi sono [60, 30, 10] su 100.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma i tre aggiornamenti con la matrice valida. Con una riga incompleta si ottiene solo la distribuzione iniziale.

## Provalo

```sh
node bin/eyemind.js examples/markov-chain-it.le
node bin/eyemind.js --check-proof examples/proof/markov-chain-it-le.jsonld examples/markov-chain-it.le
```
