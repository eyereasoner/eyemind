# Research requests streamed to ODRL in Logic Markdown

*Three requests arrive one by one, and each gets its own answer with its own reason.*

[research-requests-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/research-requests-md.md) · [data/research-requests-md.ttl](https://github.com/eyereasoner/eyemind/blob/main/examples/data/research-requests-md.ttl) · [data/research-requests-md.jelly](https://github.com/eyereasoner/eyemind/blob/main/examples/data/research-requests-md.jelly) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-requests-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=research-requests-md)

## The question

An archive allows research use of contact data once attribution is
recorded. Requests arrive one by one, as RDF Messages in a
[Jelly](https://w3id.org/jelly/) stream. What does the
[ODRL](https://www.w3.org/TR/odrl-model/) policy decide for each?

## Intuitive answer

One may go ahead, one has to wait and one is not covered. Each request is a letter that is opened and judged by
itself, with the same rules lying next to it. "Wait" means that the evidence of attribution is missing. "Not covered"
means that the purpose is not research at all.

## Historical background

In 2002 the first Creative Commons licences appeared, in a few standard
forms. Most of them allow reuse on one condition, that the maker is named.
ODRL calls such a condition a *duty*, and version 2.2 became a W3C
Recommendation in 2018. The archive here works the same way. Research is
allowed once the attribution is on record, so one request has to wait for
its evidence.
[Creative Commons license](https://en.wikipedia.org/wiki/Creative_Commons_license) · [ODRL 2.2](https://www.w3.org/TR/odrl-model/)

## What we tell eyemind

The page runs once for each message. The policies are the same each time, and nothing is kept from one letter for the next.

```markdown
<!-- Requests for contact data arrive as a Jelly stream of RDF Messages, and the policies lie next to it in Turtle. The ODRL profile evaluates each message, and
     this page writes the reply. Shows a page that runs once for every message. -->

# What do we write back?

Each request is a letter. Open it, judge it, and **write the reply** before you open the next one.

## Data

- request(?request) is a [Request]
- decision(?request, ?decision) is [decision]
- open(?request, ?question) is [uncertainty]
- duty(?question, ?duty) is [duty]
- unmet(?request, ?constraint) is [unmet constraint]

## Rules

### reply(?request, go ahead) if

- request(?request)
- decision(?request, [allowed])

### reply(?request, "bring evidence first") if

- decision(?request, [undetermined])
- request(?request)

### reply(?request, not covered by the agreement) if

- request(?request)
- decision(?request, [not applicable])

### because(?request, ?what) if

- open(?request, ?question)
- duty(?question, ?what)

### because(?request, ?what) if

- decision(?request, [not applicable])
- unmet(?request, ?what)

## Questions

- reply(?request, ?text)
- because(?request, ?what)

## Checks

A letter gets one reply. Without a reason the reply is yes.

### reply(?request, ?text) only if

- count(reply(?any, ?other)) = 1

### reply(?request, go ahead) only if

- count(because(?request, ?what)) = 0

[Request]: https://eyereasoner.github.io/eyemind/odrl#Request
[decision]: https://eyereasoner.github.io/eyemind/odrl#decision
[uncertainty]: https://eyereasoner.github.io/eyemind/odrl#uncertainty
[duty]: https://eyereasoner.github.io/eyemind/odrl#duty
[unmet constraint]: https://eyereasoner.github.io/eyemind/odrl#unmetConstraint
[allowed]: https://eyereasoner.github.io/eyemind/odrl#Allowed
[undetermined]: https://eyereasoner.github.io/eyemind/odrl#Undetermined
[not applicable]: https://eyereasoner.github.io/eyemind/odrl#NotApplicable
```

## What eyemind concludes

```text
# Message 1

### reply(?request, ?text)

- reply(<https://example.org/research-requests#ready>, go ahead)

### because(?request, ?what)

No answers.

# Message 2

### reply(?request, ?text)

- reply(<https://example.org/research-requests#pending>, bring evidence first)

### because(?request, ?what)

- because(<https://example.org/research-requests#pending>, <https://example.org/research-requests#credit>)

# Message 3

### reply(?request, ?text)

- reply(<https://example.org/research-requests#marketing>, not covered by the agreement)

### because(?request, ?what)

- because(<https://example.org/research-requests#marketing>, <https://example.org/research-requests#scope>)
```

The first request may go ahead. The second must bring evidence for the duty `credit`. The third is not covered, because of the constraint `scope`.

## What the proof establishes

Each answer comes from one message and the policies next to it. The checks under it confirm that the letter got one reply, and that a yes needs no reason.

## Try it

```sh
node bin/eyemind.js --odrl --stream-messages examples/research-requests-md.md examples/data/research-requests-md.ttl examples/data/research-requests-md.jelly
```

Add the question `duty(?question, ?duty)`. Only the second message answers it, as only that one waits for a duty.
