# Fatti sconosciuti in Italiano Logico

*Una casella vuota e un’assenza confermata hanno ciascuna il proprio significato.*

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/unknown-facts-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/unknown-facts-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/unknown-facts-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/unknown-facts-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=unknown-facts-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le)

## La domanda

Il registro pilota conferma che non c’è alcun provvedimento. L’affitto
del richiedente e quello del partner sono ancora sconosciuti. Quali
risultati possiamo già calcolare?

## Risposta intuitiva

Due. «Falso e qualcosa di ignoto» è falso, qualunque cosa sia l’ignoto. «Vero o qualcosa di ignoto» è vero. Gli altri
dieci devono aspettare un affitto, e ciascuno dice quale. Il provvedimento che manca non è una lacuna: il registro
conferma che non c’è, e questo lo sappiamo.

## Contesto storico

Jan Łukasiewicz pubblicò nel 1920 la prima logica a tre valori esplicita.
Nel 1938 Stephen Kleene usò un terzo valore per ciò che nessun algoritmo può
decidere come vero o falso. Nella sua logica forte vero O sconosciuto è
vero, e falso E sconosciuto è falso. SQL usa parte di questa logica nei
confronti con NULL. Questo esempio decide una congiunzione e una
disgiunzione allo stesso modo quando l’affitto è sconosciuto.
[Three-valued logic](https://en.wikipedia.org/wiki/Three-valued_logic) · [Many-valued logic](https://plato.stanford.edu/entries/logic-manyvalued/)

## Che cosa diciamo a eyemind

Un campo può contenere un valore o essere registrato espressamente come
assente. Un campo privo di entrambe le registrazioni è sconosciuto. Il
test dell’affitto confronta l’affitto con 500. Quattro combinazioni
usano inoltre un confronto del nome noto della pratica con sé stesso o
la sua negazione. In una congiunzione decide un valore destro falso, in
una disgiunzione decide un valore destro vero.

## Che cosa conclude eyemind

La pratica aperta ha due risultati logici definitivi. La congiunzione
con falso dà falso e la disgiunzione con vero dà vero. Gli altri dieci
risultati indicano i dati mancanti. Il confronto con l’affitto del
partner indica entrambi i campi dell’affitto. Nella seconda pratica
entrambi gli affitti valgono 650, quindi la maggiorazione dà 750 e il
confronto dei due affitti è vero.

```text
% interrogazione stato-registro nello scenario campi-aperti
pratica-aperta ha per provvedimento lo stato di registro assente.
pratica-aperta ha per codice-partner lo stato di registro noto.
pratica-aperta ha per affitto lo stato di registro sconosciuto.
pratica-aperta ha per affitto-partner lo stato di registro sconosciuto.

% interrogazione valori nello scenario campi-aperti
pratica-aperta ottiene per alto-e-falso il valore falso.
pratica-aperta ottiene per alto-o-vero il valore vero.

% interrogazione valori nello scenario campi-compilati
pratica-compilata ottiene per affitto-alto il valore vero.
pratica-compilata ottiene per affitto-maggiorato il valore 750.
```

## Che cosa stabilisce la prova

Il rapporto di verifica termina con `verdict('checked')`. Il verificatore controlla quali campi
contiene la pratica e quali calcoli ne dipendono. Il valore decisivo
della congiunzione e della disgiunzione è nella prova, anche quando
l’affitto resta aperto.

## Provalo

```sh
node bin/eyemind.js examples/unknown-facts-it.le
node bin/eyemind.js --check-proof examples/proof/unknown-facts-it-le.jsonld examples/unknown-facts-it.le
```

Date alla pratica aperta un importo d’affitto. Ne seguono allora, tra
gli altri, la classe d’affitto e la maggiorazione. Per il confronto con
il partner resta necessario l’affitto del partner.
