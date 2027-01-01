# Prove di ricerca in evoluzione

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/research-evidence-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-evidence-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-evidence-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-evidence-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=research-evidence-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le)

## La domanda

Un gruppo di ricerca fittizio si chiede se i tetti riflettenti abbassino le temperature interne massime. Un pilota registra un raffreddamento, una replica un effetto incerto, e una correzione della replica registra infine un raffreddamento. Come cambia la valutazione, e quali rapporti sostengono ogni revisione?

## Risposta intuitiva

Passa da «sostegno preliminare» a «risultati misti», e poi a «sostegno ripetuto». Un giudizio appartiene a una data.
In marzo non si poteva sapere niente della correzione di aprile. Ogni valutazione guarda quindi solo ciò che c’era
allora. La correzione prende il posto del vecchio rapporto, ma non lo cancella. Si vede ancora perché in marzo si
dubitava.

## Contesto storico

L'espressione crisi della replicazione nacque all'inizio degli anni 2010, quando i ricercatori si accorsero che molti risultati pubblicati non reggevano alla ripetizione. Nel 2015 il Reproducibility Project: Psychology, coordinato da Brian Nosek, ripeté 100 studi; dei 97 studi originali con effetti significativi, il 36% fu replicato con successo. L'esempio ragiona allo stesso modo su uno studio fittizio. [Replication crisis, Wikipedia](https://en.wikipedia.org/wiki/Replication_crisis)

## Che cosa diciamo a eyemind

Ogni rapporto è un fatto datato. Una revisione usa per ogni studio l'ultimo rapporto pubblicato entro la sua data, scelto con la negazione. La politica di revisione conta gli studi con raffreddamento e con effetto incerto.

## Che cosa conclude eyemind

```text
alla data del 2026-01-31 l'ipotesi ha la valutazione nessun-risultato.
alla data del 2026-02-10 l'ipotesi ha la valutazione sostegno-preliminare.
alla data del 2026-03-10 l'ipotesi ha la valutazione risultati-misti.
alla data del 2026-04-10 l'ipotesi ha la valutazione sostegno-replicato.
rapporto-pilota fornisce raffreddamento per pilota-tetto alla data del 2026-02-10.
rapporto-pilota fornisce raffreddamento per pilota-tetto alla data del 2026-03-10.
rapporto-di-replica fornisce effetto-incerto per replica-tetto alla data del 2026-03-10.
rapporto-pilota fornisce raffreddamento per pilota-tetto alla data del 2026-04-10.
rapporto-corretto fornisce raffreddamento per replica-tetto alla data del 2026-04-10.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che ogni revisione ha scelto i rapporti giusti dal registro delle pubblicazioni e vi ha applicato la politica di revisione.

## Provalo

```sh
node bin/eyemind.js examples/research-evidence-it.le
node bin/eyemind.js --check-proof examples/proof/research-evidence-it-le.jsonld examples/research-evidence-it.le
```

Spostate la correzione al `2026-04-11`: la revisione del 10 aprile resta risultati-misti, e l'output segnala le differenze.
