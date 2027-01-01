# Integrazione sperimentale del reddito

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## La domanda

Quanto si riceve sotto la soglia di reddito? Che cosa succede esattamente sulla soglia?

## Risposta intuitiva

Si riceve ciò che manca fino alla soglia, qui 12345,68 centesimi di euro, e proprio sulla soglia niente. È come
riempire un bicchiere fino a una riga: si versa ciò che manca. Se il bicchiere è già pieno fino alla riga, non c’è
niente da versare, e la domanda è respinta. eyemind conta in centesimi di centesimo, così arrotondando non si perde
niente.

## Contesto storico

La legge neerlandese sulla partecipazione del 2015 prevede un’integrazione del reddito fino al minimo sociale. Il programma fittizio illustra il calcolo con una soglia fissa. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Che cosa diciamo a eyemind

La soglia è di 200000 centesimi di euro. Reddito e integrazione sono espressi in centesimi di centesimo per permettere una sottrazione esatta.

## Che cosa conclude eyemind

```text
domanda di prova riceve l’esito accolta.
caso alla soglia riceve l’esito respinta.
domanda di prova riceve un’integrazione di 1234568 centesimi di un centesimo di euro.
caso alla soglia riceve un’integrazione di 0 centesimi di un centesimo di euro.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma 12345,68 centesimi per la domanda di prova e un’integrazione nulla alla soglia.

## Provalo

```sh
node bin/eyemind.js examples/pilot-allowance-it.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-it-le.jsonld examples/pilot-allowance-it.le
```
