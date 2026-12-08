# Ο Σκαραβαίος

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=beetle-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Το ερώτημα

Είναι όμορφος ο Σκαραβαίος αν είναι όμορφος σε κάθε πιθανό χρώμα;

## Ιστορικό πλαίσιο

Ο Gentzen περιέγραψε πώς συνάγεται ένα συμπέρασμα από μια διάζευξη όταν αποδεικνύεται για καθεμία από τις περιπτώσεις της. [Gerhard Gentzen (1935)](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## Τι λέμε στο eyemind

Ο Σκαραβαίος είναι πράσινο ή μπλε αυτοκίνητο. Και τα δύο χρώματα συνεπάγονται ομορφιά.

## Τι συμπεραίνει το eyemind

```text
ο Σκαραβαίος είναι όμορφος.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει το συμπέρασμα και για τα δύο χρώματα.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/beetle-el.le
node bin/eyemind.js --check-proof examples/proof/beetle-el-le.js examples/beetle-el.le
```
