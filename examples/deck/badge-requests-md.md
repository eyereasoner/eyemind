# Who may open the door

*A page answers each badge request of a Jelly stream under its own heading, with the department requirements as background.*

[badge-requests-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-md.md) · [data/badge-requests-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-md.ttl) · [data/badge-requests-md.jelly](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-md.jelly) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-md)

## The question

Badge readers send each request to open a department's door as an RDF
Message, in a [Jelly](https://w3id.org/jelly/) stream. Which requests are
granted, and which refused?

## Intuitive answer

Alice gets in, and Bob does not. Each request is looked at by itself. Is the clearance of this person at least as high
as this door asks? Bob has 2, and finance asks for 3. What a door asks is on a list on the wall, which stays there for
every request.

## Historical background

On 14 August 1973 Charles A. Walton received a United States patent for an
electronic identification system in which a detector recognizes an object
that comes near it, without touching. The patent names locks and keys among
its uses. A badge reader only says who is there. Whether the door opens is a
matter of policy, and here that policy is a page that the people it concerns can read.
[US patent 3,752,960](https://patents.google.com/patent/US3752960A/en)

## What we tell eyemind

The Turtle file is the background, with the clearance each department
requires:

```turtle
ex:hr ex:requiredClearance 2 .
ex:finance ex:requiredClearance 3 .
```

The Jelly file holds three messages. The first, written as Turtle, is

```turtle
ex:request1 ex:requester ex:alice ; ex:department ex:hr .
ex:alice ex:clearance 3 .
```

The page names the four properties and states the policy.

```markdown
<!-- Badge readers send each request to open a department's door as an RDF
     Message: who asks, for which department, and the clearance on their badge.
     A request is granted when the clearance meets what the department requires.
     The answers come message by message: Alice's request is granted, Bob's
     refused, and of the third message Dave's is granted and Erin's refused.
     It shows a Logic Markdown page over a Jelly stream of RDF Messages, with
     the requirements of the departments as background. -->

# Who may open the door

A request is granted when the clearance on the badge is at least what the
department requires. Every other request is refused.

## Data

- requester(?request, ?person) is [requester]
- department(?request, ?department) is [department]
- clearance(?person, ?level) is [clearance]
- requires(?department, ?level) is [required clearance]

## Rules

### granted(?request, ?person) if

- requester(?request, ?person)
- department(?request, ?department)
- clearance(?person, ?level)
- requires(?department, ?minimum)
- ?level >= ?minimum

### refused(?request, ?person) if

- requester(?request, ?person)
- not granted(?request, ?person)

## Questions

- granted(?request, ?person)
- refused(?request, ?person)

## Checks

Compare the other way around. Whoever is refused has too low a clearance, and
is not refused because something is missing from the message.

### refused(?request, ?person) only if

- department(?request, ?department)
- clearance(?person, ?level)
- requires(?department, ?minimum)
- ?level < ?minimum

[requester]: https://example.org/badges#requester
[department]: https://example.org/badges#department
[clearance]: https://example.org/badges#clearance
[required clearance]: https://example.org/badges#requiredClearance
```

## What eyemind concludes

With `--stream-messages` each message gets an answer of its own. The second refuses Bob:

```text
# Message 2

### refused(?request, ?person)

- refused(<https://example.org/badges#request2>, <https://example.org/badges#bob>)
```

Each message also reports the check of the page. The first message refuses nobody, so there is nothing to check:

```text
- [ ] refused(?request, ?person): nothing to check
- [x] refused(?request, ?person): holds for 1 answer, shares only department, clearance and requires
```

Bob's clearance of 2 is below the 3 that finance requires. Alice is let in by
the first message. In the third, Dave's 2 meets what HR requires and Erin's 1
does not meet finance's.

This page believes everything a message says. Each message and the background are one graph here, so a message that
adds `ex:finance ex:requiredClearance 1` opens the finance door for anybody with clearance 1. With `--owl2rl`, one that
adds `ex:finance owl:sameAs ex:hr` does the same for anybody with the clearance of HR. Read messages this way only when you
trust everybody who can send one. Otherwise [quote them](https://eyereasoner.github.io/eyemind/examples/deck/quoted-badges-md), and
[check who signed them](https://eyereasoner.github.io/eyemind/examples/deck/signed-badges-md).

"Not granted" is decided within one message and its background, which are
complete when the message is. A clearance reported in an earlier message
does not count for a later one.

## Try it

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-md.md examples/data/badge-requests-md.ttl examples/data/badge-requests-md.jelly
```

Lower the clearance finance requires to 2 in the background, and Bob's
request is granted too.
