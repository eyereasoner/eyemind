// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'excluidos', 'tienda online', 'reparación-caldera', 'artículo 16(a)')
struct('le:answer', 'excluidos', 'tienda online', 'pedido-anillo-grabado', 'artículo 16(c)')
struct('le:answer', 'excluidos', 'tienda online', 'pedido-crema-facial', 'artículo 16(e)')
struct('le:answer', 'plazos', 'tienda online', 'pedido-auriculares', date(2026, 3, 18))
struct('le:answer', 'plazos', 'tienda online', 'pedido-chaqueta', date(2026, 3, 18))
struct('le:answer', 'plazos', 'tienda online', 'pedido-curso-de-idiomas', date(2026, 3, 16))
struct('le:answer', 'plazos', 'tienda online', 'pedido-cafetera', date(2026, 4, 24))
struct('le:answer', 'válidos', 'tienda online', 'pedido-auriculares')
struct('le:answer', 'válidos', 'tienda online', 'pedido-cafetera')
struct('le:answer', 'válidos', 'tienda online', 'pedido-curso-de-idiomas')
struct('le:answer', 'tardíos', 'tienda online', 'pedido-chaqueta')
struct('le:answer', 'reembolsos', 'tienda online', 125, 'pedido-auriculares', date(2026, 3, 29))
struct('le:answer', 'reembolsos', 'tienda online', 210, 'pedido-cafetera', date(2026, 5, 4))
struct('le:answer', 'reembolsos', 'tienda online', 300, 'pedido-curso-de-idiomas', date(2026, 3, 24))
struct('le:answer', 'retenidos', 'tienda online', 'pedido-cafetera')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
