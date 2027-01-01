# Biossido di azoto ora per ora in Italiano Logico

*Quali ore erano sopra il valore limite orario, e perché manca una misurazione?*

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/nitrogen-dioxide-it.le) · [Dati Turtle](https://github.com/eyereasoner/eyemind/blob/main/examples/data/nitrogen-dioxide-it.ttl) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nitrogen-dioxide-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nitrogen-dioxide-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nitrogen-dioxide-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=nitrogen-dioxide-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/nitrogen-dioxide-nl-le)

## La domanda

Tre stazioni di misura fittizie misurano il biossido di azoto ogni ora,
dalle 7 alle 11. Ogni stazione conserva i suoi valori orari come un unico
letterale RDF: una mappa SPARQL CDT dall’ora al valore, con `null` per
un’ora senza misurazione. Quali ore superano il valore limite orario di
200 µg/m³, quante volte succede per stazione, qual è il valore orario più
alto, e una misurazione mancante coincide con la manutenzione?

## Risposta intuitiva

Stationsplein e Havenkade superano il limite due volte ciascuna, e Parkweg mai. Il valore più alto è 231, a
Stationsplein. Scorrete le ore e confrontate ogni valore con 200. Una casella vuota non è uno zero. Vuol dire che non
lo sappiamo. Perciò a ogni buco si chiede perché: a Stationsplein c’era manutenzione, e per Parkweg non lo sa nessuno.

## Contesto storico

La direttiva 2008/50/CE fissa per il biossido di azoto un valore limite
orario di 200 µg/m³, da non superare più di 18 volte per anno civile.
L’esempio conta solo i superamenti di una mattina.
[Direttiva 2008/50/CE](https://eur-lex.europa.eu/eli/dir/2008/50/oj)

Olaf Hartig e Gregory Todd Williams hanno proposto le SPARQL CDTs: liste e
mappe come letterali RDF con i tipi di dato `cdt:List` e `cdt:Map`, con
funzioni, l’aggregazione FOLD e l’operatore UNFOLD in SPARQL. Una serie di
misurazioni resta così un unico valore nel grafo.
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest)

## Che cosa diciamo a eyemind

I dati Turtle danno a ogni stazione una mappa e una lista:

```turtle
ex:stationsplein ex:uurwaarden "{7: 148, 8: 205, 9: 231, 10: null, 11: 187}"^^cdt:Map ;
    ex:onderhoudsuren "[10]"^^cdt:List .
```

L’Italiano Logico legge una `cdt:List` come lista e una `cdt:Map` come
lista di coppie `[chiave, valore]`. `null` diventa il nome `null`. Le
regole usano quindi normali condizioni su liste:

```text
una stazione S misura alle ore un orario T una concentrazione di un valore W µg per m3
    se S ha i valori orari una tabella M
    e [T, W] è in M
    e W è diverso da null.
```

Un’ora con `[T, null]` nella tabella non ha misurazione. È tra le ore di
manutenzione, oppure il motivo è sconosciuto.

## Che cosa conclude eyemind

```text
% interrogazione superamenti
ex:stationsplein supera alle ore 8 il valore limite orario di 5 µg per m3.
ex:stationsplein supera alle ore 9 il valore limite orario di 31 µg per m3.
ex:havenkade supera alle ore 9 il valore limite orario di 14 µg per m3.
ex:havenkade supera alle ore 10 il valore limite orario di 2 µg per m3.

% interrogazione conteggi
ex:stationsplein supera il valore limite orario 2 volte.
ex:parkweg supera il valore limite orario 0 volte.
ex:havenkade supera il valore limite orario 2 volte.

% interrogazione massimi
ex:stationsplein misura al massimo 231 µg per m3.
ex:parkweg misura al massimo 81 µg per m3.
ex:havenkade misura al massimo 214 µg per m3.

% interrogazione mancanti
ex:stationsplein non ha misurazione alle ore 10 con il motivo manutenzione.
ex:parkweg non ha misurazione alle ore 9 con il motivo sconosciuto.
```

```js
struct('le:answer', 'conteggi', iri('https://example.org/lucht/stationsplein'), 2)
struct('le:answer', 'mancanti', iri('https://example.org/lucht/parkweg'), 9, 'sconosciuto')
```

## Che cosa stabilisce la prova

Il rapporto dà `verdict('checked')`. Ogni risposta si basa sulla mappa
così come eyemind la legge dai dati Turtle. Il conteggio e il massimo
raccolgono tutte le ore da tabelle complete.

## Provalo

```sh
node bin/eyemind.js examples/nitrogen-dioxide-it.le examples/data/nitrogen-dioxide-it.ttl
node bin/eyemind.js --check-proof examples/proof/nitrogen-dioxide-it-le.jsonld examples/nitrogen-dioxide-it.le examples/data/nitrogen-dioxide-it.ttl
node bin/eyemind.js --explain examples/nitrogen-dioxide-it.le examples/data/nitrogen-dioxide-it.ttl
```

Aggiungi `9` alle ore di manutenzione di `ex:parkweg`. La misurazione
mancante delle ore 9 è allora spiegata dalla manutenzione.
