# Type inference in Logic Markdown

*Work out the type of six small programs from the inside out, and refuse a seventh.*

[type-inference-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/type-inference-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/type-inference-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/type-inference-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/type-inference-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=type-inference-md)

## The question

Programming languages give every expression a **type**: `42` is an integer,
`true` a boolean, and `(t0, to, t1)` the type of a function that turns a
`t0` into a `t1`.

A **type checker** works out these types before a program runs, and refuses
programs whose parts do not fit together, such as adding `true` to `1`.

Given seven small programs, **what is the type of each?** And which one is
refused?

## Intuitive answer

Six have a type, from a plain integer to functions that take other functions. Think of pieces with plugs and sockets.
A function has a socket for what goes in and a plug for what comes out. Two pieces fit when plug and socket have the
same shape. In the seventh program `true` does not fit in the socket for a number, so it has no type.

## Historical background

Robin Milner's 1978 work on type polymorphism made automatic type inference a
practical part of the ML language. A function application constrains the type
of the argument and the type of the result together. The small rules here show
that constraint at work on expressions and their environments.
[Milner, A Theory of Type Polymorphism in Programming](https://www.sciencedirect.com/science/article/pii/0022000078900144)

## What we tell eyemind

Every program is a list, with smaller programs inside. The rule `part` goes down and remembers the types of the parameters. The rules `type` come up again, one for each kind of expression.

```markdown
<!-- Seven programs in a small language, written as lists inside lists. Shows rules that go down into an expression with the
     types of its variables, and come up again with its type. -->

# Do the pieces fit?

A program is built from smaller ones. So first find the type of the smallest pieces, and **work your way out**.

## Facts

`(fun, x, t0, body)` is a function of x, whose type is t0. `(use, x)` uses x, and `(call, f, a)` gives a to f.

- program(identity, (fun, x, t0, (use, x)))
- program(constant, (fun, x, t0, (fun, y, t1, (use, x))))
- program(call identity, (call, (fun, x, integer, (use, x)), (number, 42)))
- program(compose, (fun, f, (t1, to, t2), (fun, g, (t0, to, t1), (fun, x, t0, (call, (use, f), (call, (use, g), (use, x)))))))
- program(branch, (if, (truth, yes), (add, (number, 20), (number, 22)), (number, 0)))
- program(first of pair, (first, (pair, (truth, yes), (number, 7))))
- program(mistake, (add, (truth, yes), (number, 1)))

These words have smaller programs behind them.

- holder(call)
- holder(if)
- holder(add)
- holder(pair)
- holder(first)

- deepest(10)

## Rules

Go down. Write the type of each parameter on a list, the innermost first.

### part(?expression, (), 0) if

- program(?name, ?expression)

### part(?body, ((?x, ?type), ...?known), ?next) if

- part((fun, ?x, ?type, ?body), ?known, ?depth)
- deepest(?limit)
- ?next = ?depth + 1
- ?next <= ?limit

### part(?piece, ?known, ?next) if

- part((?word, ...?pieces), ?known, ?depth)
- holder(?word)
- ?piece in ?pieces
- deepest(?limit)
- ?next = ?depth + 1
- ?next <= ?limit

Look a variable up. The first one with its name counts.

### search(?x, ?known, ?known) if

- part((use, ?x), ?known, ?depth)

### search(?x, ?known, ?rest) if

- search(?x, ?known, ((?other, ?type), ...?rest))
- ?other != ?x

Come up again. Each rule is for one kind of expression.

### type((number, ?n), ?known, integer, ?depth) if

- part((number, ?n), ?known, ?depth)

### type((truth, ?t), ?known, boolean, ?depth) if

- part((truth, ?t), ?known, ?depth)

### type((use, ?x), ?known, ?type, ?depth) if

- part((use, ?x), ?known, ?depth)
- search(?x, ?known, ((?x, ?type), ...?rest))

### type((fun, ?x, ?in, ?body), ?known, (?in, to, ?out), ?depth) if

- part((fun, ?x, ?in, ?body), ?known, ?any)
- type(?body, ((?x, ?in), ...?known), ?out, ?deeper)
- ?depth = ?deeper - 1
- ?depth >= 0

### type((call, ?f, ?a), ?known, ?out, ?depth) if

- part((call, ?f, ?a), ?known, ?any)
- type(?f, ?known, (?in, to, ?out), ?deeper)
- type(?a, ?known, ?in, ?deeper)
- ?depth = ?deeper - 1
- ?depth >= 0

### type((if, ?c, ?yes, ?no), ?known, ?type, ?depth) if

- part((if, ?c, ?yes, ?no), ?known, ?any)
- type(?c, ?known, boolean, ?deeper)
- type(?yes, ?known, ?type, ?deeper)
- type(?no, ?known, ?type, ?deeper)
- ?depth = ?deeper - 1
- ?depth >= 0

### type((add, ?a, ?b), ?known, integer, ?depth) if

- part((add, ?a, ?b), ?known, ?any)
- type(?a, ?known, integer, ?deeper)
- type(?b, ?known, integer, ?deeper)
- ?depth = ?deeper - 1
- ?depth >= 0

### type((pair, ?a, ?b), ?known, (?one, and, ?two), ?depth) if

- part((pair, ?a, ?b), ?known, ?any)
- type(?a, ?known, ?one, ?deeper)
- type(?b, ?known, ?two, ?deeper)
- ?depth = ?deeper - 1
- ?depth >= 0

### type((first, ?p), ?known, ?one, ?depth) if

- part((first, ?p), ?known, ?any)
- type(?p, ?known, (?one, and, ?two), ?deeper)
- ?depth = ?deeper - 1
- ?depth >= 0

### answer(?name, ?type) if

- program(?name, ?expression)
- type(?expression, (), ?type, 0)

### typed(?name) if

- answer(?name, ?type)

### refused(?name) if

- program(?name, ?expression)
- not typed(?name)

## Questions

- answer(?name, ?type)
- refused(?name)

## Checks

A program has one type.

### answer(?name, ?type) only if

- count(answer(?name, ?any)) = 1

## Expectations

- [ ] refused(branch)
- [x] answer(identity, (t0, to, t0))
- [x] answer(constant, (t0, to, (t1, to, t0)))
- [x] answer(call identity, integer)
- [x] answer(compose, ((t1, to, t2), to, ((t0, to, t1), to, (t0, to, t2))))
- [x] answer(branch, integer)
- [x] answer(first of pair, boolean)
- [x] refused(mistake)
```

## What eyemind concludes

```text
### answer(?name, ?type)

- answer(branch, integer)
- answer(call identity, integer)
- answer(compose, ((t1, to, t2), to, ((t0, to, t1), to, (t0, to, t2))))
- answer(constant, (t0, to, (t1, to, t0)))
- answer(first of pair, boolean)
- answer(identity, (t0, to, t0))

### refused(?name)

- refused(mistake)
```

Six programs have a type. `compose` takes a function from t1 to t2 and one from t0 to t1, and makes one from t0 to t2. Adding yes to 1 is refused.

## What the proof establishes

The verdict is **checked**. The checker works out each type again from the smallest pieces, and confirms that the seventh program gets none.

## Try it

```sh
node bin/eyemind.js examples/type-inference-md.md
node bin/eyemind.js --prove-and-check --to md examples/type-inference-md.md
```

Change `(number, 42)` in `call identity` to `(truth, yes)` and remove the expectations. The socket asks for an integer, so that program is refused as well.
