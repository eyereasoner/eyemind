# Proof in Logic Markdown

## Answers

### reachable(?stop)

- reachable(Market)
- reachable(Park)
- reachable(East Pier)

### reachable(Hill)

No.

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

### reachable(East Pier)

Yes.

### reachable(Museum)

No.
