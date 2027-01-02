# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### mass(?what, ?milligrams)

- mass(ammonia, 17031)
- mass(carbon dioxide, 44009)
- mass(glucose, 180156)
- mass(methane, 16043)
- mass(salt, 58443)
- mass(water, 18015)

### share(oxygen, ?what, ?part)

- share(oxygen, carbon dioxide, 727)
- share(oxygen, glucose, 532)
- share(oxygen, water, 888)

### heaviest(?what)

- heaviest(glucose)

### lighter(?what, water)

- lighter(ammonia, water)
- lighter(methane, water)

## Check results

- [x] mass(?what, ?mass): holds for 6 answers, shares the rules of mass and substance
- [x] heaviest(?what): holds for 1 answer, shares the rules of mass and substance

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
