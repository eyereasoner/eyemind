# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### stops(?situation)

- stops(city dry)
- stops(city wet)

### tooClose(?situation)

- tooClose(city ice)
- tooClose(highway short gap)

### meters(?situation, ?distance)

- meters(city dry, 26.222066)
- meters(city ice, 63.188265)
- meters(city wet, 38.544133)
- meters(highway short gap, 77.088265)

## Check results

- [x] stops(?situation): holds for 2 answers, shares only situation, gravity and reactionTime
- [x] tooClose(?situation): holds for 2 answers, shares the rules of distance
- [x] meters(?situation, ?rounded): holds for 4 answers, shares the rules of distance

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
