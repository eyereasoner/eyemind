# Cittadinanza britannica

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## La domanda

La sezione 1 del British Nationality Act 1981 attribuisce la cittadinanza britannica a chi nasce nel Regno Unito dopo l'entrata in vigore, se un genitore era allora cittadino o vi era stabilito. Un neonato abbandonato trovato ha lo stesso trattamento, salvo prova contraria. Quali delle dieci persone hanno la cittadinanza?

## Risposta intuitiva

Anna, Ben ed Eve per queste regole, e Gwen lo era già. La cittadinanza passa di mano come una fiaccola. Farid era
stabilito nel paese, quindi Anna è cittadina, e anche suo figlio Ben. Eve è stata trovata neonata e nessuno ha
mostrato il contrario, quindi ha il beneficio del dubbio. Per Finn è stato mostrato. Agli altri manca qualcosa: sono
nati troppo presto, sono nati all’estero, o il genitore si è stabilito troppo tardi.

## Contesto storico

Le disposizioni principali della legge sono entrate in vigore il 1° gennaio 1983. Nel 1986 Sergot, Sadri, Kowalski, Kriwaczek, Hammond e Cory ne pubblicarono la formalizzazione come programma logico. Questo esempio segue quel lavoro in Logical English, sviluppato da Kowalski e colleghi. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Che cosa diciamo a eyemind

Ogni comma della sezione 1 è una regola. Un genitore è qualificante come cittadino, o come stabilito entro la nascita; il rientro raggruppa le alternative. Gwen ha la cittadinanza in base al diritto precedente, data come fatto.

## Che cosa conclude eyemind

```text
Eve ha la cittadinanza britannica.
Gwen ha la cittadinanza britannica.
Anna ha la cittadinanza britannica.
Ben ha la cittadinanza britannica.
Farid è genitore qualificante di Anna.
Gwen è genitore qualificante di Hugo.
Anna è genitore qualificante di Ben.
Anna è genitore qualificante di Jo.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che ogni cittadinanza segue da una delle due regole, quella di Ben tramite la cittadinanza derivata di Anna, e che per Eve non risulta prova contraria.

## Provalo

```sh
node bin/eyemind.js examples/british-citizenship-it.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-it-le.jsonld examples/british-citizenship-it.le
```

Cambiate la data di stabilimento di Ivan in `1999-01-01`: Dara ottiene allora la cittadinanza, e l'output segnala una differenza rispetto alle risposte attese.
