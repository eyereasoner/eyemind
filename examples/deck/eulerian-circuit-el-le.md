# Κύκλωμα του Όιλερ

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/eulerian-circuit-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/eulerian-circuit-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/eulerian-circuit-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/eulerian-circuit-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=eulerian-circuit-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le)

## Το ερώτημα

Ποιοι γράφοι έχουν κλειστή διαδρομή που διασχίζει κάθε ακμή μία φορά;

## Ιστορικό πλαίσιο

Ο Όιλερ μελέτησε διαδρομές στις γέφυρες του Κένιγκσμπεργκ. Ο βαθμός ενός κόμβου μετρά τις ακμές του. [Leonhard Euler (1741)](https://scholarlycommons.pacific.edu/euler-works/53/)

## Τι λέμε στο eyemind

Βρίσκουμε τους κόμβους που είναι προσβάσιμοι από την αρχή και μετράμε τους γείτονές τους. Το κύκλωμα απαιτεί συνεκτικότητα και άρτιους βαθμούς.

## Τι συμπεραίνει το eyemind

```text
v1 έχει βαθμό 4.
v2 έχει βαθμό 4.
v3 έχει βαθμό 4.
v4 έχει βαθμό 4.
v5 έχει βαθμό 2.
v6 έχει βαθμό 4.
ο γράφος έχει κρίση υπάρχει κύκλωμα.
v1 έχει βαθμό 1.
v2 έχει βαθμό 2.
v3 έχει βαθμό 1.
ο γράφος έχει κρίση περιττός βαθμός.
v1 έχει βαθμό 2.
v2 έχει βαθμό 2.
v3 έχει βαθμό 2.
v4 έχει βαθμό 2.
v5 έχει βαθμό 2.
v6 έχει βαθμό 2.
ο γράφος έχει κρίση μη συνεκτικός.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει κύκλωμα στον γράφο έξι κόμβων. Η ανοικτή αλυσίδα έχει περιττούς βαθμούς και τα δύο τρίγωνα είναι ξένα.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/eulerian-circuit-el.le
node bin/eyemind.js --check-proof examples/proof/eulerian-circuit-el-le.js examples/eulerian-circuit-el.le
```
