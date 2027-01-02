# Interval relations in Logic Markdown

*Two pieces of time fit together in thirteen ways, and never in two at once.*

[interval-relations-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/interval-relations-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/interval-relations-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/interval-relations-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/interval-relations-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=interval-relations-md)

## The question

Two meetings can sit in time in exactly one of **thirteen** ways: one is
*before* the other, one *meets* the other (ends exactly as it starts), they
*overlap*, one *starts* or *finishes* the other, one is *during* the other,
they are *equal*, plus the reverse of each (*after*, *met by*, *overlapped
by*, *started by*, *contains*, *finished by*).

This classification is known as **Allen's interval relations**, and it
underlies a lot of scheduling and planning software.

**Given a day's worth of time slots, how does every pair relate?**

## Intuitive answer

Every pair falls under exactly one of the thirteen names, and there are 100 such answers. You need to compare only
four moments: when each of the two starts and when each ends. Who starts first, and who stops first? These few
comparisons settle the name.

## Historical background

James Allen's 1983 paper proposed thirteen basic relations to represent the
possible orderings of two time intervals. It also showed how to compose
relations when information is incomplete. This example uses the thirteen basic
relations to classify pairs whose start and end times are known.
[Allen, Maintaining Knowledge about Temporal Intervals](https://cse.unl.edu/~choueiry/Documents/Allen-CACM1983.pdf)

## What we tell eyemind

Each rule compares the start and the end of one slot with those of the other. The facts `converse` turn the first six relations around.

```markdown
<!-- Ten pieces of time in one day, in minutes. Shows how comparing four moments gives one of thirteen names for every pair. -->

# How do two appointments lie in time?

One ends **exactly** when the other starts. Or they overlap. Or one lies inside the other. There are thirteen names for this.

## Facts

Name, start and end in minutes after midnight.

- slot(a, 600, 720)
- slot(b, 780, 900)
- slot(c, 720, 840)
- slot(d, 660, 780)
- slot(e, 600, 720)
- slot(f, 600, 660)
- slot(g, 660, 720)
- slot(h, 540, 960)

Of these we know only the start or the end, and how long they last.

- starts_at(i, 960, 120)
- ends_at(j, 960, 60)

A relation and the same one seen from the other side.

- converse(before, after)
- converse(meets, "met by")
- converse(overlaps, "overlapped by")
- converse(starts, "started by")
- converse(during, contains)
- converse(finishes, "finished by")

## Rules

### slot(?name, ?start, ?end) if

- starts_at(?name, ?start, ?minutes)
- ?end = ?start + ?minutes

### slot(?name, ?start, ?end) if

- ends_at(?name, ?end, ?minutes)
- ?start = ?end - ?minutes

Seven relations.

### first(?i, before, ?j) if

- slot(?i, ?start, ?end)
- slot(?j, ?start2, ?end2)
- ?end < ?start2

### first(?i, meets, ?j) if

- slot(?i, ?start, ?end)
- slot(?j, ?end, ?end2)

### first(?i, overlaps, ?j) if

- slot(?i, ?start, ?end)
- slot(?j, ?start2, ?end2)
- ?start < ?start2
- ?start2 < ?end
- ?end < ?end2

### first(?i, starts, ?j) if

- slot(?i, ?start, ?end)
- slot(?j, ?start, ?end2)
- ?end < ?end2

### first(?i, during, ?j) if

- slot(?i, ?start, ?end)
- slot(?j, ?start2, ?end2)
- ?start2 < ?start
- ?end < ?end2

### first(?i, finishes, ?j) if

- slot(?i, ?start, ?end)
- slot(?j, ?start2, ?end)
- ?start2 < ?start

### relation(?i, equals, ?j) if

- slot(?i, ?start, ?end)
- slot(?j, ?start, ?end)

### relation(?i, ?name, ?j) if

- first(?i, ?name, ?j)

And the same from the other side.

### relation(?j, ?other, ?i) if

- first(?i, ?name, ?j)
- converse(?name, ?other)

### answers(?number) if

- ?number = count(relation(?i, ?name, ?j))

## Questions

- answers(?number)
- relation(d, ?name, ?j)
- relation(i, ?name, ?j)

## Checks

Every pair has exactly one relation: ten times ten makes a hundred.

### relation(?i, ?name, ?j) only if

- count(relation(?i, ?any, ?j)) = 1

### answers(?number) only if

- ?number = count(slot(?i, ?a, ?b)) * count(slot(?j, ?c, ?d))

## Expectations

- [x] answers(100)
- [x] relation(a, meets, c)
- [x] relation(a, equals, e)
- [x] relation(f, starts, a)
- [x] relation(g, finishes, a)
- [x] relation(h, contains, b)
- [x] relation(d, overlaps, c)
- [x] relation(a, before, i)
```

## What eyemind concludes

```text
### answers(?number)

- answers(100)

### relation(d, ?name, ?j)

- relation(d, before, i)
- relation(d, before, j)
- relation(d, during, h)
- relation(d, equals, d)
- relation(d, meets, b)
- relation(d, met by, f)
- relation(d, overlapped by, a)
- relation(d, overlapped by, e)
- relation(d, overlaps, c)
- relation(d, started by, g)

### relation(i, ?name, ?j)

- relation(i, after, a)
- relation(i, after, b)
- relation(i, after, c)
- relation(i, after, d)
- relation(i, after, e)
- relation(i, after, f)
- relation(i, after, g)
- relation(i, equals, i)
- relation(i, met by, h)
- relation(i, met by, j)
```

There are 100 answers, one for each pair, and each slot equals itself. Slots a and e are equal too. The page shows those of d and i.

## What the proof establishes

The verdict is **checked**. The check says that no pair has two names, and no pair is without one.

## Try it

```sh
node bin/eyemind.js examples/interval-relations-md.md
node bin/eyemind.js --prove-and-check --to md examples/interval-relations-md.md
```

Ask `relation(?i, equals, ?j)`. You get twelve answers: ten slots with themselves, and a with e both ways.
