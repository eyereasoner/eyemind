// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'wyniki', 'dossier-Zoë', 'dossier-Zoë', 'dystans marszu', 3)
struct('le:answer', 'wyniki', 'dossier-Zoë', 'dossier-Zoë', 'samodzielne przemieszczanie się', 2)
struct('le:answer', 'wyniki', 'dossier-Zoë', 'dossier-Zoë', 'korzystanie z transportu', 1)
struct('le:answer', 'wyniki', 'dossier-Milan', 'dossier-Milan', 'dystans marszu', 4)
struct('le:answer', 'wyniki', 'dossier-Milan', 'dossier-Milan', 'samodzielne przemieszczanie się', 3)
struct('le:answer', 'wyniki', 'dossier-Samira', 'dossier-Samira', 'dystans marszu', 1)
struct('le:answer', 'wyniki', 'dossier-Samira', 'dossier-Samira', 'samodzielne przemieszczanie się', 2)
struct('le:answer', 'wyniki', 'dossier-Samira', 'dossier-Samira', 'korzystanie z transportu', 3)
struct('le:answer', 'brakujące-wyniki', 'dossier-Milan', 'dossier-Milan', 'Europejska Karta Niepełnosprawności', 'korzystanie z transportu')
struct('le:answer', 'ocena', 'dossier-Zoë', 'dossier-Zoë', 'Europejska Karta Niepełnosprawności', 'nieuprawniona')
struct('le:answer', 'ocena', 'dossier-Zoë', 'dossier-Zoë', 'zastrzeżone miejsce parkingowe', 'uprawniona')
struct('le:answer', 'ocena', 'dossier-Milan', 'dossier-Milan', 'Europejska Karta Niepełnosprawności', 'niekompletna')
struct('le:answer', 'ocena', 'dossier-Milan', 'dossier-Milan', 'zastrzeżone miejsce parkingowe', 'uprawniona')
struct('le:answer', 'ocena', 'dossier-Samira', 'dossier-Samira', 'zastrzeżone miejsce parkingowe', 'nieuprawniona')
struct('le:answer', 'ocena', 'dossier-Samira', 'dossier-Samira', 'Europejska Karta Niepełnosprawności', 'uprawniona')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
