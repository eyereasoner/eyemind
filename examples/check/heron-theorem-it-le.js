// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'aree', 'lati', 'rettangolo', 6.0)
struct('le:answer', 'aree', 'lati', 'equilatero', 0.4330127018922193)
struct('le:answer', 'aree', 'lati', 'isoscele', 12.0)
struct('le:answer', 'aree', 'lati', 'scaleno', 26.832815729997478)
struct('le:answer', 'aree', 'lati', 'allineato', 0.0)
struct('le:answer', 'aree', 'lati', 'lati frazionari', 5.84605155211618)
struct('le:answer', 'verifiche', 'lati', 'rettangolo')
struct('le:answer', 'verifiche', 'lati', 'equilatero')
struct('le:answer', 'verifiche', 'lati', 'isoscele')
struct('le:answer', 'verifiche', 'lati', 'scaleno')
struct('le:answer', 'verifiche', 'lati', 'allineato')
struct('le:answer', 'verifiche', 'lati', 'lati frazionari')
struct('le:answer', 'stati', 'lati', 'rettangolo', 'valido')
struct('le:answer', 'stati', 'lati', 'equilatero', 'valido')
struct('le:answer', 'stati', 'lati', 'isoscele', 'valido')
struct('le:answer', 'stati', 'lati', 'scaleno', 'valido')
struct('le:answer', 'stati', 'lati', 'lati frazionari', 'valido')
struct('le:answer', 'stati', 'lati', 'allineato', 'degenere')
struct('le:answer', 'stati', 'lati', 'lato troppo lungo', 'non valido')
struct('le:answer', 'stati', 'lati', 'lato nullo', 'non valido')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
