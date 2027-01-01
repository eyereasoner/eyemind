# Who plays the flute?

*Generate and test assigns occupations and instruments and keeps the one assignment that fits the clues.*

[flute-puzzle-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/flute-puzzle-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/flute-puzzle-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/flute-puzzle-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/flute-puzzle-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=flute-puzzle-pl)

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

`uniq_people/3` picks three distinct people, in each of the six orders.
`solution/1` assigns the occupations and the instruments that way, then
tests the clues:

```prolog
solution(Flute) :-
    uniq_people(Doctor, Lawyer, Engineer),
    uniq_people(Piano, Violin, Flute),
    chris \= Doctor,        % Chris is married to the doctor.
    Lawyer = Piano,         % The lawyer plays the piano.
    Engineer \= chris,      % The engineer is not Chris.
    Violin = Doctor,        % Sandy is a patient of the violinist.
    sandy \= Violin.
```

The rules read the patient clue as the violinist being the doctor, and Sandy
not being the violinist.

## What eyemind concludes

```text
% Answer 1
solution(sandy).
```

The goal checks confirm that neither Chris nor Pat plays the flute, that
there is exactly one solution, and that there are six ways to pick three
distinct people.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['sandy'])
```

## What the proof establishes

The saved proof is **checked**: the answer replays one assignment that passes
every clue, and the negative checks and counts rest on the complete set of
solutions and assignments.

## Try it

```sh
node bin/eyemind.js examples/flute-puzzle-pl.pl
node bin/eyemind.js --proof examples/flute-puzzle-pl.pl
node bin/eyemind.js --check-proof examples/proof/flute-puzzle-pl.jsonld examples/flute-puzzle-pl.pl
```
