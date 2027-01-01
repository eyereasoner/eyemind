# Badge requests streamed as Jelly

*Badge requests streamed as Jelly are granted or refused, message by message, by Logical English rules that compare clearances with department requirements.*

[badge-requests-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/badge-requests-en.le) · [data/badge-requests-en.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-en.ttl) · [data/badge-requests-en.jelly](https://github.com/eyereasoner/eyemind/blob/main/examples/data/badge-requests-en.jelly) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/badge-requests-en.le) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=badge-requests-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-pl-le)

---

## The question

Badge readers send each request to open a department's door as an RDF
Message, in a [Jelly](https://w3id.org/jelly/) stream. Which requests are
granted, and which refused?

---

## Intuitive answer

Alice gets in, and Bob does not. Each request is looked at by itself. Is the clearance of this person at least as high
as this door asks? Bob has 2, and finance asks for 3. What a door asks is on a list on the wall, which stays there for
every request.

---

## Historical background

On 14 August 1973 Charles A. Walton received a United States patent for an
electronic identification system in which a detector recognizes an object
that comes near it, without touching. The patent names locks and keys among
its uses. A badge reader at a door is such a detector. It only says who is
there. Whether the door opens is for the rules to decide.
[US patent 3,752,960](https://patents.google.com/patent/US3752960A/en) · [Jelly, design and evaluation](https://openreview.net/attachment?id=oxmGUVl0Zp&name=PDF_optional)

---

## What we tell eyemind

`data/badge-requests-en.ttl` is the background: the clearance each
department requires.

```turtle
ex:hr ex:requiredClearance 2 .
ex:finance ex:requiredClearance 3 .
```

`data/badge-requests-en.jelly` holds three messages. The first, written as
Turtle, is

```turtle
ex:request1 ex:requester ex:alice ; ex:department ex:hr .
ex:alice ex:clearance 3 .
```

`badge-requests-en.le` binds its templates to these properties in
`the RDF properties are:`, and grants a request when the requester's
clearance meets what the department requires; a request that is not granted
is refused. `--stream-messages` runs the rules for each message on its own,
with the background.

---

## What eyemind concludes

The answers of each message, under its number:

```text
% message 1
% query granted
ex:request1 is granted.
% message 2
ex:request2 is refused.
% message 3
ex:request3 is granted.
ex:request4 is refused.
```

Bob's clearance of 2 is below the 3 that finance requires; Dave's 2 meets
what HR requires, and Erin's 1 does not meet finance's.

---

## Try it

```sh
node bin/eyemind.js --stream-messages examples/badge-requests-en.le examples/data/badge-requests-en.ttl examples/data/badge-requests-en.jelly
```

Lower the clearance finance requires to 2 in the background, and Bob's
request is granted too.
