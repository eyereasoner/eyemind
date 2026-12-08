# Κάμψη δοκών

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/beam-bending-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beam-bending-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beam-bending-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beam-bending-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=beam-bending-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le)

## Το ερώτημα

Ποια από τις τέσσερις δοκούς υπερβαίνει το όριο της τάσης κάμψης;

## Ιστορικό πλαίσιο

Η θεωρία Euler και Bernoulli συνδέει την κάμψη με το φορτίο και τη γεωμετρία της δοκού. Εδώ μια αμφιέρειστη δοκός δέχεται σημειακό φορτίο στο κέντρο της. [Euler–Bernoulli](https://en.wikipedia.org/wiki/Euler%E2%80%93Bernoulli_beam_theory)

## Τι λέμε στο eyemind

Η μέγιστη ροπή είναι P×L/4 και το μέτρο αντίστασης της ορθογωνικής διατομής είναι W×H²/6. Ο κανόνας υπολογίζει την τάση σε kPa και συγκρίνει το κλάσμα με το όριο.

## Τι συμπεραίνει το eyemind

```text
ελαφρύ ράφι έχει τάση κάμψης 8333,333333333334 kPa.
δοκός δαπέδου έχει τάση κάμψης 11250 kPa.
υπερφορτωμένη δοκός έχει τάση κάμψης 22500 kPa.
ψηλότερη δοκός έχει τάση κάμψης 5000 kPa.
ελαφρύ ράφι έχει αξιολόγηση εντός ορίου.
δοκός δαπέδου έχει αξιολόγηση εντός ορίου.
ψηλότερη δοκός έχει αξιολόγηση εντός ορίου.
υπερφορτωμένη δοκός έχει αξιολόγηση πάνω από το όριο.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει ότι μόνο το φορτίο 10 000 N οδηγεί σε τάση πάνω από 12 000 kPa. Η σύγκριση χρησιμοποιεί ακριβή χιαστί γινόμενα.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/beam-bending-el.le
node bin/eyemind.js --check-proof examples/proof/beam-bending-el-le.js examples/beam-bending-el.le
```
