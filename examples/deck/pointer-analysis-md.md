# Points-to analysis in Logic Markdown

*Find what a pointer can point to, also through a value stored under another name.*

[pointer-analysis-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pointer-analysis-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pointer-analysis-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pointer-analysis-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pointer-analysis-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pointer-analysis-md)

## The question

A tiny program runs x = &object_a, z = &object_b, y = x, *y = z, q = *x and
r = q. Which objects may each variable point to?

## Intuitive answer

The variables x and y may point to object_a, and z, q and r to object_b. Pointers are like notes with an address on
them. Copying a note gives you the same address. y and x have the same address. So what is put there by way of y, you
find again by way of x. Follow all notes until nothing new turns up.

## Historical background

Lars Ole Andersen described inclusion-based points-to analysis for C in his
1994 PhD thesis, *Program Analysis and Specialization for the C Programming
Language*, at DIKU, University of Copenhagen. Each statement becomes an
inclusion between sets of targets, solved to a fixpoint; here each inclusion
is a rule, and the fixpoint is the facts the rules derive.
[Pointer analysis](https://en.wikipedia.org/wiki/Pointer_analysis)

## What we tell eyemind

Each kind of line in the program has one rule. `points` needs `holds`, and `holds` needs `points`; eyemind works on both until nothing changes.

```markdown
<!-- A pointer analysis of five lines of a program: x = &a, z = &b, y = x, *y = z, q = *x and r = q. Shows two
     relations that need each other, and recursion that ends when nothing new appears. -->

# What does q point to?

The program stores something through the name `y` and reads it back through the name `x`. Are they **the same place**?

## Facts

- address(x, a)
- address(z, b)

- copy(y, x)
- store(y, z)
- load(q, x)
- copy(r, q)

## Rules

### points(?name, ?object) if

- address(?name, ?object)

### points(?to, ?object) if

- copy(?to, ?from)
- points(?from, ?object)

What lies in the object that we store into?

### holds(?object, ?value) if

- store(?pointer, ?name)
- points(?pointer, ?object)
- points(?name, ?value)

### points(?to, ?value) if

- load(?to, ?pointer)
- points(?pointer, ?object)
- holds(?object, ?value)

Two names for one object.

### same(?one, ?other, ?object) if

- points(?one, ?object)
- points(?other, ?object)
- ?one != ?other

## Questions

- points(?name, ?object)
- holds(?object, ?value)
- same(x, ?other, ?object)

## Checks

Every object has an address that some line took.

### points(?name, ?object) only if

- address(?any, ?object)

### same(?one, ?other, ?object) only if

- points(?other, ?object)
- same(?other, ?one, ?object)

## Expectations

- [x] points(q, b)
- [x] points(r, b)
- [x] holds(a, b)
- [x] same(x, y, a)
- [ ] same(x, x, a)
- [ ] points(x, b)
- [ ] points(q, a)
```

## What eyemind concludes

```text
### points(?name, ?object)

- points(q, b)
- points(r, b)
- points(x, a)
- points(y, a)
- points(z, b)

### holds(?object, ?value)

- holds(a, b)

### same(x, ?other, ?object)

- same(x, y, a)
```

The names x and y stand for the same object, so q gets what was stored through y: the object b. And r gets it from q.

## What the proof establishes

The verdict is **checked**. The checker confirms both lists at once. The analysis does not look at the order of the lines, so it says what is possible.

## Try it

```sh
node bin/eyemind.js examples/pointer-analysis-md.md
node bin/eyemind.js --prove-and-check --to md examples/pointer-analysis-md.md
```

Remove `- copy(y, x)` and the expectations. Now y points nowhere that we know, and q has nothing to load.
