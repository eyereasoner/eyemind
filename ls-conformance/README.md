# Logic Script conformance suite

These black-box cases test Logic Script (LS) against its
[language and proof specification](https://eyereasoner.github.io/eyemind/LS-SPEC).
Each case compares the command’s output and exit code with the expected result.

[Run in your browser](https://eyereasoner.github.io/eyemind/playground/conformance) ·
[Coverage](#coverage) · [Case format](#case-format) · [Writing cases](#writing-cases)

## Run from the repository root

| Task | Command |
| --- | --- |
| Run the suite | `node ls-conformance/run.js` |
| Filter by case name | `node ls-conformance/run.js -k skolem` |
| List results for one file | `node ls-conformance/run.js 11-proof-checking.js -v` |
| Run several files | `node ls-conformance/run.js 15-scope.js 17-patterns.js` |
| Test another implementation | `node ls-conformance/run.js --command "/path/to/my-eyemind"` |

Run `npm test -- ls-conformance` for this suite alone.
Add `w3c` to include the upstream suites and refresh the W3C reports.

## Choosing cases

| Files | What the implementation runs |
| --- | --- |
| `01`–`23` | Logic Script programs in JSON-LD, as required by [Section 13](https://eyereasoner.github.io/eyemind/LS-SPEC#13-conformance). |
| `24-selective-disclosure.js` | Optional [LS statements](https://eyereasoner.github.io/eyemind/LS-SPEC#24-selective-disclosure) for selective disclosure. |
| `98-javascript-notation.js` | Optional JavaScript notation through the library. Omit this file if the implementation lacks that notation. |
| `99-command-line.js` | The eyemind command-line interface. Cases tagged `README.` cover interface features. |

An adapter can translate the [command line](https://eyereasoner.github.io/eyemind/BOOK#14-command-line)
for another implementation. [Logical English](https://eyereasoner.github.io/eyemind/le-conformance/), [Prolog](https://eyereasoner.github.io/eyemind/pl-conformance/),
[Datalog](https://eyereasoner.github.io/eyemind/dl-conformance/),
[Logic Markdown](https://eyereasoner.github.io/eyemind/md-conformance/) and
[Notation3](https://eyereasoner.github.io/eyemind/n3-conformance/) have separate runners and manifests.

## Coverage

| File | Reference | Cases | What it tests |
| --- | --- | --- | --- |
| [01-scope-and-conventions.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/01-scope-and-conventions.js) | LS-SPEC.1.3, LS-SPEC.4.3, LS-SPEC.9.2 | 1 | Terminology: canonical identity, which distinguishes signed zero |
| [02-terms.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/02-terms.js) | LS-SPEC.2, LS-SPEC.2.1, LS-SPEC.2.2, LS-SPEC.2.3, LS-SPEC.2.4, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.4.3, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3 | 109 | Kinds of terms, lists, identity and unification with the occurs check, and the standard order |
| [03-program-syntax.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/03-program-syntax.js) | LS-SPEC.3.4, LS-SPEC.3.5, LS-SPEC.4.1, LS-SPEC.6.2, LS-SPEC.8.2, LS-SPEC.8.5, LS-SPEC.9.1, LS-SPEC.10.2, README.unused-clauses | 48 | Statements, and clause constraints and numbering |
| [04-goals-and-primitives.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/04-goals-and-primitives.js) | LS-SPEC.3.5, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.4.3, LS-SPEC.5, LS-SPEC.5.1, LS-SPEC.5.2, LS-SPEC.5.3, LS-SPEC.5.4, LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.7.2, LS-SPEC.7.4, LS-SPEC.7.5, LS-SPEC.8.1, LS-SPEC.8.2, LS-SPEC.8.4, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3, LS-SPEC.9.4, LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11, LS-SPEC.11.3, README.command-line | 217 | Goal syntax, every control and every primitive, with their binding requirements and errors |
| [05-arithmetic.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/05-arithmetic.js) | LS-SPEC.5, LS-SPEC.5.1, LS-SPEC.5.2, LS-SPEC.5.3, LS-SPEC.5.4, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3, README.resource-limits | 189 | Arithmetic expressions, every function and its arity errors, numeric results, errors and limits |
| [06-rule-structure.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/06-rule-structure.js) | LS-SPEC.4.2, LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.6.3, LS-SPEC.6.4, LS-SPEC.6.5, LS-SPEC.7.4, LS-SPEC.7.5, LS-SPEC.8.2, LS-SPEC.8.5, LS-SPEC.8.6, LS-SPEC.10.2, LS-SPEC.11.3, LS-SPEC.11.4, README.unused-clauses | 82 | Dependencies and stratification, inline rule templates, source rule inspection, chain stratification, and alternatives and cases |
| [07-semantics.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/07-semantics.js) | LS-SPEC.2.1, LS-SPEC.2.3, LS-SPEC.4.2, LS-SPEC.5.1, LS-SPEC.6.1, LS-SPEC.7.1, LS-SPEC.7.2, LS-SPEC.7.3, LS-SPEC.7.4, LS-SPEC.7.5, LS-SPEC.7.6, LS-SPEC.8.1, LS-SPEC.8.2, LS-SPEC.8.3, LS-SPEC.8.4, LS-SPEC.8.5, LS-SPEC.8.6, LS-SPEC.11.4 | 49 | Herbrand interpretation, variables and witnesses, least models, negation, collection and termination |
| [08-evaluation-and-conclusions.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/08-evaluation-and-conclusions.js) | LS-SPEC.2.3, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.5.1, LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.7.5, LS-SPEC.8.1, LS-SPEC.8.2, LS-SPEC.8.3, LS-SPEC.8.4, LS-SPEC.8.5, LS-SPEC.8.6, LS-SPEC.8.7, LS-SPEC.9.2, LS-SPEC.9.3, LS-SPEC.9.4, LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11.1, LS-SPEC.11.3, LS-SPEC.11.4, LS-SPEC.12, README.command-line, README.unused-clauses | 138 | Goal search, forward evaluation and witnesses, resource bounds, external goals, contradictions, reported conclusions and proof generation |
| [09-document-syntax-and-canonical-text.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/09-document-syntax-and-canonical-text.js) | LS-SPEC.9, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3, LS-SPEC.9.4, LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11, LS-SPEC.11.5, LS-SPEC.12, LS-SPEC.14, README.command-line | 166 | Accepted document syntax, canonical text and variable scope in output, and documents that must never execute |
| [10-proof-documents.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/10-proof-documents.js) | LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11, LS-SPEC.11.3, LS-SPEC.11.4, README.command-line | 47 | Proof document structure, steps and certificates |
| [11-proof-checking.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/11-proof-checking.js) | LS-SPEC.11, LS-SPEC.11.1, LS-SPEC.11.2, LS-SPEC.11.3, LS-SPEC.11.4, LS-SPEC.11.5, LS-SPEC.11.6, LS-SPEC.12, README.command-line | 87 | What a checked proof establishes, original questions, answering calls, replaying derived facts, deciding the claims and nothing unused |
| [12-check-reports.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/12-check-reports.js) | LS-SPEC.12, README.command-line, README.json-check-reports | 6 | Check reports, in JSON too, and the exit codes of checks |
| [15-scope.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/15-scope.js) | LS-SPEC.15 | 2 | Scope: any document that expands to the same dataset describes the same program |
| [16-rule-documents.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/16-rule-documents.js) | LS-SPEC.16, LS-SPEC.16.1, LS-SPEC.16.2 | 62 | Rule documents, the published context, programs, statements and their fields |
| [17-patterns.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/17-patterns.js) | LS-SPEC.8.2, LS-SPEC.10.2, LS-SPEC.17.1, LS-SPEC.17.2, LS-SPEC.17.3, LS-SPEC.17.4, LS-SPEC.17.5, LS-SPEC.17.6, LS-SPEC.18.3, README.unused-clauses | 173 | Graph patterns, variables and blank nodes, named graphs, goals, logical terms and graph terms |
| [18-evaluation.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/18-evaluation.js) | LS-SPEC.18.1, LS-SPEC.18.2, LS-SPEC.18.3 | 135 | Rules and queries, controls and primitives, and every RDF function |
| [19-semantics.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/19-semantics.js) | LS-SPEC.8.2, LS-SPEC.19.1, LS-SPEC.19.2, LS-SPEC.19.3, LS-SPEC.19.4, LS-SPEC.19.5, LS-SPEC.19.6 | 20 | Datasets, term identity, opaque graph terms, merged inputs, solutions, negation, witnesses per frontier, eligibility, models, quoted triples and answers |
| [20-compilation-and-proofs.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/20-compilation-and-proofs.js) | LS-SPEC.3.5, LS-SPEC.8.2, LS-SPEC.20, README.command-line | 7 | Compilation: the order of goals and of rule documents |
| [22-conclusions.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/22-conclusions.js) | LS-SPEC.22 | 5 | Conclusions: set semantics and what a run reports |
| [23-proofs-and-check-reports.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/23-proofs-and-check-reports.js) | LS-SPEC.23.1, LS-SPEC.23.2, LS-SPEC.23.3 | 6 | Proofs and check reports: JSON-LD proof documents, reading them back as LS proofs, and check reports |
| [24-selective-disclosure.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/24-selective-disclosure.js) | LS-SPEC.24.1, LS-SPEC.24.2, LS-SPEC.24.3, LS-SPEC.24.4, LS-SPEC.24.5, LS-SPEC.24.6, LS-SPEC.24.7, LS-SPEC.24.8, LS-SPEC.24.9, LS-SPEC.24.11 | 56 | Selective disclosure: roles, keys, claims, disclosure policy, signed evidence, sums of hidden integers, verification, revocation and single-use credentials |
| [98-javascript-notation.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/98-javascript-notation.js) | LS-SPEC.2.1, LS-SPEC.2.2, LS-SPEC.2.3, LS-SPEC.3.1, LS-SPEC.3.2, LS-SPEC.3.3, LS-SPEC.3.4, LS-SPEC.3.5, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.5, LS-SPEC.5.1, LS-SPEC.6.2, LS-SPEC.7.2, LS-SPEC.8.2, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3, README.command-line, README.unused-clauses | 114 | The optional JavaScript notation: scripts, names, term construction, and the forms of statements and controls only a script has |
| [99-command-line.js](https://github.com/eyereasoner/eyemind/blob/main/ls-conformance/99-command-line.js) | README.command-line, README.json-check-reports, README.unused-clauses | 52 | Options, standard input, errors, exit codes, unused clauses and JSON check reports |

Every behavioral subsection of LS-SPEC Sections 2–12 has an explicitly tagged
case, as has every one of Sections 15–20, 22 and 23 that states requirements,
and Section 14 has document-security cases. The suite includes every
arithmetic function, its arity errors, every control and primitive, and valid
and forged proofs for each requirement of the check: reading the document,
answering calls from their tables, replaying derived facts, deciding the
claims and using every statement. Tags index the requirements exercised.

## Case format

This section defines the harness manifest, case format and pass criteria.
Case files are data documents in [LS-SPEC Section 9.1](https://eyereasoner.github.io/eyemind/LS-SPEC#91-accepted-document-syntax).
A `spec` tag names a numbered section of a specification: `LS-SPEC.9.1` of
the Logic Script specification, including its JSON-LD notation. The tags `LE-SPEC.`, `PL-SPEC.`, `DL-SPEC.`, `MD-SPEC.` and `N3-SPEC.` refer
to the Logical English, Prolog, Datalog, Logic Markdown and Notation3 specifications. Tags beginning `README.` retain their original prefix and
refer to headings of the command-line reference in the book, without their numbers, such as `README.command-line`,
`README.json-check-reports` and `README.unused-clauses`. These tags
distinguish the implementation interface from the language and proof
requirements.

Each suite has one case file per chapter of its specification, numbered as
that chapter, such as `11-proof-checking.js` for Section 11 of LS-SPEC. A case
belongs to the chapter of its first tag, and within its file to the run of
cases headed by the subsection of that tag. Two files stand apart: the Logic
Script cases that state their program in JavaScript are in
`98-javascript-notation.js`, whatever their tags, and those tagged only with
command-line guide headings are in `99-command-line.js`.

**Manifest.** `manifest.json` is a JSON array that lists the case files in
the order they run. Each element is an object with three string members:
`file` names a case file in the same directory. `spec` gives the
specification sections or command-line guide headings its cases are tagged
with, separated by commas. `topic`
describes the cases. They run in the order they appear in the file.

**Case files.** A case file is a document ([Section 9.1](https://eyereasoner.github.io/eyemind/LS-SPEC#91-accepted-document-syntax)), read as data and
never executed, whatever its file name extension. Each of its terms is one
case, `conformance(Name, Settings)`, where `Name` is an atom unique in the
suite and `Settings` is a proper list of the settings below. A **block** is a
proper list of atoms, each one line; its text is each line followed by a
line feed, so `[]` is empty text. A file MUST NOT contain any other term,
and a setting other than these is an error in the suite.

| Setting | Meaning | When absent |
| --- | --- | --- |
| `spec(S)` | `S`, an atom: the sections the case tests, separated by commas. | |
| `args(A)` | `A`, an atom: the command's arguments, split into words as described below. | `'program.jsonld'` |
| `exit(N)` | `N`, an integer: the exit code required. | `0` |
| `stderr(M)` | Standard error: `'empty'`, no text; `'nonempty'`, some text other than white space; `'json'`, one JSON value; `prefix(T)`, text that starts with the atom `T`. | Not compared |
| `file(Name, Block)` | A file the case creates before running; `Name` is a relative path whose `/` separates directories. | |
| `stdin(Block)` | Standard input. | Empty |
| `stdout(Block)` | Standard output, compared line by line. | Not compared |
| `stdout('nonempty')` | Standard output contains text other than white space. | |
| `stdout_json(Block)` | Standard output, compared as JSON. | |
| `stdout_text(T)` | Standard output given as the atom `T`, for text a block cannot show, such as text without a final line feed; compared as `stdout` compares. | |

Each setting appears at most once in a case, except `file`, which appears at
most once per file name; `stdout`, `stdout_json` and `stdout_text` count as one
setting. A repeated setting, a `stderr` value other than those above and a case
name used twice in the suite are errors in the suite.

For example, this case requires the proof of one forward firing:

```js
conformance('a firing is recorded as a step', [
  spec('LS-SPEC.10.2'),
  args('--to eyemind --proof program.jsonld'),
  file('program.jsonld', [
    '{"@context": "https://eyereasoner.github.io/eyemind/logic-script.jsonld", "@type": "Program", "statements": [',
    '  {"@type": "Fact", "then": {"call": "p", "args": [1]}},',
    '  {"@type": "Rule", "and": [{"call": "p", "args": [{"@id": "var:X"}]}], "then": {"call": "q", "args": [{"@id": "var:X"}]}}',
    ']}',
  ]),
  stdout([
    '// Conclusions: the facts the program derives, in the order derived.',
    'q(1)',
    '',
    '// Steps: each derived fact and what it rests on: the clause or control that',
    '// justifies it, the bindings and the goals it uses.',
    'step(q(1), clause(2), {X: 1}, [p(1)])',
    '',
    '// Certificate: the derived facts and every answer of each call the questions make.',
    'derived(q(A), [q(1)])',
    'called(q(A), [q(1)])',
  ]),
])
```

**Running a case.** A case runs in a new empty directory. Each `file`
setting creates its file there, with any directories its path names. The
command then runs in that directory, with the words of `args` after the
command's own words and with the `stdin` text on standard input. `args` is
split into words as a POSIX shell splits a command line without expansions:
white space separates words; text between single quotes is taken as is;
between double quotes a backslash escapes only `"`, `\`, `$`, `` ` `` and a
line feed; elsewhere a backslash escapes the next character; and adjacent
quoted and unquoted parts join into one word.

**Passing.** A case passes when the exit code equals `exit` and standard
output and standard error meet the settings that compare them. Line by line,
the expected and actual standard output MUST have the same number of lines,
and each expected line MUST equal the actual one, except that each `…`
(U+2026) in an expected line matches any sequence of characters within that
line; the language specification leaves such text, for example a failure detail, to
the implementation ([Section 13](https://eyereasoner.github.io/eyemind/LS-SPEC#13-conformance)). As JSON, both outputs MUST parse, and they
MUST be equal as JSON values: arrays element by element, objects with the
same member names whatever their order, numbers by their values, and
strings as lines are, so that an expected string containing `…` matches any
string of that form.

## Writing cases

State a new program as a Logic Script file. In its logical terms, name a
variable with a capital, as `var:X`: proofs then show it as `X`
([Section 20](https://eyereasoner.github.io/eyemind/LS-SPEC#20-loading-logic-script-files)).

Derive the expected results from the LS specification or the Logical English
reference. When a case and an implementation disagree, the cited reference
decides which one is wrong. A case whose proof check fails
compares only the exit code, since the wording, number and order of failures
are informative ([Section 12](https://eyereasoner.github.io/eyemind/LS-SPEC#12-check-reports)). Interface compatibility cases take
their expectations from the command-line guide. Keep these references explicit; passing
implementation interface checks is not a language conformance requirement.
