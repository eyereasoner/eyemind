# Βρετανική ιθαγένεια

[Πρόγραμμα](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-el.le) · [Απαντήσεις](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-el.le) · [Απόδειξη](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-el-le.js) · [Έκθεση ελέγχου](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-el-le.js) · [Επεξεργαστής](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-el-le)

[Όλες οι γλωσσικές εκδόσεις](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Το ερώτημα

Η ενότητα 1 του British Nationality Act 1981 δίνει βρετανική ιθαγένεια σε όποιον γεννιέται στο Ηνωμένο Βασίλειο μετά την έναρξη ισχύος, αν ένας γονέας ήταν τότε πολίτης ή εγκατεστημένος εκεί. Ένα έκθετο νεογνό αντιμετωπίζεται το ίδιο, εκτός αν αποδειχθεί το αντίθετο. Ποια από τα δέκα πρόσωπα έχουν ιθαγένεια;

## Ιστορικό πλαίσιο

Οι κύριες διατάξεις του νόμου τέθηκαν σε ισχύ την 1η Ιανουαρίου 1983. Το 1986 οι Sergot, Sadri, Kowalski, Kriwaczek, Hammond και Cory δημοσίευσαν την τυποποίησή του ως λογικό πρόγραμμα. Το παράδειγμα ακολουθεί αυτή τη δουλειά σε Logical English, που ανέπτυξαν ο Kowalski και οι συνεργάτες του. [Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

## Τι λέμε στο eyemind

Κάθε εδάφιο της ενότητας 1 είναι ένας κανόνας. Ένας γονέας πληροί τις προϋποθέσεις ως πολίτης ή ως εγκατεστημένος το αργότερο κατά τη γέννηση· η εσοχή ομαδοποιεί τις εναλλακτικές. Η Γκουέν είναι πολίτης βάσει παλαιότερου δικαίου, δοσμένο ως γεγονός.

## Τι συμπεραίνει το eyemind

```text
Εύα έχει βρετανική ιθαγένεια.
Γκουέν έχει βρετανική ιθαγένεια.
Άννα έχει βρετανική ιθαγένεια.
Μπεν έχει βρετανική ιθαγένεια.
Φαρίντ είναι γονέας που πληροί τις προϋποθέσεις για Άννα.
Γκουέν είναι γονέας που πληροί τις προϋποθέσεις για Ούγκο.
Άννα είναι γονέας που πληροί τις προϋποθέσεις για Μπεν.
Άννα είναι γονέας που πληροί τις προϋποθέσεις για Τζο.
```

## Τι αποδεικνύει η απόδειξη

Το αποτέλεσμα **checked** επιβεβαιώνει ότι κάθε ιθαγένεια προκύπτει από έναν από τους δύο κανόνες, του Μπεν μέσω της παραγόμενης ιθαγένειας της Άννας, και ότι για την Εύα δεν υπάρχει ανταπόδειξη.

## Δοκιμάστε το

```sh
node bin/eyemind.js examples/british-citizenship-el.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-el-le.js examples/british-citizenship-el.le
```

Αλλάξτε την ημερομηνία εγκατάστασης του Ιβάν σε `1999-01-01`: η Ντάρα αποκτά τότε ιθαγένεια, και η έξοδος δείχνει απόκλιση από τις αναμενόμενες απαντήσεις.
