// Answers: each instance of a query() that holds.
struct('le:answer', 'decyzje', 'przypadki próbne', 'wniosek próbny', 'przyznano')
struct('le:answer', 'decyzje', 'przypadki próbne', 'przypadek graniczny', 'odmówiono')
struct('le:answer', 'kwoty', 'przypadki próbne', 'wniosek próbny', 1234568)
struct('le:answer', 'kwoty', 'przypadki próbne', 'przypadek graniczny', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'decyzje', A, B, C), [struct('le:answer', 'decyzje', 'przypadki próbne', 'wniosek próbny', 'przyznano'), struct('le:answer', 'decyzje', 'przypadki próbne', 'przypadek graniczny', 'odmówiono')])
called(struct('otrzymuje_decyzję', 'przypadki próbne', D, E), [struct('otrzymuje_decyzję', 'przypadki próbne', 'wniosek próbny', 'przyznano'), struct('otrzymuje_decyzję', 'przypadki próbne', 'przypadek graniczny', 'odmówiono')])
called(struct('le:answer', 'kwoty', F, G, H), [struct('le:answer', 'kwoty', 'przypadki próbne', 'wniosek próbny', 1234568), struct('le:answer', 'kwoty', 'przypadki próbne', 'przypadek graniczny', 0)])
called(otrzymuje_dodatek_setnych_eurocenta('przypadki próbne', I, J), [otrzymuje_dodatek_setnych_eurocenta('przypadki próbne', 'wniosek próbny', 1234568), otrzymuje_dodatek_setnych_eurocenta('przypadki próbne', 'przypadek graniczny', 0)])
