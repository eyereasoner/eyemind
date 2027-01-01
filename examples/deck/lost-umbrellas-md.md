# Whose umbrella is this? in Logic Markdown

*Links to names on the page tell two black umbrellas apart and match them with their owners.*

[lost-umbrellas-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/lost-umbrellas-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/lost-umbrellas-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/lost-umbrellas-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/lost-umbrellas-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=lost-umbrellas-md)

## The question

Two black umbrellas came in on the same day. Nora, Omar and Lea each lost one.
Who can collect theirs, and where does somebody have to look closer?

## Intuitive answer

Nora can collect hers. For the one with the torn edge somebody has to look closer, because both Omar and Lea could
have lost it. You give something back when it fits one person and nobody else. The two black umbrellas look alike on
paper. So each has its own label, and then they are never confused.

## Historical background

The first modern [lost and found office](https://en.wikipedia.org/wiki/Lost_and_found)
opened in Paris in 1805, when Napoleon had the prefect of police collect the objects
found in the streets. An office like that needs a way to tell similar objects apart.
RDF has the same need for things without a web address. Its
[blank node identifiers](https://www.w3.org/TR/rdf11-concepts/#section-blank-nodes)
are local to a document. A local link follows that idea with a label people
can read.

## What we tell eyemind

The facts use names such as `[scarf]`, and the end of the page gives each
an address such as `#scarf`. That address belongs to this file. The rules compare kind, colour and place, and the answer still says
which umbrella is meant. Two people for one item make it disputed.

```markdown
<!-- Two black umbrellas wait at a lost property office. Neither has a web
     address or a number. A link to #name gives each a name in this file, and
     the rules match them with the people who lost one. -->

# Whose umbrella is this?

Two **black umbrellas** came in today. They look the same on paper, so
each one needs a name of its own.

## Facts

The addresses at the end start with `#`, so they name things on this page.

Each thing has a kind, a colour and the place where it was found or lost.

- found([umbrella with a wooden handle], umbrella, black, bus 5)
- found([umbrella with a torn edge], umbrella, black, library)
- found([scarf], scarf, red, library)

- lost(Nora, umbrella, black, bus 5)
- lost(Omar, umbrella, black, library)
- lost(Lea, umbrella, black, library)

## Rules

### candidate(?item, ?person) if

- found(?item, ?kind, ?colour, ?place)
- lost(?person, ?kind, ?colour, ?place)

Two candidates for one item means that somebody has to look closer.

### disputed(?item) if

- candidate(?item, ?one)
- candidate(?item, ?other)
- ?one != ?other

### handBack(?item, ?person) if

- candidate(?item, ?person)
- not disputed(?item)

### claimed(?item) if

- candidate(?item, ?person)

### keep(?item) if

- found(?item, ?kind, ?colour, ?place)
- not claimed(?item)

## Questions

- handBack(?item, ?person)
- disputed(?item)
- keep(?item)

## Checks

Count the people for each thing: one when we hand it back, and none when we
keep it.

### handBack(?item, ?person) only if

- 1 = count(candidate(?item, ?anybody))

### keep(?item) only if

- 0 = count(candidate(?item, ?anybody))

Everything that came in is handed back, disputed or kept, and never two of these.

### found(?item, ?kind, ?colour, ?place) only if

- 1 = count(handBack(?item, ?person)) + count(disputed(?item)) + count(keep(?item))

## Expectations

A name on this page is the same thing under any label.

- [x] handBack([the first umbrella], Nora)
- [x] disputed([the second umbrella])
- [ ] handBack([the second umbrella], Omar)

[umbrella with a wooden handle]: #umbrella-1
[umbrella with a torn edge]: #umbrella-2
[scarf]: #scarf
[the first umbrella]: #umbrella-1
[the second umbrella]: #umbrella-2
```

## What eyemind concludes

```text
### handBack(?item, ?person)

- handBack([umbrella with a wooden handle], Nora)

### disputed(?item)

- disputed([umbrella with a torn edge])

### keep(?item)

- keep([scarf])
```

The page also has checks, which look at the results in a second way:

```text
- [x] handBack(?item, ?person): holds for 1 answer, shares the rules of candidate
- [x] keep(?item): holds for 1 answer, shares the rules of candidate
- [x] found(?item, ?kind, ?colour, ?place): holds for 3 answers, shares only found
```

## What the proof establishes

The verdict is **checked**. Only Nora lost an umbrella on bus 5. Omar and Lea
both match the one from the library, so it stays at the desk. Nobody asked for
the scarf. The expectations use other labels for the umbrellas. The names
after `#` decide what they are about.

## Try it

```sh
node bin/eyemind.js examples/lost-umbrellas-md.md
node bin/eyemind.js --explain examples/lost-umbrellas-md.md
node bin/eyemind.js --prove-and-check --to md examples/lost-umbrellas-md.md
```

Change the place in Lea's fact from library to station. Omar's claim is now
the only one for the second umbrella. The last two expectations fail, because
they describe the old situation.
