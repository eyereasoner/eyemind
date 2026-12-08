# Ταχύτερες διαδρομές

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/shortest-path-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/shortest-path-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/shortest-path-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/shortest-path-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=shortest-path-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le)

## Το ερώτημα

Ποιες είναι οι ταχύτερες διαδρομές από το αίθριο προς το λιμάνι;

## Ιστορικό πλαίσιο

Το 1959 ο Dijkstra μελέτησε τις συντομότερες διαδρομές σε γράφους με βάρη. Εδώ ένα μικρό όριο επιτρέπει να απαριθμήσουμε τις διαδρομές. [Edsger W. Dijkstra (1959)](https://www.cs.utexas.edu/~EWD/ewd08xx/EWD841a.PDF)

## Τι λέμε στο eyemind

Κάθε διαδρομή περιλαμβάνει το πολύ τέσσερις δρόμους και δεν επιστρέφει στην αφετηρία. Ο απευθείας δρόμος απαιτεί δεκαπέντε λεπτά.

## Τι συμπεραίνει το eyemind

```text
[αίθριο, βιβλιοθήκη, λιμάνι] είναι ταχύτερη διαδρομή από αίθριο προς λιμάνι σε 10 λεπτά.
[αίθριο, κήπος, λιμάνι] είναι ταχύτερη διαδρομή από αίθριο προς λιμάνι σε 10 λεπτά.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει δύο διαδρομές δέκα λεπτών, μέσω της βιβλιοθήκης και μέσω του κήπου.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/shortest-path-el.le
node bin/eyemind.js --check-proof examples/proof/shortest-path-el-le.js examples/shortest-path-el.le
```
