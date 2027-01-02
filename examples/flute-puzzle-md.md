<!-- Chris, Sandy and Pat each have another job and play another instrument. The rules
     go through all assignments and keep those that meet the clues. Shows `!=` between
     variables. The puzzle follows Hector Levesque's slides for Thinking as Computation:
     https://www.cs.toronto.edu/~hector/PublicTCSlides.pdf -->

# Who plays the flute?

Chris, Sandy and Pat are a doctor, a lawyer and an engineer. They play the piano, the
violin and the flute. What else do we know?

1. Chris is married to the doctor.
2. The lawyer plays the piano.
3. Chris is not the engineer.
4. Sandy is a patient of the violinist.

## Facts

- person(Chris)
- person(Sandy)
- person(Pat)

## Rules

Three different people can take three roles in six ways.

### different(?a, ?b, ?c) if

- person(?a)
- person(?b)
- person(?c)
- ?a != ?b
- ?a != ?c
- ?b != ?c

Nobody is married to themselves, so Chris is not the doctor. The violinist has a patient, so we
take the violinist to be the doctor, and Sandy is somebody else. The lawyer is the pianist, so one variable
stands for both.

### solution(?doctor, ?lawyer, ?engineer, ?flute) if

- different(?doctor, ?lawyer, ?engineer)
- different(?lawyer, ?doctor, ?flute)
- ?doctor != Chris
- ?engineer != Chris
- ?doctor != Sandy

### playsFlute(?person) if

- solution(?doctor, ?lawyer, ?engineer, ?person)

## Questions

- playsFlute(?person)
- solution(?doctor, ?lawyer, ?engineer, ?flute)

## Checks

The flute is all that is left for somebody who is neither doctor nor lawyer.

### solution(?doctor, ?lawyer, ?engineer, ?flute) only if

- person(?flute)
- ?flute = ?engineer

## Expectations

- [x] playsFlute(Sandy)
- [ ] playsFlute(Chris)
- [ ] playsFlute(Pat)
