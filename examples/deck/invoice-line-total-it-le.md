# Totale della fattura

[programma](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-it.le) · [risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-it.le) · [prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-it-le.jsonld) · [rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-it-le.jsonld) · [editor](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## La domanda

Qual è il totale della Fattura-A?

## Risposta intuitiva

È di 5,80 euro: 2,35 e 2,35 e 1,10. Due righe hanno lo stesso importo, ma sono due righe. Se ogni importo si scrivesse
una volta sola, il totale sarebbe troppo basso. Anche alla cassa due pani uguali si pagano due volte.

## Contesto storico

Peppol cominciò nel maggio 2008 come progetto europeo di undici paesi,
perché un’impresa potesse trattare per via elettronica anche con
l’amministrazione di un altro paese. Le sue regole per le fatture
stabiliscono come si legano gli importi. Il totale delle righe è la somma
dei loro importi netti, ed è la somma di questo esempio.
[Peppol](https://en.wikipedia.org/wiki/PEPPOL) · [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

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
