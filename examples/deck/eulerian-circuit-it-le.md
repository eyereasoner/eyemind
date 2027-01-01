# Circuito euleriano

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## La domanda

Quali grafi ammettono un percorso chiuso che usa ogni arco una volta?

## Risposta intuitiva

Solo il primo. Ogni volta che si passa per un punto serve un arco per entrare e uno per uscire. Perciò ogni punto ha
bisogno di un numero pari di archi. La catena ha i capi liberi, e lì ci si blocca. I due triangoli vanno bene ciascuno
per sé, ma nessuna strada porta dall’uno all’altro.

## Contesto storico

Eulero studiò i percorsi attraverso i ponti di Königsberg. Il grado di un vertice conta gli archi che vi incidono. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Che cosa diciamo a eyemind

Si cercano i vertici raggiungibili dal vertice iniziale e si contano i vicini. Un circuito euleriano richiede connessione e gradi pari.

## Che cosa conclude eyemind

```text
v1 ha grado 4.
v2 ha grado 4.
v3 ha grado 4.
v4 ha grado 4.
v5 ha grado 2.
v6 ha grado 4.
il grafo riceve il verdetto circuito presente.
v1 ha grado 1.
v2 ha grado 2.
v3 ha grado 1.
il grafo riceve il verdetto grado dispari.
v1 ha grado 2.
v2 ha grado 2.
v3 ha grado 2.
v4 ha grado 2.
v5 ha grado 2.
v6 ha grado 2.
il grafo riceve il verdetto non connesso.
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma il circuito del grafo a sei vertici. La catena aperta ha gradi dispari e i due triangoli sono disgiunti.

## Provalo

```sh
node bin/eyemind.js examples/eulerian-circuit-it.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-it-le.jsonld examples/eulerian-circuit-it.le
```
