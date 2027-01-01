# Flessione delle travi

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## La domanda

Quale delle quattro travi supera il limite della tensione di flessione?

## Risposta intuitiva

La trave sovraccarica, con 22500 kPa. Mettete un righello sopra un vuoto e premete. Di piatto si piega facilmente, di
taglio quasi per niente. L’altezza conta doppio. Il doppio del carico dà il doppio della tensione, e perciò la trave
sovraccarica supera il limite. Quella più alta, con 5000, resta molto sotto.

## Contesto storico

La teoria di Eulero e Bernoulli collega la flessione al carico e alla geometria della trave. Qui una trave appoggiata alle estremità riceve un carico puntuale al centro. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Che cosa diciamo a eyemind

Il momento massimo vale P×L/4 e il modulo resistente della sezione rettangolare vale W×H²/6. La regola calcola la tensione in kPa e confronta la frazione con il limite.

## Che cosa conclude eyemind

```text
mensola leggera ha una tensione di flessione di 8333,333333333334 kPa.
trave del solaio ha una tensione di flessione di 11250 kPa.
trave sovraccarica ha una tensione di flessione di 22500 kPa.
trave più alta ha una tensione di flessione di 5000 kPa.
mensola leggera riceve il verdetto entro il limite.
trave del solaio riceve il verdetto entro il limite.
trave più alta riceve il verdetto entro il limite.
trave sovraccarica riceve il verdetto oltre il limite.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma che soltanto il carico di 10 000 N porta la tensione oltre 12 000 kPa. I confronti usano prodotti incrociati esatti.

## Provalo

```sh
node bin/eyemind.js examples/beam-bending-it.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-it-le.jsonld examples/beam-bending-it.le
```
