# Percorsi nel museo

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## La domanda

Il biglietto giornaliero garantisce ad Alex di raggiungere la mostra lungo ogni percorso?

## Risposta intuitiva

Sì, finché tutte le porte sono aperte. Ragionate all’indietro dalla mostra. Da ciascuna delle tre sale in fondo si può
entrare. Il cortile e la galleria portano solo a quelle sale, quindi vanno bene anche loro. Allora va bene anche
l’ingresso, da qualunque parte si giri. Chiudete una porta, e non è più sicuro: forse ci si arriva, ma non è promesso.

## Contesto storico

Gentzen formalizzò la dimostrazione per casi. Qui l’accesso è garantito se ogni ramo del percorso porta alla mostra. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Che cosa diciamo a eyemind

Sia il cortile sia la galleria conducono alla sala ovest. Il cortile conduce anche alla sala est e la galleria all’atrio.

## Che cosa conclude eyemind

```text
ingresso conduce a cortile oppure a galleria.
cortile conduce a sala est oppure a sala ovest.
galleria conduce a sala ovest oppure a atrio.
alex ha accesso garantito alla mostra.
ingresso conduce a cortile oppure a galleria.
cortile conduce a sala est oppure a sala ovest.
galleria conduce a sala ovest oppure a atrio.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma la garanzia quando tutte e tre le sale hanno una porta aperta. La porta dell’atrio chiusa fa venir meno la garanzia.

## Provalo

```sh
node bin/eyemind.js examples/museum-routes-it.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-it-le.jsonld examples/museum-routes-it.le
```
