# Risoluzione in una finestra scorrevole

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## La domanda

Quali messaggi entrano nella finestra o ne escono? Quando si stabilisce lo stato della porta?

## Risposta intuitiva

Entrano i messaggi 5 e 6, escono il 2 e il 3, e dal 5 in poi la porta è chiusa. La finestra mostra tre messaggi.
Quando ne arriva uno, il più vecchio esce. Se si contraddicono, vince quello con la priorità più alta. Se sono alla
pari, come al 4, il sistema non tira a indovinare. Dice che non lo sa ancora.

## Contesto storico

Intorno al 2003 nacquero sistemi come Aurora, che rispondono a domande su
dati che continuano ad arrivare. Un flusso del genere non ha fine, perciò il
sistema ne guarda solo una parte alla volta. Una finestra scorrevole è una
di queste parti. Entra il messaggio più recente ed esce il più vecchio.
Questo controllo di una porta ricorda così gli ultimi tre messaggi.
[Data stream management system](https://en.wikipedia.org/wiki/Data_stream_management_system)

## Che cosa diciamo a eyemind

Ogni finestra contiene tre messaggi. Tutti gli stati di priorità massima restano candidati. La parità lascia il verdetto irrisolto.

## Che cosa conclude eyemind

```text
la finestra 5 contrassegna il messaggio 5 come entrato.
la finestra 6 contrassegna il messaggio 6 come entrato.
la finestra 5 contrassegna il messaggio 2 come scaduto.
la finestra 6 contrassegna il messaggio 3 come scaduto.
la finestra 4 contiene letture discordanti.
la finestra 5 contiene letture discordanti.
la finestra 5 ha verdetto chiusa.
la finestra 6 ha verdetto chiusa.
la finestra 4 ha verdetto irrisolto.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma la parità nella finestra 4, la porta chiusa dalla finestra 5 e l’uscita della lettura aperta nella finestra 6.

## Provalo

```sh
node bin/eyemind.js examples/sliding-window-repair-it.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-it-le.jsonld examples/sliding-window-repair-it.le
```
