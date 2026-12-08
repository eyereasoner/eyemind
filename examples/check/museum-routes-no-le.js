// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'ruter', 'åpne dører', 'inngangen', 'gårdsrommet', 'galleriet')
struct('le:answer', 'ruter', 'åpne dører', 'gårdsrommet', 'østlige sal', 'vestlige sal')
struct('le:answer', 'ruter', 'åpne dører', 'galleriet', 'vestlige sal', 'atriet')
struct('le:answer', 'ruter', 'stengt atrium', 'inngangen', 'gårdsrommet', 'galleriet')
struct('le:answer', 'ruter', 'stengt atrium', 'gårdsrommet', 'østlige sal', 'vestlige sal')
struct('le:answer', 'ruter', 'stengt atrium', 'galleriet', 'vestlige sal', 'atriet')
struct('le:answer', 'tilgang', 'åpne dører')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
