# Αιτήματα πρόσβασης σε ροή Jelly

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-el.le) · [Δεδομένα](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-el.ttl) · [Δεδομένα](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-el.jelly) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-el.le) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)

## Το ερώτημα

Ποια αιτήματα επιτρέπουν την πρόσβαση στο αντίστοιχο τμήμα;

## Ιστορικό πλαίσιο

Το Jelly αναπτύχθηκε ως δυαδική μορφή RDF και για ροές δεδομένων. Κάθε μήνυμα περιέχει ένα ή περισσότερα αιτήματα πρόσβασης. [Jelly](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

## Τι λέμε στο eyemind

Ένα αίτημα εγκρίνεται όταν το επίπεδο της κάρτας φτάνει το ελάχιστο επίπεδο του τμήματος. Οι απαιτήσεις ισχύουν για κάθε μήνυμα.

## Τι συμπεραίνει το eyemind

Τα αιτήματα της Alice και του Dave εγκρίνονται. Τα αιτήματα του Bob και της Erin απορρίπτονται.

```text
ex:request1 εγκρίνεται.
ex:request2 απορρίπτεται.
ex:request3 εγκρίνεται.
ex:request4 απορρίπτεται.
```

## Δοκιμάστε το

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-el.le examples/data/badge-requests-el.ttl examples/data/badge-requests-el.jelly
```
