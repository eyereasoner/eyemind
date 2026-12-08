# Beetle in Logical English

*A car is beautiful in either of its two possible colours.*

[beetle-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/beetle-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/beetle-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/beetle-en-le.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/beetle-en-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=beetle-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/beetle-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/beetle-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/beetle-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/beetle-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/beetle-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/beetle-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/beetle-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/beetle-da-le) · [Norsk bokmål](https://eyereasoner.github.io/eyemind/examples/deck/beetle-no-le) · [Ελληνικά](https://eyereasoner.github.io/eyemind/examples/deck/beetle-el-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/beetle-pl-le)

## The question

The beetle is a car, and every car is green or blue. Green things are
beautiful, and blue things are beautiful. Is the beetle beautiful?

## Historical background

Proof by cases became an explicit inference rule in Gerhard Gentzen's 1935
natural deduction. In this example both colours lead to the same conclusion,
which makes the rule visible in a single split.
[Gentzen, Untersuchungen über das logische Schließen I](https://geodesic.mathdoc.fr/item/MZ_1935__39_168546/)

## What we tell eyemind

The rule for cars concludes `beetle has property green or blue` using the
`has property … or …` template. The facts `green entails beauty` and
`blue entails beauty` cover both alternatives, so either colour is enough to
prove beauty. See
[disjunction elimination](https://en.wikipedia.org/wiki/Disjunction_elimination).

## What eyemind concludes

```text
% query beautiful
beetle is beautiful.
```

The check report records the yes-or-no answer as an LS term.

```js
struct('le:answer', 'beautiful')
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program. The
explanation shows where the possibilities come from and why each one is
sufficient.

```text
% query beautiful
beetle is beautiful
    because beetle has property green or blue
        because beetle is a car
    and green entails beauty
    and blue entails beauty.
```

## Try it

```sh
node bin/eyemind.js examples/beetle-en.le
node bin/eyemind.js --program examples/beetle-en.le > /tmp/beetle-en-le.js
node bin/eyemind.js --proof examples/beetle-en.le
node bin/eyemind.js --check-proof examples/proof/beetle-en-le.js examples/beetle-en.le
node bin/eyemind.js --explain examples/beetle-en.le
```

Remove either colour's entailment. The query then has no answers because
the remaining fact covers only one possibility.
