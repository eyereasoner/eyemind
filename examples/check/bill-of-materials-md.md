# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### needs(bicycle, ?part, ?number)

- needs(bicycle, bolt, 9)
- needs(bicycle, chain, 1)
- needs(bicycle, chainring, 1)
- needs(bicycle, crank arm, 2)
- needs(bicycle, fork, 1)
- needs(bicycle, frame, 1)
- needs(bicycle, headset, 1)
- needs(bicycle, hub, 2)
- needs(bicycle, pedal, 2)
- needs(bicycle, rim, 2)
- needs(bicycle, saddle, 1)
- needs(bicycle, spoke, 64)
- needs(bicycle, tire, 2)
- needs(bicycle, tube, 2)

### cost(?box, ?cost)

- cost(bicycle, 625.3)
- cost(crankset, 59.95)
- cost(drivetrain, 106.7)
- cost(frame set, 273.65)
- cost(wheel, 104.98)

## Check results

- [x] cost(?box, ?cost): holds for 5 answers, shares the rules of cost, assembly, needs and inside

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
