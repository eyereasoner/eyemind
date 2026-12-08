// Answers: each instance of a query() that holds.
struct('le:answer', 'vedtak', 'testtilfeller', 'testsøknad', 'innvilget')
struct('le:answer', 'vedtak', 'testtilfeller', 'grensetilfelle', 'avslått')
struct('le:answer', 'beløp', 'testtilfeller', 'testsøknad', 1234568)
struct('le:answer', 'beløp', 'testtilfeller', 'grensetilfelle', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'vedtak', A, B, C), [struct('le:answer', 'vedtak', 'testtilfeller', 'testsøknad', 'innvilget'), struct('le:answer', 'vedtak', 'testtilfeller', 'grensetilfelle', 'avslått')])
called(struct('får_vedtaket', 'testtilfeller', D, E), [struct('får_vedtaket', 'testtilfeller', 'testsøknad', 'innvilget'), struct('får_vedtaket', 'testtilfeller', 'grensetilfelle', 'avslått')])
called(struct('le:answer', 'beløp', F, G, H), [struct('le:answer', 'beløp', 'testtilfeller', 'testsøknad', 1234568), struct('le:answer', 'beløp', 'testtilfeller', 'grensetilfelle', 0)])
called(struct('får_et_tillegg_på_hundredeler_av_en_eurocent', 'testtilfeller', I, J), [struct('får_et_tillegg_på_hundredeler_av_en_eurocent', 'testtilfeller', 'testsøknad', 1234568), struct('får_et_tillegg_på_hundredeler_av_en_eurocent', 'testtilfeller', 'grensetilfelle', 0)])
