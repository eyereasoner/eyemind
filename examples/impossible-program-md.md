<!-- The halting problem: no program can tell of every program whether it ever stops.
     For each checker there is a program that asks what the checker says about it and
     does the opposite. Proof by cases shows that the checker is wrong about that one,
     unless it stays silent or is no program itself.
     See https://plato.stanford.edu/entries/turing-machine/ -->

# Can a program know what every program will do?

Your computer hangs. Is it still busy, or will it go on for ever? It would be handy to
have a program that looks at any other program and tells whether it ever stops.
**Will somebody write it one day, if computers become clever enough?**

## Facts

Here are three candidates. The first is the cleverest program that anybody will ever write.
It always answers. The second is careful, and may say that it does not know.
The third always answers too, but it is a crystal ball and no program.

- checker(superbrain)
- checker(careful tool)
- checker(crystal ball)

- program(superbrain)
- program(careful tool)

- alwaysAnswers(superbrain)
- alwaysAnswers(crystal ball)

## Rules

A program can be a part of another program. So for every checker that is a program, somebody
can write a contrary one. It asks the checker "will I stop?" and then does the opposite.

### contrary(?program, ?checker) if

- checker(?checker)
- program(?checker)
- some ?program

What does the checker say about it? We do not know how the checker works, so we leave that open.

### saysStops(?checker, ?program) or saysRunsOn(?checker, ?program) or silent(?checker, ?program) if

- contrary(?program, ?checker)

### never silent(?checker, ?program) if

- alwaysAnswers(?checker)
- contrary(?program, ?checker)

The contrary program does the opposite.

### never stops(?program) if

- contrary(?program, ?checker)
- saysStops(?checker, ?program)

### stops(?program) if

- contrary(?program, ?checker)
- saysRunsOn(?checker, ?program)

A checker is wrong when it says one thing and the other happens.

### wrong(?checker) if

- saysStops(?checker, ?program)
- never stops(?program)

### wrong(?checker) if

- saysRunsOn(?checker, ?program)
- stops(?program)

## Questions

Which checker is wrong about some program, whatever it says? And which one may never be wrong?

- certain wrong(?checker)
- open wrong(?checker)

## Checks

Only a program that always answers is certain to be wrong.

### certain wrong(?checker) only if

- program(?checker)
- alwaysAnswers(?checker)

## Expectations

- [x] certain wrong(superbrain)
- [ ] certain wrong(careful tool)
- [ ] certain wrong(crystal ball)
- [x] open wrong(careful tool)
