// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'binary', 'component arithmetic', 'add', [3, 4], [1, 2], [4, 6])
struct('le:answer', 'binary', 'component arithmetic', 'subtract', [3, 4], [1, 2], [2, 2])
struct('le:answer', 'binary', 'component arithmetic', 'multiply', [3, 4], [1, 2], [-5, 10])
struct('le:answer', 'binary', 'component arithmetic', 'divide', [-5, 10], [1, 2], [3.0, 4.0])
struct('le:answer', 'binary', 'component arithmetic', 'divide', [3, 4], [1, 2], [2.2, -0.4])
struct('le:answer', 'binary', 'component arithmetic', 'multiply', [0, 1], [0, 1], [-1, 0])
struct('le:answer', 'binary', 'component arithmetic', 'norm_multiplicative', [3, 4], [1, 2], [25, 5, 125])
struct('le:answer', 'binary', 'component arithmetic', 'integer_power', [1, 1], 3, [-2, 2])
struct('le:answer', 'binary', 'component arithmetic', 'integer_power', [1, 1], 8, [16, 0])
struct('le:answer', 'binary', 'component arithmetic', 'complex_power', [-1, 0], [0.5, 0], [6.123233995736766e-17, 1.0])
struct('le:answer', 'binary', 'component arithmetic', 'complex_power', [2.718281828459045, 0], [0, 3.141592653589793], [-1.0, 1.2246467991473532e-16])
struct('le:answer', 'binary', 'component arithmetic', 'complex_power', [0, 1], [0, 1], [0.20787957635076193, 0.0])
struct('le:answer', 'binary', 'component arithmetic', 'complex_power', [2.718281828459045, 0], [-1.57079632679, 0], [0.20787957635177984, 0.0])
struct('le:answer', 'binary', 'component arithmetic', 'log', [0, 1], [0, 1], [1.0, 0.0])
struct('le:answer', 'unary', 'component arithmetic', 'multiply_by_conjugate', [3, 4], [25, 0])
struct('le:answer', 'unary', 'component arithmetic', 'multiply_by_conjugate', [1, 2], [5, 0])
struct('le:answer', 'unary', 'component arithmetic', 'modulus', [3, 4], 5.0)
struct('le:answer', 'unary', 'component arithmetic', 'modulus', [1, 2], 2.23606797749979)
struct('le:answer', 'unary', 'component arithmetic', 'principal_root', -1, [0, 1.0])
struct('le:answer', 'unary', 'component arithmetic', 'log', [-1, 0], [0.0, 3.141592653589793])
struct('le:answer', 'unary', 'component arithmetic', 'asin', [2, 0], [1.5707963267948966, 1.3169578969248166])
struct('le:answer', 'unary', 'component arithmetic', 'acos', [2, 0], [0.0, -1.3169578969248166])
struct('le:answer', 'unary', 'component arithmetic', 'atan', [1, 2], [1.3389725222944935, 0.402359478108525])
struct('le:answer', 'round trips', 'component arithmetic', 'sin', 'asin', [2, 0], [1.9999999999999998, 1.0605752387249067e-16])
struct('le:answer', 'round trips', 'component arithmetic', 'cos', 'acos', [2, 0], [1.9999999999999998, 0.0])
struct('le:answer', 'round trips', 'component arithmetic', 'tan', 'atan', [1, 2], [1.0, 1.9999999999999996])

// Proof check (SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
