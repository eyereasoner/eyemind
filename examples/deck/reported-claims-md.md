# Reported claims in Logic Markdown

*A newsroom prints what a trusted wire says, and keeps all other claims between quotation marks.*

[reported-claims-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/reported-claims-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reported-claims-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reported-claims-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reported-claims-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=reported-claims-md)

## The question

A newsroom keeps track of what its sources say. A trusted wire and a blog
both report that Acme acquired WidgetCo, and the blog adds that WidgetCo
acquired GadgetInc. A tabloid says that someone, unnamed, leaked a memo.
The data also records that Acme is the same company as Acme Corporation.
What does the newsroom accept as fact, and what does it only know as
somebody's claim?

## Intuitive answer

Only that Acme acquired WidgetCo, because the trusted wire says so. The blog confirms it, but what the blog adds about
GadgetInc remains something the blog said. The newsroom keeps every claim between quotation marks and takes them off
only for a source it trusts. So "someone leaked a memo" also stays what a tabloid wrote.

## Historical background

Notation3 extended RDF with rules and with statements about graphs, used as
terms. Dörthe Arndt and Pierre-Antoine Champin note that the original,
informal semantics left the meaning of such graph terms open, and in 2026
they gave them a formal semantics, in which a graph term is opaque. Their
argument uses Lois Lane: from "Superman is Clark Kent" and "Lois believes
Superman can fly" it should not follow that Lois believes Clark Kent can fly.
This page writes a claim as a list, which is opaque as well: its Acme
Corporation rule is the Lois Lane test in a newsroom.
[Arndt and Champin, Notation3: Graph Terms for RDF](https://arxiv.org/abs/2610.31266) · [Notation3 Semantics](https://w3c-cg.github.io/N3/spec/semantics)

## What we tell eyemind

A claim is a list of three values inside `says`. The rules can look inside it, but the page itself claims nothing. The same pattern of a list finds all claims about a purchase.

```markdown
<!-- A newsroom writes down what its sources say, without believing all of it. Shows claims as lists, which a rule
     opens only for a trusted source. A claim keeps the names that the source used. -->

# What can we print as a fact?

Everybody says something. We write down **who** said it, and print it only when we trust them.

## Facts

- says(wire, (Acme, acquired, WidgetCo))
- says(blog, (Acme, acquired, WidgetCo))
- says(blog, (WidgetCo, acquired, GadgetInc))
- says(tabloid, (someone, leaked, memo))

- trusted(wire)

Somebody without a name.

- unnamed(someone)

We know this ourselves. No source said it.

- same(Acme, Acme Corporation)

## Rules

Take the quotation marks off.

### acquired(?buyer, ?target) if

- says(?source, (?buyer, acquired, ?target))
- trusted(?source)

### supports(?first, ?second) if

- says(?first, ?claim)
- says(?second, ?claim)
- ?first != ?second

### leak(?source, ?what) if

- says(?source, (?who, leaked, ?what))

### culprit(?source, ?who) if

- says(?source, (?who, leaked, ?what))
- not unnamed(?who)

A claim about Acme is not a claim about Acme Corporation, although we know that they are the same.

### mentions(?source, ?other) if

- same(?name, ?other)
- says(?source, ?claim)
- ?other in ?claim

## Questions

- acquired(?buyer, ?target)
- supports(?first, ?second)
- leak(?source, ?what)
- culprit(?source, ?who)
- mentions(?source, ?other)

## Checks

### acquired(?buyer, ?target) only if

- says(wire, (?buyer, acquired, ?target))

Support goes both ways.

### supports(?first, ?second) only if

- supports(?second, ?first)
- count(supports(?first, ?first)) = 0

## Expectations

- [ ] culprit(someone, tabloid)
- [ ] mentions(blog, Acme)
- [x] acquired(Acme, WidgetCo)
- [ ] acquired(WidgetCo, GadgetInc)
- [x] supports(blog, wire)
- [x] leak(tabloid, memo)
- [ ] culprit(tabloid, someone)
- [ ] mentions(wire, Acme Corporation)
```

## What eyemind concludes

```text
### acquired(?buyer, ?target)

- acquired(Acme, WidgetCo)

### supports(?first, ?second)

- supports(blog, wire)
- supports(wire, blog)

### leak(?source, ?what)

- leak(tabloid, memo)

### culprit(?source, ?who)

No answers.

### mentions(?source, ?other)

No answers.
```

One purchase is a fact, and two sources support each other about it. The leak has no culprit, and nobody mentioned Acme Corporation.

## What the proof establishes

The verdict is **checked**. The checker finds the trusted source behind the fact. For the two questions without an answer it confirms that no claim fits.

## Try it

```sh
node bin/eyemind.js examples/reported-claims-md.md
node bin/eyemind.js --prove-and-check --to md examples/reported-claims-md.md
```

Add `- trusted(blog)` and remove the expectations and the first check. Now the purchase of GadgetInc is a fact as well.
