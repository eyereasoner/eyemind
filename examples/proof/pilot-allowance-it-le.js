// Answers: each instance of a query() that holds.
struct('le:answer', 'esiti', 'casi di prova', 'domanda di prova', 'accolta')
struct('le:answer', 'esiti', 'casi di prova', 'caso alla soglia', 'respinta')
struct('le:answer', 'importi', 'casi di prova', 'domanda di prova', 1234568)
struct('le:answer', 'importi', 'casi di prova', 'caso alla soglia', 0)

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'esiti', A, B, C), [struct('le:answer', 'esiti', 'casi di prova', 'domanda di prova', 'accolta'), struct('le:answer', 'esiti', 'casi di prova', 'caso alla soglia', 'respinta')])
called(struct('riceve_l’_esito', 'casi di prova', D, E), [struct('riceve_l’_esito', 'casi di prova', 'domanda di prova', 'accolta'), struct('riceve_l’_esito', 'casi di prova', 'caso alla soglia', 'respinta')])
called(struct('le:answer', 'importi', F, G, H), [struct('le:answer', 'importi', 'casi di prova', 'domanda di prova', 1234568), struct('le:answer', 'importi', 'casi di prova', 'caso alla soglia', 0)])
called(struct('riceve_un’_integrazione_di_centesimi_di_un_centesimo_di_euro', 'casi di prova', I, J), [struct('riceve_un’_integrazione_di_centesimi_di_un_centesimo_di_euro', 'casi di prova', 'domanda di prova', 1234568), struct('riceve_un’_integrazione_di_centesimi_di_un_centesimo_di_euro', 'casi di prova', 'caso alla soglia', 0)])
