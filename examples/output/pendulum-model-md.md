## Answers

### period(?what, ?seconds)

- period(bench, 2.0060666807106475e0)
- period(clock, 1.0030333403553238e0)

### off(?what, ?target, ?error)

- off(bench, 2, 0.006066680710647532e0)

### test(?what, ?target, ?most, ?result)

- test(bench, 2, 0.001, failed)
- test(bench, 2, 0.01, passed)

## Check results

- [x] period(?what, ?seconds): holds for 2 answers, shares the rules of long
- [x] test(?what, ?target, ?most, ?result): holds for 2 answers, shares the rules of test, off, period and long
- [x] off(?what, ?target, ?error): holds for 1 answer, shares nothing
