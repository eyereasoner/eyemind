# Quantifier scopes in Logic Markdown

*Two stories speak of someone, and only one of them means the astronomer.*

[quantifier-scopes-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/quantifier-scopes-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quantifier-scopes-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quantifier-scopes-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quantifier-scopes-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=quantifier-scopes-md)

## The question

A report quotes that someone saw a comet, and the page says that this
someone is an astronomer. A rumor quotes that someone waved. Which source
quotes a known astronomer?

## Intuitive answer

The report does. In the report, "someone" is the same someone that the page calls an astronomer. In the rumor,
"someone" is a new person, about whom we know nothing. It is as with two stories that both speak of "a man": you may
not conclude that it was the same man.

## Historical background

Logic has long had to say how far a name reaches. The 2011 Notation3
submission has explicit quantification alongside quoted formulas, so a
document can need to distinguish a name for the whole document from the same
name inside one quote. On this page a link such as `#watcher` reaches as far
as the page, so two different people need two different links.
[W3C Team Submission, Notation3 quantification](https://www.w3.org/TeamSubmission/n3/#Quantification)

## What we tell eyemind

The text of a link does not matter, only what is behind the `#`. So `someone` in the report and `someone` in the rumor are two people.

```markdown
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
```

## What eyemind concludes

```text
### credible(?source, ?who)

- credible(report, [someone](#watcher))

### greeted(?source, ?who)

No answers.

### unknown(?source)

- unknown(rumor)
```

The report quotes an astronomer. About whoever waved we know nothing.

## What the proof establishes

The verdict is **checked**. The checker sees the same unnamed person inside the quote and in the fact about the astronomer.

## Try it

```sh
node bin/eyemind.js examples/quantifier-scopes-md.md
node bin/eyemind.js --prove-and-check --to md examples/quantifier-scopes-md.md
```

Change `#waver` to `#watcher` in the rumor, and remove the expectations. Now the astronomer waved too, and nobody is unknown.
