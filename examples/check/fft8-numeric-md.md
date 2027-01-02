# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### spectrum(?wave, ?k, ?real, ?imaginary)

- spectrum(alternating, 0, 0, 0)
- spectrum(alternating, 1, 0, 0)
- spectrum(alternating, 2, 0, 0)
- spectrum(alternating, 3, 0, 0)
- spectrum(alternating, 4, 8, 0)
- spectrum(alternating, 5, 0, 0)
- spectrum(alternating, 6, 0, 0)
- spectrum(alternating, 7, 0, 0)
- spectrum(ramp, 0, 28, 0)
- spectrum(ramp, 1, -4, 9.65685425)
- spectrum(ramp, 2, -4, 4)
- spectrum(ramp, 3, -4, 1.65685425)
- spectrum(ramp, 4, -4, 0)
- spectrum(ramp, 5, -4, -1.65685425)
- spectrum(ramp, 6, -4, -4)
- spectrum(ramp, 7, -4, -9.65685425)

## Check results

- [x] spectrum(?wave, ?k, ?real, ?imaginary): holds for 16 answers, shares only sample

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
