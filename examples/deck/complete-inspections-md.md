# Incomplete inspection records in Logic Markdown

*Look for the one machine that did not pass, and the whole workshop has its answer.*

[complete-inspections-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/complete-inspections-md.md) · [data/complete-inspections-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/complete-inspections-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/complete-inspections-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/complete-inspections-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/complete-inspections-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=complete-inspections-md)

## The question

A workshop lists three machines and their recorded inspections. Does every
machine have a passing inspection on record, and if not, which machine
lacks one?

## Intuitive answer

No, the lift lacks one. Turn the question around: instead of showing that every machine passed, look for one that did
not. The drill and the saw have a pass. The lift has an inspection too, but it failed it. One exception is enough to
answer no.

## Historical background

"Every machine passed" is hard to show and easy to refute: one machine
without a pass is enough. The SPARQL 1.1 Recommendation of 21 March 2013 has
`NOT EXISTS`, which tests whether a graph pattern does not match, and writes
"every" as two such tests, one inside the other. This page does the same in
two steps. First it finds the machines without a pass, and then it says that
there are none.
[SPARQL New Features and Rationale, W3C](https://www.w3.org/TR/sparql-features/) · [SPARQL 1.1 Query Language, W3C](https://www.w3.org/TR/sparql11-query/)

## What we tell eyemind

The rule `lacking` turns the question around. One machine in it makes the answer no, and none makes it yes.

```markdown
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
```

## What eyemind concludes

```text
### ready(workshop, ?answer)

- ready(workshop, no)

### lacking(?machine)

- lacking([lift])
```

The workshop is not ready. The lift has an inspection on record, but it failed.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of passes is complete and that the lift is not in it.

## Try it

```sh
node bin/eyemind.js examples/complete-inspections-md.md examples/data/complete-inspections-md.ttl
node bin/eyemind.js --prove-and-check --to md examples/complete-inspections-md.md examples/data/complete-inspections-md.ttl
```

Change `:failed` to `:passed` in the data, and remove the expectations and the checks. Now the answer is yes, and nothing is lacking.
