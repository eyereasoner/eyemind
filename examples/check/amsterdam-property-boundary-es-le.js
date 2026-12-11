// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'faltantes', 'árboles', 'árbol-centro', 'licitud', 'consentimiento-vecino')
struct('le:answer', 'faltantes', 'árboles', 'árbol-centro', 'derecho-de-oposición', 'más-alto-que-muro-medianero')
struct('le:answer', 'faltantes', 'árboles', 'árbol-centro', 'indemnización', 'fecha-requerimiento')
struct('le:answer', 'faltantes', 'árboles', 'árbol-exterior', 'licitud', 'consentimiento-vecino')
struct('le:answer', 'faltantes', 'árboles', 'árbol-exterior', 'derecho-de-oposición', 'más-alto-que-muro-medianero')
struct('le:answer', 'faltantes', 'árboles', 'árbol-exterior', 'indemnización', 'fecha-requerimiento')
struct('le:answer', 'centímetros', 'árboles', 'árbol-centro', 100, 'fictieve APV 2.75')
struct('le:answer', 'centímetros', 'árboles', 'árbol-exterior', 200, 'BW 5:42 lid 2')
struct('le:answer', 'metros', 'árboles', 'árbol-centro', 1)
struct('le:answer', 'metros', 'árboles', 'árbol-exterior', 2)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
