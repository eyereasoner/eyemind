# Explicit variables and Skolem mothers in Logic Markdown

*Tom and Ann each get an unnamed mother, and whoever asks again gets the same one.*

[explicit-existential-rule-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/explicit-existential-rule-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/explicit-existential-rule-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/explicit-existential-rule-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/explicit-existential-rule-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=explicit-existential-rule-md)

## The question

Tom and Ann are humans. How can a rule give each an unnamed mother, and how
do we know that it is the same one whenever we ask again?

## Intuitive answer

By making her out of the person. "The mother of Tom" goes through a recipe that always gives the same result, so
whoever asks again gets the same one. Ann is another person, so her mother is another one. We know no more about
the two than that they exist.

## Historical background

The signs of logic are younger than its ideas. Giuseppe Peano wrote ∃x for
"there is an x" in 1897. It took until 1935 before Gerhard Gentzen turned
the A of "all" upside down to match it. On this page the variable of the
conditions means "all", and the word `some` means "there is".
[Quantifier](https://en.wikipedia.org/wiki/Quantifier_(logic))

## What we tell eyemind

The head of the rule has both variables. `?human` takes each human from the facts. `some ?mother` adds one for that human, always the same.

```markdown
<!-- For all humans there is a mother. Shows which variable of a rule means "for all" and which one "there is", and two rules that make
     an unnamed thing in different ways. -->

# For all, or there is?

"For all x there is a y." In a rule you hear the difference: **?human** comes from the facts, and **some ?mother** does not.

## Facts

- human(Tom)
- human(Ann)

## Rules

### mother(?human, ?mother) if

- human(?human)
- some ?mother

Ask twice, and compare.

### again(?human) if

- mother(?human, ?first)
- mother(?human, ?second)
- ?first = ?second

Another rule, and so another unnamed person. It may be the same woman, but nobody said so.

### teacher(?human, ?teacher) if

- human(?human)
- some ?teacher

### known(?human, mother is teacher) if

- mother(?human, ?person)
- teacher(?human, ?person)

## Questions

- mother(?human, ?mother)
- again(?human)
- teacher(?human, ?teacher)
- known(?human, ?what)

## Checks

### mother(?human, ?mother) only if

- count(mother(?human, ?any)) = 1
- count(mother(?any, ?mother)) = 1
- again(?human)

### teacher(?human, ?teacher) only if

- count(teacher(?any, ?teacher)) = 1
- count(mother(?any, ?teacher)) = 0

## Expectations

- [x] again(Tom)
- [x] again(Ann)
- [ ] known(Tom, mother is teacher)
```

## What eyemind concludes

```text
### mother(?human, ?mother)

- mother(Ann, *mother 1*)
- mother(Tom, *mother 2*)

### again(?human)

- again(Ann)
- again(Tom)

### teacher(?human, ?teacher)

- teacher(Ann, *teacher 1*)
- teacher(Tom, *teacher 2*)

### known(?human, ?what)

No answers.
```

Tom and Ann each have a mother and a teacher. We cannot tell whether those are one person.

## What the proof establishes

The verdict is **checked**. The checker makes the same unnamed mother for the same human, and another one for another rule.

## Try it

```sh
node bin/eyemind.js examples/explicit-existential-rule-md.md
node bin/eyemind.js --prove-and-check --to md examples/explicit-existential-rule-md.md
```

Replace the condition `some ?teacher` by `mother(?human, ?teacher)`. The second check complains now, and if you remove the checks and expectations, mother and teacher are known to be one.
