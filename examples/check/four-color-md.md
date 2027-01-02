# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### coloured(?country, ?colour)

- coloured(Austria, green)
- coloured(Belgium, red)
- coloured(Bulgaria, green)
- coloured(Croatia, green)
- coloured(Cyprus, red)
- coloured(Czechia, blue)
- coloured(Denmark, red)
- coloured(Estonia, red)
- coloured(Finland, green)
- coloured(France, blue)
- coloured(Germany, yellow)
- coloured(Greece, red)
- coloured(Hungary, red)
- coloured(Ireland, red)
- coloured(Italy, red)
- coloured(Latvia, green)
- coloured(Lithuania, blue)
- coloured(Luxembourg, green)
- coloured(Malta, red)
- coloured(Netherlands, green)
- coloured(Poland, red)
- coloured(Portugal, green)
- coloured(Romania, blue)
- coloured(Slovakia, yellow)
- coloured(Slovenia, blue)
- coloured(Spain, red)
- coloured(Sweden, red)

### countries(?colour, ?number)

- countries(blue, 5)
- countries(green, 8)
- countries(red, 12)
- countries(yellow, 2)

## Check results

- [x] coloured(?country, ?colour): holds for 27 answers, shares the rules of coloured, map, digit and ones
- [x] country(?number, ?country): holds for 27 answers, shares only country

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
