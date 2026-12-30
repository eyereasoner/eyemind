## Answers

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

- take(1712, Express, 1734, 1735, 1750)

### whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)

## Check results

- [x] take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool): holds for 1 answer, shares the rules of inTime
- [x] train(?train, ?arrived, ?atStop): holds for 3 answers, shares only train
