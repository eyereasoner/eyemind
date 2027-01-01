# Il Maggiolino con alternative annidate

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle12-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle12-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle12-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle12-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beetle12-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)

## La domanda

Il Maggiolino è bello quando il ramo verde si divide più volte?

## Risposta intuitiva

Sì. Immaginate un sentiero che si biforca di continuo. Il blu porta subito a «bello». Il lato verde si divide tre
volte e finisce in otto posti, e tutti si chiamano «bello». Ovunque giriate, arrivate lì. Non occorre quindi conoscere
la strada per conoscere la fine.

## Contesto storico

Gentzen descrisse come ricavare una conclusione da una disgiunzione provandola in ciascun caso. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Che cosa diciamo a eyemind

Verde si divide in simpatico e carino, ciascuno con quattro rami terminali. Blu e gli otto rami terminali implicano la bellezza. `o` in una conclusione dice che vale almeno una delle due, e `è certo che` chiede che cosa vale in ogni caso.

## Che cosa conclude eyemind

```text
% interrogazione bello
è certo che il Maggiolino è bello.

% interrogazione caso aperto
resta aperto se il Maggiolino è simpatico, come in [non è mai il caso che il Maggiolino è simpatico, il Maggiolino è bello, il Maggiolino è carino, il Maggiolino è carino1, il Maggiolino è carino11, il Maggiolino è carino21, il Maggiolino è verde].
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che ogni ramo, compreso blu, porta alla conclusione.

## Provalo

```sh
node bin/eyemind.js examples/beetle12-it.le
node bin/eyemind.js --check-proof examples/proof/beetle12-it-le.jsonld examples/beetle12-it.le
```
