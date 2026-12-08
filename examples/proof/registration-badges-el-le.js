// Answers: each instance of a query() that holds.
struct('le:answer', 'κάρτες', 'Alice', ['badge', 'Alice'])
struct('le:answer', 'κάρτες', 'Bob', ['badge', 'Bob'])
struct('le:answer', 'Bob', 'Bob')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'κάρτες', A, B), [struct('le:answer', 'κάρτες', 'Alice', ['badge', 'Alice']), struct('le:answer', 'κάρτες', 'Bob', ['badge', 'Bob'])])
called(struct('έχει_την_κάρτα', C, D), [struct('έχει_την_κάρτα', 'Alice', ['badge', 'Alice']), struct('έχει_την_κάρτα', 'Bob', ['badge', 'Bob'])])
called(struct('le:answer', 'μπλε'), [])
called(struct('έχει_την_κάρτα', 'Alice', 'μπλε'), [])
called(struct('le:answer', 'Bob', E), [struct('le:answer', 'Bob', 'Bob')])
called(struct('έχει_την_κάρτα', F, ['badge', 'Bob']), [struct('έχει_την_κάρτα', 'Bob', ['badge', 'Bob'])])
