# Who plays the flute? in Logic Markdown

*Assign three jobs and three instruments to three friends, and only one assignment meets every clue.*

[flute-puzzle-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/flute-puzzle-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/flute-puzzle-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/flute-puzzle-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/flute-puzzle-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=flute-puzzle-md)

## The question

Chris, Sandy and Pat each have a different occupation, doctor, lawyer or
engineer, and play a different instrument, piano, violin or flute. Chris is
married to the doctor, the lawyer plays the piano, Chris is not the engineer,
and Sandy is a patient of the violinist. Who plays the flute? The puzzle and
its program follow Hector Levesque's slides for *Thinking as Computation*.

## Intuitive answer

Sandy. Chris is married to the doctor and is not the engineer, so Chris is the lawyer and plays the piano. Sandy is a
patient of the violinist, so Sandy does not play the violin. The piano is taken, and then only the flute is left.
eyemind tries all combinations and keeps those that fit every clue. There is only one.

## Historical background

This puzzle comes from Hector Levesque's slides for *Thinking as
Computation* (University of Toronto, 2011), in the chapter "Satisfying
Constraints". There it is solved as constraint satisfaction: the variables
are the doctor, lawyer, engineer, piano, violin and flute, each taking a
value in {sandy, chris, pat}, and the clues are constraints. The slides
solve such problems by generate and test, which this program follows.
[Hector Levesque, Thinking as Computation slides](https://www.cs.toronto.edu/~hector/PublicTCSlides.pdf)

## What we tell eyemind

One rule makes every assignment, and the next one keeps those that meet the clues. Two clues become a shared variable: the lawyer is the
pianist, and the doctor is the violinist.

```markdown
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
```

## What eyemind concludes

```text
### playsFlute(?person)

- playsFlute(Sandy)

### solution(?doctor, ?lawyer, ?engineer, ?flute)

- solution(Pat, Chris, Sandy, Sandy)
```

Sandy plays the flute and is the engineer. Pat is the doctor with the violin, and Chris is the lawyer at the piano.

## What the proof establishes

The verdict is **checked**. The solution meets all clues as the page reads them, and the complete list of assignments has no other. That the violinist is the
doctor is how we read clue 4. The proof takes it from the rule.

## Try it

```sh
node bin/eyemind.js examples/flute-puzzle-md.md
node bin/eyemind.js --prove-and-check --to md examples/flute-puzzle-md.md
```

Remove the condition `?doctor != Sandy` and the last expectation. Clue 4 is now ignored, and Pat can play the flute as well.
