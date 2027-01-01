# Formula di Erone

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/heron-theorem-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/heron-theorem-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/heron-theorem-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/heron-theorem-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=heron-theorem-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le)

## La domanda

Quali terne di lunghezze formano un triangolo e quale area hanno?

## Risposta intuitiva

La maggior parte, e 3, 4, 5 ha area 6. Prendete tre bastoncini. Se i due corti insieme sono più lunghi del lungo,
formano un triangolo. Se sono lunghi esattamente uguale, ci si stendono sopra e non c’è area. Se sono più corti, non
si incontrano mai. Quando è un triangolo, bastano le lunghezze a dire quanto è grande.

## Contesto storico

In Metrica I.8, Erone calcola l’area a partire dai tre lati. L’esempio riprende il suo triangolo di lati 7, 8 e 9. [Metrica I.8](https://geometor.github.io/heron/metrica/book_01/prop_08/)

## Che cosa diciamo a eyemind

Le lunghezze sono espresse in decimi. Il segno di un prodotto di quattro fattori interi distingue triangoli validi, degeneri e non validi.

## Che cosa conclude eyemind

```text
rettangolo ha stato valido.
equilatero ha stato valido.
isoscele ha stato valido.
scaleno ha stato valido.
lati frazionari ha stato valido.
allineato ha stato degenere.
lato troppo lungo ha stato non valido.
lato nullo ha stato non valido.
rettangolo ha un’area di 6,0 unità quadrate.
equilatero ha un’area di 0,4330127018922193 unità quadrate.
isoscele ha un’area di 12,0 unità quadrate.
scaleno ha un’area di 26,832815729997478 unità quadrate.
allineato ha un’area di 0,0 unità quadrate.
lati frazionari ha un’area di 5,84605155211618 unità quadrate.
rettangolo soddisfa l’identità del quadrato dell’area.
equilatero soddisfa l’identità del quadrato dell’area.
isoscele soddisfa l’identità del quadrato dell’area.
scaleno soddisfa l’identità del quadrato dell’area.
allineato soddisfa l’identità del quadrato dell’area.
lati frazionari soddisfa l’identità del quadrato dell’area.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma sei aree, compreso zero per il caso degenere, e verifica il prodotto con una seconda formula.

## Provalo

```sh
node bin/eyemind.js examples/heron-theorem-it.le
node bin/eyemind.js --check-proof examples/proof/heron-theorem-it-le.jsonld examples/heron-theorem-it.le
```
