# Σύνολο τιμολογίου

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/invoice-line-total-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/invoice-line-total-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/invoice-line-total-el-le.js) · [Αναφορά ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/invoice-line-total-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=invoice-line-total-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le)

## Το ερώτημα

Πόσο είναι το συνολικό ποσό του Τιμολογίου-Α;

## Ιστορικό πλαίσιο

Η προδιαγραφή Peppol BIS Billing διακρίνει τα ποσά των γραμμών ενός τιμολογίου από το άθροισμά τους. Το παράδειγμα υπολογίζει αυτό το άθροισμα για ένα μικρό τιμολόγιο. [Peppol BIS Billing](https://docs.peppol.eu/poacc/billing/3.0/bis/)

## Τι λέμε στο eyemind

Το τιμολόγιο έχει δύο γραμμές των 2,35 ευρώ και μία του 1,1 ευρώ. Κάθε ποσό γραμμής μετράει στο άθροισμα.

## Τι συμπεραίνει το eyemind

Τρεις γραμμές τιμολογίου, από τις οποίες οι δύο έχουν το ίδιο ποσό, δίνουν ακριβώς 5,8 ευρώ.

```text
Τιμολόγιο-Α ανέρχεται σε 5,8 ευρώ.
```

## Τι αποδεικνύει η απόδειξη

Η απόδειξη συγκεντρώνει και τα τρία ποσά. Οι δύο γραμμές των 2,35 ευρώ μετρούν η καθεμία χωριστά. Ο έλεγχος επιβεβαιώνει τις απαντήσεις σε σχέση με το πρόγραμμα με την ετυμηγορία **checked**.

## Δοκιμάστε το

Εκτελέστε το πρόγραμμα και ελέγξτε την αποθηκευμένη απόδειξη.

```sh
node bin/eyemind.js examples/invoice-line-total-el.le
node bin/eyemind.js --check-proof examples/proof/invoice-line-total-el-le.js examples/invoice-line-total-el.le
```
