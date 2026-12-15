# Logic Script conformance suite

These black-box cases test Logic Script (LS) against its [language and proof
specification](https://eyereasoner.github.io/eyemind/LS-SPEC).
Each case creates files, runs the implementation's command line and compares
its output and exit code with the expected result. The command adapter follows
the [command-line reference](https://eyereasoner.github.io/eyemind/BOOK#command-line).
An implementation can provide an adapter for this harness. Cases tagged
`README.` exercise interface features.

```sh
node conformance/run.js                                   # eyemind from this checkout
node conformance/run.js --command "/path/to/my-eyemind"   # against another implementation
node conformance/run.js -k skolem                         # cases whose name contains "skolem"
node conformance/run.js 11-proof-checking.js -v           # one file, listing every case
```

The suite also runs with `npm test -- conformance`.
[Run the suite in your browser](https://eyereasoner.github.io/eyemind/playground/conformance).
The [Logical English suite](https://eyereasoner.github.io/eyemind/le-conformance/)
and the [Prolog suite](https://eyereasoner.github.io/eyemind/pl-conformance/)
have their own runners and manifests.

The Logic Script specification cases exercise the JavaScript library notation
through a suite runner. The released command reads JSON-LD programs as
described in the [book](https://eyereasoner.github.io/eyemind/BOOK#command-line).

## Coverage

| File | Reference | Cases | What it tests |
| --- | --- | --- | --- |
| [01-scope-and-conventions.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/01-scope-and-conventions.js) | LS-SPEC.1.3, LS-SPEC.4.3, LS-SPEC.9.2 | 1 | Terminology: canonical identity, which distinguishes signed zero |
| [02-terms.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/02-terms.js) | LS-SPEC.2, LS-SPEC.2.1, LS-SPEC.2.2, LS-SPEC.2.3, LS-SPEC.2.4, LS-SPEC.3.3, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.4.3, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3 | 123 | Kinds of terms, lists, identity and unification with the occurs check, and the standard order |
| [03-program-syntax.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/03-program-syntax.js) | LS-SPEC.3.1, LS-SPEC.3.2, LS-SPEC.3.3, LS-SPEC.3.4, LS-SPEC.3.5, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.5, LS-SPEC.5.1, LS-SPEC.6.2, LS-SPEC.8.2, LS-SPEC.8.5, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.10.2, README.command-line, README.unused-clauses | 150 | Scripts, names, term construction, statements, and clause constraints and numbering |
| [04-goals-and-primitives.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/04-goals-and-primitives.js) | LS-SPEC.3.5, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.4.3, LS-SPEC.5, LS-SPEC.5.1, LS-SPEC.5.2, LS-SPEC.5.3, LS-SPEC.5.4, LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.7.2, LS-SPEC.7.4, LS-SPEC.7.5, LS-SPEC.8.1, LS-SPEC.8.2, LS-SPEC.8.4, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3, LS-SPEC.9.4, LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11, LS-SPEC.11.3, README.command-line | 223 | Goal syntax, every control and every primitive, with their binding requirements and errors |
| [05-arithmetic.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/05-arithmetic.js) | LS-SPEC.5, LS-SPEC.5.1, LS-SPEC.5.2, LS-SPEC.5.3, LS-SPEC.5.4, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3, README.resource-limits | 189 | Arithmetic expressions, every function and its arity errors, numeric results, errors and limits |
| [06-rule-structure.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/06-rule-structure.js) | LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.6.3, LS-SPEC.6.4, LS-SPEC.7.4, LS-SPEC.7.5, LS-SPEC.8.2, LS-SPEC.8.5, LS-SPEC.8.6, LS-SPEC.10.2, LS-SPEC.11.3, LS-SPEC.11.4, README.unused-clauses | 62 | Dependencies and stratification, inline rule templates, source rule inspection and chain stratification |
| [07-semantics.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/07-semantics.js) | LS-SPEC.2.1, LS-SPEC.2.3, LS-SPEC.4.2, LS-SPEC.5.1, LS-SPEC.6.1, LS-SPEC.7.1, LS-SPEC.7.2, LS-SPEC.7.3, LS-SPEC.7.4, LS-SPEC.7.5, LS-SPEC.7.6, LS-SPEC.8.1, LS-SPEC.8.2, LS-SPEC.8.3, LS-SPEC.8.4, LS-SPEC.8.5, LS-SPEC.8.6, LS-SPEC.11.4 | 50 | Herbrand interpretation, variables and witnesses, least models, negation, collection and termination |
| [08-evaluation-and-conclusions.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/08-evaluation-and-conclusions.js) | LS-SPEC.2.3, LS-SPEC.4.1, LS-SPEC.4.2, LS-SPEC.5.1, LS-SPEC.6.1, LS-SPEC.6.2, LS-SPEC.7.5, LS-SPEC.8.1, LS-SPEC.8.2, LS-SPEC.8.3, LS-SPEC.8.4, LS-SPEC.8.5, LS-SPEC.8.6, LS-SPEC.8.7, LS-SPEC.9.2, LS-SPEC.9.3, LS-SPEC.9.4, LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11.1, LS-SPEC.11.3, LS-SPEC.11.4, LS-SPEC.12, README.command-line, README.unused-clauses | 135 | Goal search, forward evaluation and witnesses, resource bounds, external goals, contradictions, reported conclusions and proof generation |
| [09-document-syntax-and-canonical-text.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/09-document-syntax-and-canonical-text.js) | LS-SPEC.9, LS-SPEC.9.1, LS-SPEC.9.2, LS-SPEC.9.3, LS-SPEC.9.4, LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11, LS-SPEC.11.5, LS-SPEC.12, LS-SPEC.14, README.command-line | 166 | Accepted document syntax, canonical text and variable scope in output, and documents that must never execute |
| [10-proof-documents.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/10-proof-documents.js) | LS-SPEC.10.1, LS-SPEC.10.2, LS-SPEC.10.3, LS-SPEC.11, LS-SPEC.11.3, LS-SPEC.11.4, README.command-line | 47 | Proof document structure, steps and certificates |
| [11-proof-checking.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/11-proof-checking.js) | LS-SPEC.11, LS-SPEC.11.1, LS-SPEC.11.2, LS-SPEC.11.3, LS-SPEC.11.4, LS-SPEC.11.5, LS-SPEC.11.6, LS-SPEC.12, README.command-line | 81 | What a checked proof establishes, original questions, answering calls, replaying derived facts, deciding the claims and nothing unused |
| [12-check-reports.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/12-check-reports.js) | LS-SPEC.12, README.command-line, README.json-check-reports | 5 | Check reports, in JSON too, and the exit codes of checks |
| [99-command-line.js](https://github.com/eyereasoner/eyemind/blob/main/conformance/99-command-line.js) | README.command-line, README.json-check-reports, README.unused-clauses | 53 | Options, standard input, errors, exit codes, unused clauses and JSON check reports |

Every behavioral subsection of LS-SPEC Sections 2–12 has an explicitly tagged
case, and Section 14 has document-security cases. The suite includes every
arithmetic function, its arity errors, every control and primitive, and valid
and forged proofs for each requirement of the check: reading the document,
answering calls from their tables, replaying derived facts, deciding the
claims and using every statement. Tags index the requirements exercised.

## Case format

This section defines the harness manifest, case format and pass criteria.
Case files are data documents in [LS-SPEC Section 9.1](https://eyereasoner.github.io/eyemind/LS-SPEC#91-accepted-document-syntax).
A `spec` tag names a numbered section of a specification: `LS-SPEC.9.1` of
the Logic Script specification, and tags beginning `LE-SPEC.`, `PL-SPEC.` and
`JRL-SPEC.` those of the Logical English, Prolog and JSON-LD Rules
specifications. Tags beginning `README.` retain their original prefix and
refer to headings of the command-line reference in the book, such as `README.command-line`,
`README.json-check-reports` and `README.unused-clauses`. These tags
distinguish the implementation interface from the language and proof
requirements.

Each suite has one case file per chapter of its specification, numbered as
that chapter, such as `11-proof-checking.js` for Section 11 of LS-SPEC. A case
belongs to the chapter of its first tag, and within its file to the run of
cases headed by the subsection of that tag. The Logic Script cases tagged only
with command-line guide headings are in `99-command-line.js`.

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
| `args(A)` | `A`, an atom: the command's arguments, split into words as described below. | `'program.js'` |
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
  args('--proof program.js'),
  file('program.js', [
    'fact(p(1))',
    'implies(p(X), q(X))',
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

Derive the expected results from the LS specification or the Logical English
reference. When a case and an implementation disagree, the cited reference
decides which one is wrong. A case whose proof check fails
compares only the exit code, since the wording, number and order of failures
are informative ([Section 12](https://eyereasoner.github.io/eyemind/LS-SPEC#12-check-reports)). Interface compatibility cases take
their expectations from the command-line guide. Keep these references explicit; passing
implementation interface checks is not a language conformance requirement.
