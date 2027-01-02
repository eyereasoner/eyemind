# Dog license in Logic Markdown

*More than four dogs need a license, so first be sure that every dog is counted.*

[dog-license-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/dog-license-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/dog-license-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/dog-license-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/dog-license-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=dog-license-md)

## The question

Imagine a town rule: anyone who owns more than four dogs needs a dog license.
The threshold is made up for this example, not taken from any real town's
rules.

Alice owns five dogs, Bob owns two. To apply the rule we must *count* each
person's dogs, and counting means being sure we saw every dog.

**Who needs a dog license?**

## Intuitive answer

Alice, because five is more than four. Counting looks easy, but it asks for something extra: you must be sure that you
saw all the dogs. So eyemind first lets every fact about dogs come in, and only then counts.

## Historical background

In Great Britain the Dog Licences Act 1867 took effect in England and
Wales on 5 April 1867, though only about half of owners had a licence. The
Dog Licences Act 1959 replaced it, and the Local Government Act 1988
abolished dog licensing there; Northern Ireland still requires licences
under the Dogs (Northern Ireland) Order 1983. The rule here is made up for
this example and depends on how many dogs an owner has, so the program must
see all of an owner's dogs before it can count them.
[Dog licence](https://en.wikipedia.org/wiki/Dog_licence)

## What we tell eyemind

The rule about dogs counts for each owner. Carol has none, and the count is then 0 and not missing.

```markdown
<!-- A town asks for a license from whoever owns more than four dogs. The rule is made up. Shows `count`, which waits
     until all facts about dogs are there. -->

# Who needs a dog license?

Two or three dogs are fine. From **the fifth one** you need a license.

## Facts

- owner(Alice)
- owner(Bob)
- owner(Carol)

- owns(Alice, Rex)
- owns(Alice, Luna)
- owns(Alice, Milo)
- owns(Alice, Bella)
- owns(Alice, Max)
- owns(Bob, Daisy)
- owns(Bob, Rocky)

- free(4)

## Rules

### dogs(?person, ?number) if

- owner(?person)
- ?number = count(owns(?person, ?dog))

### license(?person) if

- dogs(?person, ?number)
- free(?most)
- ?number > ?most

## Questions

- dogs(?person, ?number)
- license(?person)

## Checks

### license(?person) only if

- owner(?person)
- count(owns(?person, ?dog)) >= 5

### dogs(?person, ?number) only if

- owner(?person)
- ?number <= count(owns(?any, ?dog))

## Expectations

- [x] dogs(Alice, 5)
- [x] dogs(Bob, 2)
- [x] dogs(Carol, 0)
- [ ] license(Bob)
```

## What eyemind concludes

```text
### dogs(?person, ?number)

- dogs(Alice, 5)
- dogs(Bob, 2)
- dogs(Carol, 0)

### license(?person)

- license(Alice)
```

Alice has five dogs and needs a license. Bob and Carol do not.

## What the proof establishes

The verdict is **checked**. The checker confirms that the list of dogs is complete for each owner, so none is forgotten and none counted twice.

## Try it

```sh
node bin/eyemind.js examples/dog-license-md.md
node bin/eyemind.js --prove-and-check --to md examples/dog-license-md.md
```

Write `- owns(Alice, Rex)` a second time. Nothing changes, because it is the same dog.
