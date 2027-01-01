# Rapporti citati

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-it.le) · [Dati](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-it.n3) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## La domanda

Quale rapporto attribuisce a Milan un punteggio di camminata pari a 4? Quale punteggio è stato registrato?

## Risposta intuitiva

Il rapporto originale indica 4, e il punteggio registrato è 6. Un rapporto è una frase tra virgolette. Si può leggere
che cosa dice senza crederci. Guardate quindi dentro la citazione per sapere chi afferma che cosa, e fuori per sapere
che cosa è stato registrato.

## Contesto storico

Le virgolette doppie cominciarono nel margine. Nei manoscritti del XV secolo
un segno accompagnava all’esterno ogni riga di un passo importante, che non
sempre era una citazione. Più tardi i segni passarono a dire: queste sono
parole di qualcun altro. I rapporti qui hanno bisogno di questa distinzione.
Un rapporto può affermare un punteggio di 4 mentre la misura dice altro.
[Quotation mark](https://en.wikipedia.org/wiki/Quotation_mark) · [Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Che cosa diciamo a eyemind

La regola cerca il punteggio nel grafo citato. La misurazione registrata è fuori dalla citazione.

## Che cosa conclude eyemind

```text
ex:original indica il punteggio di camminata 4 per ex:milan.
ex:milan ha come punteggio di camminata registrato 6.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma il 4 nel rapporto iniziale e il 6 nei dati esterni alla citazione.

## Provalo

```sh
node bin/eyemind.js examples/quoted-report-it.le examples/data/quoted-report-it.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-it-le.jsonld examples/quoted-report-it.le examples/data/quoted-report-it.n3
```
