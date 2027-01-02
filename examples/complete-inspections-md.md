<!-- Three machines and their inspections. The workshop is ready when every machine has a pass. Shows how to say
     "every" with two times `not`: no machine is without a pass. -->

# Did every machine pass?

Do not prove that all of them passed. **Look for one that did not.**

## Data

- machine(?machine) is a [Machine](https://example.org/workshop#Machine)
- inspected(?inspection, ?machine) is [machine](https://example.org/workshop#machine)
- result(?inspection, ?result) is [result](https://example.org/workshop#result)

## Rules

### passed(?machine) if

- inspected(?inspection, ?machine)
- result(?inspection, [passed])

### lacking(?machine) if

- machine(?machine)
- not passed(?machine)

### exception(yes) if

- lacking(?machine)

### ready(workshop, no) if

- exception(yes)

### ready(workshop, yes) if

- machine(?machine)
- not exception(yes)

## Questions

- ready(workshop, ?answer)
- lacking(?machine)

## Checks

Count, and you find the same.

### ready(workshop, no) only if

- count(passed(?machine)) < count(machine(?any))

### lacking(?machine) only if

- inspected(?inspection, ?machine)
- result(?inspection, [failed])

## Expectations

- [x] ready(workshop, no)
- [ ] ready(workshop, yes)
- [x] lacking([lift])

[lift]: https://example.org/workshop#lift
[passed]: https://example.org/workshop#passed
[failed]: https://example.org/workshop#failed
