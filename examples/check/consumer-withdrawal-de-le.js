// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'Ausgeschlossen', 'Onlineshop', 'Heizkesselreparatur', 'Artikel 16(a)')
struct('le:answer', 'Ausgeschlossen', 'Onlineshop', 'Gravurringbestellung', 'Artikel 16(c)')
struct('le:answer', 'Ausgeschlossen', 'Onlineshop', 'Gesichtscremebestellung', 'Artikel 16(e)')
struct('le:answer', 'Fristen', 'Onlineshop', 'Kopfhörerbestellung', date(2026, 3, 18))
struct('le:answer', 'Fristen', 'Onlineshop', 'Jackenbestellung', date(2026, 3, 18))
struct('le:answer', 'Fristen', 'Onlineshop', 'Sprachkursbuchung', date(2026, 3, 16))
struct('le:answer', 'Fristen', 'Onlineshop', 'Kaffeemaschinenbestellung', date(2026, 4, 24))
struct('le:answer', 'Wirksam', 'Onlineshop', 'Kopfhörerbestellung')
struct('le:answer', 'Wirksam', 'Onlineshop', 'Kaffeemaschinenbestellung')
struct('le:answer', 'Wirksam', 'Onlineshop', 'Sprachkursbuchung')
struct('le:answer', 'Verspätet', 'Onlineshop', 'Jackenbestellung')
struct('le:answer', 'Erstattungen', 'Onlineshop', 125, 'Kopfhörerbestellung', date(2026, 3, 29))
struct('le:answer', 'Erstattungen', 'Onlineshop', 210, 'Kaffeemaschinenbestellung', date(2026, 5, 4))
struct('le:answer', 'Erstattungen', 'Onlineshop', 300, 'Sprachkursbuchung', date(2026, 3, 24))
struct('le:answer', 'Zurückbehalten', 'Onlineshop', 'Kaffeemaschinenbestellung')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
