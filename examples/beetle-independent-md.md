<!-- Each of 64 cars needs inspection regardless of its colour, with a
     separate choice per car. -->

# Beetle and 64 cars

Can we issue inspection orders for the whole fleet without recording a
single colour? Each number identifies one car.

## Facts

### car

| Vehicle |
| --- |
| 1 |
| 2 |
| 3 |
| 4 |
| 5 |
| 6 |
| 7 |
| 8 |
| 9 |
| 10 |
| 11 |
| 12 |
| 13 |
| 14 |
| 15 |
| 16 |
| 17 |
| 18 |
| 19 |
| 20 |
| 21 |
| 22 |
| 23 |
| 24 |
| 25 |
| 26 |
| 27 |
| 28 |
| 29 |
| 30 |
| 31 |
| 32 |
| 33 |
| 34 |
| 35 |
| 36 |
| 37 |
| 38 |
| 39 |
| 40 |
| 41 |
| 42 |
| 43 |
| 44 |
| 45 |
| 46 |
| 47 |
| 48 |
| 49 |
| 50 |
| 51 |
| 52 |
| 53 |
| 54 |
| 55 |
| 56 |
| 57 |
| 58 |
| 59 |
| 60 |
| 61 |
| 62 |
| 63 |
| 64 |

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car)

- car(?car)

### inspect(?car)

- green(?car)

### inspect(?car)

- blue(?car)

## Questions

- certain inspect(?car)

## Expectations

- [x] certain inspect(1)
- [x] certain inspect(64)
- [ ] certain blue(1)
- [ ] certain green(64)
