# Translating a Logical English program

*Updated 9 December 2026*

![Quill holds an English rule card and a Dutch rule card. Checker lays them over each other and says the shapes match.](../assets/guides/translating-logical-english/01-same-shape.svg)

<p aria-hidden="true"><em>Quill holds an English rule card and a Dutch rule card. Checker lays them over each other and says the shapes match.</em></p>

A rule written in Logical English can be read by a lawyer in Utrecht or
Kraków as well as in London, if it is written in their language. eyemind
reads ten languages, and a translation compiles to the same Logic Script
program as the original. This guide shows how to translate an example,
using the British citizenship rules as the case, and how to confirm that
nothing changed.
[Open the Dutch version in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-nl-le) ·
[See all language versions](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le)

## Translate the templates first

The templates fix the words of every sentence, so they decide how the rest
reads. Start the document with the declaration of its language, then write
one template for each English template, with the same places in it.

```text
de doeltaal is: prolog.

de sjablonen zijn:
    *een persoon* is Brits staatsburger.
    *een persoon* is een kwalificerende ouder van *een persoon*.
    *een persoon* is geboren in *een plaats* op *een datum*.
```

Pick fixed words that fit every value a place will hold. A template is the
same text for Anna and for Ben, so in French the citizenship example says
`a la citoyenneté britannique` instead of a gendered adjective, and
`a pour enfant` instead of `est parent de`, which would read `de Anna`.

## Name the variables with letters

![Mind points at a rule where the letters P, O and K connect the conditions, in German, Polish and Swedish alike.](../assets/guides/translating-logical-english/02-letters.svg)

<p aria-hidden="true"><em>Mind points at a rule where the letters P, O and K connect the conditions, in German, Polish and Swedish alike.</em></p>

Dutch and German refer back to a variable with articles, Swedish and Danish
with a suffix, and Polish with a form of `ten`. A capital letter after
the phrase that introduces a variable refers back without any of those rules.

```text
een persoon O is een kwalificerende ouder van een persoon K
    als O is ouder van K
    en O is Brits staatsburger
        of K is geboren in een plaats L op een datum D
            en O is gevestigd in het VK sinds een datum S
            en S valt op of voor D.
```

The same letters appear in every translation of this rule. Indentation
groups the alternatives in every language, so the `of` line and the lines
below it keep their meaning.

In German, a condition may move the verb that follows its first place to
the end, as in `wenn C als Kaufvertrag gilt`. A template that starts with
fixed words, such as `die Widerrufsfrist von *einem Vertrag* beginnt am
*einem Datum*`, keeps its own word order in a condition. When two places
stand side by side, keep the template's order too: `eine Person K schloss C
am D` compiles as intended, while the verb-final form `eine Person K C am D
schloss` reads `K C` as one name.

## Check that the translation is the same program

![Checker compares two compiled programs line by line and finds one place where a name stands where a variable should be.](../assets/guides/translating-logical-english/03-compare.svg)

<p aria-hidden="true"><em>Checker compares two compiled programs line by line and finds one place where a name stands where a variable should be.</em></p>

Copy the scenario and its expected answers, translated. The run then tells
you at once when an answer differs. Compile both documents to Logic Script
and compare the rules, ignoring the predicate names:

```sh
node bin/eyemind.js --program examples/british-citizenship-en.le > /tmp/en.js
node bin/eyemind.js --program examples/british-citizenship-nl.le > /tmp/nl.js
```

Each rule should have the same conditions, the same `and`, `or` and `not`
around them, and a variable wherever the original has one. A quoted name or
a misread place shows up as a constant where the English rule has a
variable. Then make and check a proof of the translation:

```sh
node bin/eyemind.js --proof examples/british-citizenship-nl.le > /tmp/proof.js
node bin/eyemind.js --check-proof /tmp/proof.js examples/british-citizenship-nl.le
```

In the repository, a translation joins its family in
`examples/manifest.json` with `translation_of`, and the tests require its
answers to match the original's, query by query.
[Logical English in ten languages](logical-english.md) ·
[Proofs you can check](proofs.md)
