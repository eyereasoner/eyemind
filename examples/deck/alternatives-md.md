# Alternatives in Logic Markdown

*Two ways out of Paris, and three ways to ask about them.*

[alternatives-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/alternatives-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/alternatives-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/alternatives-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/alternatives-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=alternatives-md)

## The question

From Paris you can take a train to Brussels, in 82 minutes, or a bus to Lille, in 180 minutes. Either one is a way to travel, a *route*.

- **Where can I go?** (every route)
- **Is there a route at all?** (one is enough)
- **Just give me one route.** (which one?)

**What does eyemind answer to each of these three questions, and why?**

## Intuitive answer

To the first: Brussels and Lille. To the second: yes, because one is enough. To the third: Brussels, because the train is the fastest. It is
the difference between asking for the whole menu, asking whether there is anything to eat, and saying "just bring me something quick".

## Historical background

Prolog was created around 1972 by Alain Colmerauer with Philippe Roussel in Marseille, based on Robert Kowalski's procedural interpretation of
Horn clauses. When several clauses match a call, Prolog tries the first one and can later come back for the next. So its order decides which
answer comes first. On this page the order does not matter, and choosing one route needs a reason.
[Prolog, Wikipedia](https://en.wikipedia.org/wiki/Prolog)

## What we tell eyemind

Both rules conclude `route`. Each question then asks in its own way: with a variable for all, without one for a yes or no, and with `min` for one.

```markdown
<!-- A train goes to Brussels and a bus to Lille. Shows two rules for one relation, and three kinds of question: every
     way, whether there is one, and just one of them. -->

# How do you get out of Paris?

Three people ask. One wants **all** ways, one wants to know **whether** there is a way, and one says: just tell me **one**.

## Facts

- train(Paris, Brussels, 82)
- bus(Paris, Lille, 180)

## Rules

Two rules for one relation: either is enough.

### route(?from, ?to, ?minutes) if

- train(?from, ?to, ?minutes)

### route(?from, ?to, ?minutes) if

- bus(?from, ?to, ?minutes)

### possible(?from) if

- route(?from, ?to, ?minutes)

Which one do we name? A page needs a reason to choose, so take the fastest.

### suggestion(?from, ?to) if

- route(?from, ?to, ?minutes)
- ?minutes = min(?time for route(?from, ?any, ?time))

## Questions

- route(Paris, ?to, ?minutes)
- possible(Paris)
- suggestion(Paris, ?to)

## Checks

Nothing is faster than the suggestion.

### suggestion(?from, ?to) only if

- route(?from, ?to, ?minutes)
- count(route(?from, ?to, ?minutes)) = 1
- count(suggestion(?from, ?any)) = 1

## Expectations

- [x] route(Paris, Brussels, 82)
- [x] route(Paris, Lille, 180)
- [x] possible(Paris)
- [x] suggestion(Paris, Brussels)
```

## What eyemind concludes

```text
### route(Paris, ?to, ?minutes)

- route(Paris, Brussels, 82)
- route(Paris, Lille, 180)

### possible(Paris)

Yes.

### suggestion(Paris, ?to)

- suggestion(Paris, Brussels)
```

There are two routes, so there is one, and the train to Brussels is the fastest.

## What the proof establishes

The verdict is **checked**. The checker confirms the complete list of routes, so nothing faster was overlooked.

## Try it

```sh
node bin/eyemind.js examples/alternatives-md.md
node bin/eyemind.js --prove-and-check --to md examples/alternatives-md.md
```

Change the bus to 60 minutes and remove the expectations. The suggestion is now Lille.
