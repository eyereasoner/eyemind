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
