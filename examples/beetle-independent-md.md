<!-- Each of 64 cars needs inspection regardless of its colour, with a
     separate choice per car. -->

# Beetle and 64 cars

Can we issue inspection orders for the whole fleet without recording a
single colour? Each number identifies one car.

## Facts

- car(1)
- car(2)
- car(3)
- car(4)
- car(5)
- car(6)
- car(7)
- car(8)
- car(9)
- car(10)
- car(11)
- car(12)
- car(13)
- car(14)
- car(15)
- car(16)
- car(17)
- car(18)
- car(19)
- car(20)
- car(21)
- car(22)
- car(23)
- car(24)
- car(25)
- car(26)
- car(27)
- car(28)
- car(29)
- car(30)
- car(31)
- car(32)
- car(33)
- car(34)
- car(35)
- car(36)
- car(37)
- car(38)
- car(39)
- car(40)
- car(41)
- car(42)
- car(43)
- car(44)
- car(45)
- car(46)
- car(47)
- car(48)
- car(49)
- car(50)
- car(51)
- car(52)
- car(53)
- car(54)
- car(55)
- car(56)
- car(57)
- car(58)
- car(59)
- car(60)
- car(61)
- car(62)
- car(63)
- car(64)

## Rules

One of the two holds, and nobody says which.

### green(?car) or blue(?car) if

- car(?car)

### inspect(?car) if

- green(?car)

### inspect(?car) if

- blue(?car)

## Questions

- certain inspect(?car)

## Checks

No car is forgotten, and no colour is settled.

### car(?car) only if

- certain inspect(?car)
- not certain green(?car)
- not certain blue(?car)

## Expectations

- [x] certain inspect(1)
- [x] certain inspect(64)
- [ ] certain blue(1)
- [ ] certain green(64)
