# Un modello di pendolo con grandezze

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-it-le.jsonld) · [Rapporto](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-it-le)

[Tutte le versioni](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## La domanda

Quale tolleranza intorno a due secondi rispetta un pendolo di 100 cm per piccole oscillazioni?

## Risposta intuitiva

Quella di un centesimo di secondo sì, quella di un millesimo no. Il pendolo sbaglia di circa sei millesimi.
Trasformate prima 100 centimetri in 1 metro, perché la formula vuole metri. Mettete poi la lunghezza e la gravità. Se
sia «abbastanza buono» dipende da quanto si è severi, e non dal pendolo.

## Contesto storico

In Horologium Oscillatorium (1673), Christiaan Huygens descrisse il proprio orologio a pendolo per le osservazioni astronomiche. Studiò un percorso cicloidale per ottenere periodi uguali ad ampiezze diverse.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Che cosa diciamo a eyemind

La lunghezza L e l’accelerazione g, entrambe positive, determinano il periodo T. Il rapporto L / g ha la dimensione di tempo al quadrato.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Che cosa conclude eyemind

Il periodo è di circa 2,00607 s. Rispetta la tolleranza di 0,01 s e supera quella di 0,001 s.

```text
grandezza T è 2,0060666807106475 s.
prova 1 ha esito superata.
prova 2 ha esito fallita.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma la conversione, il calcolo e le due verifiche nelle ipotesi del modello.

## Provalo

```sh
node bin/eyemind.js examples/pendulum-model-it.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-it-le.jsonld examples/pendulum-model-it.le
```
