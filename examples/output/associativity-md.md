## Answers

### complete(?table)

- complete(changed)
- complete(cyclic)

### identity(?table, ?x)

- identity(changed, e)
- identity(cyclic, e)

### commutative(?table)

- commutative(changed)
- commutative(cyclic)

### associative(?table)

- associative(cyclic)

### differs(?table, ?triple, ?left, ?right)

- differs(changed, (a, a, b), e, a)
- differs(changed, (a, b, b), b, a)
- differs(changed, (b, a, a), a, e)
- differs(changed, (b, b, a), a, b)

## Check results

- [x] identity(?table, ?x): holds for 2 answers, shares the rules of identity, complete and changes
- [x] differs(?table, (?x, ?y, ?z), ?left, ?right): holds for 4 answers, shares the rules of differs
