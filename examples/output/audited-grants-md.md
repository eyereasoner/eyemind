## Answers

### decision(?person, ?what)

- decision(Ann, extra)
- decision(Ann, grant)
- decision(Bob, refusal)
- decision(Cara, grant)
- decision(Dan, extra)
- decision(Dan, grant)

### risky(?person, ?what)

- risky(Cara, grant)
- risky(Dan, extra)
- risky(Dan, grant)

### rests((Dan, extra), ?fact)

- rests((Dan, extra), (Dan, grant))
- rests((Dan, extra), (Dan, household))
- rests((Dan, extra), (Dan, income))
- rests((Dan, extra), (Dan, no earlier grant))

## Check results

- [x] risky(?person, ?what): holds for 3 answers, shares the rules of decision
- [x] decision(?person, ?what): holds for 6 answers, shares the rules of decision
- [x] uses((?person, ?what), ?fact): holds for 11 answers, shares the rules of decision
