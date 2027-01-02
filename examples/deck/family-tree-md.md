# A family tree in Logic Markdown

*Ask a family tree about relatives, parents with only daughters, and who has no grandchildren.*

[family-tree-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/family-tree-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/family-tree-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/family-tree-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/family-tree-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=family-tree-md)

## The question

Ada and Ben are Carl's parents, Ben is also Eva's, Carl is Lia's and Noor's,
and Noor is Finn's. Who are Lia's relatives? Which parents have only
daughters, and which have no grandchildren? What are each parent's
children, who are the grandparents, and which mother has which child?

## Intuitive answer

Carl and Noor are Lia's relatives, Carl has only daughters, and Noor has no grandchildren. You find it all by walking
along the lines of the tree, from child to parent and back. For "only" you have to look at *every* child, and for
"none" you must be sure that the tree is complete.

## Historical background

Family relations have long been the first program of a Prolog course, and
the collection predicates are how Prolog asks for all the answers at once.
ISO Prolog has `findall/3`, `bagof/3` and `setof/3`. `findall/3` gives a
list of every solution, and an empty list when there is none. `bagof/3`
backtracks over the values of the goal's other free variables, and fails
when there is no solution; `V^Goal` tells it not to bind `V`. `setof/3` is
`bagof/3` with its list sorted and its duplicates removed. Prolog itself
grew from the Marseille interpreter that David H. D. Warren took to
Edinburgh, where he and Fernando Pereira built DEC-10 Prolog. Here the
predicates keep their meaning under set semantics, and each answer comes
with a checked proof.
[SWI-Prolog: findall/3](https://www.swi-prolog.org/pldoc/man?predicate=findall/3) · [SWI-Prolog: bagof/3](https://www.swi-prolog.org/pldoc/man?predicate=bagof/3) · [SWI-Prolog: setof/3](https://www.swi-prolog.org/pldoc/man?predicate=setof/3) · [Prolog](https://en.wikipedia.org/wiki/Prolog)

## What we tell eyemind

Three rules with the same head say "or". "Only daughters" becomes "no son", and "no grandchildren" becomes a helper relation with `not`.

```markdown
<!-- A small family tree: who is whose parent, and who is female. Shows three rules for one
     relation where another language would write "or", and "all" and "none" through helper
     relations and `not`. -->

# Who is who in the family?

Ada and Ben are Carl's parents. Ben also has a daughter, Eva. Carl has Lia and Noor,
and Noor has Finn.

## Facts

- parent(Ada, Carl)
- parent(Ben, Carl)
- parent(Ben, Eva)
- parent(Carl, Lia)
- parent(Carl, Noor)
- parent(Noor, Finn)

- female(Ada)
- female(Eva)
- female(Lia)
- female(Noor)

- male(Ben)
- male(Carl)
- male(Finn)

## Rules

A relative is a parent, a child, or somebody with the same parent.

### relative(?a, ?b) if

- parent(?a, ?b)

### relative(?a, ?b) if

- parent(?b, ?a)

### relative(?a, ?b) if

- parent(?parent, ?a)
- parent(?parent, ?b)
- ?a != ?b

Only daughters: there is no son.

### hasSon(?parent) if

- parent(?parent, ?child)
- male(?child)

### onlyDaughters(?parent) if

- parent(?parent, ?child)
- not hasSon(?parent)

### grandparent(?a, ?c) if

- parent(?a, ?b)
- parent(?b, ?c)

### hasGrandchild(?parent) if

- grandparent(?parent, ?child)

### noGrandchildren(?parent) if

- parent(?parent, ?child)
- not hasGrandchild(?parent)

### mother(?mother, ?child) if

- parent(?mother, ?child)
- female(?mother)

## Questions

- relative(Lia, ?who)
- onlyDaughters(?parent)
- noGrandchildren(?parent)
- parent(?parent, ?child)
- hasGrandchild(?grandparent)
- mother(?mother, ?child)

## Checks

Count the daughters. They are all the children.

### onlyDaughters(?parent) only if

- parent(?parent, ?child)
- count(parent(?parent, ?c), female(?c)) = count(parent(?parent, ?c))

Somebody without grandchildren has children, and none of them is a parent.

### noGrandchildren(?parent) only if

- parent(?parent, ?child)
- count(parent(?parent, ?c), parent(?c, ?g)) = 0

### mother(?mother, ?child) only if

- parent(?mother, ?child)
- not male(?mother)

Nobody is a relative of themselves, and it works both ways.

### relative(?a, ?b) only if

- relative(?b, ?a)
- ?a != ?b

## Expectations

- [x] onlyDaughters(Carl)
- [x] noGrandchildren(Noor)
- [x] relative(Lia, Carl)
- [x] relative(Lia, Noor)
- [ ] relative(Lia, Ada)
```

## What eyemind concludes

```text
### relative(Lia, ?who)

- relative(Lia, Carl)
- relative(Lia, Noor)

### onlyDaughters(?parent)

- onlyDaughters(Carl)

### noGrandchildren(?parent)

- noGrandchildren(Noor)

### parent(?parent, ?child)

- parent(Ada, Carl)
- parent(Ben, Carl)
- parent(Ben, Eva)
- parent(Carl, Lia)
- parent(Carl, Noor)
- parent(Noor, Finn)

### hasGrandchild(?grandparent)

- hasGrandchild(Ada)
- hasGrandchild(Ben)
- hasGrandchild(Carl)

### mother(?mother, ?child)

- mother(Ada, Carl)
- mother(Noor, Finn)
```

Lia's relatives are Carl and Noor. Carl has only daughters, and Noor is the only parent without grandchildren.

## What the proof establishes

The verdict is **checked**. The answers about Carl and Noor rest on absence, so the checker confirms the complete lists of sons and grandparents. It knows
the people on the page and nobody else.

## Try it

```sh
node bin/eyemind.js examples/family-tree-md.md
node bin/eyemind.js --prove-and-check --to md examples/family-tree-md.md
```

Add `- parent(Finn, Gus)` and `- male(Gus)`, and remove the expectation about Noor. Finn is now the only parent without grandchildren.
