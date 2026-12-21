# Prolog conformance suite

These 139 black-box cases test the subset in the
[Prolog reference](https://eyereasoner.github.io/eyemind/PL-SPEC).
Each case compares the command’s output and exit code with the expected result.

[Run in your browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl) ·
[Coverage](#coverage) · [Shared case format](https://eyereasoner.github.io/eyemind/ls-conformance/#case-format)

## Run from the repository root

| Task | Command |
| --- | --- |
| Run the suite | `node pl-conformance/run.js` |
| Filter by case name | `node pl-conformance/run.js -k aggregates` |
| List results for one file | `node pl-conformance/run.js 07-arithmetic.js -v` |
| Test another implementation | `node pl-conformance/run.js --command "/path/to/my-prolog"` |

Run `npm test -- pl-conformance` for this suite alone.
Add `w3c` to include the upstream suites and refresh the W3C reports.

## Expected answers

The `iso` files draw queries and answers from ISO/IEC 13211-1:1995 and
Technical Corrigenda 1–3 for the operations and notation shared with
Prolog. They use the reference’s answer format. Other cases come directly
from the reference.

For rejected input, the command must fail, write a message to standard
error and produce no answers.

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
