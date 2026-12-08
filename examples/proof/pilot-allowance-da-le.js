// Answers: each instance of a query() that holds.
struct('le:answer', 'afgørelser', 'testtilfælde', 'testansøgning', 'bevilget')
struct('le:answer', 'afgørelser', 'testtilfælde', 'grænsetilfælde', 'afvist')
struct('le:answer', 'beløb', 'testtilfælde', 'testansøgning', 1234568)
struct('le:answer', 'beløb', 'testtilfælde', 'grænsetilfælde', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'afgørelser', A, B, C), [struct('le:answer', 'afgørelser', 'testtilfælde', 'testansøgning', 'bevilget'), struct('le:answer', 'afgørelser', 'testtilfælde', 'grænsetilfælde', 'afvist')])
called(struct('får_afgørelsen', 'testtilfælde', D, E), [struct('får_afgørelsen', 'testtilfælde', 'testansøgning', 'bevilget'), struct('får_afgørelsen', 'testtilfælde', 'grænsetilfælde', 'afvist')])
called(struct('le:answer', 'beløb', F, G, H), [struct('le:answer', 'beløb', 'testtilfælde', 'testansøgning', 1234568), struct('le:answer', 'beløb', 'testtilfælde', 'grænsetilfælde', 0)])
called(struct('får_et_tillæg_på_hundrededele_af_en_eurocent', 'testtilfælde', I, J), [struct('får_et_tillæg_på_hundrededele_af_en_eurocent', 'testtilfælde', 'testansøgning', 1234568), struct('får_et_tillæg_på_hundrededele_af_en_eurocent', 'testtilfælde', 'grænsetilfælde', 0)])
