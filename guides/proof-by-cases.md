# Proof by cases in Logical English

*Updated 9 December 2026*

![Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.](../assets/guides/proof-by-cases/01-fork.svg)

<p aria-hidden="true"><em>Mind stands at a fork with a green road and a blue road. Both roads end at the same sign: beautiful.</em></p>

The Beetle is a car, and every car is green or blue. Nobody says which.
If green makes it beautiful and blue does too, it is beautiful either way.
Logicians call this disjunction elimination, or proof by cases. Three
small examples show how to write it in Logical English and how far it goes.
[Open Beetle in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/beetle-en-le)

## Historical background

Proof by cases, also called case analysis or disjunction elimination, is
one of the oldest rules of inference: from *A or B*, *A implies C* and
*B implies C*, conclude *C*. Gerhard Gentzen made it one of the elimination
rules of natural deduction, the system he proposed in 1933. The beetle
examples apply this rule with Logical English rules, one case at a time.
[Disjunction elimination, Wikipedia](https://en.wikipedia.org/wiki/Disjunction_elimination) ·
[Natural deduction, Wikipedia](https://en.wikipedia.org/wiki/Natural_deduction)

## Keep the alternatives together

A conclusion with two alternatives is one sentence, with both places in
its template. The rule for beauty then asks for both alternatives at once.

```text
the templates are:
    *a thing* is a car,
    *a thing* has property *a first property* or *a second property*,
    *a property* entails beauty,
    *a thing* is beautiful.

a thing is beautiful
    if the thing has property a first property or a second property
    and the first property entails beauty
    and the second property entails beauty.
```

The fact `beetle has property green or blue` follows from `beetle is a
car`, and both colours entail beauty, so the query `beetle is beautiful`
succeeds. Delete `blue entails beauty.` and it fails: the green case alone
does not settle the question.

## Rule out one alternative

![Checker crosses out the blue road, which leads to an impossible property, and Mind walks down the green road to nice.](../assets/guides/proof-by-cases/02-rule-out.svg)

<p aria-hidden="true"><em>Checker crosses out the blue road, which leads to an impossible property, and Mind walks down the green road to nice.</em></p>

When one alternative is impossible, the other one holds. In
[Beetle with impossible alternatives](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-en-le)
no car can be beautiful, blue entails beauty, and green entails nice or
pretty, where pretty also entails beauty. Two rules eliminate the
impossible side of an alternative:

```text
a thing has property a property
    if the thing has property a property or an excluded property
    and the thing cannot have property the excluded property.
```

Blue is ruled out, so the beetle is green; pretty is ruled out, so it is
nice. The answers are exactly these two properties:

```text
beetle has property green.
beetle has property nice.
```

## Follow a tree of cases

![Mind climbs a branching tree: green splits into nice and pretty, each splits twice more, and a tick at every leaf passes upward to the root.](../assets/guides/proof-by-cases/03-tree.svg)

<p aria-hidden="true"><em>Mind climbs a branching tree: green splits into nice and pretty, each splits twice more, and a tick at every leaf passes upward to the root.</em></p>

[Beetle with nested alternatives](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-en-le)
splits green into nice or pretty, and each of those twice more, into eight
leaves. A recursive rule passes a guarantee up the tree: a property
guarantees beauty if it entails beauty, or if it entails two alternatives
that both guarantee it.

```text
a property guarantees beauty
    if the property entails a first property or a second property
    and the first property guarantees beauty
    and the second property guarantees beauty.
```

Remove the beauty of a single leaf, such as `nice21 entails beauty.`, and
the beetle is no longer beautiful, because one case in the tree is left
open. The proof records every case the answer rests on, and
`--check-proof` confirms each of them against the program.

```sh
node bin/eyemind.js --check-proof examples/proof/beetle12-en-le.js examples/beetle12-en.le
```

All three beetles are also written in the nine other languages of
Logical English, from
[De Kever](https://eyereasoner.github.io/eyemind/examples/deck/beetle-nl-le)
to [Garbus](https://eyereasoner.github.io/eyemind/examples/deck/beetle-pl-le).
[Logical English in ten languages](logical-english.md) ·
[Proofs you can check](proofs.md)
