## Answers

### name(?sensor, ?name)

- name(first, (sensor, 0, 0, 4, 2))
- name(second, (sensor, 7))

### number(?sensor, ?number)

- number(first, 42)
- number(second, 7)

### refused(?sensor)

- refused(empty)
- refused(letters)
- refused(signed)

## Check results

- [x] number(?sensor, ?number): holds for 2 answers, shares only reading
- [x] name(?sensor, (sensor, ...?digits)): holds for 2 answers, shares only reading
