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
