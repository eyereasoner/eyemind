# Σιδηροδρομικό δίκτυο με κύκλους

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=train-network-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)

## Το ερώτημα

Σε ποιες πόλεις φτάνει κανείς με τρένο από το Άμστερνταμ; Μπορεί να επιστρέψει στην αφετηρία;

## Ιστορικό πλαίσιο

Οι Roy και Warshall μελέτησαν τη μεταβατική κλειστότητα, η οποία περιέχει τις συνδέσεις που προκύπτουν από διαδοχικές απευθείας διαδρομές. Το παράδειγμα εκφράζει την ίδια σχέση με κανόνες. [Floyd–Warshall](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm)

## Τι λέμε στο eyemind

Τα τρένα κινούνται και προς τις δύο κατευθύνσεις μεταξύ Άμστερνταμ και Βρυξελλών και μεταξύ Βρυξελλών και Παρισιού. Υπάρχει επίσης τρένο από το Παρίσι προς τη Λυών και από το Λονδίνο προς το Παρίσι.

## Τι συμπεραίνει το eyemind

```text
Άμστερνταμ συνδέεται με Βρυξέλλες.
Άμστερνταμ συνδέεται με Άμστερνταμ.
Άμστερνταμ συνδέεται με Παρίσι.
Άμστερνταμ συνδέεται με Λυών.
Λονδίνο είναι απρόσιτη από το Άμστερνταμ.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει τη μεταβατική κλειστότητα, μαζί με την επιστροφή στο Άμστερνταμ. Μόνο το Λονδίνο μένει απρόσιτο.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/train-network-el.le
node bin/eyemind.js --check-proof examples/proof/train-network-el-le.js examples/train-network-el.le
```
