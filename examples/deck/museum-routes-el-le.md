# Διαδρομές στο μουσείο

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/museum-routes-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/museum-routes-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/museum-routes-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/museum-routes-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=museum-routes-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-en-le)

## Το ερώτημα

Το ημερήσιο εισιτήριο εξασφαλίζει στον Alex πρόσβαση στην έκθεση από κάθε διαδρομή;

## Ιστορικό πλαίσιο

Ο Gentzen τυποποίησε την απόδειξη κατά περιπτώσεις. Η πρόσβαση είναι εξασφαλισμένη όταν κάθε κλάδος της διαδρομής οδηγεί στην έκθεση. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Τι λέμε στο eyemind

Η αυλή και η πινακοθήκη οδηγούν στη δυτική αίθουσα. Η αυλή οδηγεί επίσης στην ανατολική αίθουσα και η πινακοθήκη στο αίθριο.

## Τι συμπεραίνει το eyemind

```text
είσοδος οδηγεί προς αυλή ή προς πινακοθήκη.
αυλή οδηγεί προς ανατολική αίθουσα ή προς δυτική αίθουσα.
πινακοθήκη οδηγεί προς δυτική αίθουσα ή προς αίθριο.
alex φτάνει στην έκθεση από κάθε διαδρομή.
είσοδος οδηγεί προς αυλή ή προς πινακοθήκη.
αυλή οδηγεί προς ανατολική αίθουσα ή προς δυτική αίθουσα.
πινακοθήκη οδηγεί προς δυτική αίθουσα ή προς αίθριο.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει την εγγύηση όταν οι τρεις αίθουσες έχουν ανοικτή πόρτα. Με κλειστή την πόρτα του αιθρίου η εγγύηση παύει να ισχύει.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/museum-routes-el.le
node bin/eyemind.js --check-proof examples/proof/museum-routes-el-le.js examples/museum-routes-el.le
```
