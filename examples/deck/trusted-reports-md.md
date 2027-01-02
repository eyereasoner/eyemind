# Trusted reopening reports in Logic Markdown

*A bulletin cites the report of the dispatcher, and keeps that of a traveller between quotation marks.*

[trusted-reports-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/trusted-reports-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/trusted-reports-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/trusted-reports-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/trusted-reports-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=trusted-reports-md)

## The question

A dispatcher reports that North Station reopened. A traveller reports
the same about South Station. Which report can the rail bulletin cite?

## Intuitive answer

The one about North Station. Both say the same kind of thing, but a dispatcher speaks for the railway and a traveller
does not. The bulletin keeps both reports between quotation marks, as something that somebody said, and looks at who
said it before it cites one.

## Historical background

In 2013 the W3C Provenance Working Group published
[PROV-O](https://www.w3.org/TR/prov-o/) as a Recommendation. It distinguishes
attributing an entity to an agent from tracing its derivation to another
entity. Here the bulletin uses the first relation to check the issuer
and the second to cite the report it accepts.

## What we tell eyemind

A claim is a list of two values. It stands inside the fact about the report, so the page does not say that a station is open. Only the rule says it, and only for somebody we trust.

```markdown
<!-- Two reports say that a station reopened. A policy trusts the dispatcher and not a traveller. Shows a claim
     as a list inside a fact: the page repeats what somebody said without saying it itself. -->

# Which report can we print?

Two people say that a station is open again. We were not there. So first ask **who** says it.

## Facts

The list at the end is what the report claims.

- report(notice, dispatcher, (North Station, open))
- report(post, traveller, (South Station, open))

The policy of the railway.

- trusted(dispatcher)

## Rules

### open(?station, ?report) if

- report(?report, ?issuer, (?station, open))
- trusted(?issuer)

### unconfirmed(?station, ?issuer) if

- report(?report, ?issuer, (?station, open))
- not trusted(?issuer)

## Questions

- open(?station, ?report)
- unconfirmed(?station, ?issuer)

## Checks

Whoever is behind a printed report speaks for the railway.

### open(?station, ?report) only if

- report(?report, dispatcher, ?claim)
- ?station in ?claim

No station is both open and unconfirmed.

### unconfirmed(?station, ?issuer) only if

- count(open(?station, ?report)) = 0

## Expectations

- [x] open(North Station, notice)
- [ ] open(South Station, post)
- [ ] unconfirmed(North Station, dispatcher)
```

## What eyemind concludes

```text
### open(?station, ?report)

- open(North Station, notice)

### unconfirmed(?station, ?issuer)

- unconfirmed(South Station, traveller)
```

The bulletin can print that North Station is open, and cite the notice. What the traveller says about South Station stays a claim.

## What the proof establishes

The verdict is **checked**. The checker sees who issued each report and compares it with the policy. Whether the dispatcher is right is not something a proof can tell.

## Try it

```sh
node bin/eyemind.js examples/trusted-reports-md.md
node bin/eyemind.js --prove-and-check --to md examples/trusted-reports-md.md
```

Add `- trusted(traveller)` and remove the expectations. Now the bulletin prints both reports, and the first check complains, as it asks for the dispatcher.
