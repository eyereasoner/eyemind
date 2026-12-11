// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'arealer', 'sider', 'retvinklet', 6.0)
struct('le:answer', 'arealer', 'sider', 'ligesidet', 0.4330127018922193)
struct('le:answer', 'arealer', 'sider', 'ligebenet', 12.0)
struct('le:answer', 'arealer', 'sider', 'uligesidet', 26.832815729997478)
struct('le:answer', 'arealer', 'sider', 'kollineær', 0.0)
struct('le:answer', 'arealer', 'sider', 'brøksider', 5.84605155211618)
struct('le:answer', 'kontroller', 'sider', 'retvinklet')
struct('le:answer', 'kontroller', 'sider', 'ligesidet')
struct('le:answer', 'kontroller', 'sider', 'ligebenet')
struct('le:answer', 'kontroller', 'sider', 'uligesidet')
struct('le:answer', 'kontroller', 'sider', 'kollineær')
struct('le:answer', 'kontroller', 'sider', 'brøksider')
struct('le:answer', 'statusser', 'sider', 'retvinklet', 'gyldig')
struct('le:answer', 'statusser', 'sider', 'ligesidet', 'gyldig')
struct('le:answer', 'statusser', 'sider', 'ligebenet', 'gyldig')
struct('le:answer', 'statusser', 'sider', 'uligesidet', 'gyldig')
struct('le:answer', 'statusser', 'sider', 'brøksider', 'gyldig')
struct('le:answer', 'statusser', 'sider', 'kollineær', 'degenereret')
struct('le:answer', 'statusser', 'sider', 'for lang', 'ugyldig')
struct('le:answer', 'statusser', 'sider', 'nulside', 'ugyldig')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
