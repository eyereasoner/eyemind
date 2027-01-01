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

Is there a dictator in every voting rule that meets the demands? And is it always the
same voter?

- certain unfair(voting)
- certain dictator(?voter)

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
