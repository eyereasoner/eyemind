# Exact OWL numeric values in Logic Markdown

*Two ways to write one number are the same number, and 129 is never a byte.*

[datatypes-owl2rl-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/datatypes-owl2rl-md.md) · [data/datatypes-owl2rl-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/datatypes-owl2rl-md.ttl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/datatypes-owl2rl-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/datatypes-owl2rl-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/datatypes-owl2rl-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=datatypes-owl2rl-md)

## The question

Can two numeric spellings denote the same value, and can a range assertion make 129 a byte?

## Intuitive answer

Yes to the first and no to the second. "01" and "1.0" are two ways to write the same number, as "half a dozen" is
another way to say six. But a byte goes no higher than 127. Saying that 129 is a byte does not make it one. It makes
the data contradict itself.

## Historical background

Werner Buchholz coined the word *byte* in June 1956, during the design of
the IBM Stretch computer. It is a respelling of *bite*, to keep a typing
error from turning it into *bit*. XML Schema gave the name to a datatype
that runs from -128 to 127. That is why calling 129 a byte is a
contradiction here, while two spellings of one number are simply equal.
[Byte](https://en.wikipedia.org/wiki/Byte) · [XML Schema Part 2](https://www.w3.org/TR/xmlschema-2/) · [OWL 2 RL datatype rules](https://www.w3.org/TR/owl2-profiles/#Reasoning_in_OWL_2_RL_and_RDF_Graphs_using_Rules)

## What we tell eyemind

The page wants to know which items have the same count. But with `--owl2rl` the profile also looks at the datatypes, and it finds a value that cannot be.

```markdown
<!-- A catalog has two spellings of one count, and a value that is too large for its datatype. The OWL 2 RL profile finds the value that cannot be. Shows that a
     page does not answer over data that contradicts itself. -->

# Is 129 a byte?

The file says so. But a byte stops at 127, and **saying it does not make it so**.

## Data

- count(?item, ?number) is [count]
- size(?item, ?bytes) is [byte count]
- different(?item, ?other) is [different from]

## Rules

### equal(?item, ?other) if

- count(?item, ?number)
- count(?other, ?number)
- different(?item, ?other)

## Questions

- equal(?item, ?other)
- size(?item, ?bytes)

## Checks

### equal(?item, ?other) only if

- equal(?other, ?item)

[count]: https://example.org/catalog#count
[byte count]: https://example.org/catalog#byteCount
[different from]: http://www.w3.org/2002/07/owl#differentFrom
```

## What eyemind concludes

```text
The facts and rules contradict each other, so no question has an answer.
```

The page gives no answer, because the data contradicts itself. The value 129 is not a byte.

## What the proof establishes

The verdict is **checked**: the proof shows the value and the datatype that do not go together.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/datatypes-owl2rl-md.md examples/data/datatypes-owl2rl-md.ttl
node bin/eyemind.js --prove-and-check --to md --owl2rl examples/datatypes-owl2rl-md.md examples/data/datatypes-owl2rl-md.ttl
```

Change 129 to 12 in the data. Now the page answers: the items left and right have the same count, although one says `01` and the other `1.0`.
