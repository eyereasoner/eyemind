# Reachable numbers in Logic Markdown

*From each rung of a ladder you get to the next one, and a limit says where to stop.*

[reachable-number-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-md)

## The question

Zero is reachable, and a number is reachable when the number before it is. **Is 3 reachable?** And how does the page know where to stop?

## Intuitive answer

Yes: 3 comes from 2, 2 from 1, and 1 from 0. It is like a ladder. You are on the lowest rung, and from each rung you can get to the next. The trouble is that there is no end to the
rungs. So the page says how high the ladder is, and eyemind climbs to the top and stops.

## Historical background

Hisao Tamaki and Taisuke Sato presented OLD resolution with tabulation (OLDT) at the Third International Conference on Logic Programming in London in 1986; Sato recalls that tabling arose
from an analyzer that kept making infinite calls. Remembering answers stops such a loop when there are only finitely many of them. On this page the limit makes sure that there are.
[Taisuke Sato, Program Transformation and OLDT, ALP Newsletter](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html)

## What we tell eyemind

The second rule uses its own result. Without the line `?next <= ?top` eyemind refuses the page, because it could go on for ever.

```markdown
<!-- Zero can be reached, and from each number the next one. Shows the shortest recursion with a counter, and why it needs a limit. -->

# Can you get to 3?

You stand on rung 0. From **every rung** you get to the next one.

## Facts

- start(0)
- top(10)

## Rules

### reachable(?n) if

- start(?n)

### reachable(?next) if

- reachable(?n)
- top(?top)
- ?next = ?n + 1
- ?next <= ?top

## Questions

- reachable(3)
- reachable(11)

## Checks

No rung is skipped.

### reachable(?n) only if

- ?n >= 0
- ?n <= 10
- count(reachable(?any)) = 11

## Expectations

- [x] reachable(0)
- [x] reachable(3)
- [ ] reachable(11)
```

## What eyemind concludes

```text
### reachable(3)

Yes.

### reachable(11)

No.
```

Rung 3 can be reached. Rung 11 cannot, but only because this ladder has ten.

## What the proof establishes

The verdict is **checked**. The proof of 3 goes back to 2, 1 and 0. The no for 11 rests on the complete list of eleven rungs.

## Try it

```sh
node bin/eyemind.js examples/reachable-number-md.md
node bin/eyemind.js --prove-and-check --to md examples/reachable-number-md.md
```

Remove the line `- ?next <= ?top`, and read what eyemind says about it.
