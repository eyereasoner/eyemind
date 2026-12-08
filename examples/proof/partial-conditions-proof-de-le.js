// Answers: each instance of a query() that holds.
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Ada', 'Ada', 'älter-als-65', 'Geburtsdatum')
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Ada', 'Ada', 'Einkommen-unter-Grenze', 'Einkommensangabe')
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Bo', 'Bo', 'älter-als-65', 'Beweisbestätigung')
struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Bo', 'Bo', 'Einkommen-unter-Grenze', 'Beweisbestätigung')
struct('le:answer', 'Ermäßigungspass', 'Probeanträge', 'Antrag-Ada', 'Ada')
struct('le:answer', 'Ermäßigungspass', 'Probeanträge', 'Antrag-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'Nachweise', A, B, C, D, E), [struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Ada', 'Ada', 'älter-als-65', 'Geburtsdatum'), struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Ada', 'Ada', 'Einkommen-unter-Grenze', 'Einkommensangabe'), struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Bo', 'Bo', 'älter-als-65', 'Beweisbestätigung'), struct('le:answer', 'Nachweise', 'Probeanträge', 'Antrag-Bo', 'Bo', 'Einkommen-unter-Grenze', 'Beweisbestätigung')])
called(von_belegt_durch('Probeanträge', F, G, H, I), [von_belegt_durch('Probeanträge', 'Antrag-Ada', 'Ada', 'älter-als-65', 'Geburtsdatum'), von_belegt_durch('Probeanträge', 'Antrag-Ada', 'Ada', 'Einkommen-unter-Grenze', 'Einkommensangabe'), von_belegt_durch('Probeanträge', 'Antrag-Bo', 'Bo', 'älter-als-65', 'Beweisbestätigung'), von_belegt_durch('Probeanträge', 'Antrag-Bo', 'Bo', 'Einkommen-unter-Grenze', 'Beweisbestätigung')])
called(struct('le:answer', 'Ermäßigungspass', J, K, L), [struct('le:answer', 'Ermäßigungspass', 'Probeanträge', 'Antrag-Ada', 'Ada'), struct('le:answer', 'Ermäßigungspass', 'Probeanträge', 'Antrag-Bo', 'Bo')])
called(struct('von_erfüllt_die_Bedingungen_für_den_Ermäßigungspass', 'Probeanträge', M, N), [struct('von_erfüllt_die_Bedingungen_für_den_Ermäßigungspass', 'Probeanträge', 'Antrag-Ada', 'Ada'), struct('von_erfüllt_die_Bedingungen_für_den_Ermäßigungspass', 'Probeanträge', 'Antrag-Bo', 'Bo')])
called(von_belegt_durch('Probeanträge', O, P, 'älter-als-65', Q), [von_belegt_durch('Probeanträge', 'Antrag-Ada', 'Ada', 'älter-als-65', 'Geburtsdatum'), von_belegt_durch('Probeanträge', 'Antrag-Bo', 'Bo', 'älter-als-65', 'Beweisbestätigung')])
called(von_belegt_durch('Probeanträge', 'Antrag-Ada', 'Ada', 'Einkommen-unter-Grenze', R), [von_belegt_durch('Probeanträge', 'Antrag-Ada', 'Ada', 'Einkommen-unter-Grenze', 'Einkommensangabe')])
called(von_belegt_durch('Probeanträge', 'Antrag-Bo', 'Bo', 'Einkommen-unter-Grenze', R), [von_belegt_durch('Probeanträge', 'Antrag-Bo', 'Bo', 'Einkommen-unter-Grenze', 'Beweisbestätigung')])
