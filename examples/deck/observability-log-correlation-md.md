# Linking related events in service logs in Logic Markdown

*Two log lines with one trace belong together: a failed login and a refused payment.*

[observability-log-correlation-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/observability-log-correlation-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/observability-log-correlation-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/observability-log-correlation-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/observability-log-correlation-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=observability-log-correlation-md)

## The question

A failed login and a denied payment stand in the logs of two services. Do they belong to one request? And which lines cannot be read at all?

## Intuitive answer

Three of the four parse, and two of them belong together. First cut each line into pieces: who, from where, and with
which trace number. A health check has no such pieces. Then look for lines with the same three. A failed login is not
so bad, and a denied payment is not either. But both by alice, from one address and in one trace, is worth a look.

## Historical background

W3C Trace Context became a W3C Recommendation on 6 February 2020, with an
editorial update on 23 November 2021. Its `traceparent` header carries a
version, a 32-digit trace identifier, a 16-digit parent identifier and
trace flags in lowercase hexadecimal, so that trace data from different
providers can be linked across services. This example parses version 00 of
that header and links log events on the same trace.
[Trace Context, W3C Recommendation](https://www.w3.org/TR/trace-context/)

## What we tell eyemind

Here the lines are already split in names and values. `(?name, ?value) in ?fields` gives every field of a line, in any order.

```markdown
<!-- Log lines of several services carry the trace of the request they belong to. Shows records as lists
     of names and values, `in` to find a value, and `not` for lines without the fields. All
     names, addresses and traces are made up. -->

# Which alarms belong together?

One request passes many services, and each writes its own lines. The **trace** tells which lines belong to one request.

## Facts

- line(1, ((time, "10:00:00"), (level, warn), (event, "login failed"), (user, Alice), (ip, "203.0.113.9"), (trace, "4bf92f35")))
- line(2, ((time, "10:00:03"), (level, error), (event, "payment denied"), (user, Alice), (ip, "203.0.113.9"), (trace, "4bf92f35")))
- line(3, ((time, "10:01:12"), (level, info), (event, "login succeeded"), (user, Bob), (ip, "198.51.100.4"), (trace, "aaaaaaaa")))
- line(4, (health, check, ok))

- needed(event)
- needed(user)
- needed(ip)
- needed(trace)

## Rules

### field(?line, ?name, ?value) if

- line(?line, ?fields)
- (?name, ?value) in ?fields

### event(?line, ?event, ?user, ?ip, ?trace) if

- field(?line, event, ?event)
- field(?line, user, ?user)
- field(?line, ip, ?ip)
- field(?line, trace, ?trace)

### alarm(?user, ?ip, ?trace) if

- event(?one, "login failed", ?user, ?ip, ?trace)
- event(?other, "payment denied", ?user, ?ip, ?trace)

### known(?line) if

- event(?line, ?event, ?user, ?ip, ?trace)

### unreadable(?line) if

- line(?line, ?fields)
- not known(?line)

## Questions

- event(?line, ?event, ?user, ?ip, ?trace)
- alarm(?user, ?ip, ?trace)
- unreadable(?line)

## Checks

An alarm rests on two different lines, and no good login belongs to the same trace.

### alarm(?user, ?ip, ?trace) only if

- field(?line, trace, ?trace)
- count(field(?any, trace, ?trace)) = 2
- count(event(?other, "login succeeded", ?user, ?ip, ?trace)) = 0

### unreadable(?line) only if

- line(?line, ?fields)
- count(field(?line, trace, ?trace)) = 0

## Expectations

- [x] alarm(Alice, "203.0.113.9", "4bf92f35")
- [x] event(3, "login succeeded", Bob, "198.51.100.4", "aaaaaaaa")
- [x] unreadable(4)
```

## What eyemind concludes

```text
### event(?line, ?event, ?user, ?ip, ?trace)

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)
- event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### alarm(?user, ?ip, ?trace)

- alarm(Alice, "203.0.113.9", 4bf92f35)

### unreadable(?line)

- unreadable(4)
```

Lines 1 and 2 belong to one request of Alice, so there is one alarm. Line 4 has no fields, and the page says so instead of skipping it.

## What the proof establishes

The verdict is **checked**. The checker finds both lines of the alarm, and confirms that line 4 has nothing to offer.

## Try it

```sh
node bin/eyemind.js examples/observability-log-correlation-md.md
node bin/eyemind.js --prove-and-check --to md examples/observability-log-correlation-md.md
```

Change the trace of line 2 to `"bbbbbbbb"`, and remove the expectations. The alarm goes away, as nothing connects the two lines any more.
