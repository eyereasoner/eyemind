<!-- A log of temperatures, and reviews that quote a reading. Shows how a quote, written as a list, is compared with what the log really
     says. -->

# Was this reading ever taken?

Three reviews say: this reading is fine. But one of them quotes a reading that **nobody has seen**.

## Facts

The log.

- temperature(north station, 18)
- temperature(south station, 23)

The reviews, each with the sentence that it quotes.

- review(north review, (north station, temperature, 18), accepted)
- review(south review, (south station, temperature, 23), accepted)
- review(extra review, (north station, temperature, 19), accepted)

## Rules

### confirmed(?station, ?reading, ?review) if

- temperature(?station, ?reading)
- review(?review, (?station, temperature, ?reading), accepted)

### covered(?review) if

- confirmed(?station, ?reading, ?review)

### baseless(?review, ?quote) if

- review(?review, ?quote, ?status)
- not covered(?review)

## Questions

- confirmed(north station, ?reading, ?review)
- baseless(?review, ?quote)

## Checks

Both a reading and its quote are there.

### confirmed(?station, ?reading, ?review) only if

- count(temperature(?station, ?reading)) = 1
- review(?review, ?quote, accepted)
- ?station in ?quote
- ?reading in ?quote

## Expectations

- [ ] baseless(north review, (north station, temperature, 18))
- [x] confirmed(north station, 18, north review)
- [ ] confirmed(north station, 19, extra review)
- [x] baseless(extra review, (north station, temperature, 19))
