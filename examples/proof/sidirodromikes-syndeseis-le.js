// Answers: each instance of a query() that holds.
struct('le:answer', 'προορισμοί', 'Κέντρο')
struct('le:answer', 'προορισμοί', 'Νότιο')

// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(struct('φτάνει_σε', 'Βόρειο', 'Κέντρο'), clause(1), {A: 'Βόρειο', B: 'Κέντρο'}, [struct('έχει_απευθείας_σύνδεση_προς', 'Βόρειο', 'Κέντρο')])
step(struct('φτάνει_σε', 'Κέντρο', 'Νότιο'), clause(1), {A: 'Κέντρο', B: 'Νότιο'}, [struct('έχει_απευθείας_σύνδεση_προς', 'Κέντρο', 'Νότιο')])
step(struct('φτάνει_σε', 'Δυτικό', 'Νότιο'), clause(1), {A: 'Δυτικό', B: 'Νότιο'}, [struct('έχει_απευθείας_σύνδεση_προς', 'Δυτικό', 'Νότιο')])
step(struct('φτάνει_σε', 'Βόρειο', 'Νότιο'), clause(2), {A: 'Βόρειο', B: 'Κέντρο', C: 'Νότιο'}, [struct('έχει_απευθείας_σύνδεση_προς', 'Βόρειο', 'Κέντρο'), struct('φτάνει_σε', 'Κέντρο', 'Νότιο')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(struct('φτάνει_σε', A, B), [struct('φτάνει_σε', 'Βόρειο', 'Κέντρο'), struct('φτάνει_σε', 'Κέντρο', 'Νότιο'), struct('φτάνει_σε', 'Δυτικό', 'Νότιο'), struct('φτάνει_σε', 'Βόρειο', 'Νότιο')])
called(struct('le:answer', 'προορισμοί', A), [struct('le:answer', 'προορισμοί', 'Κέντρο'), struct('le:answer', 'προορισμοί', 'Νότιο')])
called(struct('φτάνει_σε', 'Βόρειο', B), [struct('φτάνει_σε', 'Βόρειο', 'Κέντρο'), struct('φτάνει_σε', 'Βόρειο', 'Νότιο')])
called(struct('φτάνει_σε', 'Κέντρο', C), [struct('φτάνει_σε', 'Κέντρο', 'Νότιο')])
called(struct('φτάνει_σε', 'Νότιο', C), [])
