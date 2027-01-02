## Answers

### mother(?child, ?mother)

- mother(Ann, *mother 1*)
- mother(Bob, *mother 2*)

### woman(?mother)

- woman(*mother 1*)
- woman(*mother 2*)

### child(?mother, ?child)

- child(*mother 1*, Ann)
- child(*mother 2*, Bob)

### women(?number)

- women(2)

## Check results

- [x] mother(?child, ?mother): holds for 2 answers, shares the rules of mother
