// Answers: each instance of a query() that holds.
struct('le:answer', 'θνητός', 'ο Σωκράτης', 'Θνητός')
struct('le:answer', 'θνητός', 'ο Σωκράτης', 'Άνθρωπος')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('είναι_στιγμιότυπο_της_κλάσης', 'ο Σωκράτης', 'Θνητός'), clause(1), {X: 'ο Σωκράτης', A: 'Άνθρωπος', B: 'Θνητός'}, [struct('είναι_στιγμιότυπο_της_κλάσης', 'ο Σωκράτης', 'Άνθρωπος'), struct('είναι_υποκλάση_της_κλάσης', 'Άνθρωπος', 'Θνητός')])
step(struct('είναι_στιγμιότυπο_της_κλάσης', 'ο Σωκράτης', 'Άνθρωπος'), clause(2), {}, [])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('είναι_στιγμιότυπο_της_κλάσης', A, B), [struct('είναι_στιγμιότυπο_της_κλάσης', 'ο Σωκράτης', 'Θνητός')])
called(struct('le:answer', 'θνητός', A, B), [struct('le:answer', 'θνητός', 'ο Σωκράτης', 'Θνητός'), struct('le:answer', 'θνητός', 'ο Σωκράτης', 'Άνθρωπος')])
called(struct('είναι_στιγμιότυπο_της_κλάσης', C, D), [struct('είναι_στιγμιότυπο_της_κλάσης', 'ο Σωκράτης', 'Θνητός'), struct('είναι_στιγμιότυπο_της_κλάσης', 'ο Σωκράτης', 'Άνθρωπος')])
