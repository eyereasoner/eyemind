# From words to checked answers

*Updated 9 December 2026*

A field note has two readings. A sensor log can be written as samples or
as runs. A formula can be simplified before a reading arrives. Each step
asks what the program must preserve, and gives you an answer you can trace
back to the rules.

## Historical background

In 1972 an early Prolog system in Marseille was given a short text in
French about a psychiatrist called Jacques. Asked where he was, it
answered Marseille. Asked whether he was ill, it answered that it did
not know. The text said the people Jacques analyzed were ill and gave no
health information about Jacques himself. Alain Colmerauer and Philippe
Roussel recall how grammar rules let their system recover what a sentence
said and use it in a deduction.
[Colmerauer and Roussel, *The Birth of Prolog*, section 2.2](https://prolog.academy/DOCS/the%20birth%20of%20prolog%20-%20Colmerauer%20-%20nov%201992.pdf#page=6)

Robert Kowalski's 1979 paper on logic and control gave a way to ask what a
rule says and how its answers are found. In 1986 Leon Sterling and Ehud
Shapiro made that distinction a programming practice in *The Art of Prolog*.
The examples below put it to work. A grammar gives structure to words,
recursive rules carry the information their next call needs, and a query
asks for evidence that tests the intended claim.
[Kowalski, *Algorithm = Logic + Control*](https://www.doc.ic.ac.uk/~rak/papers/algorithm%20%3D%20logic%20%2B%20control.pdf) ·
[*The Art of Prolog*, MIT Press](https://mitpress.mit.edu/9780262691055/the-art-of-prolog/)

## Read the words into a tree

![Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.](../assets/guides/reading-logic-programs/01-attachments.svg)

<p aria-hidden="true"><em>Mind draws two trees. In the first, the binoculars modify the child. In the second, the binoculars are the instrument used to spot the child.</em></p>

Read “The ranger spots the child with the binoculars” aloud and decide
who might have the binoculars. Then run the field note. The grammar puts
the phrase inside `with(child, binoculars)` when it describes the child,
and inside `using(spots(child), binoculars)` when it describes the action.
`phrase/2` gives both trees because both consume all the words.
[Run the field note](https://eyereasoner.github.io/eyemind/playground/#example=attachment-grammar-pl) ·
[Read its grammar and partial-parse exercise](https://eyereasoner.github.io/eyemind/examples/deck/attachment-grammar-pl)

Sometimes the grammar itself settles the grouping. Run the existing
arithmetic grammar on `12+30*2`. The multiplication belongs inside a
term, and the addition connects two terms, giving 72. Add the query below
and predict how the parentheses change the result.
[Open the arithmetic grammar](https://eyereasoner.github.io/eyemind/playground/#example=expression-grammar-pl) ·
[Read the arithmetic grammar deck](https://eyereasoner.github.io/eyemind/examples/deck/expression-grammar-pl)

```prolog
?- value('(12+30)*2', Value).
```

## Carry through what the next call needs

Grammar calls hand the unconsumed words to the rule that reads the next
phrase. That list boundary can also be used to build a result. In an
orchard, `leaf_prefix(Tree, Whole, Tail)` says that `Whole` is the leaves of
`Tree` followed by `Tail`. At a fork, the right child supplies the tail for
the left child. The left child's leaves then appear first. Run the two
traversals and see that both give `[pear, quince, plum]`, even though one
uses `append/3` and the other passes the tail directly.
[Run the orchard example](https://eyereasoner.github.io/eyemind/playground/#example=tree-leaves-pl) ·
[Read the difference-list rules](https://eyereasoner.github.io/eyemind/examples/deck/tree-leaves-pl)

![Mind starts with an empty tail. The right branch puts plum before it, and the left branch puts pear and quince before that same middle list.](../assets/guides/reading-logic-programs/02-tree-tail.svg)

<p aria-hidden="true"><em>Mind starts with an empty tail. The right branch puts plum before it, and the left branch puts pear and quince before that same middle list.</em></p>

Now carry a count instead of a list tail. The sensor encoder hands each
recursive call the state and length of the current run. When the state
changes, it emits a run and starts another. Predict what happens to the
last `idle` below, then expand the runs to check that the order survives.
[Run the sensor log](https://eyereasoner.github.io/eyemind/playground/#example=run-length-pl) ·
[Read the accumulator rules](https://eyereasoner.github.io/eyemind/examples/deck/run-length-pl)

![Quill groups six sensor samples into three runs. Three idle samples come first, then two busy samples, then one idle sample.](../assets/guides/reading-logic-programs/03-sensor-samples.svg)

<p aria-hidden="true"><em>Quill groups six sensor samples into three runs. Three idle samples come first, then two busy samples, then one idle sample.</em></p>

## Change the program and compare answers

![Mind folds the multiplication of two and three into six. The branch multiplying a sensor reading by four stays on the expression tree.](../assets/guides/reading-logic-programs/04-fold.svg)

<p aria-hidden="true"><em>Mind folds the multiplication of two and three into six. The branch multiplying a sensor reading by four stays on the expression tree.</em></p>

The log had to recover the original sequence exactly. For a formula, we
can let its shape change as long as it yields the same value. Suppose a
second sensor provides a number for `2 * 3 + reading * 4`. Replace `2 * 3`
with `6` before the reading arrives, then run both trees at readings of 5
and 9. They agree at 26 and 42, and folding the simplified tree again leaves
it as it was. For this language of integer literals, readings, addition and
multiplication, the general argument follows the tree. Each folded child
has the same value as before, so its parent applies the same operation to
the same operands.
[Run the formula](https://eyereasoner.github.io/eyemind/playground/#example=constant-folding-pl) ·
[Read the folding rules](https://eyereasoner.github.io/eyemind/examples/deck/constant-folding-pl)

## Ask for a counterexample

![Checker uses the changed table to group a, a and b in two ways. Grouping the first two gives e, and grouping the last two gives a.](../assets/guides/reading-logic-programs/05-counterexample.svg)

<p aria-hidden="true"><em>Checker uses the changed table to group a, a and b in two ways. Grouping the first two gives e, and grouping the last two gives a.</em></p>

Try the same idea of preserving a value with a different operation. Start
with the cyclic table on `e`, `a` and `b`, then change `a × a` from `b` to
`a`. Is regrouping still safe? The two readings of the triple `(a, a, b)`
give `e` and `a`. That one triple settles the question for the changed
table. For the cyclic table, the example first checks that every cell is
defined, then confirms that none of the 27 triples gives different results.
[Run the two operation tables](https://eyereasoner.github.io/eyemind/playground/#example=associativity-pl) ·
[Read the counterexample rules](https://eyereasoner.github.io/eyemind/examples/deck/associativity-pl)

A checked proof answers whether the evidence is sufficient under the
rules. To see the other half of the review, run the existing list-maximum
example. Its checked proof derives `1` for `[1, 5, 3]`, even though the
intended maximum is `5`. Follow the smaller calls to find the faulty
clause. The operation table and the list rule both give you a concrete
case to bring back to the program.
[Trace the incorrect list maximum](tracing-rule-errors.md) ·
[Read the proof guide](proofs.md)
