<!-- The old argument about Socrates, where nothing is given as a fact about Socrates. A lesson brings two sentences, and a rule about
     kinds picks them up. Shows rules that conclude what other rules need. -->

# Is Socrates mortal?

Nobody wrote it down. But there is a **lesson**, and whoever attends it hears two sentences.

## Facts

- lesson(logic)

## Rules

The lesson puts two sentences on the board.

### type(Socrates, human) if

- lesson(logic)

### kind(human, mortal) if

- lesson(logic)

This rule does not care who wrote them, or when.

### type(?who, ?wider) if

- type(?who, ?kind)
- kind(?kind, ?wider)

### passed(test) if

- type(Socrates, mortal)

## Questions

- type(Socrates, ?kind)
- passed(?what)

## Checks

### type(?who, mortal) only if

- type(?who, human)
- kind(human, mortal)

### passed(?what) only if

- lesson(logic)
- type(Socrates, mortal)

## Expectations

- [x] type(Socrates, mortal)
- [x] passed(test)
- [ ] type(mortal, Socrates)
