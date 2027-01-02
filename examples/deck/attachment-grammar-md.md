# An ambiguous field note in Logic Markdown

*Who has the binoculars? The sentence allows two readings, and the page gives both.*

[attachment-grammar-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/attachment-grammar-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/attachment-grammar-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/attachment-grammar-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/attachment-grammar-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=attachment-grammar-md)

## The question

In “The ranger spots the child with the binoculars,” did the ranger use
the binoculars, or did the child have them?

## Intuitive answer

It can be either. "With the binoculars" can belong to the child, and it can belong to the spotting. Both are good
English, and the words do not tell you which. So eyemind gives both readings and does not choose. In real life you
would look at the scene, or ask.

## Historical background

Fernando Pereira and David H. D. Warren showed how definite clause
grammars build parse trees while reading words in their 1980 paper on
language analysis. Sterling and Shapiro teach the technique in *The Art of
Prolog*. Donald Hindle and Mats Rooth's 1993 paper illustrates the
ambiguity with a man and a telescope. The field note uses binoculars to
show the same choice between attaching a phrase to the action and
attaching it to the object.
[Pereira and Warren's paper](https://cgi.di.uoa.gr/~takis/pereira-warren.pdf) ·
[*The Art of Prolog*, second edition](https://mitpress.mit.edu/9780262691635/the-art-of-prolog/) ·
[Hindle and Rooth's paper](https://aclanthology.org/J93-1005/)

## What we tell eyemind

Two rules read the words `with the binoculars`. One gives them to the action, the other one to the child. Both are right.

```markdown
<!-- A grammar reads a sentence as a list of words. Shows two rules that both fit the same words, so that one sentence gets two
     meanings, each written as a list. -->

# Who has the binoculars?

`The ranger spots the child with the binoculars.` Did the ranger look through them, or was the child **carrying** them?

## Facts

- said(ambiguous, (the, ranger, spots, the, child, with, the, binoculars))
- said(plain, (the, ranger, spots, the, child))
- said(incomplete, (the, ranger, spots, the, child, with, the))

- person(ranger)
- person(child)
- thing(binoculars)

## Rules

Who sees whom, and the words after that.

### start(?name, ?who, ?whom, ?rest) if

- said(?name, (the, ?who, spots, the, ?whom, ...?rest))
- person(?who)
- person(?whom)

### means(?name, (scene, ?who, (spots, ?whom))) if

- start(?name, ?who, ?whom, ())

The ranger uses it.

### means(?name, (scene, ?who, (using, ?what, (spots, ?whom)))) if

- start(?name, ?who, ?whom, (with, the, ?what))
- thing(?what)

The child has it.

### means(?name, (scene, ?who, (spots, (?whom, with, ?what)))) if

- start(?name, ?who, ?whom, (with, the, ?what))
- thing(?what)

### clear(?name) if

- said(?name, ?words)
- count(means(?name, ?meaning)) = 1

## Questions

- means(?name, ?meaning)
- clear(?name)

## Checks

Every sentence here is about a ranger who spots a child.

### means(?name, (scene, ?who, ?action)) only if

- said(?name, (the, ?who, spots, ...?words))
- ?who = ranger
- child in ?words

### clear(?name) only if

- said(?name, ?words)
- with not in ?words

## Expectations

- [x] means(ambiguous, (scene, ranger, (using, binoculars, (spots, child))))
- [x] means(ambiguous, (scene, ranger, (spots, (child, with, binoculars))))
- [x] means(plain, (scene, ranger, (spots, child)))
- [x] clear(plain)
- [ ] clear(ambiguous)
- [ ] clear(incomplete)
```

## What eyemind concludes

```text
### means(?name, ?meaning)

- means(ambiguous, (scene, ranger, (spots, (child, with, binoculars))))
- means(ambiguous, (scene, ranger, (using, binoculars, (spots, child))))
- means(plain, (scene, ranger, (spots, child)))

### clear(?name)

- clear(plain)
```

The first sentence has two meanings and the second one has one. The last sentence stops too early and has none.

## What the proof establishes

The verdict is **checked**. The checker confirms both readings, and that there is no third one in this small grammar.

## Try it

```sh
node bin/eyemind.js examples/attachment-grammar-md.md
node bin/eyemind.js --prove-and-check --to md examples/attachment-grammar-md.md
```

Add `- thing(hat)` and a sentence that ends `with, the, hat`. Anyone would say that the child wears it, but the grammar gives both readings.
