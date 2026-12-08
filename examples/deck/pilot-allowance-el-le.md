# Πιλοτικό συμπλήρωμα εισοδήματος

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/pilot-allowance-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pilot-allowance-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pilot-allowance-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pilot-allowance-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=pilot-allowance-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le)

## Το ερώτημα

Πόσο είναι το συμπλήρωμα κάτω από το εισοδηματικό όριο; Τι συμβαίνει ακριβώς στο όριο;

## Ιστορικό πλαίσιο

Ο ολλανδικός νόμος περί συμμετοχής του 2015 προβλέπει συμπλήρωμα εισοδήματος έως το κοινωνικό ελάχιστο. Το υποθετικό πρόγραμμα παρουσιάζει τον υπολογισμό για σταθερό όριο. [Participatiewet](https://nl.wikipedia.org/wiki/Participatiewet)

## Τι λέμε στο eyemind

Το όριο είναι 200000 λεπτά του ευρώ. Το εισόδημα και το συμπλήρωμα μετρώνται σε εκατοστά του λεπτού ώστε η αφαίρεση να είναι ακριβής.

## Τι συμπεραίνει το eyemind

```text
δοκιμαστική αίτηση λαμβάνει απόφαση έγκριση.
οριακή περίπτωση λαμβάνει απόφαση απόρριψη.
δοκιμαστική αίτηση λαμβάνει συμπλήρωμα 1234568 εκατοστά του λεπτού του ευρώ.
οριακή περίπτωση λαμβάνει συμπλήρωμα 0 εκατοστά του λεπτού του ευρώ.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει 12345,68 λεπτά του ευρώ για τη δοκιμαστική αίτηση και μηδενικό συμπλήρωμα στο όριο.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/pilot-allowance-el.le
node bin/eyemind.js --check-proof examples/proof/pilot-allowance-el-le.js examples/pilot-allowance-el.le
```
