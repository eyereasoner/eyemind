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
