// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'áreas', 'lados', 'retângulo', 6.0)
struct('le:answer', 'áreas', 'lados', 'equilátero', 0.4330127018922193)
struct('le:answer', 'áreas', 'lados', 'isósceles', 12.0)
struct('le:answer', 'áreas', 'lados', 'escaleno', 26.832815729997478)
struct('le:answer', 'áreas', 'lados', 'colinear', 0.0)
struct('le:answer', 'áreas', 'lados', 'lados fracionários', 5.84605155211618)
struct('le:answer', 'verificações', 'lados', 'retângulo')
struct('le:answer', 'verificações', 'lados', 'equilátero')
struct('le:answer', 'verificações', 'lados', 'isósceles')
struct('le:answer', 'verificações', 'lados', 'escaleno')
struct('le:answer', 'verificações', 'lados', 'colinear')
struct('le:answer', 'verificações', 'lados', 'lados fracionários')
struct('le:answer', 'estados', 'lados', 'retângulo', 'válido')
struct('le:answer', 'estados', 'lados', 'equilátero', 'válido')
struct('le:answer', 'estados', 'lados', 'isósceles', 'válido')
struct('le:answer', 'estados', 'lados', 'escaleno', 'válido')
struct('le:answer', 'estados', 'lados', 'lados fracionários', 'válido')
struct('le:answer', 'estados', 'lados', 'colinear', 'degenerado')
struct('le:answer', 'estados', 'lados', 'lado demasiado longo', 'inválido')
struct('le:answer', 'estados', 'lados', 'lado nulo', 'inválido')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
