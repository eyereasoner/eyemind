# Assistenza sociale a Diemen in Italiano Logico

*La norma nazionale dà l’importo di partenza. Diemen stabilisce la percentuale.*

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## La domanda

Una persona sola fittizia di 35 anni vive a Diemen. La pratica rientra
nella categoria di condotta 2. Quanto valgono la riduzione e la
prestazione in questo modello?

## Risposta intuitiva

La riduzione è del 30 per cento per un mese: 327,51 € in meno, e restano 764,20 €. La legge nazionale dice che ci deve
essere una riduzione e lascia la misura al comune. Trovate quindi prima il comune, cercate poi la categoria nella sua
regola, e solo allora calcolate. Un’altra categoria dà un’altra percentuale per la stessa via.

## Contesto storico

La legge olandese sulla partecipazione (Participatiewet) fissa
nell’articolo 21 una norma nazionale e impone ai comuni, nell’articolo
8, di stabilire regole sulle riduzioni. L’articolo 9 del regolamento di
Diemen del 2015 collega la seconda categoria al 30 per cento per un
mese.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## Che cosa diciamo a eyemind

La data di riferimento, il codice del comune e la categoria di
condotta sono nella pratica. Il modello usa una norma di 109171
centesimi di euro. La riduzione conta centesimi di un centesimo di
euro, quindi la norma per la percentuale è subito un numero intero
nell’unità scelta. L’articolo 43 sottrae la riduzione dalla norma nella
stessa unità.

## Che cosa conclude eyemind

La categoria 2 dà **il 30 per cento per un mese**. Il calcolo dà una
riduzione di 32751,30 centesimi di euro e una prestazione di 76419,70
centesimi di euro. Con la categoria 1 diventa il 5 per cento e una
prestazione di 103712,45 centesimi di euro. Entrambe le decisioni
richiedono una motivazione (Awb 3:46) e lasciano sei settimane per
l’opposizione (Awb 6:7).

```text
dossier-Diemen soddisfa nel modello l’articolo 21 della Participatiewet.
dossier-Diemen riceve ai sensi dell’articolo 8 tramite Diemen art. 9 una riduzione del 30 per cento per 1 mese.
dossier-Diemen riceve ai sensi dell’articolo 43 una riduzione di 3275130 centesimi di un centesimo di euro.
dossier-Diemen riceve ai sensi dell’articolo 43 una prestazione di 7641970 centesimi di un centesimo di euro.
dossier-Diemen deve essere motivata sulla base di Awb 3:46.
dossier-Diemen ha un termine di opposizione di 6 settimane sulla base di Awb 6:7.
dossier-lichter soddisfa nel modello l’articolo 21 della Participatiewet.
dossier-lichter riceve ai sensi dell’articolo 8 tramite Diemen art. 9 una riduzione del 5 per cento per 1 mese.
dossier-lichter riceve ai sensi dell’articolo 43 una riduzione di 545855 centesimi di un centesimo di euro.
dossier-lichter riceve ai sensi dell’articolo 43 una prestazione di 10371245 centesimi di un centesimo di euro.
dossier-lichter deve essere motivata sulla base di Awb 3:46.
dossier-lichter ha un termine di opposizione di 6 settimane sulla base di Awb 6:7.
```

## Che cosa stabilisce la prova

Il rapporto di verifica termina con `verdict('checked')`. La prova
riconduce la regola comunale scelta al luogo, alla data e alla
categoria, e verifica poi la moltiplicazione e la sottrazione con numeri
interi.

## Provalo

```sh
node bin/eyemind.js examples/diemen-social-assistance-it.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-it-le.jsonld examples/diemen-social-assistance-it.le
```

Nello scenario `Diemen`, cambiate la categoria di condotta 2 in 1. La
prestazione coincide allora con quella della seconda pratica.
