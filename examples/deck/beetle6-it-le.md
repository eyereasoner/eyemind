# Il Maggiolino con alternative impossibili

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle6-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle6-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle6-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle6-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle6-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)

## La domanda

Quali proprietà ha il Maggiolino se un’automobile non può essere bella?

## Risposta intuitiva

È verde e simpatico, e non è carino. Cancellate le possibilità, come fa un detective. Qui le automobili non sono
belle. Il blu lo renderebbe bello, quindi non è blu, e allora è verde. Uno verde è simpatico o carino. Anche carino lo
renderebbe bello, quindi è simpatico.

## Contesto storico

Gentzen descrisse come ricavare una conclusione da una disgiunzione provandola in ciascun caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Che cosa diciamo a eyemind

Verde implica simpatico o carino. Blu e carino implicano bello, proprietà impossibile per un’automobile. `o` in una conclusione dice che vale almeno una delle due, e `è certo che` chiede che cosa vale in ogni caso.

## Che cosa conclude eyemind

```text
% interrogazione simpatico
è certo che il Maggiolino è simpatico.

% interrogazione verde
è certo che il Maggiolino è verde.

% interrogazione mai carino
è certo che non è mai il caso che il Maggiolino è carino.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che si escludono prima blu e poi carino. Restano verde e simpatico.

## Provalo

```sh
node bin/eyemind.js examples/beetle6-it.le
node bin/eyemind.js --check-proof examples/proof/beetle6-it-le.jsonld examples/beetle6-it.le
```
