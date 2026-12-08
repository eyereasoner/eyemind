// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'arealer', 'sider', 'rettvinklet', 6.0)
struct('le:answer', 'arealer', 'sider', 'likesidet', 0.4330127018922193)
struct('le:answer', 'arealer', 'sider', 'likebeint', 12.0)
struct('le:answer', 'arealer', 'sider', 'ulikbeint', 26.832815729997478)
struct('le:answer', 'arealer', 'sider', 'kollineær', 0.0)
struct('le:answer', 'arealer', 'sider', 'brøksider', 5.84605155211618)
struct('le:answer', 'kontroller', 'sider', 'rettvinklet')
struct('le:answer', 'kontroller', 'sider', 'likesidet')
struct('le:answer', 'kontroller', 'sider', 'likebeint')
struct('le:answer', 'kontroller', 'sider', 'ulikbeint')
struct('le:answer', 'kontroller', 'sider', 'kollineær')
struct('le:answer', 'kontroller', 'sider', 'brøksider')
struct('le:answer', 'statuser', 'sider', 'rettvinklet', 'gyldig')
struct('le:answer', 'statuser', 'sider', 'likesidet', 'gyldig')
struct('le:answer', 'statuser', 'sider', 'likebeint', 'gyldig')
struct('le:answer', 'statuser', 'sider', 'ulikbeint', 'gyldig')
struct('le:answer', 'statuser', 'sider', 'brøksider', 'gyldig')
struct('le:answer', 'statuser', 'sider', 'kollineær', 'degenerert')
struct('le:answer', 'statuser', 'sider', 'for lang', 'ugyldig')
struct('le:answer', 'statuser', 'sider', 'nullside', 'ugyldig')

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
