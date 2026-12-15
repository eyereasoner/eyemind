# Network latency agreement

*A tabled list recursion totals link delays and checks them against a strict limit.*

[network-sla-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/network-sla-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/network-sla-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/network-sla-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/network-sla-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=network-sla-pl)

## The question

A path crosses three links with delays of 12, 18 and 9 milliseconds, and
jitter adds 8 more. Its service-level agreement allows strictly less than
50 milliseconds. Does the path comply?

## Historical background

XSB, developed at Stony Brook University by David S. Warren, Theresa
Swift and Kostis Sagonas from SB-Prolog, was the first implementation of
tabled resolution. Tabling is a memoization method: subgoals met during
a query are kept in a table with their answers, and recursive predicates
are supported through SLG resolution or linear tabling. Here
`:- table latency_sum/2` tables the recursion that totals the link delays.
[XSB](https://en.wikipedia.org/wiki/XSB) · [Prolog](https://en.wikipedia.org/wiki/Prolog)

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
