<!-- A report and a rumor both quote somebody without a name. Shows links without an address, such as #watcher, for unnamed people: the
     same link is the same person, also inside a quote. -->

# Is that the same someone?

"Someone saw a comet." "Someone waved." **Do not mix the stories up.**

## Facts

- says(report, ([someone](#watcher), saw, comet))
- says(rumor, ([someone](#waver), waved, hello))

We do know something about the first one.

- astronomer([someone](#watcher))

## Rules

### credible(?source, ?who) if

- says(?source, (?who, saw, comet))
- astronomer(?who)

### greeted(?source, ?who) if

- says(?source, (?who, waved, hello))
- astronomer(?who)

### unknown(?source) if

- says(?source, (?who, ...?rest))
- not astronomer(?who)

## Questions

- credible(?source, ?who)
- greeted(?source, ?who)
- unknown(?source)

## Checks

Every source quotes an astronomer or somebody unknown.

### unknown(?source) only if

- count(credible(?source, ?who)) = 0
- count(greeted(?source, ?who)) = 0
- count(unknown(?a)) + count(credible(?b, ?c)) = count(says(?d, ?e))

### credible(?source, ?who) only if

- says(?source, ?sentence)
- ?who in ?sentence
- comet in ?sentence

## Expectations

- [x] credible(report, [the same one](#watcher))
- [ ] greeted(rumor, [someone](#waver))
- [x] unknown(rumor)
