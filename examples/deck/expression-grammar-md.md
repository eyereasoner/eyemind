# An expression grammar in Logic Markdown

*Read a sum character by character, with brackets and times before plus.*

[expression-grammar-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/expression-grammar-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/expression-grammar-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/expression-grammar-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/expression-grammar-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=expression-grammar-md)

## The question

What is the value of `'2*(3+4)-5'` and of `'12+30*2'`, with multiplication
binding tighter than addition? And is `'2+*3'` an expression at all?

## Intuitive answer

They are 9 and 72, and no, `2+*3` is not an expression. The page reads such a line from left to right and remembers what it cannot finish yet.
Times belongs together more closely than plus, and brackets come first of all. After a plus it expects a number. There is a star, so it cannot read on.

## Historical background

In 1978 Alain Colmerauer described metamorphosis grammars for the analysis of natural
language with logic, and in 1980 Fernando Pereira and David H. D. Warren coined the name definite
clause grammars for a special case of them. In such a grammar, each part of a sentence takes the list of
words that the previous part left, and passes on what remains. The rules on this page do the same with characters, and
they remember the value so far as well.
[Definite clause grammar](https://en.wikipedia.org/wiki/Definite_clause_grammar)

## What we tell eyemind

Each rule reads one character and says what the reader now remembers. There is no rule for a star where a number should come, so the reader stops there.

```markdown
<!-- Sums arrive as single characters, such as 2 * ( 3 + 4 ) - 5. Shows a reader with two states, which remembers the sum so far, and
     a list for what stands outside the brackets. -->

# What is 2*(3+4)-5?

A reader goes from left to right, one character at a time. Either it **waits** for a number, or it **has** one.

## Facts

- text(first, (2, "*", "(", 3, "+", 4, ")", "-", 5))
- text(second, (1, 2, "+", 3, 0, "*", 2))
- text(wrong, (2, "+", "*", 3))

- digit(0)
- digit(1)
- digit(2)
- digit(3)
- digit(4)
- digit(5)
- digit(6)
- digit(7)
- digit(8)
- digit(9)

- most(40)

## Rules

Remember the sum so far, and the factor for the next number. After `10 - 2 *` these are 10 and -2.
The last list has the same two for each open bracket.

### waits(?text, 0, ?characters, 0, 1, ()) if

- text(?text, ?characters)

### number(?text, ?next, ?rest, ?digit, ?sum, ?factor, ?outside) if

- waits(?text, ?n, (?digit, ...?rest), ?sum, ?factor, ?outside)
- digit(?digit)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

Another digit makes the number longer.

### number(?text, ?next, ?rest, ?longer, ?sum, ?factor, ?outside) if

- number(?text, ?n, (?digit, ...?rest), ?number, ?sum, ?factor, ?outside)
- digit(?digit)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?longer = 10 * ?number + ?digit

A bracket opens: put the sum and the factor aside, and start anew.

### waits(?text, ?next, ?rest, 0, 1, ((?sum, ?factor), ...?outside)) if

- waits(?text, ?n, ("(", ...?rest), ?sum, ?factor, ?outside)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most

What we have can be a number or a pair of brackets that closed.

### value(?text, ?n, ?rest, ?number, ?sum, ?factor, ?outside) if

- number(?text, ?n, ?rest, ?number, ?sum, ?factor, ?outside)

### value(?text, ?next, ?rest, ?inside, ?sum, ?factor, ?outside) if

- value(?text, ?n, (")", ...?rest), ?number, ?part, ?times, ((?sum, ?factor), ...?outside))
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?inside = ?part + ?times * ?number

Times goes first: it only changes the factor. Plus and minus complete a part of the sum.

### waits(?text, ?next, ?rest, ?sum, ?product, ?outside) if

- value(?text, ?n, ("*", ...?rest), ?number, ?sum, ?factor, ?outside)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?product = ?factor * ?number

### waits(?text, ?next, ?rest, ?total, 1, ?outside) if

- value(?text, ?n, ("+", ...?rest), ?number, ?sum, ?factor, ?outside)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?total = ?sum + ?factor * ?number

### waits(?text, ?next, ?rest, ?total, -1, ?outside) if

- value(?text, ?n, ("-", ...?rest), ?number, ?sum, ?factor, ?outside)
- most(?most)
- ?next = ?n + 1
- ?next <= ?most
- ?total = ?sum + ?factor * ?number

### result(?text, ?total) if

- value(?text, ?n, (), ?number, ?sum, ?factor, ())
- ?total = ?sum + ?factor * ?number

### readable(?text) if

- result(?text, ?total)

### refused(?text) if

- text(?text, ?characters)
- not readable(?text)

## Questions

- result(?text, ?total)
- refused(?text)

## Checks

A sum that can be read starts with a digit or a bracket, and every character took one step.

### value(?text, ?n, (), ?number, ?sum, ?factor, ()) only if

- text(?text, ?characters)
- ?n = length(?characters)

### result(?text, ?total) only if

- text(?text, (?first, ...?rest))
- ?first in ("(", 0, 1, 2, 3, 4, 5, 6, 7, 8, 9)

## Expectations

- [x] result(first, 9)
- [x] result(second, 72)
- [x] refused(wrong)
- [ ] refused(first)
```

## What eyemind concludes

```text
### result(?text, ?total)

- result(first, 9)
- result(second, 72)

### refused(?text)

- refused(wrong)
```

The sums are 9 and 72. In the second one, times goes before plus, although plus comes first. The last text is no sum.

## What the proof establishes

The verdict is **checked**. The checker reads each character again. The proof says what was read at each step, so you can follow it with a finger.

## Try it

```sh
node bin/eyemind.js examples/expression-grammar-md.md
node bin/eyemind.js --prove-and-check --to md examples/expression-grammar-md.md
```

Add `- text(third, ("(", 1, "+", 2, ")", "*", "(", 3, "+", 4, ")"))`. Its value is 21.
