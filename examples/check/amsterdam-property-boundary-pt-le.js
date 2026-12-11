// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'em-falta', 'árvores', 'árvore-centro', 'licitude', 'consentimento-vizinho')
struct('le:answer', 'em-falta', 'árvores', 'árvore-centro', 'direito-de-oposição', 'mais-alta-que-muro-divisório')
struct('le:answer', 'em-falta', 'árvores', 'árvore-centro', 'indemnização', 'data-interpelação')
struct('le:answer', 'em-falta', 'árvores', 'árvore-exterior', 'licitude', 'consentimento-vizinho')
struct('le:answer', 'em-falta', 'árvores', 'árvore-exterior', 'direito-de-oposição', 'mais-alta-que-muro-divisório')
struct('le:answer', 'em-falta', 'árvores', 'árvore-exterior', 'indemnização', 'data-interpelação')
struct('le:answer', 'centímetros', 'árvores', 'árvore-centro', 100, 'fictieve APV 2.75')
struct('le:answer', 'centímetros', 'árvores', 'árvore-exterior', 200, 'BW 5:42 lid 2')
struct('le:answer', 'metros', 'árvores', 'árvore-centro', 1)
struct('le:answer', 'metros', 'árvores', 'árvore-exterior', 2)

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
