# Logical English in seven languages

*Updated 6 December 2026*

![Quill holds seven slips that say Socrates is mortal in English, Dutch, Portuguese, Spanish, French, Italian and German, and says: seven ways to say it. An arrow leads to Mind, who says: one program, one proof.](../assets/guides/logical-english/01-languages.svg)

Logical English (LE) is Kowalski's controlled natural language: facts, rules
and questions written as ordinary sentences, with a small, fixed grammar
around words the author chooses. Quill drafts the rules, Mind compiles them to
Logic Script and answers the questions, and Checker verifies every answer's
proof against the compiled program, as
[The Art of Logical English](https://eyereasoner.github.io/eyemind/LE-BOOK)
tells.

## One extension, seven languages

A `.le` document is written in English, Dutch, Portuguese, Spanish, French,
Italian or German. Its first sentence says which; a document without one is
English. The opening sentence comes from Logical English 2, whose programs
name the language they compile to:

| Language | First sentence |
| --- | --- |
| English | `the target language is: prolog.` |
| Nederlands | `de doeltaal is: prolog.` |
| Português | `a linguagem alvo é: prolog.` |
| Español | `el lenguaje objetivo es: prolog.` |
| Français | `la langue cible est: prolog.` |
| Italiano | `il linguaggio obiettivo è: prolog.` |
| Deutsch | `die Zielsprache ist: prolog.` |

Here is Socrates in German. The templates name the sentences the program
uses, the knowledge base gives a rule and a fact, and the query asks for
every person who is mortal:

```text
Die Zielsprache ist: prolog.

Die Vorlagen sind:
    *eine Person* ist ein Mensch.
    *eine Person* ist sterblich.

Die Wissensbasis Beispiel enthält:
    eine Person ist sterblich
        wenn die Person ein Mensch ist.
    Sokrates ist ein Mensch.

Abfrage Sterblich ist: welche Person ist sterblich.
```

`eyemind sokrates.le` answers in the same language, `Sokrates ist
sterblich.` The rule's condition puts its verb at the end, as German does,
and still matches the template. Every language reads its own numbers and
dates too: `2,35` is two and thirty-five hundredths in the Romance
languages and German, and `02.03.2026` is a German date.
[Language reference](https://eyereasoner.github.io/eyemind/LE-LANGUAGES) ·
[Run Socrates in German](https://eyereasoner.github.io/eyemind/playground/#example=sokrates-ist-sterblich-le)

The same program is in the examples in every language, with an invoice
total and a small train network beside it, so you can compare them line by
line: [Socrate est mortel](https://eyereasoner.github.io/eyemind/examples/deck/socrate-est-mortel-le),
[Sócrates é mortal](https://eyereasoner.github.io/eyemind/examples/deck/socrates-e-mortal-le),
[Rechnungssumme](https://eyereasoner.github.io/eyemind/examples/deck/rechnungssumme-le),
[Collegamenti ferroviari](https://eyereasoner.github.io/eyemind/examples/deck/collegamenti-ferroviari-le)
and the others.
[Logical English examples](https://eyereasoner.github.io/eyemind/examples/#logical-english-in-several-languages)

Dutch has the most examples of the localized languages, from
[the objection period](https://eyereasoner.github.io/eyemind/examples/deck/bezwaartermijn-le)
to [the 2025 healthcare allowance](https://eyereasoner.github.io/eyemind/examples/deck/zorgtoeslag-2025-le),
and its own book,
[De kunst van Logisch Nederlands](https://eyereasoner.github.io/eyemind/LN-BOOK).
Dutch documents used the extension `.ln` before they joined the others; eyemind
now refuses a `.ln` file and says to rename it to `.le` and start it with
`de doeltaal is: prolog.`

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
[Explanations](https://eyereasoner.github.io/eyemind/LE-SPEC#explanations) ·
[Logical English conformance](https://eyereasoner.github.io/eyemind/le-conformance/) ·
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md)

## Rules that recur

![Quill adds a history page to a Dutch train example while Mind traces the route from Amsterdam through Brussels and Paris to Lyon. London has an arrow to Paris.](../assets/guides/logical-english/03-trains.svg)

A recursive rule, such as one place reaching another through a third, is
written as it is said. When the facts it builds on are finite, as the
[Dutch train network](https://eyereasoner.github.io/eyemind/examples/deck/trein-netwerk-le)'s
connections are, the compiler runs the recursion forward: Amsterdam
reaches Brussels, Paris, Lyon and itself, and London cannot be reached from
Amsterdam, since its only train runs the other way. A rule that could generate answers without end, such
as [the reachable numbers](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-le),
stays a backward rule, and `--tabling` tables its calls, so proving that 3
is reachable takes just the steps from 0 to 3.
[Facts and rules](https://eyereasoner.github.io/eyemind/LE-SPEC#facts-and-rules)

Every example deck, in every language, tells the history of its problem or
its domain, with sources, and ends with commands to try.

## Data from the Web

LE documents also reason over RDF. `the RDF properties are:` maps RDF
properties to templates, so the triples of RDF inputs become sentences,
named and quoted graphs and streamed RDF Messages included. A Prolog resource can supply predicates that sentence rules call.
[RDF data](https://eyereasoner.github.io/eyemind/LE-SPEC#rdf-data) ·
[Embedded Prolog](https://eyereasoner.github.io/eyemind/LE-SPEC#embedded-prolog) ·
[Nitrogen dioxide per hour](https://eyereasoner.github.io/eyemind/examples/deck/stikstofdioxide-le) ·
[RDF Messages and streaming](rdf-messages.md)
