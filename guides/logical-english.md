# Logical English in twelve languages

*Updated 8 December 2026*

![Quill shows twelve slips that say Socrates is mortal. Mind checks the proofs.](../assets/guides/logical-english/01-languages.svg)

Logical English (LE) is Kowalski's controlled natural language: facts, rules
and questions written as ordinary sentences, with a small, fixed grammar
around words the author chooses. Quill drafts the rules, Mind compiles them to
Logic Script and answers the questions, and Checker verifies every answer's
proof against the compiled program.
[Modeling consumer withdrawals in Logical English](consumer-withdrawal.md)

## One extension, twelve languages

A `.le` document is written in English, Dutch, Portuguese, Spanish, French,
Italian, German, Swedish, Danish, Norwegian, Greek or Polish. Its first
sentence says which; a document without one is English. The opening sentence
comes from Logical English 2, whose programs name the language they compile
to:

| Language | First sentence |
| --- | --- |
| English | `the target language is: prolog.` |
| Nederlands | `de doeltaal is: prolog.` |
| Português | `a linguagem alvo é: prolog.` |
| Español | `el lenguaje objetivo es: prolog.` |
| Français | `la langue cible est: prolog.` |
| Italiano | `il linguaggio obiettivo è: prolog.` |
| Deutsch | `die Zielsprache ist: prolog.` |
| Svenska | `målspråket är: prolog.` |
| Dansk | `målsproget er: prolog.` |
| Norsk | `målspråket er: prolog.` |
| Ελληνικά | `η γλώσσα-στόχος είναι: prolog.` |
| Polski | `językiem docelowym jest: prolog.` |

Here is Socrates in German. The templates name the sentences the program
uses, the knowledge base gives a rule that follows the class hierarchy and
two facts, and the query asks for every class of every thing:

```text
Die Zielsprache ist: prolog.

Die Vorlagen sind:
    *ein Ding* ist eine Instanz von *einer Klasse*.
    *eine Klasse* ist eine Unterklasse von *einer Klasse*.

Die Wissensbasis Beispiel enthält:
    ein Ding ist eine Instanz von einer Oberklasse
        wenn das Ding eine Instanz von einer Klasse ist
        und die Klasse eine Unterklasse von der Oberklasse ist.
    Sokrates ist eine Instanz von Mensch.
    Mensch ist eine Unterklasse von Sterblich.

Abfrage Sterblich ist: welches Ding ist eine Instanz von welcher Klasse.
```

`eyemind sokrates.le` answers in the same language, `Sokrates ist eine
Instanz von Sterblich.` and `Sokrates ist eine Instanz von Mensch.` The
rule's conditions put their verb at the end, as German does, and still match
the templates. Every language reads its own numbers and
dates too: `2,35` is two and thirty-five hundredths in the Romance
languages and German, and `02.03.2026` is a German date.
[Language reference](https://eyereasoner.github.io/eyemind/LE-SPEC#18-languages) ·
[Run Socrates in German](https://eyereasoner.github.io/eyemind/playground/#example=socrates-de-le)

Examples such as Socrates, the invoice total and the rail connections are
available in all twelve languages. Their files share an English stem, with
`socrates-fr.le` for French and `socrates-pt.le` for Portuguese. Each deck
explains the result in that language and links to the other versions.
[Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates-en-le) ·
[Invoice line total](https://eyereasoner.github.io/eyemind/examples/deck/invoice-line-total-en-le) ·
[Rail connections](https://eyereasoner.github.io/eyemind/examples/deck/rail-connections-en-le)

Dutch has the most examples of the localized languages, from
[the objection period](https://eyereasoner.github.io/eyemind/examples/deck/objection-deadline-nl-le)
to [the 2025 healthcare allowance](https://eyereasoner.github.io/eyemind/examples/deck/healthcare-allowance-2025-nl-le).

## A case in Dutch: mobiliteitsdossiers

The [mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le)
example assesses fictional dossiers for two provisions, a reserved parking
space and an EU disability card, with one set of rules. Each provision states
which parts of an assessment count and the minimum score of each, so another
provision of the same kind needs only new threshold facts. A dossier gets one
of three verdicts: incomplete when a required score is unknown, not eligible
when every required score is known and one falls short, and eligible when
every required score meets its threshold.

Milan has scores for walking distance and moving independently, but none
yet for using transport. A rule finds the missing score with a negation,
which succeeds only when no score at all is on record; a score of 0 would be
a known fact:

```text
een dossier mist voor een voorziening de score voor een onderdeel
    als het dossier beoordeeld wordt
    en de voorziening voor het onderdeel minstens een grens punten vereist
    en het dossier niet voor het onderdeel een score van een score heeft.
```

So Milan is eligible for the parking space and, at the same time,
incomplete for the card. `--explain` says why, in Dutch:

```text
dossier-Milan krijgt voor EU-handicaptenkaart het oordeel onvolledig
    omdat dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer
        omdat dossier-Milan wordt beoordeeld
        en EU-handicaptenkaart vereist voor gebruik van vervoer minstens 2 punten
        en het is niet zo dat dossier-Milan heeft voor gebruik van vervoer een score van een score.
```

Add a transport score of 2 to Milan's scenario, and the card's verdict
becomes eligible too; the scenario's expected answers then report the
difference. The thresholds are invented for the example.
[Run it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-nl-le)

## Answers that explain themselves

![Mind holds up an answer card that reads: Socrate est mortel, car Socrate est un être humain, and says: here is why, in French. Checker, with a green tick, says: and every reason is checked.](../assets/guides/logical-english/02-explain.svg)

Whatever the language, the document compiles to an ordinary Logic Script
program, and `--proof` and `--check-proof` work on it as on any other.
`--explain` goes one step further: it checks the proof, then fills the
document's own templates with the values the proof records, so the reasons
read in the language the rules were written in:

```text
% requête mortels
Socrate est mortel
    car Socrate est un être humain.
```

A scenario can state the answers its query `expects`, and eyemind reports
any difference under that query. The Logical English 2 examples that state
their expected answers are scored on every `npm test`, and a wrong answer
fails it; the language has its own conformance suite as well.
[Explanations](https://eyereasoner.github.io/eyemind/LE-SPEC#16-explanations) ·
[Logical English conformance](https://eyereasoner.github.io/eyemind/le-conformance/) ·
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md)

## Rules that recur

![Quill adds a history page to a Dutch train example while Mind traces the route from Amsterdam through Brussels and Paris to Lyon. London has an arrow to Paris.](../assets/guides/logical-english/03-trains.svg)

A recursive rule, such as one place reaching another through a third, is
written as it is said. When the facts it builds on are finite, as the
[Dutch train network](https://eyereasoner.github.io/eyemind/examples/deck/train-network-nl-le)'s
connections are, the compiler runs the recursion forward: Amsterdam
reaches Brussels, Paris, Lyon and itself, and London cannot be reached from
Amsterdam, since its only train runs the other way. A rule that could generate answers without end, such
as [the reachable numbers](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-en-le),
stays a backward rule, and `--tabling` tables its calls, so proving that 3
is reachable takes just the steps from 0 to 3.
[Facts and rules](https://eyereasoner.github.io/eyemind/LE-SPEC#5-facts-and-rules)

Every example deck, in every language, tells the history of its problem or
its domain, with sources, and ends with commands to try.

## Writing a document

A document declares its sentence patterns, its templates, states a knowledge
base of facts and rules, and asks queries, optionally in scenarios:

```text
the templates are:
    *a thing* is a type of *a class*,
    *a class* is a subclass of *a class*.

the knowledge base socrates includes:

a thing is a type of another class
    if the thing is a type of a class
    and the class is a subclass of the other class.

Socrates is a type of Human.
Human is a subclass of Mortal.

query mortal is:
    which thing is a type of which class.
```

`eyemind examples/socrates-en.le` prints the answers as sentences:

```text
% query mortal
Socrates is a type of Mortal.
Socrates is a type of Human.
```

**Templates and variables.** A template such as
`*a person* is born in *a place* on *a date*` is a relation whose name joins
its words (`is_born_in_on`); a sentence matches the template with the most
words. In a sentence, `a person` (or `an`, `some`, `each`, `which`) introduces
a variable and `the person` refers back to it; a definite phrase that refers to
nothing, such as `the UK`, is a name. `a person X` names the variable `X`, and a
capital letter with optional digits is a variable on its own. Numbers, dates
(`2021-10-09`), quoted text and lists (`[a, b]`) are values. `%` starts a comment.

**Conditions.** A rule is `conclusion if conditions.` Conditions join with
`and` and `or`; a deeper indentation binds tighter, and lines at one
indentation read from the top. `it is not the case that`,
`for all cases in which ... it is the case that ...` and the aggregates
`R is the sum of each X such that ...` (also `count`, `average`, `min`, `max`,
`list`) take the more deeply indented lines below them. Arithmetic uses
`=`, `<`, `>=`, `+`, `*`, `/` and the like, and built-in templates compare
dates (`is after`, `is before or equal to`), count days (`is N days after`) and
take list members (`is in`), lengths (`the length of`), reversals, appends and
heads (`has ... as head before ...`), each with its own phrase in every language,
such as `o comprimento de L é 4`. A condition can also carry its negation inline,
`the contrary is not shown for the person`, and `another person` is
`an other person`. In Dutch and German, a condition can put its verb last, as
a subordinate clause does: `als het dossier in het register polisstatus ACTIEF
heeft en het dossier niet geblokkeerd is`.

**Meaning.** Rules are backward LS rules, as in LE's Prolog target: aggregates
count every solution they find, and a negation whose variable no condition has
bound succeeds when no instance holds. When a document has scenarios, every
relation takes the scenario as its first argument, so one program and one
proof answer every query in every scenario. A scenario can state the answers
it expects, `q expects answers ["..."].`; the output then notes any answer set
that differs. Proofs and check reports are `.js` and check the compiled LS; that
the program reads the English as intended is a matter of the compiler.
With `--tabling`, a recursive group of rules that stays backward is tabled,
as LE1 tables recursive rules: a rule whose first condition calls its own
conclusion, such as a route that extends a shorter route with a cost bound,
then ends where it would otherwise recur until a bound stops it. A ground
question, such as `3 is reachable.`, ends once it has its answer, even when
the open question its rule asks has infinitely many.
`--explain` writes each answer with the derivation its checked proof records,
in the document's language: the answer, then `because` and the conditions it rests on, each
explained in turn below it. Several `.le` files form one document, without
RDF logic switches.
[LE specification](https://eyereasoner.github.io/eyemind/LE-SPEC)

## Something exists

In a fact, `a` and `an` have LE's generic reading: `a person likes cats.`
says that anyone likes cats, so `42 likes cats` follows. `some` says instead
that something exists. In a fact or a rule's conclusion, a variable `some`
introduces, that no condition binds, becomes a witness of its own:

```text
the templates are:
    *a person* likes *a thing*.
    *a person* is human.
    *a person* has *a parent* as parent.

the knowledge base demo includes:
    some person likes cats.
    a person has some parent as parent
        if the person is human.
    Ann is human.
```

`42 likes cats` no longer follows, `which person likes cats` answers
`some person likes cats.`, and Ann has a parent of her own,
`Ann has some parent as parent.`, without Ann having Bob or anyone else as
parent. The answers check like any other. Each language has its word for
*some*, such as `enig`, `algum`, `algún`, `quelque`, `qualche` and
`irgendein`, and its pronouns that need no noun and commit to no gender:
`someone likes cats.`, `iemand houdt van katten.`, `alguém gosta de gatos.`,
`alguien quiere gatos.`, `quelqu'un aime les chats.`, `qualcuno ama i gatti.`
and `jemand mag Katzen.` each state one witness. Logical
English 2 reads `some` in a fact as it reads `a`, warns about every fact with a
variable, and recommends naming the individual instead
([LE2 language reference, 6.3](https://le2.logicalcontracts.com/docs/user/reference/language#63-a-variable-in-a-fact-each-not-one)). eyemind departs from it there, as
[LogicalEnglish issue 45](https://github.com/LogicalContractsOrg/LogicalEnglish/issues/45)
discusses; a program that names its individuals has the same answers in both.
[Facts and rules](https://eyereasoner.github.io/eyemind/LE-SPEC#5-facts-and-rules)

## Data from the Web

LE runs also take RDF data as an eyemind extension.
`the prefixes are:` declares prefixes, and `the RDF properties are:` binds
templates to RDF properties. Each triple of a property states a sentence
of its template with the subject first and the object second.

```text
the prefixes are:
    lib is https://example.org/library#.

the RDF properties are:
    *a loan* is due on *a date* is lib:dueOn.
```

Use a third place to read triples from named graphs and keep the graph name.
An LE run can also read a quoted graph from a `.n3` data file and
test which triples it contains, in each of the twelve languages
(`G enthält das Tripel (S, P, O)`).
[Named graphs in LE](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-en-le) ·
[Benoemde grafen, in Dutch](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-nl-le) ·
[Quoted report in LE](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-en-le) ·
[Geciteerd rapport, in Dutch](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-nl-le)

A prefixed name such as `lib:loan1` is an IRI, an `xsd:date` an LE date and a
string its text. An RDF boolean matches `true` or `false` in LE and
`ja` or `nee` in Dutch. Answers write IRIs as prefixed names. With
`--stream-messages`, the rules run over each RDF Message of a log, such as a
Jelly stream, with the other RDF inputs as background, and each message's
answers follow `% message N`. See the
[library loans](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-en-le) and
[badge requests](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-en-le)
decks, [RDF data](https://eyereasoner.github.io/eyemind/LE-SPEC#13-rdf-data) in the
LE specification, and [RDF Messages and streaming](rdf-messages.md).

## Logical English 2

Of Logical English 2, eyemind also reads constants, functions, included files
and web addresses, Prolog resources and embedded Prolog goals with LE2's system
predicates, rule labels, numbered and grouped conditions, `only if` rules, the
template additions `synonym` and `opposite`, provenance with source-scoped
proof, abduction with negation and integrity constraints, and flip queries.
LPS, s(CASP), decision tables and services are reported as unsupported. Every `npm test` scores the
[Logical English 2 examples](https://github.com/eyereasoner/eyemind/blob/main/test/UPSTREAM.md) that state their expected
answers, as coverage: a wrong answer fails the run, a file that uses an
unsupported feature is counted as not passed.

LE formulas also accept Logic Script's named arithmetic functions,
including `atan2(Y, X)`, `log(X, B)`, and `gcd(A, B, C)`.
[Arithmetic in the LE specification](https://eyereasoner.github.io/eyemind/LE-SPEC#9-arithmetic-comparisons-and-built-in-templates)

## More examples

For more examples, try
[British citizenship](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-en-le),
[GDPR breach notification](https://eyereasoner.github.io/eyemind/examples/deck/breach-notification-en-le),
[international data transfers](https://eyereasoner.github.io/eyemind/examples/deck/data-transfers-en-le),
[temporal policy conflicts](https://eyereasoner.github.io/eyemind/examples/deck/temporal-policy-conflicts-en-le),
[evolving research evidence](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-en-le),
[sliding-window message repair](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le),
[ontology competency questions](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-en-le),
[exoplanet validation](https://eyereasoner.github.io/eyemind/examples/deck/exoplanet-validation-en-le),
the [right to erasure](https://eyereasoner.github.io/eyemind/examples/deck/right-to-erasure-en-le),
[withdrawing from an online purchase](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le),
[inheritance without a will](https://eyereasoner.github.io/eyemind/examples/deck/intestate-succession-en-le),
[library fines](https://eyereasoner.github.io/eyemind/examples/deck/library-fines-en-le),
an [election tally](https://eyereasoner.github.io/eyemind/examples/deck/election-tally-en-le),
a [three-out-of-five checklist](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-en-le),
[ABO blood groups](https://eyereasoner.github.io/eyemind/examples/deck/blood-groups-en-le),
[molar masses](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-en-le),
[field nitrogen balance](https://eyereasoner.github.io/eyemind/examples/deck/field-nitrogen-balance-en-le),
[beam bending](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-en-le),
a [critical path](https://eyereasoner.github.io/eyemind/examples/deck/critical-path-en-le),
a [Gray code counter](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-en-le),
[Boolean minimization](https://eyereasoner.github.io/eyemind/examples/deck/boolean-minimization-en-le),
[Markov-chain steps](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-en-le),
[Euclid's algorithm](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le),
[Euclid's algorithm in the complex plane](https://eyereasoner.github.io/eyemind/examples/deck/gaussian-integers-en-le),
[complex numbers](https://eyereasoner.github.io/eyemind/examples/deck/complex-en-le),
the [Pythagorean theorem](https://eyereasoner.github.io/eyemind/examples/deck/pythagoras-en-le),
[Heron's formula](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-en-le),
the [fundamental theorem of algebra](https://eyereasoner.github.io/eyemind/examples/deck/fundamental-theorem-of-algebra-en-le),
the [fundamental theorem of arithmetic](https://eyereasoner.github.io/eyemind/examples/deck/fundamental-theorem-of-arithmetic-en-le),
[shortest paths](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-en-le),
an [Eulerian circuit](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-en-le),
the [diamond property](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-en-le),
[dining philosophers](https://eyereasoner.github.io/eyemind/examples/deck/dining-philosophers-en-le) or
[river-crossing plans](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-en-le).

The Dutch examples include
[mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobility-dossiers-nl-le),
which [the case above](#a-case-in-dutch-mobiliteitsdossiers) follows from score to checked proof, and legal cases:
[the objection period](https://eyereasoner.github.io/eyemind/examples/deck/objection-deadline-nl-le),
which chooses the version of the rules for each reference date,
[social assistance in Diemen](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)
and [a boundary rule in Amsterdam](https://eyereasoner.github.io/eyemind/examples/deck/amsterdam-property-boundary-nl-le),
where a local rule supplements a national one,
[unknown facts](https://eyereasoner.github.io/eyemind/examples/deck/unknown-facts-nl-le),
[a trial allowance](https://eyereasoner.github.io/eyemind/examples/deck/pilot-allowance-nl-le),
the [2025 healthcare allowance](https://eyereasoner.github.io/eyemind/examples/deck/healthcare-allowance-2025-nl-le)
and [conditions with proof](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le),
where a condition follows from data or from an external verifier's
confirmation.
[Dutch language reference](https://eyereasoner.github.io/eyemind/LE-SPEC#appendix-a-logisch-nederlands)
