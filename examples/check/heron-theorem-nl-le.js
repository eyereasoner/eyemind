// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'oppervlakten', 'zijden', 'rechthoekig', 6.0)
struct('le:answer', 'oppervlakten', 'zijden', 'gelijkzijdig', 0.4330127018922193)
struct('le:answer', 'oppervlakten', 'zijden', 'gelijkbenig', 12.0)
struct('le:answer', 'oppervlakten', 'zijden', 'ongelijkzijdig', 26.832815729997478)
struct('le:answer', 'oppervlakten', 'zijden', 'op één lijn', 0.0)
struct('le:answer', 'oppervlakten', 'zijden', 'gebroken lengtes', 5.84605155211618)
struct('le:answer', 'controles', 'zijden', 'rechthoekig')
struct('le:answer', 'controles', 'zijden', 'gelijkzijdig')
struct('le:answer', 'controles', 'zijden', 'gelijkbenig')
struct('le:answer', 'controles', 'zijden', 'ongelijkzijdig')
struct('le:answer', 'controles', 'zijden', 'op één lijn')
struct('le:answer', 'controles', 'zijden', 'gebroken lengtes')
struct('le:answer', 'statussen', 'zijden', 'rechthoekig', 'geldig')
struct('le:answer', 'statussen', 'zijden', 'gelijkzijdig', 'geldig')
struct('le:answer', 'statussen', 'zijden', 'gelijkbenig', 'geldig')
struct('le:answer', 'statussen', 'zijden', 'ongelijkzijdig', 'geldig')
struct('le:answer', 'statussen', 'zijden', 'gebroken lengtes', 'geldig')
struct('le:answer', 'statussen', 'zijden', 'op één lijn', 'ontaard')
struct('le:answer', 'statussen', 'zijden', 'te lang', 'ongeldig')
struct('le:answer', 'statussen', 'zijden', 'nulzijde', 'ongeldig')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
