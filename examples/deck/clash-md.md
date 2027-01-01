# A guest who comes and never comes in Logic Markdown

*One rule says that Eli comes to dinner and another that it is false, so a page answers nothing and names both statements.*

[clash-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/clash-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/clash-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/clash-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/clash-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=clash-md)

## The question

Eli and Noor accept an invitation. Later it turns out that Eli is abroad that day. How many plates does the cook
put on the table?

## Intuitive answer

The page does not say, because it tells two opposite things about Eli. One rule says that Eli comes, since Eli
accepted, and another that Eli does not come, since Eli is abroad. Both cannot be true. eyemind does not choose for
you. It names the two rules, and then you can pick up the phone.

## Historical background

Aristotle called it impossible that the same thing belongs and does not belong to the same thing, at the same time and in
the same respect ([Aristotle on non-contradiction](https://plato.stanford.edu/entries/aristotle-noncontradiction/)).
A page can only break that principle when it can say that something is *false*, and not merely leave it out.

John McCarthy showed the difference with a school bus at a railway crossing. The driver may cross when no train is
coming. Not having heard of a train is not enough. The driver must know that there is none. In 1991 Michael Gelfond and Vladimir Lifschitz
let rules of logic programs state such a denial, beside the negation that only finds nothing
([Stable model semantics](https://en.wikipedia.org/wiki/Stable_model_semantics)). In Logic Markdown these are `never` and `not`.

## What we tell eyemind

The first rule concludes that a guest comes. The second concludes that this is false. Each is reasonable by itself, and
whoever wrote one need not have thought of the other. Since a rule speaks of `never comes`, the question asks what is `certain`.

```markdown
<!-- Eli and Noor accept an invitation for dinner. Eli also asked for time off
     to be abroad that day, and who is abroad never comes. So the page says
     that Eli comes and that it is false that Eli comes.
     It shows never in Logic Markdown: a rule can state that something is
     false. When another rule states the same thing as true, no question gets
     an answer, and the page names both statements with their lines. The exit
     status is then 65. -->

# Who comes to dinner?

The cook wants to know how many plates to put on the table.

## Facts

- accepted(Eli)
- accepted(Noor)
- abroad(Eli)

## Rules

Who accepts the invitation comes.

### comes(?guest) if

- accepted(?guest)

Nobody can be in two places at once.

### never comes(?guest) if

- abroad(?guest)

## Questions

- certain comes(?guest)

## Checks

The cook lays no plate for somebody who is abroad.

### certain comes(?guest) only if

- not abroad(?guest)

## Expectations

- [x] certain comes(Noor)
```

## What eyemind concludes

```text
The facts and rules contradict each other, so no question has an answer.

These cannot all be true: comes(Eli) (line 23) and never comes(Eli) (line 29).
```

The numbers are the lines of the two rules. That is where to look. eyemind does not choose between them, since it cannot
know whether Eli forgot the dinner or cancelled the journey. Nothing is wrong with Noor, but a page that says two
opposite things gets no benefit of the doubt. The run ends with exit status 65.

## What the proof establishes

Both statements follow from the facts and rules on the page, and no case is left in which both hold. The verdict is
**checked**. The proof does not show which of the two is wrong, or that there is no other contradiction.

## Try it

```sh
node bin/eyemind.js examples/clash-md.md
node bin/eyemind.js --explain examples/clash-md.md
node bin/eyemind.js --prove-and-check --to md examples/clash-md.md
```

Remove the fact `accepted(Eli)`, and the page answers that Noor certainly comes. Or keep it, and let the journey go first. Remove the second rule,
add the condition `not abroad(?guest)` to the first, and leave out the word `certain` in the question, the check and the expectation. Now an accepted invitation only counts for
who is not abroad, and there is nothing left to contradict. Noor comes, and Eli does not.

With `not` you decide in advance which statement wins. With `never` you want to hear about it when two of them disagree.
[An inconsistent door](https://eyereasoner.github.io/eyemind/examples/deck/fuse-md) does the same for conditions that must not hold together.
