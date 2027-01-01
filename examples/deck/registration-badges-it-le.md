# Tesserini per visitatori

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## La domanda

Quale tesserino riceve ogni visitatore registrato? Chi ha il tesserino di Bob?

## Risposta intuitiva

Alice riceve il tesserino di Alice, e Bob quello di Bob. Il tesserino è fatto con il nome, come l’etichetta che si
porta a un congresso. Ci si legge quindi di chi è, e due visitatori non ricevono mai lo stesso. Quello di Bob ce l’ha
Bob e nessun altro.

## Contesto storico

Il logico norvegese Thoralf Skolem pubblicò nel 1920 una dimostrazione
influente sulla logica del primo ordine. Il suo nome sopravvive nella
skolemizzazione: al posto di «esiste un badge» si scrive un nome costruito
dal valore da cui quel badge dipende. Qui è il nome del visitatore. Ogni
visitatore riceve così il proprio badge.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Che cosa diciamo a eyemind

Alice e Bob figurano nel registro. La regola assegna a ciascuno un tesserino composto dall’etichetta badge e dal suo nome.

## Che cosa conclude eyemind

```text
Alice ha il tesserino [badge, Alice].
Bob ha il tesserino [badge, Bob].
Bob ha il tesserino [badge, Bob].
```

## Che cosa stabilisce la prova

Il verdetto **checked** conferma entrambi i tesserini e risale a Bob a partire dal suo. Alice non ha un tesserino blu.

## Provalo

```sh
node bin/eyemind.js examples/registration-badges-it.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-it-le.jsonld examples/registration-badges-it.le
```
