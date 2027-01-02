<!-- A network path crosses three links, and jitter adds some more delay. The agreement allows
     strictly less than 50 milliseconds. The delays are given numbers, no live measurements.
     Shows `sum` over the links of a path and a strict comparison. -->

# Is the connection fast enough?

The agreement says: **less than 50 milliseconds** from one end to the other.

## Facts

- link(edge path, link a)
- link(edge path, link b)
- link(edge path, link c)

- delay(link a, 12)
- delay(link b, 18)
- delay(link c, 9)

- jitter(edge path, 8)
- limit(edge path, 50)

## Rules

### latency(?path, ?total) if

- jitter(?path, ?jitter)
- ?total = sum(?delay for link(?path, ?link), delay(?link, ?delay)) + ?jitter

Exactly 50 would already be too late.

### complies(?path) if

- latency(?path, ?total)
- limit(?path, ?most)
- ?total < ?most

## Questions

- latency(?path, ?milliseconds)
- complies(?path)

## Checks

Work backwards: take the delays away from the limit, and something is left.

### complies(?path) only if

- limit(?path, ?most)
- jitter(?path, ?jitter)
- ?most - ?jitter - sum(?delay for link(?path, ?link), delay(?link, ?delay)) > 0

## Expectations

- [x] latency(edge path, 47)
- [x] complies(edge path)
