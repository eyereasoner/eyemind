// Answers: each instance of a query() that holds.
struct('le:answer', 'Cele', 'Centrum')
struct('le:answer', 'Cele', 'Południe')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('ma_połączenie_do_stacji', 'Północ', 'Centrum'), clause(1), {A: 'Północ', B: 'Centrum'}, [struct('ma_bezpośrednie_połączenie_do_stacji', 'Północ', 'Centrum')])
step(struct('ma_połączenie_do_stacji', 'Centrum', 'Południe'), clause(1), {A: 'Centrum', B: 'Południe'}, [struct('ma_bezpośrednie_połączenie_do_stacji', 'Centrum', 'Południe')])
step(struct('ma_połączenie_do_stacji', 'Zachód', 'Południe'), clause(1), {A: 'Zachód', B: 'Południe'}, [struct('ma_bezpośrednie_połączenie_do_stacji', 'Zachód', 'Południe')])
step(struct('ma_połączenie_do_stacji', 'Północ', 'Południe'), clause(2), {A: 'Północ', B: 'Centrum', C: 'Południe'}, [struct('ma_bezpośrednie_połączenie_do_stacji', 'Północ', 'Centrum'), struct('ma_połączenie_do_stacji', 'Centrum', 'Południe')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('ma_połączenie_do_stacji', A, B), [struct('ma_połączenie_do_stacji', 'Północ', 'Centrum'), struct('ma_połączenie_do_stacji', 'Centrum', 'Południe'), struct('ma_połączenie_do_stacji', 'Zachód', 'Południe'), struct('ma_połączenie_do_stacji', 'Północ', 'Południe')])
called(struct('le:answer', 'Cele', A), [struct('le:answer', 'Cele', 'Centrum'), struct('le:answer', 'Cele', 'Południe')])
called(struct('ma_połączenie_do_stacji', 'Północ', B), [struct('ma_połączenie_do_stacji', 'Północ', 'Centrum'), struct('ma_połączenie_do_stacji', 'Północ', 'Południe')])
called(struct('ma_połączenie_do_stacji', 'Centrum', C), [struct('ma_połączenie_do_stacji', 'Centrum', 'Południe')])
called(struct('ma_połączenie_do_stacji', 'Południe', C), [])
