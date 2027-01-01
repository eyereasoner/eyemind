# An ambiguous field note

*A Prolog grammar gives two trees for one sentence.*

[attachment-grammar-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/attachment-grammar-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/attachment-grammar-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/attachment-grammar-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/attachment-grammar-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=attachment-grammar-pl)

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

A sentence is a noun phrase for the observer followed by an action. In
one rule the action uses an instrument. In the other, the target of
`spots` is a noun phrase that can carry a “with” modifier. `phrase/2`
requires the grammar to consume every word in either case.

![Quill reads a field note saying the ranger spots the child with the binoculars and asks who has the binoculars.](../../assets/cartoons/field-note-binoculars.svg)

<p aria-hidden="true"><em>Quill reads a field note saying the ranger spots the child with the binoculars and asks who has the binoculars.</em></p>

## What eyemind concludes

```prolog
reading(ambiguous, scene(ranger, spots(with(child, binoculars)))).
reading(ambiguous, scene(ranger, using(spots(child), binoculars))).
reading(plain, scene(ranger, spots(child))).
no_answer(3).
```

The unfinished sentence ending in “with the” has no complete parse. The
compiled program records both answers to the ambiguous sentence.

```js
struct('$pl:answer', 1, [scene('ranger', spots(struct('with', 'child', 'binoculars')))])
struct('$pl:answer', 1, [scene('ranger', using(spots('child'), 'binoculars'))])
```

## What the proof establishes

The saved proof is **checked**. Each tree follows from the grammar, and
the two trees exhaust the complete parses allowed by these rules for the
ambiguous sentence. They represent two possible readings of the note.

## Try it

```sh
node bin/eyemind.js examples/attachment-grammar-pl.pl
node bin/eyemind.js --check-proof examples/proof/attachment-grammar-pl.jsonld examples/attachment-grammar-pl.pl
```

Add this query to see what the grammar leaves unread.

```prolog
?- phrase(sentence(Tree), [the, ranger, spots, the, child, with, the, binoculars], Rest).
```

The two complete trees give `Rest = []`. The partial tree
`scene(ranger, spots(child))` leaves `[with, the, binoculars]`.
[Words into trees](https://eyereasoner.github.io/eyemind/BOOK#64-words-into-trees)
