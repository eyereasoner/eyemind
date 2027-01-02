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
