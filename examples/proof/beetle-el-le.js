// Answers: each instance of a query() that holds.
struct('le:answer', 'όμορφος')

// Certificate: the derived facts and every answer of each call the questions make.
called(struct('le:answer', 'όμορφος'), [struct('le:answer', 'όμορφος')])
called(struct('είναι_όμορφος', 'ο Σκαραβαίος'), [struct('είναι_όμορφος', 'ο Σκαραβαίος')])
called(struct('έχει_την_ιδιότητα_ή', 'ο Σκαραβαίος', A, B), [struct('έχει_την_ιδιότητα_ή', 'ο Σκαραβαίος', 'πράσινος', 'μπλε')])
