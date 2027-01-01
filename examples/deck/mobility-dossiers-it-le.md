# Fascicoli di mobilità

*Un solo modello di valutazione per un posto auto riservato e una Carta europea della disabilità.*

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)

## La domanda

Quali punteggi di mobilità contiene ogni fascicolo? Per quale prestazione il
fascicolo è idoneo secondo le regole dimostrative? Quale punteggio richiesto
manca?

## Risposta intuitiva

Ogni fascicolo ha i suoi punteggi, e sono loro a decidere quale prestazione è adatta. Una prestazione è un elenco di
requisiti, ciascuno con un minimo. Mettete il fascicolo accanto all’elenco. Se un punteggio è troppo basso, la
risposta è no. Se ne *manca* uno, non è un no ma «incompleto», e si dice quale punteggio serve ancora.

## Contesto storico

Una raccomandazione dell’UE del 1998 ha posto le basi per il riconoscimento
reciproco dei contrassegni di parcheggio per le persone con disabilità. La
direttiva (UE) 2024/2841 ha introdotto una Carta europea della disabilità e un
contrassegno europeo di parcheggio rinnovato. La dimostrazione usa punteggi e
soglie fittizi per mostrare come un solo modello di valutazione possa trattare
più prestazioni.
[Direttiva (UE) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## Che cosa diciamo a eyemind

Ogni scenario contiene un fascicolo fittizio con al massimo un punteggio per
voce. I criteri collegano una prestazione a una voce e a un punteggio minimo.
Le prestazioni e i loro requisiti sono fatti, quindi lo stesso insieme di
regole può valutare un’altra prestazione non appena le si aggiungono criteri.
I fascicoli, i punteggi e le soglie sono inventati per la dimostrazione.

| Voce | Posto auto riservato | Carta europea della disabilità |
| --- | ---: | ---: |
| Distanza di cammino | 3 | |
| Spostamento autonomo | 2 | 2 |
| Uso dei trasporti | | 2 |

Un fascicolo è incompleto appena manca un punteggio richiesto. Per un
fascicolo completo basta un punteggio sotto la soglia per il giudizio
`non idoneo`. Se tutti i punteggi richiesti raggiungono la soglia, il giudizio
è `idoneo`.

## Che cosa conclude eyemind

```text
% interrogazione punteggi nello scenario dossier-Milan
dossier-Milan ha per distanza di cammino un punteggio di 4.
dossier-Milan ha per spostamento autonomo un punteggio di 3.

% interrogazione valutazione nello scenario dossier-Milan
dossier-Milan riceve per Carta europea della disabilità il giudizio incompleto.
dossier-Milan riceve per posto auto riservato il giudizio idoneo.

% interrogazione punteggi-mancanti nello scenario dossier-Milan
dossier-Milan è privo per Carta europea della disabilità del punteggio per uso dei trasporti.
```

## Che cosa stabilisce la prova

Il rapporto indica **checked**. La prova giustifica i punteggi, i giudizi e i
dati mancanti che derivano dai criteri dimostrativi e dagli scenari forniti.

## Provalo

```sh
node bin/eyemind.js examples/mobility-dossiers-it.le
node bin/eyemind.js --check-proof examples/proof/mobility-dossiers-it-le.jsonld examples/mobility-dossiers-it.le
```
