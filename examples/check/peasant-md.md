# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### product(?a, ?b, ?sum)

- product(0, 7, 0)
- product(13, 238, 3094)
- product(2713, 8367238, 22700316694)
- product(8367238, 62713345408849, 524737486812046889062)

### raised(?base, ?n, ?result)

- raised(238, 13, 7861409907565911395902147452928)
- raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

## Check results

- [x] product(?a, ?b, ?sum): holds for 4 answers, shares only task
- [x] raised(?base, ?n, ?result): holds for 2 answers, shares only power

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
