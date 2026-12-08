# Ονομασμένοι γράφοι

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/named-graphs-el.le) · [Δεδομένα](https://github.com/eyereasoner/eyemind/blob/main/examples/data/named-graphs-el.trig) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/named-graphs-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/named-graphs-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/named-graphs-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=named-graphs-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le)

## Το ερώτημα

Σε ποιον γράφο καταγράφεται κάθε βαθμολογία βάδισης του Milan;

## Ιστορικό πλαίσιο

Το W3C δημοσίευσε το TriG ως σύσταση το 2014. Στο σύνολο δεδομένων RDF κάθε έκθεση δίνει το όνομά της στον γράφο της. [W3C TriG (2014)](https://www.w3.org/TR/2014/REC-trig-20140225/)

## Τι λέμε στο eyemind

Η αρχική έκθεση δίνει βαθμολογία 4 και η διόρθωση δίνει 6. Το πρότυπο ζητά το άτομο, τη βαθμολογία και το όνομα του γράφου. Η βαθμολογία 9 βρίσκεται στον προεπιλεγμένο γράφο, ο οποίος δεν έχει όνομα.

## Τι συμπεραίνει το eyemind

```text
ex:milan έχει βαθμολογία βάδισης 4 στον γράφο ex:original.
ex:milan έχει βαθμολογία βάδισης 6 στον γράφο ex:corrected.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει τις δύο βαθμολογίες μαζί με τα ονόματα των γράφων τους.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/named-graphs-el.le examples/data/named-graphs-el.trig
node bin/eyemind.js --check-proof examples/proof/named-graphs-el-le.js examples/named-graphs-el.le examples/data/named-graphs-el.trig
```
