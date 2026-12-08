# Κάρτες επισκεπτών

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Το ερώτημα

Ποια κάρτα παίρνει κάθε εγγεγραμμένος επισκέπτης; Ποιος έχει την κάρτα του Bob;

## Ιστορικό πλαίσιο

Στη σχολεμοποίηση ένας μάρτυρας ύπαρξης εξαρτάται από τιμές που έχουν ήδη επιλεγεί. Εδώ το όνομα του επισκέπτη καθορίζει την κάρτα του. [Ιστορική πηγή](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Τι λέμε στο eyemind

Η Alice και ο Bob έχουν εγγραφεί. Ο κανόνας δίνει στον καθένα μια κάρτα με την ετικέτα badge και το όνομά του.

## Τι συμπεραίνει το eyemind

```text
Alice έχει την κάρτα [badge, Alice].
Bob έχει την κάρτα [badge, Bob].
Bob έχει την κάρτα [badge, Bob].
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει και τις δύο κάρτες και βρίσκει τον Bob από την κάρτα του. Η Alice δεν έχει μπλε κάρτα.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/registration-badges-el.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-el-le.js examples/registration-badges-el.le
```
