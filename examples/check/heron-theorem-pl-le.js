// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'pola', 'boki', 'prostokątny', 6.0)
struct('le:answer', 'pola', 'boki', 'równoboczny', 0.4330127018922193)
struct('le:answer', 'pola', 'boki', 'równoramienny', 12.0)
struct('le:answer', 'pola', 'boki', 'różnoboczny', 26.832815729997478)
struct('le:answer', 'pola', 'boki', 'współliniowy', 0.0)
struct('le:answer', 'pola', 'boki', 'boki ułamkowe', 5.84605155211618)
struct('le:answer', 'sprawdzenia', 'boki', 'prostokątny')
struct('le:answer', 'sprawdzenia', 'boki', 'równoboczny')
struct('le:answer', 'sprawdzenia', 'boki', 'równoramienny')
struct('le:answer', 'sprawdzenia', 'boki', 'różnoboczny')
struct('le:answer', 'sprawdzenia', 'boki', 'współliniowy')
struct('le:answer', 'sprawdzenia', 'boki', 'boki ułamkowe')
struct('le:answer', 'stany', 'boki', 'prostokątny', 'poprawny')
struct('le:answer', 'stany', 'boki', 'równoboczny', 'poprawny')
struct('le:answer', 'stany', 'boki', 'równoramienny', 'poprawny')
struct('le:answer', 'stany', 'boki', 'różnoboczny', 'poprawny')
struct('le:answer', 'stany', 'boki', 'boki ułamkowe', 'poprawny')
struct('le:answer', 'stany', 'boki', 'współliniowy', 'zdegenerowany')
struct('le:answer', 'stany', 'boki', 'za długi', 'niepoprawny')
struct('le:answer', 'stany', 'boki', 'bok zerowy', 'niepoprawny')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
