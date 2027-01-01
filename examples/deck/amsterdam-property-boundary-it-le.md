# Confine di proprietà ad Amsterdam in Italiano Logico

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/amsterdam-property-boundary-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/amsterdam-property-boundary-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/amsterdam-property-boundary-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/amsterdam-property-boundary-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=amsterdam-property-boundary-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le)

## La domanda

Una pratica riguarda un albero nella zona postale 1012. Una seconda pratica si trova in 1019. Quale distanza minima dal confine dà il modello, e quali dati servono per le questioni successive?

## Risposta intuitiva

Un metro per l’albero in 1012 e due metri per quello in 1019. La legge dice due metri, a meno che una regola locale
dica altro. La regola locale di questo esempio vale solo in 1012. Chiedete quindi prima se si applica la regola
speciale, e altrimenti tornate a quella generale. Per le altre domande manca ancora qualcosa, e ogni pratica nomina la
prima cosa.

## Contesto storico

I Paesi Bassi ebbero un proprio Codice civile nel 1838, con una forte
influenza francese. L’attuale Libro 5, sui diritti reali, è in vigore dal 1º
gennaio 1992. L’articolo 42 tiene gli alberi a due metri dal confine e
consente a una norma locale di ridurre la distanza. Per questo la pratica di
un albero di Amsterdam comincia dall’indirizzo. Le zone postali e la norma
di Amsterdam dell’esempio sono fittizie.
[Burgerlijk Wetboek](https://nl.wikipedia.org/wiki/Burgerlijk_Wetboek_(Nederland)) · [Libro 5, articolo 42](https://wetten.overheid.nl/BWBR0005288/2024-01-01#Boek5_Titeldeel4_Artikel42)

## Che cosa diciamo a eyemind

La regola fittizia vige dal 1º gennaio 2024 per gli alberi nel comune di Amsterdam con codice postale da 1011 a 1018 compreso. Dove vige quella regola, è lei a dare la distanza; altrimenti eyemind usa la distanza nazionale. Le questioni successive chiedono il consenso, l’altezza rispetto al muro divisorio e la data della diffida.

## Che cosa conclude eyemind

In 1012 la regola fittizia dà **100 centimetri**. In 1019 l’articolo 42 dà **200 centimetri**. Per le altre valutazioni eyemind indica per ogni pratica il primo dato mancante.

```text
albero-centro riceve una distanza minima di 100 centimetri in base a fictieve APV 2.75.
albero-esterno riceve una distanza minima di 200 centimetri in base a BW 5:42 lid 2.
albero-centro riceve una distanza minima in metri di 1.
albero-esterno riceve una distanza minima in metri di 2.
albero-centro manca per liceità del dato consenso-vicino.
albero-centro manca per diritto-di-opposizione del dato più-alto-del-muro-divisorio.
albero-centro manca per risarcimento del dato data-diffida.
albero-esterno manca per liceità del dato consenso-vicino.
albero-esterno manca per diritto-di-opposizione del dato più-alto-del-muro-divisorio.
albero-esterno manca per risarcimento del dato data-diffida.
```

## Che cosa stabilisce la prova

L’esito **checked** conferma che la regola fittizia corrisponde al comune, alla data di riferimento e al codice postale della prima pratica, e che la seconda pratica si trova fuori dalla sua zona postale. I dati mancanti seguono dai fatti indicati per ciascuna pratica.

## Provalo

```sh
node bin/eyemind.js examples/amsterdam-property-boundary-it.le
node bin/eyemind.js --check-proof examples/proof/amsterdam-property-boundary-it-le.jsonld examples/amsterdam-property-boundary-it.le
```

Cambia il codice postale di `albero-esterno` da 1019 a 1018. La distanza locale di un metro vale allora per entrambe le pratiche.
