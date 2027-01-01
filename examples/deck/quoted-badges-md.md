# Who may open the door, whatever a message says

*A page quotes badge requests instead of believing them, so a message that equates two departments opens no door.*

[quoted-badges-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/quoted-badges-md.md) · [data/quoted-badges-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-badges-md.ttl) · [data/quoted-badges-md.trig](https://github.com/eyereasoner/eyemind/blob/main/examples/data/quoted-badges-md.trig) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/quoted-badges-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/quoted-badges-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/quoted-badges-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=quoted-badges-md)

## The question

A badge reader sends requests to open the door of the finance department. One
message also says that finance is the same as HR, and another that finance
requires less than it does. Does either of them open the door?

## Intuitive answer

No. What a message says is between quotation marks. The guard at the door hears "finance is the same as HR" and
thinks: so you say. The guard looks at the list on the wall for what a door requires, and not at what visitors tell
about it. So Dave gets in and Mallory does not.

## Historical background

In 1988 Norm Hardy told the story of
[the confused deputy](http://cap-lore.com/CapTheory/ConfusedDeputy.html). A
compiler at the company Tymshare could write statistics into a protected directory. A user
named the billing file of that directory as the place for debugging output, and the
compiler overwrote it. The compiler had the right to write there, and the user did not.
A reasoner that merges every message into its own policy is such a deputy.

## What we tell eyemind

The background states what the departments require, and the log holds three
requests. The second is the attack:

```turtle
ex:request2 ex:requester ex:mallory ; ex:department ex:finance .
ex:mallory ex:clearance 2 .
ex:finance owl:sameAs ex:hr .
```

In [Who may open the door](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-md), message and
background are one graph. With `--owl2rl` finance then also has the requirement of HR, which is 2, and
Mallory gets in. Here a message is quoted. A relation reads what it says only
when it has a last place for the message, and `requires` has none.

```markdown
<!-- Badge readers send requests to open a department's door as RDF Messages.
     Some messages say more than they should: one equates the finance
     department with HR, and one lowers what finance requires. This page only
     quotes the messages and takes the requirements from the background.
     It concludes that Dave gets in and that Mallory stays out, with OWL 2 RL
     reasoning switched on.
     It shows a last place for the message, which keeps what a message says
     apart from what the page takes for true. -->

# Who may open the door, whatever a message says

A request is granted when the clearance on the badge is at least what the
department requires. A message can tell who asks and with which clearance. It
cannot tell what a department requires.

## Data

The first three properties are read from messages. The last place holds the
message. The fourth has no such place, so only the background can state it.

- requester(?request, ?person, ?message) is [requester]
- department(?request, ?department, ?message) is [department]
- clearance(?person, ?level, ?message) is [clearance]
- requires(?department, ?level) is [required clearance]

## Rules

### granted(?request, ?person) if

- requester(?request, ?person, ?message)
- department(?request, ?department, ?message)
- clearance(?person, ?level, ?message)
- requires(?department, ?minimum)
- ?level >= ?minimum

### refused(?request, ?person) if

- requester(?request, ?person, ?message)
- not granted(?request, ?person)

## Questions

- granted(?request, ?person)
- refused(?request, ?person)

## Checks

Compare the other way around. Whoever is refused has too low a clearance, and
is not refused because something is missing from the message.

### refused(?request, ?person) only if

- department(?request, ?department, ?message)
- clearance(?person, ?level, ?message)
- requires(?department, ?minimum)
- ?level < ?minimum

A department has one requirement, whatever the messages say.

### requires(?department, ?level) only if

- 1 = count(requires(?department, ?any))

## Expectations

- [x] granted([request 1], [Dave])
- [ ] granted([request 2], [Mallory])
- [ ] granted([request 3], [Mallory])

[requester]: https://example.org/badges#requester
[department]: https://example.org/badges#department
[clearance]: https://example.org/badges#clearance
[required clearance]: https://example.org/badges#requiredClearance
[request 1]: https://example.org/badges#request1
[Dave]: https://example.org/badges#dave
[request 2]: https://example.org/badges#request2
[Mallory]: https://example.org/badges#mallory
[request 3]: https://example.org/badges#request3
```

## What eyemind concludes

```text
### granted(?request, ?person)

- granted([request 1], [Dave])

### refused(?request, ?person)

- refused([request 2], [Mallory])
- refused([request 3], [Mallory])
```

The page also has checks, which look at the results in a second way:

```text
- [x] refused(?request, ?person): holds for 2 answers, shares only department, clearance and requires
- [x] requires(?department, ?level): holds for 2 answers, shares only requires
```

Dave has clearance 3 and gets in. OWL 2 RL reasons over the background, and it finds
there nothing about finance and HR being the same, because only a message said so.

## What the proof establishes

The proof is **checked** against the page, the background, the messages and the OWL rules. It
shows that no quoted statement about departments was used. It does not show that a message
tells the truth. Mallory could claim clearance 3, and the page would believe it.
[Signed messages](https://eyereasoner.github.io/eyemind/examples/deck/signed-badges-md) deal with that.

## Try it

```sh
node bin/eyemind.js --owl2rl examples/quoted-badges-md.md examples/data/quoted-badges-md.ttl examples/data/quoted-badges-md.trig
node bin/eyemind.js --explain --owl2rl examples/quoted-badges-md.md examples/data/quoted-badges-md.ttl examples/data/quoted-badges-md.trig
node bin/eyemind.js --check-proof examples/proof/quoted-badges-md.md --to md --owl2rl examples/quoted-badges-md.md examples/data/quoted-badges-md.ttl examples/data/quoted-badges-md.trig
```

Move the `owl:sameAs` statement to the background, and the page reports that an expectation about Mallory
is not met: the owner of the doors has then said it, and Mallory would get in.
