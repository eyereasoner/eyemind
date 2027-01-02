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
