## Answers

### calculated(?route, ?km)

- calculated([Ghent to Bruges], 48)
- calculated([Ghent to Brussels], 56)

### distance(?route, ?km)

- distance([Ghent to Antwerp], 60)
- distance([Ghent to Bruges], 48)
- distance([Ghent to Brussels], 56)

## Check results

- [x] calculated(?route, ?km): holds for 2 answers, shares only miles
- [x] distance(?route, ?km): holds for 3 answers, shares the rules of distance, calculated and signed

[Ghent to Bruges]: http://example.org/routes#ghent-bruges
[Ghent to Brussels]: http://example.org/routes#ghent-brussels
[Ghent to Antwerp]: http://example.org/routes#ghent-antwerp
