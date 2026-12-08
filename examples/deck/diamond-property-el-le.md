# Ιδιότητα διαμαντιού

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/diamond-property-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diamond-property-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diamond-property-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diamond-property-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=diamond-property-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le)

## Το ερώτημα

Ποιοι γράφοι έχουν την ιδιότητα διαμαντιού μετά την προσθήκη βρόχων;

## Ιστορικό πλαίσιο

Ο Bezem τυποποίησε στο Isabelle τη διατήρηση της ιδιότητας διαμαντιού υπό ανακλαστική κλειστότητα. Εδώ ελέγχουμε τρεις συγκεκριμένους πεπερασμένους γράφους. [Marc Bezem, Isabelle](https://isabelle.in.tum.de/library/HOL/HOL-Examples/Coherent.html)

## Τι λέμε στο eyemind

Δύο βήματα από έναν κόμβο πρέπει να οδηγούν σε κοινό κόμβο με ένα ακόμη βήμα σε κάθε κλάδο. Η κλειστότητα προσθέτει βρόχο σε κάθε κόμβο.

## Τι συμπεραίνει το eyemind

```text
αρχική έχει κρίση διαμαντιού ισχύει.
ανακλαστική κλειστότητα έχει κρίση διαμαντιού ισχύει.
αριστερά και δεξιά συναντώνται στον κόμβο κορυφή στη σχέση ανακλαστική κλειστότητα.
ανακλαστική κλειστότητα έχει κρίση διαμαντιού ισχύει.
αρχική έχει κρίση διαμαντιού αποτυγχάνει.
αρχική έχει κρίση διαμαντιού αποτυγχάνει.
ανακλαστική κλειστότητα έχει κρίση διαμαντιού αποτυγχάνει.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει ότι η κλειστότητα διορθώνει τη μεμονωμένη ακμή, διατηρεί την ενωμένη διακλάδωση και αφήνει ανοικτή την ανοικτή διακλάδωση.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/diamond-property-el.le
node bin/eyemind.js --check-proof examples/proof/diamond-property-el-le.js examples/diamond-property-el.le
```
