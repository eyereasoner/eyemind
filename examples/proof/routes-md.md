# Proof in Logic Markdown

## Answers

### reachable(?stop)

- reachable(Market)
- reachable(Park)
- reachable(East Pier)

### reachable(Hill)

No.

## Check results

### reachable(?stop)

- [x] reachable(Market)
- [x] reachable(Park)
- [x] reachable(East Pier)

## Steps

### question 1(Market)

Clause 11, line 40:

?stop = Market

- reachable(Market)

### reachable(Market)

Clause 9, line 29:

?stop = Market

- openLeg(Depot, Market)

### openLeg(Depot, Market)

Clause 8, line 24:

?from = Depot, ?to = Market

- train(Depot, Market)
- not closed(Market)

### question 1(Park)

Clause 11, line 40:

?stop = Park

- reachable(Park)

### reachable(Park)

Clause 10, line 33:

?via = Market, ?stop = Park

- reachable(Market)
- openLeg(Market, Park)

### openLeg(Market, Park)

Clause 8, line 24:

?from = Market, ?to = Park

- train(Market, Park)
- not closed(Park)

### question 1(East Pier)

Clause 11, line 40:

?stop = East Pier

- reachable(East Pier)

### reachable(East Pier)

Clause 10, line 33:

?via = Park, ?stop = East Pier

- reachable(Park)
- openLeg(Park, East Pier)

### openLeg(Park, East Pier)

Clause 8, line 24:

?from = Park, ?to = East Pier

- train(Park, East Pier)
- not closed(East Pier)

### openLeg(Park, Market)

Clause 8, line 24:

?from = Park, ?to = Market

- train(Park, Market)
- not closed(Market)

### openLeg(Museum, Hill)

Clause 8, line 24:

?from = Museum, ?to = Hill

- train(Museum, Hill)
- not closed(Hill)

### check 1 holds(Market)

Clause 15, line 47:

?stop = Market, ?from = Depot

- reachable(Market)
- train(Depot, Market)
- not closed(Market)

### check 1 holds(Park)

Clause 15, line 47:

?stop = Park, ?from = Market

- reachable(Park)
- train(Market, Park)
- not closed(Park)

### check 1 holds(East Pier)

Clause 15, line 47:

?stop = East Pier, ?from = Park

- reachable(East Pier)
- train(Park, East Pier)
- not closed(East Pier)

## Derived facts

### question 1(?A)

- question 1(Market)
- question 1(Park)
- question 1(East Pier)

### reachable(?A)

- reachable(Market)
- reachable(Park)
- reachable(East Pier)

### openLeg(?A, ?B)

- openLeg(Depot, Market)
- openLeg(Market, Park)
- openLeg(Park, Market)
- openLeg(Park, East Pier)
- openLeg(Museum, Hill)

### "$answer:1"

No.

### check 1 holds(?A)

- check 1 holds(Market)
- check 1 holds(Park)
- check 1 holds(East Pier)

### check 1 fails(?A)

No answers.

## Calls

### question 1(?A)

- question 1(Market)
- question 1(Park)
- question 1(East Pier)

### reachable(?B)

- reachable(Market)
- reachable(Park)
- reachable(East Pier)

### openLeg(Depot, ?C)

- openLeg(Depot, Market)

### openLeg(Market, ?D)

- openLeg(Market, Park)

### openLeg(Park, ?D)

- openLeg(Park, Market)
- openLeg(Park, East Pier)

### openLeg(East Pier, ?D)

No answers.

### "$answer:1"

No.

### reachable(Hill)

No.

### check 1 holds(?E)

- check 1 holds(Market)
- check 1 holds(Park)
- check 1 holds(East Pier)

### check 1 fails(?F)

No answers.

### check 1 holds(Market)

Yes.

### check 1 holds(Park)

Yes.

### check 1 holds(East Pier)

Yes.

### reachable(East Pier)

Yes.

### reachable(Museum)

No.
