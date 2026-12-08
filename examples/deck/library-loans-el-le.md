# Δανεισμοί βιβλιοθήκης σε RDF

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/library-loans-el.le) · [Δεδομένα](https://github.com/eyereasoner/eyemind/blob/main/examples/data/library-loans-el.ttl) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/library-loans-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/library-loans-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/library-loans-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=library-loans-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le)

## Το ερώτημα

Ποιος δανεισμός είναι εκπρόθεσμος στις 28 Νοεμβρίου 2026 και ποιος λαμβάνει υπενθύμιση;

## Ιστορικό πλαίσιο

Ο Robert Kowalski ανέπτυξε τη Logical English για τη διατύπωση ευανάγνωστων κανόνων. Εδώ οι κανόνες αξιοποιούν στοιχεία δανεισμού σε RDF. [Robert Kowalski](https://en.wikipedia.org/wiki/Robert_Kowalski)

## Τι λέμε στο eyemind

Τα δεδομένα RDF δίνουν το μέλος, την προθεσμία και, αν υπάρχει, την ημερομηνία επιστροφής. Ο δανεισμός είναι εκπρόθεσμος μετά την προθεσμία όσο δεν έχει καταγραφεί επιστροφή.

## Τι συμπεραίνει το eyemind

```text
lib:loan1 είναι εκπρόθεσμος στις 2026-11-28.
Ann λαμβάνει υπενθύμιση στις 2026-11-28.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει ότι μόνο ο δανεισμός lib:loan1 είναι εκπρόθεσμος και ότι η Ann λαμβάνει υπενθύμιση.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/library-loans-el.le examples/data/library-loans-el.ttl
node bin/eyemind.js --check-proof examples/proof/library-loans-el-le.js examples/library-loans-el.le examples/data/library-loans-el.ttl
```
