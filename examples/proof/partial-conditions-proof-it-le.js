// Answers: each instance of a query() that holds.
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Ada', 'Ada', 'più-di-65', 'data-di-nascita')
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Ada', 'Ada', 'reddito-sotto-limite', 'dato-di-reddito')
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Bo', 'Bo', 'più-di-65', 'conferma-di-prova')
struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Bo', 'Bo', 'reddito-sotto-limite', 'conferma-di-prova')
struct('le:answer', 'carta sconto', 'domande fittizie', 'domanda-Ada', 'Ada')
struct('le:answer', 'carta sconto', 'domande fittizie', 'domanda-Bo', 'Bo')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'fondamenti', A, B, C, D, E), [struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Ada', 'Ada', 'più-di-65', 'data-di-nascita'), struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Ada', 'Ada', 'reddito-sotto-limite', 'dato-di-reddito'), struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Bo', 'Bo', 'più-di-65', 'conferma-di-prova'), struct('le:answer', 'fondamenti', 'domande fittizie', 'domanda-Bo', 'Bo', 'reddito-sotto-limite', 'conferma-di-prova')])
called(di_dimostra_tramite('domande fittizie', F, G, H, I), [di_dimostra_tramite('domande fittizie', 'domanda-Ada', 'Ada', 'più-di-65', 'data-di-nascita'), di_dimostra_tramite('domande fittizie', 'domanda-Ada', 'Ada', 'reddito-sotto-limite', 'dato-di-reddito'), di_dimostra_tramite('domande fittizie', 'domanda-Bo', 'Bo', 'più-di-65', 'conferma-di-prova'), di_dimostra_tramite('domande fittizie', 'domanda-Bo', 'Bo', 'reddito-sotto-limite', 'conferma-di-prova')])
called(struct('le:answer', 'carta sconto', J, K, L), [struct('le:answer', 'carta sconto', 'domande fittizie', 'domanda-Ada', 'Ada'), struct('le:answer', 'carta sconto', 'domande fittizie', 'domanda-Bo', 'Bo')])
called(di_soddisfa_le_condizioni_della_carta_sconto('domande fittizie', M, N), [di_soddisfa_le_condizioni_della_carta_sconto('domande fittizie', 'domanda-Ada', 'Ada'), di_soddisfa_le_condizioni_della_carta_sconto('domande fittizie', 'domanda-Bo', 'Bo')])
called(di_dimostra_tramite('domande fittizie', O, P, 'più-di-65', Q), [di_dimostra_tramite('domande fittizie', 'domanda-Ada', 'Ada', 'più-di-65', 'data-di-nascita'), di_dimostra_tramite('domande fittizie', 'domanda-Bo', 'Bo', 'più-di-65', 'conferma-di-prova')])
called(di_dimostra_tramite('domande fittizie', 'domanda-Ada', 'Ada', 'reddito-sotto-limite', R), [di_dimostra_tramite('domande fittizie', 'domanda-Ada', 'Ada', 'reddito-sotto-limite', 'dato-di-reddito')])
called(di_dimostra_tramite('domande fittizie', 'domanda-Bo', 'Bo', 'reddito-sotto-limite', R), [di_dimostra_tramite('domande fittizie', 'domanda-Bo', 'Bo', 'reddito-sotto-limite', 'conferma-di-prova')])
