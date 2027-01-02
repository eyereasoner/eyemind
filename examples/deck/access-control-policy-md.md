# Access control policy in Logic Markdown

*A request meets a policy that needs all of some attributes, one of others and none of the rest.*

[access-control-policy-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/access-control-policy-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/access-control-policy-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/access-control-policy-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/access-control-policy-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=access-control-policy-md)

## The question

The request `test1` carries the attributes A, B and C and asks for PolicyX.
PolicyX requires all of A and B, at least one of C, and none of D. Does it
accept the request, and which of its tests pass?

## Intuitive answer

Yes, and all three tests pass. Think of a doorman with three lists. You must have everything on the first, so he looks
for something you lack. You need one thing from the second. And you may have nothing from the third. The request has
A, B and C, and no D, so the door opens.

## Historical background

Attribute-based access control decides a request by evaluating attributes
of the subject, the object, the requested operations and sometimes the
environment against a policy. The concept existed for many years before it
was presented as a next-generation alternative to mandatory, discretionary
and role-based access control. NIST described it in its *Guide to Attribute
Based Access Control (ABAC) Definition and Considerations* (SP 800-162,
January 2014), by Vincent Hu and coauthors. PolicyX is such a policy, with
required, alternative and forbidden attributes.
[NIST SP 800-162](https://csrc.nist.gov/pubs/sp/800/162/upd2/final) · [Attribute-based access control, Wikipedia](https://en.wikipedia.org/wiki/Attribute-based_access_control)

## What we tell eyemind

A rule cannot say "for all" directly. It says it in two steps: one rule finds what is missing, and another asks that nothing is.

```markdown
<!-- A request carries the attributes A, B and C. PolicyX needs all of A and B, at least one
     of C, and none of D. Shows how "all of" becomes "none is missing", with a helper relation
     and `not`. -->

# May this request in?

PolicyX has three demands: **all of** some attributes, **any of** others, and **none of** the rest.

## Facts

- asks(test 1, PolicyX)

- has(test 1, A)
- has(test 1, B)
- has(test 1, C)

- allOf(PolicyX, A)
- allOf(PolicyX, B)
- anyOf(PolicyX, C)
- noneOf(PolicyX, D)

## Rules

"All of" means that nothing is missing. So first find what is missing.

### missing(?request, ?attribute) if

- asks(?request, ?policy)
- allOf(?policy, ?attribute)
- not has(?request, ?attribute)

### incomplete(?request) if

- missing(?request, ?attribute)

### forbidden(?request) if

- asks(?request, ?policy)
- noneOf(?policy, ?attribute)
- has(?request, ?attribute)

### passes(?request, all of) if

- asks(?request, ?policy)
- not incomplete(?request)

### passes(?request, any of) if

- asks(?request, ?policy)
- anyOf(?policy, ?attribute)
- has(?request, ?attribute)

### passes(?request, none of) if

- asks(?request, ?policy)
- not forbidden(?request)

### accepted(?request, ?policy) if

- asks(?request, ?policy)
- passes(?request, all of)
- passes(?request, any of)
- passes(?request, none of)

## Questions

- accepted(?request, ?policy)
- passes(test 1, ?demand)

## Checks

Count instead: a request has as many of the required attributes as the policy names.

### accepted(?request, ?policy) only if

- asks(?request, ?policy)
- count(allOf(?policy, ?a), has(?request, ?a)) = count(allOf(?policy, ?a))
- count(noneOf(?policy, ?a), has(?request, ?a)) = 0

## Expectations

- [x] accepted(test 1, PolicyX)
- [ ] incomplete(test 1)
- [ ] forbidden(test 1)
```

## What eyemind concludes

```text
### accepted(?request, ?policy)

- accepted(test 1, PolicyX)

### passes(test 1, ?demand)

- passes(test 1, all of)
- passes(test 1, any of)
- passes(test 1, none of)
```

The request passes all three demands, so PolicyX accepts it.

## What the proof establishes

The verdict is **checked**. Two of the demands rest on absence: nothing required is missing and nothing forbidden is there. The checker confirms that
those lists are complete.

## Try it

```sh
node bin/eyemind.js examples/access-control-policy-md.md
node bin/eyemind.js --prove-and-check --to md examples/access-control-policy-md.md
```

Add `- has(test 1, D)` and remove the first and the last expectation. The request no longer passes `none of`, and is refused.
