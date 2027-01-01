# Linking related events in service logs

*Parsing over character codes turns log lines into fields, and shared fields link a failed login to a denied payment.*

[observability-log-correlation-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/observability-log-correlation-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/observability-log-correlation-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/observability-log-correlation-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/observability-log-correlation-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=observability-log-correlation-pl)

## The question

Four service-log lines arrive: a failed login and a denied payment for alice,
a successful login for bob, and a health check. Which lines parse, what
fields do they carry, and do two events share a user, an IP address and a
trace identifier?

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

`parse_log/2` reads a line as a list of character codes, one field after
another, and builds its atoms with `atom_codes/2`. Each step takes a field
off the codes and passes the rest on, and the traceparent must end the line:

```prolog
  literal("traceparent=00-", J, K),
  hex_segment(32, K, TraceCodes, [45 | L]),
  hex_segment(16, L, SpanCodes, [45 | M]),
  hex_segment(2, M, FlagCodes, []),
```

The list predicates are tabled. `captured_field/3` names each field with
`=..`, `unparsed_log/1` uses `\+ parsed_log(Log)`, and `trace_alert/3`
joins a failed login and a denied payment on two different lines.

## What eyemind concludes

```text
parsed_event(l1, login_failed, alice, '203.0.113.9', '4bf92f3577b34da6a3ce929d0e0e4736').
parsed_event(l3, login_success, bob, '198.51.100.4', aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa).

% Answer 3
trace_alert(alice, '4bf92f3577b34da6a3ce929d0e0e4736', '203.0.113.9').

% Answer 4
unparsed_log(noise).
```

Each of the three parsed lines gives eight fields, 24 in all. Timestamps and
IP addresses are kept as text, without validating their format.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 4, ['noise'])
```

## What the proof establishes

The saved proof is **checked**: each parsed line replays its parse step by
step over the codes, the alert rests on the two parsed events, and the
unparsed health check on the complete listing of lines that parse.

## Try it

```sh
node bin/eyemind.js examples/observability-log-correlation-pl.pl
node bin/eyemind.js --proof examples/observability-log-correlation-pl.pl
node bin/eyemind.js --check-proof examples/proof/observability-log-correlation-pl.jsonld examples/observability-log-correlation-pl.pl
```
