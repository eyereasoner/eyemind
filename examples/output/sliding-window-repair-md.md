## Answers

### entered(?now, ?number)

- entered(5, 5)
- entered(6, 6)

### dropped(?now, ?number)

- dropped(5, 2)
- dropped(6, 3)

### conflict(?now)

- conflict(4)
- conflict(5)

### verdict(?now, ?verdict)

- verdict(4, not known yet)
- verdict(5, closed)
- verdict(6, closed)

## Check results

- [x] sees(?now, ?number): holds for 9 answers, shares the rules of sees
- [x] verdict(?now, ?verdict): holds for 3 answers, shares the rules of verdict, strongest, tie, reading and sees
- [x] entered(?now, ?number): holds for 2 answers, shares the rules of entered and sees
