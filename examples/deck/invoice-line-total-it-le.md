# Totale della fattura

[programma](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-it.le) · [risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-it.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-it-le.jsonld) · [rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-it-le.jsonld) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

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
node bin/eyemind.js examples/invoice-line-total-it.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-it-le.jsonld examples/invoice-line-total-it.le
```
