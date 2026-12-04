// Answers: each instance of a query() that holds.
struct('$pl:answer', 1, ['text_record'])
struct('$pl:answer', 2, ['atom_record', '42'])
struct('$pl:answer', 2, ['text_record', struct('$string', '42')])
struct('$pl:answer', 2, ['number_record', 42])
struct('$pl:answer', 3, ['https://example.org/city/Brussels', struct('$string', 'Bruxelles')])

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('$pl:answer', 1, [A]), [struct('$pl:answer', 1, ['text_record'])])
called(struct('$pl:answer', 2, [B, C]), [struct('$pl:answer', 2, ['atom_record', '42']), struct('$pl:answer', 2, ['text_record', struct('$string', '42')]), struct('$pl:answer', 2, ['number_record', 42])])
called(struct('$pl:answer', 3, [D, E]), [struct('$pl:answer', 3, ['https://example.org/city/Brussels', struct('$string', 'Bruxelles')])])
