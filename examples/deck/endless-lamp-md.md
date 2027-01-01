# Can you finish something that has no end? in Logic Markdown

*Thomson's lamp shows that no finished task was endless: proof by cases finds a last press, while counting may go on for ever.*

[endless-lamp-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/endless-lamp-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/endless-lamp-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/endless-lamp-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/endless-lamp-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=endless-lamp-md)

## The question

Press the switch of a lamp after one minute, again after half a minute, again after a quarter, and so on. All these
times together make two minutes. So after two minutes you have pressed endlessly often, and you are done.

Is the lamp on or off?

## Intuitive answer

Neither, and so you were never endlessly busy.

Say the lamp is on. Then some press put it on. But there was no last press, so another one came after it, and that one
put the lamp off. So it is not on. Say it is off, and the same story runs the other way round. A lamp that is neither
on nor off does not exist.

With seven presses there is no riddle: on. With a million: off. Any number will do, however large. Only "endlessly many"
gives no answer, because it is not a number of presses. It says that you are *not done yet*. Who says "endless" and "done" in one
breath takes back with the second word what the first one said.

You may still count without end. Nobody stops you, as long as you do not say that you have finished.

## Historical background

Aristotle already drew this line in his [*Physics*](https://classics.mit.edu/Aristotle/physics.3.iii.html). The infinite is "not what
has nothing outside it", he wrote, "but what always has something outside it". You can always go on, but "there will
not be an actual infinite".

In 1954 James F. Thomson thought up the lamp to show that an endless task cannot be completed. Paul Benacerraf answered in 1962 that the
story tells what the lamp does at every moment *before* the two minutes are over, and nothing about the moment itself. So
either state fits. Later John Earman and John Norton described a bouncing ball that switches such a lamp and leaves it on, or off if
it is wired differently. [Supertasks](https://plato.stanford.edu/entries/spacetime-supertasks/) The page below therefore says in so many
words what Thomson took for granted: a lamp is on because something put it on.

## What we tell eyemind

The page does not say that infinity is impossible. It leaves both open with `or`: a task goes on without end, or it stops. It
says the same for three tasks, pressing the switch, Achilles running after the tortoise, and counting. Two of them are finished.

```markdown
<!-- Thomson's lamp: press a switch endlessly often in two minutes. Is the lamp on or
     off afterwards? Proof by cases shows that the presses must have had a last one.
     A task that nobody claims to have finished may go on without end.
     See https://plato.stanford.edu/entries/spacetime-supertasks/ -->

# Can you finish something that has no end?

Press the switch of a lamp after one minute, again after half a minute, again after
a quarter, and so on. After two minutes you have pressed endlessly often and you are
done. So they say. **Is the lamp on or off?**

## Facts

Every press turns the lamp on or off, in turn. Achilles runs after the tortoise, and
every step puts his other foot in front. Whoever counts says even and odd numbers in turn.

- turns(pressing, on, off)
- turns(pressing, off, on)
- turns(running, left, right)
- turns(running, right, left)
- turns(counting, even, odd)
- turns(counting, odd, even)

The two minutes are over, and Achilles has caught the tortoise. Nobody has ever finished
counting all numbers.

- finished(pressing)
- finished(running)

With an ordinary number of presses there is no riddle.

- presses(7)
- presses(1000000)
- presses(1000000000000000000000000000001)

## Rules

The lamp was off. An odd number of presses leaves it on, and an even number off.

### lampAfter(?number, on) if

- presses(?number)
- 2 * floor(?number / 2) != ?number

### lampAfter(?number, off) if

- presses(?number)
- 2 * floor(?number / 2) = ?number

Now the riddle. A task goes on without end, or it stops at a last step. We leave open which.

### endless(?task) or stops(?task) if

- turns(?task, ?state, ?next)

### never if

- endless(?task)
- stops(?task)

What is finished is left in one state or the other. The lamp is on, or it is off.

### left(?task, ?state) or left(?task, ?next) if

- finished(?task)
- turns(?task, ?state, ?next)

It did not get there by itself. Some step put it in that state.

### deciding(?task, ?step) if

- finished(?task)
- some ?step

### put(?task, ?step, ?state) if

- deciding(?task, ?step)
- left(?task, ?state)

Without end means that after every step comes another one, which turns it again.

### turnedAfter(?task, ?step, ?next) if

- endless(?task)
- put(?task, ?step, ?state)
- turns(?task, ?state, ?next)

But no step turned it after the one that decided.

### never if

- deciding(?task, ?step)
- turnedAfter(?task, ?step, ?next)

## Questions

Which tasks can never have been endless? And which one may still go on without end?

- lampAfter(?number, ?state)
- certain never endless(?task)
- open stops(?task)

## Checks

After an ordinary number of presses the lamp is in one state only.

### lampAfter(?number, ?state) only if

- 1 = count(lampAfter(?number, ?any))

## Expectations

- [x] lampAfter(7, on)
- [x] lampAfter(1000000, off)
- [x] certain stops(pressing)
- [x] certain stops(running)
- [ ] certain stops(counting)
```

## What eyemind concludes

```text
### lampAfter(?number, ?state)

- lampAfter(7, on)
- lampAfter(1000000, off)
- lampAfter(1000000000000000000000000000001, on)

### certain never endless(?task)

- certain never endless(pressing)
- certain never endless(running)

### open stops(?task)

- open stops(counting): endless(counting), never stops(counting)
```

The lamp and Achilles were certainly never endless. Each had a last step, and it does not matter whether the lamp is on or off,
or which foot is in front. Counting is different. Nobody claims to have finished it, so there is a case in which it never stops.

## What the proof establishes

The verdict is **checked**. The proof supposes that a finished task was endless and goes through both states. Each time the step that decided
turns out to have been undone by the next one. No case is left.

The conclusion rests on what the page asks of a finished task:

- it is left in one state or the other;
- a step put it in that state;
- no later step changed it.

Whoever wants to keep a finished infinity has to give up one of them. Mathematics can do that, and it works with infinite sets
without running into a contradiction here. The price is a lamp that is on although nobody was the last to put it on. The page
does not show that this is a contradiction in itself. It shows what you have to believe.

## Try it

```sh
node bin/eyemind.js examples/endless-lamp-md.md
node bin/eyemind.js --prove-and-check --to md examples/endless-lamp-md.md
```

Pay the price. Remove the last rule, `never if` with `deciding` and `turnedAfter`, and the expectations `certain stops(pressing)` and
`certain stops(running)`. Now nothing is certain any more about the lamp, and every task may have been endless.

Claim that somebody finished counting: add `- finished(counting)` to the facts and remove the last expectation. Counting then
has a last number too.

Or insist that what is finished was endless. Add this rule above `## Questions`:

```markdown
### endless(?task) if

- finished(?task)
```

The facts and rules contradict each other, and eyemind names the lines that do not go together.
