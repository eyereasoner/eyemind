# Paths on two-way roads in Logic Markdown

*Roads that go both ways let you drive in circles, and the search for all towns still ends.*

[two-way-paths-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/two-way-paths-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/two-way-paths-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/two-way-paths-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/two-way-paths-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=two-way-paths-md)

## The question

Four towns are joined by roads that can be driven both ways. Which towns can be
reached from b?

## Intuitive answer

All four, b itself included, because you can drive to a neighbour and back. On roads that go both ways you can drive
in circles for ever. So do as in a maze: put a chalk mark wherever you have been. When you find only places with a
mark, you have seen everything.

## Historical background

Remembering the answers of a question, so that asking it again does not start
the same search over, is called tabling. The idea dates from an unpublished note
by David H. D. Warren in 1975. Hisao Tamaki and Taisuke Sato described a method
based on it in 1986, and XSB was the first Prolog system with it.
[Tabled logic programming](https://en.wikipedia.org/wiki/Tabling)

## What we tell eyemind

The third rule asks for paths to make paths. eyemind keeps every path it found, and stops when a round gives nothing new.

```markdown
<!-- Four towns and roads that go both ways. Shows a rule that makes a path out of two paths: it uses its own answers, and still the
     page is ready after a while. -->

# Will we drive in circles?

From b to d, and back, and again. You can go on for ever. But **there are only four towns**.

## Facts

- road(a, b)
- road(a, c)
- road(b, d)
- road(c, d)

## Rules

### path(?from, ?to) if

- road(?from, ?to)

### path(?from, ?to) if

- road(?to, ?from)

Two paths make a path.

### path(?from, ?to) if

- path(?from, ?via)
- path(?via, ?to)

## Questions

- path(b, ?to)

## Checks

What goes there also comes back, and every town can be reached.

### path(?from, ?to) only if

- path(?to, ?from)
- count(path(?from, ?any)) = 4

## Expectations

- [x] path(b, c)
- [x] path(b, b)
```

## What eyemind concludes

```text
### path(b, ?to)

- path(b, a)
- path(b, b)
- path(b, c)
- path(b, d)
```

From b you can reach all four towns. That includes b: drive to a neighbour and back.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of paths is closed: two paths from the list never give one that is not in it.

## Try it

```sh
node bin/eyemind.js examples/two-way-paths-md.md
node bin/eyemind.js --prove-and-check --to md examples/two-way-paths-md.md
```

Add `- road(x, y)` and remove the check. The answer stays the same, because no road leads from b to x.
