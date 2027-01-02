# Checking for a reviewed temperature in Logic Markdown

*A review counts only when the reading that it quotes is in the log.*

[reviewed-measurement-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/reviewed-measurement-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reviewed-measurement-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reviewed-measurement-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reviewed-measurement-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=reviewed-measurement-md)

## The question

The station log records temperatures separately from the reviews that name
them. Is there an accepted review of a recorded north-station temperature?

## Intuitive answer

Yes, the one of 18 °C. A review says "this reading is fine", and it quotes the reading. But whoever quotes something
does not prove that it was ever measured. So look for a reading that is in the log *and* is quoted by an accepted
review. The review of 19 °C quotes a reading that the log does not have.

## Historical background

The first record of an editor having papers judged before publication dates
from 1665. The editor was Henry Oldenburg, who founded the *Philosophical
Transactions* of the Royal Society. A review is only useful when it is clear
what was reviewed. This page asks for that link. It accepts a review only
when the reviewed statement is a temperature the station recorded.
[Scholarly peer review](https://en.wikipedia.org/wiki/Scholarly_peer_review)

## What we tell eyemind

The log has facts. A review has a sentence as a list. The same variables in both conditions demand that the quote is a reading from the log.

```markdown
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
```

## What eyemind concludes

```text
### confirmed(north station, ?reading, ?review)

- confirmed(north station, 18, north review)

### baseless(?review, ?quote)

- baseless(extra review, (north station, temperature, 19))
```

Yes, there is an accepted review of the 18 degrees at the north station. The review of 19 degrees has nothing to stand on.

## What the proof establishes

The verdict is **checked**. The checker finds the reading in the log and in the quote, and no reading of 19 degrees.

## Try it

```sh
node bin/eyemind.js examples/reviewed-measurement-md.md
node bin/eyemind.js --prove-and-check --to md examples/reviewed-measurement-md.md
```

Add `- temperature(north station, 19)` and remove the expectations. Now two readings of the north station are confirmed.
