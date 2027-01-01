# Collecting leaves from an orchard map

*Two recursive definitions list the leaves of a tree in order.*

[tree-leaves-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/tree-leaves-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/tree-leaves-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/tree-leaves-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/tree-leaves-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=tree-leaves-pl)

## The question

Can we read the fruit labels on a branching orchard map from left to right
without building two separate lists and appending them at every fork?

## Intuitive answer

Yes. Walk through the tree from left to right with one long string in your hand, and thread each fruit on it. At a
fork you do not begin a new string. You hand over the end of the one you have. So nothing has to be tied together
afterwards. Two plums are two beads, even if they look the same.

## Historical background

In *The Art of Prolog*, first published in 1986, Leon Sterling and Ehud
Shapiro teach difference lists by revisiting the problem of flattening
nested lists. Keeping track of the tail lets one result continue where
the previous one ends. The orchard uses the same idea to collect the
labels from a binary tree.
[*The Art of Prolog*, MIT Press](https://mitpress.mit.edu/9780262691055/the-art-of-prolog/)

## What we tell eyemind

A map is an empty plot, a leaf with a fruit name, or a branch with two
subtrees. `leaves_by_append/2` joins the two lists from the subtrees.
`leaf_prefix/3` asks the right subtree for its leaves followed by the
supplied tail, then puts the left subtree's leaves in front of that result.
`leaves/2` supplies an empty tail for the whole map.

![Quill reads three fruit labels from left to right on a branching orchard map. The left branch holds pear and quince, and the right branch holds plum.](../../assets/cartoons/orchard-tree.svg)

<p aria-hidden="true"><em>Quill reads three fruit labels from left to right on a branching orchard map. The left branch holds pear and quince, and the right branch holds plum.</em></p>

The right child runs first so its result supplies a ground tail for the
left child. Both recursive calls start with known input. The left child
puts its leaves in front of that tail, preserving the map's left-to-right
order.

## What eyemind concludes

```prolog
comparison(mixed, [pear, quince, plum], [pear, quince, plum]).
comparison(repeated, [plum, plum], [plum, plum]).
leaf_prefix(leaf(pear), [pear, packed], [packed]).
```

The two `plum` leaves occupy separate positions in the same list. A caller
can also pass a suffix such as `[packed]` and get it back after the leaves.
The compiled program records the bindings of the first query as this term.

```js
struct('$pl:answer', 1, [['pear', 'quince', 'plum'], ['pear', 'quince', 'plum']])
```

## What the proof establishes

The saved proof is **checked**. It covers both recursive derivations for
each map and the call with a supplied suffix. It also checks the empty map
and the absence of the reversed list for the mixed map.

## Try it

```sh
node bin/eyemind.js examples/tree-leaves-pl.pl
node bin/eyemind.js --check-proof examples/proof/tree-leaves-pl.jsonld examples/tree-leaves-pl.pl
```

Supply a nonempty tail to a branch and check that `Whole` is
`[pear, quince, packed]`.

```prolog
?- leaf_prefix(branch(leaf(pear), leaf(quince)), Whole, [packed]).
```

[Prolog, with sets](https://eyereasoner.github.io/eyemind/BOOK#6-prolog-with-sets)
