# Τρία από τα πέντε

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le)

## Το ερώτημα

Ποιες αιτήσεις πληρούν τουλάχιστον τρία από τα πέντε κριτήρια;

## Ιστορικό πλαίσιο

Το 1943 οι McCulloch και Pitts περιέγραψαν έναν νευρώνα που ενεργοποιείται όταν η είσοδος φτάνει ένα κατώφλι. Εδώ ένας κανόνας μετρά τα έγκυρα κριτήρια με κατώφλι το τρία. [Warren McCulloch & Walter Pitts (1943)](https://doi.org/10.1007/BF02478259)

## Τι λέμε στο eyemind

Μετρούν μόνο τα κριτήρια 1 έως 5. Οι τέσσερις αιτήσεις πληρούν αντίστοιχα τρία, δύο, πέντε και μηδέν έγκυρα κριτήρια.

## Τι συμπεραίνει το eyemind

```text
η βαθμολογία για δείγμα είναι 3.
η βαθμολογία για ελλιπής είναι 2.
η βαθμολογία για πλήρης είναι 5.
η βαθμολογία για κενή είναι 0.
δείγμα πληροί το όριο.
πλήρης πληροί το όριο.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει τις τέσσερις βαθμολογίες και τις δύο αιτήσεις που φτάνουν το όριο.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/three-out-of-five-el.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-el-le.js examples/three-out-of-five-el.le
```
