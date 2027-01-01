# Access control policy

*Three tests, all of, any of and none of, decide whether a request satisfies a policy.*

[access-control-policy-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/access-control-policy-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/access-control-policy-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/access-control-policy-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/access-control-policy-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=access-control-policy-pl)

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

Each kind of condition has a helper that finds a violation or a match, and the
tests negate the helpers. `missing_all/1` finds a required attribute the
request lacks:

```prolog
missing_all(Policy) :-
    policy(Request, Policy),
    policy(Policy),
    allOf(Policy, Attribute),
    \+ has(Request, Attribute).

pass(Policy, allOfTest) :-
    policy(Policy),
    \+ missing_all(Policy).
```

`accepted/1` needs all three tests to pass.

## What eyemind concludes

```text
% Answer 1
accepted('PolicyX').

% Answer 2
pass('PolicyX', anyOfTest).
pass('PolicyX', noneOfTest).
pass('PolicyX', allOfTest).

% Goal check 7
check_result(7, true).
```

PolicyX accepts the request. The goal checks confirm each test on its own,
that `aggregate_all(count, ...)` counts exactly three passing tests (check 7),
and that no required attribute is missing and no forbidden one present.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['PolicyX'])
```

## What the proof establishes

The saved proof is **checked**: the negations rest on there being no
`missing_all('PolicyX')` and no `matched_none('PolicyX')`, decided from the
complete listings of the request's attributes, and the count on the complete
listing of the passing tests.

## Try it

```sh
node bin/eyemind.js examples/access-control-policy-pl.pl
node bin/eyemind.js --proof examples/access-control-policy-pl.pl
node bin/eyemind.js --check-proof examples/proof/access-control-policy-pl.jsonld examples/access-control-policy-pl.pl
```
