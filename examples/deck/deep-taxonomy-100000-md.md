# Deep taxonomy 100000 in Logic Markdown

*Double your jump seventeen times, and a hundred thousand levels are nothing.*

[deep-taxonomy-100000-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/deep-taxonomy-100000-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deep-taxonomy-100000-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deep-taxonomy-100000-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deep-taxonomy-100000-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deep-taxonomy-100000-md)

## The question

A *taxonomy* is a tree of categories: a robin is a bird, a bird is an animal,
and so on. Here the tree is a hundred thousand levels deep, and every level works the same: whoever is in one category is in the next one too.

We know one thing: an individual, `ind`, is at level 0.

**Is `ind` at level 100,000 as well, and can you show it in a proof that a person can still read?**

## Intuitive answer

Yes. You do not have to take a hundred thousand steps one by one, because each step is as simple
as the first. Two jumps make a larger jump, and doubling goes very fast. With seventeen kinds of jumps you can reach any level of this ladder.
The side branches lead nowhere, so the page leaves them out.

## Historical background

Some proofs are too long for anyone to read. In 2016 a computer solved the
Boolean Pythagorean triples problem in two days, with a proof of 200
terabytes, compressed to 68 gigabytes. Such a proof is only worth something
when another program can check it. This page takes the other road: it looks for a short proof of something
that is long to do.
[Boolean Pythagorean triples problem](https://en.wikipedia.org/wiki/Boolean_Pythagorean_triples_problem)

## What we tell eyemind

A jump works from every level, because every level works the same. So two jumps make a larger one, and nobody has to count the levels in between.

```markdown
<!-- A ladder of a hundred thousand categories that all work in the same way. Shows jumps that double, and a large number as a sum of powers
     of two. -->

# How do you climb a hundred thousand levels in 34 steps?

Jump twice, and call that one jump. **Do it again**, with the larger jump. After sixteen times you jump 65,536 levels at once.

## Facts

- start(ind)
- top(100000)

## Rules

From any level you can rise one level. And if you can always jump so far, you can do it twice.

### jump(0, 1) if

- top(?top)

### jump(?next, ?far) if

- jump(?n, ?near)
- ?next = ?n + 1
- ?next <= 16
- ?far = 2 * ?near

Which jumps do we need? Every number is a sum of different powers of two.

### needed(?n, ?far) if

- jump(?n, ?far)
- top(?top)
- mod(?top, 2 * ?far) >= ?far

### not_needed(?n) if

- jump(?n, ?far)
- not needed(?n, ?far)

Go up, the small jumps first.

### climb(0, ?thing, 0) if

- start(?thing)

### climb(?next, ?thing, ?higher) if

- climb(?n, ?thing, ?level)
- needed(?jump, ?far)
- ?next = ?n + 1
- ?next <= 17
- ?jump = ?n
- ?higher = ?level + ?far

### climb(?next, ?thing, ?level) if

- climb(?n, ?thing, ?level)
- not_needed(?jump)
- ?next = ?n + 1
- ?next <= 17
- ?jump = ?n

### at_top(?thing) if

- climb(17, ?thing, ?level)
- top(?level)

## Questions

- at_top(?thing)
- needed(?n, ?far)

## Checks

The jumps that we need add up to the whole ladder.

### at_top(?thing) only if

- top(?top)
- ?top = sum(?far for needed(?n, ?far))

## Expectations

- [x] at_top(ind)
- [x] needed(16, 65536)
- [ ] needed(0, 1)
- [x] climb(6, ind, 32)
```

## What eyemind concludes

```text
### at\_top(?thing)

- at\_top(ind)

### needed(?n, ?far)

- needed(5, 32)
- needed(7, 128)
- needed(9, 512)
- needed(10, 1024)
- needed(15, 32768)
- needed(16, 65536)
```

Yes, `ind` is at level 100,000. It takes six jumps: of 32, 128, 512, 1,024, 32,768 and 65,536 levels.

## What the proof establishes

The verdict is **checked**. The proof is short, although the ladder is long. It leans on one thing: all levels have the same rule.

## Try it

```sh
node bin/eyemind.js examples/deep-taxonomy-100000-md.md
node bin/eyemind.js --prove-and-check --to md examples/deep-taxonomy-100000-md.md
```

Change `top(100000)` to `top(131071)` and remove the expectations. Now every jump is needed, all seventeen.
