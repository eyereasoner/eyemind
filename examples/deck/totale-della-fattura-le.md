# Totale della fattura

[programma](https://github.com/eyereasoner/eyemind/blob/main/examples/totale-della-fattura-le.le) · [risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/totale-della-fattura-le.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/totale-della-fattura-le.js) · [rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/totale-della-fattura-le.js) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=totale-della-fattura-le)

## La domanda

Qual è il totale della Fattura-A?

## Contesto storico

La specifica Peppol BIS Billing distingue gli importi delle singole righe dal loro totale. L’esempio applica la somma a una piccola fattura. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Che cosa diciamo a eyemind

La fattura contiene due righe da 2,35 euro e una da 1,1 euro. Sommiamo l’importo di ogni riga.

## Che cosa conclude eyemind

Tre righe, due con lo stesso importo, danno un totale esatto di 5,8 euro.

```text
Fattura-A totalizza 5,8 euro.
```

## Che cosa stabilisce la prova

La prova raccoglie i tre importi e conta separatamente le due righe da 2,35 euro. Il verificatore restituisce il verdetto **checked** per le risposte e il programma.

## Provalo

Esegui il programma e verifica la prova salvata.

```sh
node bin/eyemind.js examples/totale-della-fattura-le.le
node bin/eyemind.js --check-proof examples/proof/totale-della-fattura-le.js examples/totale-della-fattura-le.le
```
