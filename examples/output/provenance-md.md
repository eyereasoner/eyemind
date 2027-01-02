## Answers

### connected(?x, ?y)

- connected(a, b)
- connected(a, d)
- connected(b, d)

### reported(?source, ?link)

- reported(rumor, (b, link, c))
- reported(survey, (a, link, b))
- reported(survey, (b, link, d))

## Check results

- [x] connected(?x, ?y): holds for 3 answers, shares only note and weight
- [x] reported(?source, ?link): holds for 3 answers, shares the rules of reported
