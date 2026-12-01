// Answers: each instance of a query() that holds.
struct('le:answer', 'oordeel', 'proefgevallen', 'proefaanvraag', 'toegekend')
struct('le:answer', 'oordeel', 'proefgevallen', 'grensgeval', 'afgewezen')
struct('le:answer', 'bedrag', 'proefgevallen', 'proefaanvraag', 1234568)
struct('le:answer', 'bedrag', 'proefgevallen', 'grensgeval', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'oordeel', A, B, C), [struct('le:answer', 'oordeel', 'proefgevallen', 'proefaanvraag', 'toegekend'), struct('le:answer', 'oordeel', 'proefgevallen', 'grensgeval', 'afgewezen')])
called(krijgt_als_oordeel('proefgevallen', D, E), [krijgt_als_oordeel('proefgevallen', 'proefaanvraag', 'toegekend'), krijgt_als_oordeel('proefgevallen', 'grensgeval', 'afgewezen')])
called(struct('le:answer', 'bedrag', F, G, H), [struct('le:answer', 'bedrag', 'proefgevallen', 'proefaanvraag', 1234568), struct('le:answer', 'bedrag', 'proefgevallen', 'grensgeval', 0)])
called(krijgt_een_tegemoetkoming_van_honderdsten_van_een_eurocent('proefgevallen', I, J), [krijgt_een_tegemoetkoming_van_honderdsten_van_een_eurocent('proefgevallen', 'proefaanvraag', 1234568), krijgt_een_tegemoetkoming_van_honderdsten_van_een_eurocent('proefgevallen', 'grensgeval', 0)])
