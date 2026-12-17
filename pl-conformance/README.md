# Prolog conformance suite

These 139 black-box cases test the Prolog subset described by the
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC). Each case
gives the adapter its `.pl` input and compares the output and exit code with
the expected result. The cases in the files named `iso` take their queries and
answers from ISO/IEC 13211-1:1995 and its Technical Corrigenda 1 to 3, for the
notation and operations the subset shares with Prolog, written as the Prolog
reference writes answers; the other cases come from the reference itself. An
input the reference rejects must fail with a message on standard error and no
answers.

```sh
node pl-conformance/run.js                                # eyemind from this checkout
node pl-conformance/run.js --command "/path/to/my-prolog" # another implementation
node pl-conformance/run.js -k aggregates                  # select by case name
node pl-conformance/run.js 07-arithmetic.js -v            # select a case file
npm test -- pl-conformance                                # the Prolog section of the eyemind tests
```

[Run the Prolog suite in your browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl).
The [shared case format](https://eyereasoner.github.io/eyemind/ls-conformance/#case-format)
defines the manifest, settings and pass criteria.

## Coverage

| File | Reference | Cases | What it tests |
| --- | --- | ---: | --- |
| [02-documents.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/02-documents.js) | PL-SPEC.2 | 6 | Documents: several files, directives and RDF data |
| [03-syntax.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/03-syntax.js) | PL-SPEC.3, PL-SPEC.3.1, PL-SPEC.3.2, PL-SPEC.3.3, PL-SPEC.4, PL-SPEC.5 | 12 | Layout, comments, names, variables, quotes and operators |
| [04-terms.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/04-terms.js) | PL-SPEC.4 | 4 | Terms |
| [05-clauses-and-goals.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/05-clauses-and-goals.js) | PL-SPEC.5, PL-SPEC.5.1, PL-SPEC.5.2, PL-SPEC.5.3, PL-SPEC.6, PL-SPEC.8, PL-SPEC.10 | 16 | Clauses and goals, binding modes, evaluation and grammar rules |
| [06-builtin-predicates.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/06-builtin-predicates.js) | PL-SPEC.5.1, PL-SPEC.6, PL-SPEC.6.1, PL-SPEC.12 | 13 | Built-in and library predicates |
| [07-arithmetic.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/07-arithmetic.js) | PL-SPEC.7 | 44 | ISO arithmetic and its errors |
| [08-negation.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/08-negation.js) | PL-SPEC.5.1, PL-SPEC.8 | 4 | Negation |
| [09-aggregates.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/09-aggregates.js) | PL-SPEC.9, PL-SPEC.9.1 | 4 | Aggregates: findall, bagof and setof |
| [10-witnesses.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/10-witnesses.js) | PL-SPEC.10 | 4 | Witnesses |
| [11-requests.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/11-requests.js) | PL-SPEC.5.2, PL-SPEC.11, PL-SPEC.11.1 | 9 | Requests and their output |
| [12-compilation-to-ls.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/12-compilation-to-ls.js) | PL-SPEC.12 | 4 | Compilation to LS |
| [13-not-supported.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/13-not-supported.js) | PL-SPEC.4, PL-SPEC.13 | 19 | Input that is not supported, and its errors |
