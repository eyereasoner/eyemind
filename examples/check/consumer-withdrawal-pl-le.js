// Checked answers: these follow from the input program and are every answer of its questions.
struct('le:answer', 'wyłączone', 'sklep-internetowy', 'naprawa-kotła', 'artykuł 16(a)')
struct('le:answer', 'wyłączone', 'sklep-internetowy', 'zamówienie-grawerowanego-pierścionka', 'artykuł 16(c)')
struct('le:answer', 'wyłączone', 'sklep-internetowy', 'zamówienie-kremu-do-twarzy', 'artykuł 16(e)')
struct('le:answer', 'terminy', 'sklep-internetowy', 'zamówienie-słuchawek', date(2026, 3, 18))
struct('le:answer', 'terminy', 'sklep-internetowy', 'zamówienie-kurtki', date(2026, 3, 18))
struct('le:answer', 'terminy', 'sklep-internetowy', 'zamówienie-kursu-językowego', date(2026, 3, 16))
struct('le:answer', 'terminy', 'sklep-internetowy', 'zamówienie-ekspresu-do-kawy', date(2026, 4, 24))
struct('le:answer', 'skuteczne', 'sklep-internetowy', 'zamówienie-słuchawek')
struct('le:answer', 'skuteczne', 'sklep-internetowy', 'zamówienie-ekspresu-do-kawy')
struct('le:answer', 'skuteczne', 'sklep-internetowy', 'zamówienie-kursu-językowego')
struct('le:answer', 'spóźnione', 'sklep-internetowy', 'zamówienie-kurtki')
struct('le:answer', 'zwroty', 'sklep-internetowy', 125, 'zamówienie-słuchawek', date(2026, 3, 29))
struct('le:answer', 'zwroty', 'sklep-internetowy', 210, 'zamówienie-ekspresu-do-kawy', date(2026, 5, 4))
struct('le:answer', 'zwroty', 'sklep-internetowy', 300, 'zamówienie-kursu-językowego', date(2026, 3, 24))
struct('le:answer', 'wstrzymane', 'sklep-internetowy', 'zamówienie-ekspresu-do-kawy')

// Proof check (LS-SPEC 11.2-11.6):
// Questions: every claim is an answer, and every required answer is claimed.
// Call tables: every consulted table matches its one-level expansion against the program.
// Derived listings: every consulted listing is closed under the forward rules.
// Replay: every required firing replays from no bindings; primitives, controls and
// Skolem witnesses are checked at the bindings where they run.
// Evidence: every recorded step, call table and listing is used by the check.

verdict('checked')
