# Is there a fair way to vote? in Logic Markdown

*Two voters and three dishes show Arrow's theorem: in every voting rule that meets three reasonable demands, one voter is a dictator.*

[fair-vote-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/fair-vote-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/fair-vote-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/fair-vote-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/fair-vote-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=fair-vote-md)

## The question

Ann and Bob rank pizza, pasta and soup. A voting rule turns their two rankings into one for the group. We want three
things from it:

- it compares two dishes only by what Ann and Bob say about those two;
- when both prefer a dish, so does the group;
- the opinions of the group form a ranking, without going round in circles.

Is there a voting rule that meets these demands and lets neither of them decide everything?

## Historical background

In 1785 the Marquis de Condorcet found that a majority can go round in circles: it can prefer A to B, B to C and
C to A. In 1950 Kenneth Arrow, still a graduate student, showed that this is no accident of one method. With
three or more options, *no* method meets a few reasonable demands. He received the Nobel Prize in
economics in 1972. [Arrow's theorem](https://plato.stanford.edu/entries/arrows-theorem/)

In 2009 Pingzhong Tang and Fangzhen Lin proved by induction that the theorem holds for any number of voters and options if it
holds for two voters and three options. They left that small case to a computer.
[Computer-aided proofs of Arrow's and other impossibility theorems](https://cse.hkust.edu.hk/faculty/flin/papers/arrow_aij.pdf)
This page is that small case.

## What we tell eyemind

The page contains no voting rule. It says with `or` that the group has *some* opinion, and leaves open which one. There are three pairs of dishes,
and for each pair Ann and Bob can answer in four ways. So the group has 12 questions to settle, each with three outcomes: the one dish,
the other, or a tie. That makes 3 ^ 12 = 531441 voting rules, and the page speaks about all of them.

```markdown
<!-- Arrow's impossibility theorem for two voters and three dishes. Alternatives
     describe every possible voting rule at once. In every case that meets three
     reasonable demands, one voter decides everything.
     See https://plato.stanford.edu/entries/arrows-theorem/ -->

# Is there a fair way to vote?

Ann and Bob choose what to eat: pizza, pasta or soup. Each of them ranks the three
dishes, and a **voting rule** turns the two rankings into one for the group. Which
voting rule is fair? We do not pick one. We ask what holds for all of them.

## Facts

- voter(Ann)
- voter(Bob)
- dish(pizza)
- dish(pasta)
- dish(soup)

Does a voter put one dish above another one? The answer is yes or no, and it turns
around when we swap the dishes.

- opposite(yes, no)
- opposite(no, yes)

There are six ways to rank three dishes. Each line answers three questions: is the
first above the second, the second above the third, and the first above the third?

- ranking(yes, yes, yes)
- ranking(yes, no, yes)
- ranking(yes, no, no)
- ranking(no, yes, yes)
- ranking(no, yes, no)
- ranking(no, no, no)

## Rules

Read `group(pizza, soup, yes, no)` as: when Ann puts pizza above soup and Bob does
not, the group finds pizza at least as good as soup.

The first demand is that the group looks at two dishes only through what Ann and Bob
say about these two. It always has an opinion, and a tie is allowed.

### group(?x, ?y, ?ann, ?bob) or group(?y, ?x, ?notAnn, ?notBob) if

- dish(?x)
- dish(?y)
- ?x != ?y
- opposite(?ann, ?notAnn)
- opposite(?bob, ?notBob)

The second demand: when both put a dish above another one, so does the group.

### never group(?y, ?x, no, no) if

- dish(?x)
- dish(?y)
- ?x != ?y

The third demand: the opinions of the group form a ranking. If the first is at least
as good as the second, and the second as the third, then so is the first as the third.

### group(?x, ?z, ?ann3, ?bob3) if

- group(?x, ?y, ?ann1, ?bob1)
- group(?y, ?z, ?ann2, ?bob2)
- ?x != ?z
- ranking(?ann1, ?ann2, ?ann3)
- ranking(?bob1, ?bob2, ?bob3)

A voter is a **dictator** when the group follows that voter about every two dishes,
also when the other one disagrees.

### dictator(Ann) if

- voter(Ann)
- never group(pizza, pasta, no, yes)
- never group(pasta, pizza, no, yes)
- never group(pizza, soup, no, yes)
- never group(soup, pizza, no, yes)
- never group(pasta, soup, no, yes)
- never group(soup, pasta, no, yes)

### dictator(Bob) if

- voter(Bob)
- never group(pizza, pasta, yes, no)
- never group(pasta, pizza, yes, no)
- never group(pizza, soup, yes, no)
- never group(soup, pizza, yes, no)
- never group(pasta, soup, yes, no)
- never group(soup, pasta, yes, no)

### unfair(voting) if

- dictator(?voter)

## Questions

Is there a dictator in every voting rule that meets the demands? And who can it be?

- certain unfair(voting)
- open dictator(?voter)

## Checks

Turn a ranking around, and it is still a ranking.

### ranking(?first, ?second, ?third) only if

- opposite(?first, ?notFirst)
- opposite(?second, ?notSecond)
- opposite(?third, ?notThird)
- ranking(?notFirst, ?notSecond, ?notThird)

## Expectations

- [x] certain unfair(voting)
- [ ] certain dictator(Ann)
- [ ] certain dictator(Bob)
```

## What eyemind concludes

```text
### certain unfair(voting)

Yes.
```

Whatever voting rule you think of, if it meets the three demands, it has a dictator. The next
question asks who that can be. The answer gives two voting rules in full, so it is long. The start of each line says who the dictator is:

```text
- open dictator(Ann): dictator(Bob), unfair(voting), group(pasta, pizza, no, yes), group(pasta, pizza, yes, yes), group(pasta, soup, no, yes), group(pasta, soup, yes, yes), group(pizza, pasta, no, yes), group(pizza, pasta, yes, yes), group(pizza, soup, no, yes), group(pizza, soup, yes, yes), group(soup, pasta, no, yes), group(soup, pasta, yes, yes), group(soup, pizza, no, yes), group(soup, pizza, yes, yes), never dictator(Ann), never group(pasta, pizza, no, no), never group(pasta, pizza, yes, no), never group(pasta, soup, no, no), never group(pasta, soup, yes, no), never group(pizza, pasta, no, no), never group(pizza, pasta, yes, no), never group(pizza, soup, no, no), never group(pizza, soup, yes, no), never group(soup, pasta, no, no), never group(soup, pasta, yes, no), never group(soup, pizza, no, no), never group(soup, pizza, yes, no)
- open dictator(Bob): dictator(Ann), unfair(voting), group(pasta, pizza, yes, no), group(pasta, pizza, yes, yes), group(pasta, soup, yes, no), group(pasta, soup, yes, yes), group(pizza, pasta, yes, no), group(pizza, pasta, yes, yes), group(pizza, soup, yes, no), group(pizza, soup, yes, yes), group(soup, pasta, yes, no), group(soup, pasta, yes, yes), group(soup, pizza, yes, no), group(soup, pizza, yes, yes), never dictator(Bob), never group(pasta, pizza, no, no), never group(pasta, pizza, no, yes), never group(pasta, soup, no, no), never group(pasta, soup, no, yes), never group(pizza, pasta, no, no), never group(pizza, pasta, no, yes), never group(pizza, soup, no, no), never group(pizza, soup, no, yes), never group(soup, pasta, no, no), never group(soup, pasta, no, yes), never group(soup, pizza, no, no), never group(soup, pizza, no, yes)
```

In the first one Bob decides, and in the second one Ann. So it is certain that there is a dictator, and it is not certain who. Nobody wrote
either of these voting rules down. They follow from the demands.

## What the proof establishes

The verdict is **checked**. A checker that does not search for answers itself goes through the proof and confirms that no case escapes. You need not trust
the one who found the proof, and you can read the demands yourself.

The proof covers two voters who rank three dishes without ties. The step to more voters and more options is the
induction of Tang and Lin, which this page does not prove. And the theorem does not say that voting is pointless. It says
that one of the demands has to go, and so which choice we have to make.

## Try it

```sh
node bin/eyemind.js examples/fair-vote-md.md
node bin/eyemind.js --prove-and-check --to md examples/fair-vote-md.md
```

Forbid dictators. Add these two rules above `## Questions`:

```markdown
### never dictator(Ann)

### never dictator(Bob)
```

Now the facts and rules contradict each other, so no question has an answer. Take them away again and give up a demand
instead: remove the rule `group(?x, ?z, ?ann3, ?bob3)`, so that the group may go round in circles. The run now stops, because the page
expected `certain unfair(voting)`. Remove that expectation too, and the answer is No: without this demand, there is a voting rule
without a dictator. The same holds when you remove the rule `never group(?y, ?x, no, no)` instead.
