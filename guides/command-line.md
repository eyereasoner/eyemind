# Running eyemind from the command line

*Updated 14 December 2026*

![Quill pipes a program into eyemind. Mind hands Checker the saved proof and Checker reports checked.](../assets/guides/command-line/01-command.svg)

<p aria-hidden="true"><em>Quill pipes a program into eyemind. Mind hands Checker the saved proof and Checker reports checked.</em></p>

## Command line

Install with `npm install --global eyemind` on Node.js 22 or later.
From a checkout, use `node bin/eyemind.js` in place of `eyemind`.

```text
eyemind [OPTION ...] [FILE ...]
```

| Option | Meaning |
| --- | --- |
| (none) | Load the files, or standard input, as one program and print its conclusions. `.js` files and standard input are Logic Script, `.ttl`, `.trig`, `.nt`, `.nq`, `.rdf` (RDF/XML), `.jsonld` (JSON-LD), `.ndjson` (NDJSON-LD message log) and `.jelly` (Jelly) files RDF data, `.n3` Notation3, `.srl` a SPARQL 1.2 RL rule set, `.jrl` [JSON-LD Rules](jsonld-rules.md), `.rq` a SPARQL 1.2 query, `.le` Logical English in its declared language and `.pl` Prolog. A `.ru` request updates its RDF inputs and prints the resulting dataset. |
| `-p`, `--proof` | Print the proof instead. |
| `-c`, `--prove-and-check` | Generate a proof, check it, and print the checked answers with the report. |
| `--check-proof FILE` | Check a saved proof (`-` for standard input) against the program. |
| `--json` | With a checking mode, print the report as JSON. |
| `--goal GOAL` | Ask a question after forward reasoning. Repeat to ask several questions. |
| `--unused` | List the clauses that make no difference to the conclusions. |
| `--explain` | Explain LE answers in their own language or trace JRL answers to source statements and premises, from a checked proof. |
| `--review-le` | Review Logical English rules without evaluating them. Print warnings with file and line numbers on standard error. |
| `--tabling` | Table the calls of LE recursive rules that run backward (`tabled(Name, Arity)`), so a call met again waits for its answers instead of recurring. |
| `--stream-messages` | Run the rules, a SPARQL query or a SPARQL Update separately for each RDF message. Node reads the log incrementally from files, stdin or HTTP(S). With an RDF logic profile, eyemind closes the background graph once and specializes the rules to the message shapes. Logical English and ODRL read each message alongside the other inputs. |
| `--shacl-in FILE` | With `--stream-messages` and an RDF logic profile, trust the SHACL shapes in `FILE` to describe the messages: the rules are planned and specialized for them before the first message, and a closed shape drops triples of other properties. |
| `--shacl-out FILE` | With an RDF logic profile, plan only the rules that conclude triples the SHACL shapes in `FILE` describe, or what those rules read, and write only those triples. |
| `--stats` | Print reasoning statistics as JSON to standard error. |
| `--max-depth N`, `--max-iterations N`, `--max-inferences N` | Bound backward depth, forward rounds per stratum and goals started. See [Resource limits](#resource-limits) for defaults. |
| `--to FORMAT` | Write conclusions as `turtle`, `trig`, `n-triples`, `n-quads`, `rdf-xml`, `json-ld`, `jelly`, `n3` (N3 only), `le` (LE in the input language), `pl` (Prolog only) or `eyemind`. SELECT and ASK default to `sparql-json` and also accept `sparql-xml`. SELECT also accepts `csv` and `tsv`. SRL, ODRL, RDF profiles, CONSTRUCT and DESCRIBE default to Turtle. JSON-LD Rules default to `json-ld`. LE, Prolog and N3 default to their own formats. Other runs and `--goal` default to `eyemind`. |
| `--all` | With RDF or N3 output, write the given data too. |
| `--program` | Print the program the inputs compile to. With `--to jrl`, export the supported compiled clauses as JSON-LD Rules. With `--to rq`, translate each rule of a `.srl` rule set to a SPARQL `CONSTRUCT` query. |
| `--odrl` | Validate and evaluate policies over the RDF inputs or over each message with the other inputs. The [ODRL guide](odrl.md) covers combining ODRL with other profiles. |
| `--owl2rl` | Add the documented OWL 2 RL inference rules, including RDFS, and RDF conflict reports to RDF inputs. |
| `--qudt` | Normalize supported QUDT/CDT quantities, with source provenance. |
| `--skos` | Add positive SKOS Core entailments. |
| `--shacl` | Compile supported SHACL Core shapes to LS and output RDF validation reports. |
| `--base IRI` | Resolve relative IRIs of the inputs against `IRI` instead of each file's location. |
| `--load-document FILE` | Make a local RDF document available under its file IRI to SPARQL Update `LOAD` and `USING`. Repeat for more documents. |
| `-v`, `--version`, `-h`, `--help` | Print the version or the usage. |

`--proof`, `--prove-and-check`, `--check-proof` and `--unused` are mutually
exclusive. `--json` needs a checking mode. `--goal` reads
each goal as a data document, with an array denoting conjunction. With
`--check-proof`, supply the original goals the proof answers.
Put each option's value immediately after it. Another option in that
position produces a missing-value error. With `--goal`, answers default to
eyemind terms. Use `--to` to request another output format.

With `--prove-and-check`, reasoning bounds and `--stats` apply to proof
generation. The command keeps the run's halt code when the proof checks.
If you supply a proof document as a program, a line starting with `step(`
or `called(` triggers an error that explains how to check the proof.

`--stats` writes `inferences` (goals started), `rounds` (forward rounds over
all strata), and `derived` (facts added during reasoning). `derived` excludes
source facts, query answers and `'false'`. A run that exceeds a reasoning
bound writes no conclusions to standard output, including answers found
before exhaustion.

| Exit code | Meaning |
| --- | --- |
| 0 | Success, including a valid proof check. |
| 1 | An error, printed to standard error as `eyemind: message`. |
| 2 | An invalid proof check. Standard output contains the check report. |
| 65 | The run concluded `'false'` and halted. |

### Reviewing Logical English rules

Run `eyemind --review-le program.le` to check a rule before evaluating it.
The review checks English rules for these patterns.

| Wording or rule structure | What to check |
| --- | --- |
| `a method` and `another method`, `an other method`, `a different method`, `a distinct method` or `a second method` | Both variables can have the same value. If they must differ, add an explicit inequality after both are introduced. A direct inequality in the rule's main conjunction suppresses the warning. |
| A conclusion variable absent from every condition | Check whether the conclusion uses the intended variable. A condition can refer to the variable if its value should be determined by the rule. |
| A conclusion variable absent from a branch of `or` | Check whether each alternative should constrain that variable. A condition shared by all branches can provide the missing reference. |
| A repeated introduction such as `a person` followed by `a person` | Both phrases use the same variable. Write `the person` for the same value or give the second variable a different name. |
| A phrase such as `the custmoer` close to the spelling of an earlier variable | A phrase that fails to refer to a variable can be read as a name. The review suggests a correction when it finds one close match. |
| `and` and `or` mixed at the same indentation | The connectives at that level combine from left to right. Use indentation or an explicit group to show how the conditions belong together. |
| The same variable occurs only in separate negated conditions | Each negation looks for any matching value independently. Introduce the variable in a positive condition to test a shared value. |

These warnings look at the rule as written. Other conditions can establish
distinctness, and a variable's presence in a condition alone does not show
that the condition determines its value. The review covers these patterns
in rules. It does not assess the author's intent.

The command exits successfully when compilation succeeds, including when it
prints warnings. It does not evaluate queries or write answers.

### JSON check reports

With `--json`, checking modes write a JSON object with the fields
`valid` (boolean), `claims` and `steps` (the numbers read), `answers` (the
claims' canonical texts, including unverified claims when `valid` is false),
`halted` (whether the claims contain `'false'`) and `failures` (a list of
`{detail, subject?}`, where `subject` is the canonical text of the term
concerned). Its variables keep the names the document gives them.

### Resource limits

The command defaults to a depth limit of 1000000. Logic Script inputs get
1000000 inferences and 1000 forward rounds per stratum. Compiled inputs,
including Logical English in every supported language, get 1000000000
inferences and 100000 rounds per stratum. Use `--max-inferences N` to set the
limit for the run.
Each supplied bound must be a positive integer no greater than
9007199254740991.

Arithmetic also limits integer growth. `pow(A, B)` with integer `B > 0` and
`abs(A) > 1` raises an error when `B` times the bit length of `A` exceeds
2^26. An integer left shift `shl(A, B)` raises an error when `B` exceeds
2^26. These limits protect the process from excessively large allocations.

Making a proof's call tables is bounded per question by the smaller of the
run's inference limit and 500,000 calls plus answers, and by 8,388,608 UTF-16
code units of answer text. Completing a tabled call the run did not finish
may spend as many extra inferences as the run itself did, at least 10,000
and at most that count limit. If the certificate needs evidence
beyond these bounds, `--proof` reports an error. A plain run can still
give the answers.

### Unused clauses

eyemind marks clauses that no recorded derivation cites as unused. For
clauses reachable from a negation or collection, eyemind omits each in turn
and checks that the conclusions and halt code stay the same and that the
run succeeds. Each omission preserves the numbering of the remaining
clauses and therefore their Skolem witnesses.

The report lists each unused clause in source order as
`unused(line(L), Display)`. `L` is the line of the statement, of its
`facts_from` call or of the rule that generated it. `Display` is the
clause as it appears in the proof. The command exits with code 0 even
when the program concludes `'false'`.

The report describes one run and its recorded derivations. If a
conclusion has two derivations, removing either may be harmless on its
own, while removing both can change the answer.
[Try it with a proof](proofs.md#checking-the-translation) ·
[Clause displays](https://eyereasoner.github.io/eyemind/LS-SPEC#102-steps)
