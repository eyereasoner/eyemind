# An inconsistent door in Logic Markdown

*A sensor says that a door is locked and another that it is open, so a page answers nothing and names both readings.*

[fuse-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/fuse-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fuse-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fuse-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fuse-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fuse-md) · [Notation3](https://eyereasoner.github.io/eyemind/examples/deck/fuse-n3)

## The question

The night watch wants to know which doors are safe. One sensor says that the front door is locked, and another
that it is open. What should the page answer?

## Intuitive answer

Nothing, except that something is wrong. A door cannot be locked and open, so one of the sensors is mistaken, and
nobody knows which. Would you still trust the other readings of that night? eyemind works like a fuse in the house: on
a short circuit everything goes off, until somebody has looked.

## Historical background

In the nineteenth century Louis Breguet advised telegraph stations to use a stretch of thinner wire. When lightning
struck, that wire melted, and the apparatus in the building was saved
([Fuse](https://en.wikipedia.org/wiki/Fuse_(electrical))). A rule headed `never if` protects a page in the same way. As
long as nothing is wrong, it does nothing. When its conditions hold together, it blows, and no question is answered.

## What we tell eyemind

A rule ends its heading with `if` and concludes something. The heading `never if` concludes nothing. It says what cannot
be, here a door that is both locked and open. The page also has a check, which ends with `only if` and looks at each answer.

```markdown
<!-- Two sensors watch each door of a building. One reads the bolt, the other
     the hinge. For the front door they disagree: it cannot be locked and
     open at once, so one of the readings is wrong.
     It shows never if in Logic Markdown, a rule that works like a fuse: when
     its conditions hold together, no question gets an answer, and the page
     says what went wrong. The exit status is then 65. -->

# Is the building closed?

The night watch asks the page which doors are safe. A door is safe when it is
**locked**.

## Facts

- state(front door, locked)
- state(front door, open)
- state(back door, locked)

## Rules

### safe(?door) if

- state(?door, locked)

A door that is locked and open does not exist. When the page says so, a sensor
is broken, and nobody should rely on the other readings either.

### never if

- state(?door, locked)
- state(?door, open)

## Questions

- safe(?door)

## Checks

A check looks at the answers, one by one. The fuse above looks at everything
the page knows, and goes first.

### safe(?door) only if

- 0 = count(state(?door, open))
```

## What eyemind concludes

```text
The facts and rules contradict each other, so no question has an answer.

The rule never if on line 28 says that this cannot be: state(front door, locked) and state(front door, open).
```

The back door is locked and no reading contradicts that, yet the page says nothing about it. One sensor is wrong and nobody
knows which, so the others deserve a look first. The run ends with exit status 65.

## What the proof establishes

The two readings are on the page, and together they are what the rule forbids. The verdict is **checked**. The proof does
not show which sensor is wrong, or that there is no other contradiction.

## Try it

```sh
node bin/eyemind.js examples/fuse-md.md
node bin/eyemind.js --explain examples/fuse-md.md
node bin/eyemind.js --prove-and-check --to md examples/fuse-md.md
```

Take the rule `never if` off the page. Both doors now count as safe, and the check objects to the front door:

```text
- [ ] safe(?door): fails for 1 of 2 answers, shares only state: safe(front door)
```

That is the difference. A check shows the answers and says which one is wrong. A fuse shows none. Choose a fuse when a mistake
makes every answer doubtful. Remove the reading `open` instead, and the page answers for both doors.
