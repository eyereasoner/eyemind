# Network latency agreement in Logic Markdown

*Add the delays of three links and the jitter, and compare the sum with a strict limit.*

[network-sla-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/network-sla-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/network-sla-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/network-sla-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/network-sla-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=network-sla-md)

## The question

A path crosses three links with delays of 12, 18 and 9 milliseconds, and
jitter adds 8 more. Its service-level agreement allows strictly less than
50 milliseconds. Does the path comply?

## Intuitive answer

Yes. 12 + 18 + 9 + 8 makes 47 milliseconds, and the limit is 50. It is a journey with three trains and some time lost
on the way: add it all up and compare. "Strictly less" means that exactly 50 would already be too late.

## Historical background

In 1983 Mike Muuss wrote *ping*, a small program that sends a packet to
another computer and measures how long the answer takes. It is still the
first thing many people try when a connection is slow. An agreement about a
network needs such numbers as well as a limit. This example adds the delays
of the links and tests the total against it.
[Ping](https://en.wikipedia.org/wiki/Ping_(networking_utility)) · [XSB](https://en.wikipedia.org/wiki/XSB)

## What we tell eyemind

The total adds one delay for each link of the path. The jitter comes on top.

```markdown
<!-- A network path crosses three links, and jitter adds some more delay. The agreement allows
     strictly less than 50 milliseconds. The delays are given numbers, no live measurements.
     Shows `sum` over the links of a path and a strict comparison. -->

# Is the connection fast enough?

The agreement says: **less than 50 milliseconds** from one end to the other.

## Facts

- link(edge path, link a)
- link(edge path, link b)
- link(edge path, link c)

- delay(link a, 12)
- delay(link b, 18)
- delay(link c, 9)

- jitter(edge path, 8)
- limit(edge path, 50)

## Rules

### latency(?path, ?total) if

- jitter(?path, ?jitter)
- ?total = sum(?delay for link(?path, ?link), delay(?link, ?delay)) + ?jitter

Exactly 50 would already be too late.

### complies(?path) if

- latency(?path, ?total)
- limit(?path, ?most)
- ?total < ?most

## Questions

- latency(?path, ?milliseconds)
- complies(?path)

## Checks

Work backwards: take the delays away from the limit, and something is left.

### complies(?path) only if

- limit(?path, ?most)
- jitter(?path, ?jitter)
- ?most - ?jitter - sum(?delay for link(?path, ?link), delay(?link, ?delay)) > 0

## Expectations

- [x] latency(edge path, 47)
- [x] complies(edge path)
```

## What eyemind concludes

```text
### latency(?path, ?milliseconds)

- latency(edge path, 47)

### complies(?path)

- complies(edge path)
```

12 + 18 + 9 + 8 makes 47 milliseconds, so the path complies, with 3 milliseconds to spare.

## What the proof establishes

The verdict is **checked**. The sum covers the complete list of links on the page. The proof is about these given delays. It does not measure a network.

## Try it

```sh
node bin/eyemind.js examples/network-sla-md.md
node bin/eyemind.js --prove-and-check --to md examples/network-sla-md.md
```

Change the jitter to 11, and remove both expectations. The latency is then exactly 50, and the path no longer complies.
