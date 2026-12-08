# Αλγόριθμος του Ευκλείδη

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=euclid-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## Το ερώτημα

Ποιος είναι ο μέγιστος κοινός διαιρέτης του 1071 και του 462; Πώς απλοποιείται το 84/126;

## Ιστορικό πλαίσιο

Στο βιβλίο VII των Στοιχείων, ο Ευκλείδης βρίσκει το μέγιστο κοινό μέτρο με διαδοχικές αφαιρέσεις. Εδώ τις συγκεντρώνουμε σε μία πράξη με το υπόλοιπο της διαίρεσης. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Τι λέμε στο eyemind

Όταν το B είναι θετικό, ο κανόνας αντικαθιστά τα A και B με το B και το υπόλοιπο της διαίρεσης. Όταν το B είναι μηδέν, το αποτέλεσμα είναι το A.

## Τι συμπεραίνει το eyemind

```text
το ζεύγος 1071 και 462 έχει μέγιστο κοινό διαιρέτη 21 και ελάχιστο κοινό πολλαπλάσιο 23562.
το ζεύγος 35 και 64 έχει μέγιστο κοινό διαιρέτη 1 και ελάχιστο κοινό πολλαπλάσιο 2240.
το ζεύγος 48 και 180 έχει μέγιστο κοινό διαιρέτη 12 και ελάχιστο κοινό πολλαπλάσιο 720.
35 και 64 είναι πρώτοι μεταξύ τους.
84 προς 126 απλοποιείται σε 2 προς 3.
1071 προς 462 απλοποιείται σε 51 προς 22.
17 προς 51 απλοποιείται σε 1 προς 3.
10 προς 7 απλοποιείται σε 10 προς 7.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει τους διαιρέτες, τα πολλαπλάσια και τα απλοποιημένα κλάσματα. Ο μέγιστος κοινός διαιρέτης του 1071 και του 462 είναι 21, και το 84/126 απλοποιείται σε 2/3.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/euclid-el.le
node bin/eyemind.js --check-proof examples/proof/euclid-el-le.js examples/euclid-el.le
```
