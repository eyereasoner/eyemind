// Answers: each instance of a query() that holds.
struct('le:answer', 'beslut', 'testfall', 'testansökan', 'beviljad')
struct('le:answer', 'beslut', 'testfall', 'gränsfall', 'avslagen')
struct('le:answer', 'belopp', 'testfall', 'testansökan', 1234568)
struct('le:answer', 'belopp', 'testfall', 'gränsfall', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'beslut', A, B, C), [struct('le:answer', 'beslut', 'testfall', 'testansökan', 'beviljad'), struct('le:answer', 'beslut', 'testfall', 'gränsfall', 'avslagen')])
called(struct('får_beslutet', 'testfall', D, E), [struct('får_beslutet', 'testfall', 'testansökan', 'beviljad'), struct('får_beslutet', 'testfall', 'gränsfall', 'avslagen')])
called(struct('le:answer', 'belopp', F, G, H), [struct('le:answer', 'belopp', 'testfall', 'testansökan', 1234568), struct('le:answer', 'belopp', 'testfall', 'gränsfall', 0)])
called(struct('får_ett_tillägg_på_hundradelar_av_en_eurocent', 'testfall', I, J), [struct('får_ett_tillägg_på_hundradelar_av_en_eurocent', 'testfall', 'testansökan', 1234568), struct('får_ett_tillägg_på_hundradelar_av_en_eurocent', 'testfall', 'gränsfall', 0)])
