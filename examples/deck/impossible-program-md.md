# Can a program know what every program will do? in Logic Markdown

*Turing's halting problem by cases: every program that claims to know whether programs stop is wrong about one of them, unless it may stay silent.*

[impossible-program-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/impossible-program-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/impossible-program-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/impossible-program-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/impossible-program-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=impossible-program-md)

## The question

Your computer hangs. Is it still busy, or will it go on for ever? It would be handy to have a program that looks at any other
program and tells whether it ever stops.

Will somebody write it one day, if computers become clever enough?

## Intuitive answer

No, never, however clever computers become.

Think of a contrary child. You may predict what it will do, but it hears your prediction and does the opposite.
Say "you will stay", and it leaves. Say "you will leave", and it stays. You may know the child through and through, and you
are still wrong, because your answer comes first.

A program can be that child. It asks the checker "will I stop?" and then does the opposite. So every checker
that always answers is wrong at least once. It does not help to be cleverer. What does help is modesty: a checker that
may say "I do not know" need not be wrong.

## Historical background

In 1936 Alan Turing proved that no machine can answer certain questions about all machines. His paper asked whether a machine goes on
printing digits for ever, which is not quite the question whether a program stops.
[Turing machines](https://plato.stanford.edu/entries/turing-machine/)

The contrary program of this page comes from a letter by Christopher Strachey to *The Computer Journal* in 1965, entitled
[*An impossible program*](https://cs.tau.ac.il/~nachumd/term/The%20Computer%20Journal-1965-Strachey-313.pdf). It was "a
well-known piece of folk-lore among programmers" that such a checker cannot be written, but Strachey had never seen a proof in print.
Turing had once told Strachey one, "in a railway carriage on the way to a Conference", and Strachey had "promptly" forgotten the details. The
letter then gives a proof of a few lines, with a program that loops if the checker says that it stops.

## What we tell eyemind

The page says nothing about how a checker works. It names three candidates, and one rule gives every checker that is a program
a contrary program, with `some ?program`. What the checker says about it stays open, with `or`.

```markdown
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
```

## What eyemind concludes

```text
### certain wrong(?checker)

- certain wrong(superbrain)

### open wrong(?checker)

- open wrong(careful tool): silent(careful tool, *program 1*), never wrong(careful tool), never saysRunsOn(careful tool, *program 1*), never saysStops(careful tool, *program 1*)
```

The cleverest program of all time is certainly wrong, and we need not know what it says. The careful tool is not
certain to be wrong, and eyemind shows the case: it stays silent about the contrary program. In the answer, `*program 1*` is the program that the
rule introduced without giving it a name.

The crystal ball is not in the answers. It is no program, so nobody can build it into one, and nothing on this page shows that it is ever wrong.

## What the proof establishes

The verdict is **checked**. The proof supposes that the superbrain is not wrong, and goes through what it can say about its contrary program.
If it says that the program stops, the program runs on. If it says that it runs on, the program stops. Silence is excluded, because it
always answers. No case is left.

The conclusion is as strong as what the page takes for granted, and no stronger:

- the checker is itself a program, so another program can contain it;
- it always gives an answer;
- it must be right about *every* program.

Give up one of them, and the door is open again. A checker can very well be right about many programs that people really use. The page does not say either
that nobody can find out what the contrary program does. Once the checker has answered, we know. Only the checker itself
cannot get it right.

## Try it

```sh
node bin/eyemind.js examples/impossible-program-md.md
node bin/eyemind.js --prove-and-check --to md examples/impossible-program-md.md
```

Enter a candidate of your own. Add these facts, with any name you like:

```markdown
- checker(my checker)
- program(my checker)
- alwaysAnswers(my checker)
```

It joins the superbrain: `certain wrong(my checker)`. Leave out the last fact, and it gets away with silence.

Or find out that the crystal ball is a program after all. Add `- program(crystal ball)` and remove the expectation about it. It is then
certainly wrong too.
