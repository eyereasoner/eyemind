# Proof in Logic Markdown

## Answers

### reachable(?stop)

| stop |
| --- |
| Market |
| Park |
| East Pier |

### reachable(Hill)

No.

## Steps

### question 1(Market)

Clause 11, line 46:

| ?stop |
| --- |
| Market |

- reachable(Market)

### reachable(Market)

Clause 9, line 35:

| ?stop |
| --- |
| Market |

- openLeg(Depot, Market)

### openLeg(Depot, Market)

Clause 8, line 30:

| ?from | ?to |
| --- | --- |
| Depot | Market |

- train(Depot, Market)
- not closed(Market)

### question 1(Park)

Clause 11, line 46:

| ?stop |
| --- |
| Park |

- reachable(Park)

### reachable(Park)

Clause 10, line 39:

| ?via | ?stop |
| --- | --- |
| Market | Park |

- reachable(Market)
- openLeg(Market, Park)

### openLeg(Market, Park)

Clause 8, line 30:

| ?from | ?to |
| --- | --- |
| Market | Park |

- train(Market, Park)
- not closed(Park)

### question 1(East Pier)

Clause 11, line 46:

| ?stop |
| --- |
| East Pier |

- reachable(East Pier)

### reachable(East Pier)

Clause 10, line 39:

| ?via | ?stop |
| --- | --- |
| Park | East Pier |

- reachable(Park)
- openLeg(Park, East Pier)

### openLeg(Park, East Pier)

Clause 8, line 30:

| ?from | ?to |
| --- | --- |
| Park | East Pier |

- train(Park, East Pier)
- not closed(East Pier)

### openLeg(Park, Market)

Clause 8, line 30:

| ?from | ?to |
| --- | --- |
| Park | Market |

- train(Park, Market)
- not closed(Market)

### openLeg(Museum, Hill)

Clause 8, line 30:

| ?from | ?to |
| --- | --- |
| Museum | Hill |

- train(Museum, Hill)
- not closed(Hill)

## Derived facts

### question 1(?A)

| ?A |
| --- |
| Market |
| Park |
| East Pier |

### reachable(?A)

| ?A |
| --- |
| Market |
| Park |
| East Pier |

### openLeg(?A, ?B)

| ?A | ?B |
| --- | --- |
| Depot | Market |
| Market | Park |
| Park | Market |
| Park | East Pier |
| Museum | Hill |

### "$answer:1"

No.

## Calls

### question 1(?A)

| ?A |
| --- |
| Market |
| Park |
| East Pier |

### reachable(?B)

| ?B |
| --- |
| Market |
| Park |
| East Pier |

### openLeg(Depot, ?C)

| ?C |
| --- |
| Market |

### openLeg(Market, ?D)

| ?D |
| --- |
| Park |

### openLeg(Park, ?D)

| ?D |
| --- |
| Market |
| East Pier |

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
