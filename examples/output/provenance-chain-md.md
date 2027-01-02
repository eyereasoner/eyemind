## Answers

### problem(?data, ?source, ?steps, ?way)

- problem(asthma risk map, hospital admissions, 2, (asthma risk map, admissions by district, hospital admissions))
- problem(risk dashboard, hospital admissions, 3, (risk dashboard, asthma risk map, admissions by district, hospital admissions))

### answers(?team, ?person, ?data)

- answers(open data team, Ben, asthma risk map)
- answers(press office, Cleo, risk dashboard)

### clear(?data)

- clear(monthly air report)

## Check results

- [x] problem(?data, ?source, ?steps, ?way): holds for 2 answers, shares only restricted and published
- [x] clear(?data): holds for 1 answer, shares the rules of tainted, problem and rests
