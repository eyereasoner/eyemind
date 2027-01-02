<!-- Four wind turbines report their age, the months since maintenance, problems and efficiency. Shows four rules for one
     conclusion, where each gives its own reason. The data are illustrative. -->

# Which turbines need a mechanic?

Because it is time, because it is old, because it rattles, or because it pulls badly. **One reason is enough.**

## Facts

Age in years, months since maintenance, and efficiency in percent.

- turbine(t123, 5, 8, 92)
- turbine(t456, 12, 15, 78)
- turbine(t789, 8, 7, 85)
- turbine(t101, 15, 5, 65)

- problem(t456, vibration)
- problem(t789, noise)

## Rules

### maintain(?turbine, "a year has passed") if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?months >= 12

### maintain(?turbine, "it is old and half a year has passed") if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?age > 10
- ?months >= 6

### maintain(?turbine, "it has a problem") if

- problem(?turbine, ?what)

### maintain(?turbine, "it produces too little") if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?efficiency < 80

### needed(?turbine) if

- maintain(?turbine, ?reason)

### fine(?turbine) if

- turbine(?turbine, ?age, ?months, ?efficiency)
- not needed(?turbine)

## Questions

- maintain(?turbine, ?reason)
- fine(?turbine)

## Checks

A turbine that is fine is good on every point.

### fine(?turbine) only if

- turbine(?turbine, ?age, ?months, ?efficiency)
- ?months < 12
- ?efficiency >= 80
- count(problem(?turbine, ?what)) = 0

## Expectations

- [x] maintain(t456, "a year has passed")
- [x] maintain(t456, "it is old and half a year has passed")
- [x] maintain(t456, "it has a problem")
- [x] maintain(t456, "it produces too little")
- [x] maintain(t789, "it has a problem")
- [x] maintain(t101, "it produces too little")
- [ ] maintain(t101, "it is old and half a year has passed")
- [ ] maintain(t101, "a year has passed")
- [ ] maintain(t123, "a year has passed")
- [ ] maintain(t123, "it is old and half a year has passed")
- [ ] maintain(t123, "it produces too little")
- [x] fine(t123)
