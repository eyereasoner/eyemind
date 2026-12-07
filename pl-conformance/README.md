# Prolog conformance suite

These 135 black-box cases test the Prolog subset described by the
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
node pl-conformance/run.js 04-iso-arithmetic.js -v        # select a case file
npm test -- pl-conformance                                # the Prolog section of the eyemind tests
```

[Run the Prolog suite in your browser](https://eyereasoner.github.io/eyemind/playground/conformance?suite=pl).
The [shared case format](https://eyereasoner.github.io/eyemind/conformance/#case-format)
defines the manifest, settings and pass criteria.

## Coverage

| File | Reference | Cases | What it tests |
| --- | --- | ---: | --- |
| [01-programs.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/01-programs.js) | PL-SPEC.11, PL-SPEC.2, PL-SPEC.3.1, PL-SPEC.3.2, PL-SPEC.4, PL-SPEC.3.3, PL-SPEC.3, PL-SPEC.11.1, PL-SPEC.5.2 | 22 | Programs, documents, layout, names, operators, requests and the output document |
| [02-iso-terms.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/02-iso-terms.js) | PL-SPEC.3.2, PL-SPEC.5, PL-SPEC.4, PL-SPEC.3.3 | 5 | ISO lexical forms, variables, unification, lists and operator priorities |
| [03-iso-clauses-and-built-ins.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/03-iso-clauses-and-built-ins.js) | PL-SPEC.5.2, PL-SPEC.5, PL-SPEC.8, PL-SPEC.6 | 8 | ISO clauses, control, atom order, univ and the atom and number predicates |
| [04-iso-arithmetic.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/04-iso-arithmetic.js) | PL-SPEC.7 | 7 | ISO evaluation, quotients, functions, powers, rounding, the integer model and bits |
| [05-negation-aggregates-witnesses.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/05-negation-aggregates-witnesses.js) | PL-SPEC.8, PL-SPEC.5.1, PL-SPEC.9, PL-SPEC.10, PL-SPEC.5.2, PL-SPEC.6, PL-SPEC.5 | 20 | Goals, binding modes, evaluation, built-ins, negation, aggregates and witnesses |
| [06-compilation.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/06-compilation.js) | PL-SPEC.12, PL-SPEC.6 | 5 | Proofs of the compiled program, LS names, term construction and negations over demands |
| [07-rejected-input.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/07-rejected-input.js) | PL-SPEC.13, PL-SPEC.4, PL-SPEC.3, PL-SPEC.2 | 12 | Syntax and directives outside the subset |
| [08-rejected-iso.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/08-rejected-iso.js) | PL-SPEC.7, PL-SPEC.13 | 48 | Arithmetic and other errors ISO requires, and unsupported input |
| [09-extensions.js](https://github.com/eyereasoner/eyemind/blob/main/pl-conformance/09-extensions.js) | PL-SPEC.5.2, PL-SPEC.5.3, PL-SPEC.6.1, PL-SPEC.8, PL-SPEC.9.1 | 8 | Disjunction, grammar rules, library predicates, forall, findall, bagof and setof |
