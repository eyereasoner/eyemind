# Παραθέσεις σε εκθέσεις

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-report-el.le) · [Δεδομένα](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-report-el.n3) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-report-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-report-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-report-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=quoted-report-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le)

## Το ερώτημα

Ποια έκθεση αποδίδει στον Milan βαθμολογία βάδισης 4; Ποια βαθμολογία καταγράφηκε;

## Ιστορικό πλαίσιο

Η Dörthe Arndt και ο Pierre-Antoine Champin εξηγούν πώς η Notation3 χρησιμοποιεί γράφους σε παράθεση ως τιμές. Εδώ κάθε έκθεση παραθέτει έναν γράφο με τον ισχυρισμό της. [Arndt & Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266)

## Τι λέμε στο eyemind

Ο κανόνας αναζητά τη βαθμολογία στον γράφο που παρατίθεται. Η καταγεγραμμένη μέτρηση βρίσκεται έξω από την παράθεση.

## Τι συμπεραίνει το eyemind

```text
ex:original αναφέρει βαθμολογία βάδισης 4 για ex:milan.
ex:milan έχει καταγεγραμμένη βαθμολογία βάδισης 6.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει το 4 στην αρχική έκθεση και το 6 έξω από την παράθεση.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/quoted-report-el.le examples/data/quoted-report-el.n3
node bin/eyemind.js --check-proof examples/proof/quoted-report-el-le.js examples/quoted-report-el.le examples/data/quoted-report-el.n3
```
