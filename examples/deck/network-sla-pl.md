# Network latency agreement

*A tabled list recursion totals link delays and checks them against a strict limit.*

[network-sla-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/network-sla-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/network-sla-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/network-sla-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/network-sla-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=network-sla-pl)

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

`latency_sum/2` walks the path's list of links and adds their delays;
`sla_compliant/1` compares the total plus jitter with the limit using `<`:

```prolog
latency_sum([], 0.0).
latency_sum([Link | Links], Total) :-
    link_latency(Link, LinkLatency),
    latency_sum(Links, Rest),
    Total is LinkLatency + Rest.
```

## What eyemind concludes

```text
% Answer 1
end_to_end_latency(edge_path, 47.0).

% Answer 2
status(edge_path, sla_compliant).
```

The links total 39 ms, and with 8 ms of jitter the path takes 47 ms, below
the 50 ms limit. A latency of exactly 50 would not comply.

```js
struct('$pl:answer', 1, ['edge_path', 47.0])
```

## What the proof establishes

The saved proof is **checked**: the total replays the recursion over the
list, one link at a time, and the compliance rests on the comparison with the
agreed limit.

## Try it

```sh
node bin/eyemind.js examples/network-sla-pl.pl
node bin/eyemind.js --proof examples/network-sla-pl.pl
node bin/eyemind.js --check-proof examples/proof/network-sla-pl.jsonld examples/network-sla-pl.pl
```
