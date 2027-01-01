# Recesso da un acquisto online

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## La domanda

Secondo la direttiva UE sui diritti dei consumatori, chi acquista a distanza può recedere entro 14 giorni senza indicarne il motivo. Un negozio online riceve sette recessi. Quando termina ogni periodo, quali recessi valgono, quali ordini non hanno diritto di recesso, e che cosa deve rimborsare il negozio ed entro quando?

## Risposta intuitiva

Tre recessi contano, quello della giacca arriva due giorni tardi, e tre ordini non danno alcun diritto. Pensate a un
timer di 14 giorni. Per le cose parte quando arrivano. Per la macchina da caffè è durato di più, perché il negozio ha
parlato di questo diritto solo in aprile. Un anello inciso, una crema aperta e una riparazione finita non si possono
rivendere. Lì il timer non parte mai.

## Contesto storico

La direttiva del 2011 ha riunito in un unico strumento le regole della vendita a distanza e fuori dei locali commerciali, abrogando le direttive 97/7/CE e 85/577/CEE. Il suo regime di recesso fornisce all'esempio i termini, le eccezioni e gli obblighi di rimborso. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Che cosa diciamo a eyemind

Ogni regola è una disposizione: l'inizio del periodo (articolo 9, paragrafo 2), la fine 14 giorni di calendario dopo (articolo 9, paragrafo 1), un'informazione tardiva (articolo 10, paragrafo 2), le esclusioni (articolo 16), la validità (articolo 11, paragrafo 2) e il rimborso come somma di tutti gli importi (articolo 13).

## Che cosa conclude eyemind

```text
il periodo di recesso di ordine-cuffie termina in data 2026-03-18.
il periodo di recesso di ordine-giacca termina in data 2026-03-18.
il periodo di recesso di ordine-corso-di-lingua termina in data 2026-03-16.
il periodo di recesso di ordine-macchina-caffè termina in data 2026-04-24.
il diritto di recesso da riparazione-caldaia è escluso da articolo 16(a).
il diritto di recesso da ordine-anello-inciso è escluso da articolo 16(c).
il diritto di recesso da ordine-crema-viso è escluso da articolo 16(e).
il recesso da ordine-cuffie è valido.
il recesso da ordine-macchina-caffè è valido.
il recesso da ordine-corso-di-lingua è valido.
il recesso da ordine-giacca è tardivo.
il professionista deve rimborsare 125 per ordine-cuffie entro 2026-03-29.
il professionista deve rimborsare 210 per ordine-macchina-caffè entro 2026-05-04.
il professionista deve rimborsare 300 per ordine-corso-di-lingua entro 2026-03-24.
il professionista può trattenere il rimborso per ordine-macchina-caffè.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma ogni periodo, esclusione e rimborso dai fatti dati, e che non risulta la restituzione della macchina da caffè.

## Provalo

```sh
node bin/eyemind.js examples/consumer-withdrawal-it.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-it-le.jsonld examples/consumer-withdrawal-it.le
```

Aggiungete che i beni di `ordine-macchina-caffè` sono stati restituiti in data `2026-04-25`: il negozio non può più trattenere il rimborso.
