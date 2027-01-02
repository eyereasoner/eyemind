# <img src="assets/eye.png" alt="" width="48" height="48" align="absmiddle"> Answers that can be checked

```text
Title:      Answers that can be checked: a white paper on eyemind
Version:    eyemind 1.5.14
Date:       2027-01-02
Author:     Jos De Roo (KNoWS, IDLab, Ghent University – imec)
```

**Abstract**

Computers increasingly give answers that affect people: whether someone
qualifies for a benefit, whether a contract may still be cancelled, whether
data may be shared. Often the person affected, and even the organization
giving the answer, cannot see how it was reached. eyemind is an open-source
reasoner that takes a different route. It is given facts, rules and a
question, and it returns answers together with a proof. A separate checker
can compare that proof with the original facts and rules, without trusting
the program that produced it. Rules can be written in everyday sentences, in
ten European languages, or in established languages for logic and Web data.
This paper explains the idea without assuming a background in logic, follows
one legal example from the law to the checked answer, and says plainly what
a proof does and does not guarantee.

## 1. The trouble with a bare answer

Imagine that you apply for a parking permit and receive a letter that says
no. You would want to know why. Which rule was applied? Which fact about you
decided the matter? Was something missing from your file? And if you
disagree, could somebody else go through the same steps and see whether they
hold?

A good civil servant can answer these questions, because the reasoning
exists somewhere: in a regulation, a file and a chain of steps between them.
When software makes the decision, that chain is often lost. The regulation
has been translated into program code that few people can read. The file has
become rows in a database. The result is a yes or a no, and the best
available explanation is that the system says so.

Systems based on machine learning sharpen the problem. A language model can
read a regulation and give a fluent, plausible answer, and often a correct
one. Yet its explanation is more text of the same kind as the answer. It is
not a record of steps that somebody else could replay.

There is an old remedy for this in mathematics. A mathematician who claims a
theorem is not asked to be trustworthy. The mathematician is asked for a
proof, and others check it. Finding a proof may take years of insight, while
checking one asks only for patience and care. That asymmetry is valuable. It
means that the finder may use any method at all, however complicated,
because confidence in the result comes from the check.

eyemind applies this arrangement to everyday reasoning over facts and rules.
One part of the software searches for answers. Another part, which never
calls the first, checks them.

## 2. Facts, rules and questions

The oldest example in logic is still the clearest. Socrates is human. Every
human is mortal. Is Socrates mortal? The first sentence is a **fact**, the
second a **rule**, the third a **question**. A program for eyemind consists
of statements of these three kinds, and very little else.

Most programs are recipes: do this, then that, and if the oven is hot, do
something else. The reader has to run the recipe mentally to discover what it
means. A rule can be read by itself, as a statement that is either right or
wrong. A lawyer, a doctor or an auditor can look at a single rule and say:
yes, that is what our regulation says.

The idea goes back to the early 1970s, when Alain Colmerauer and Philippe
Roussel in Marseille, working with Robert Kowalski, created the language
Prolog [1, 2]. Kowalski later summarized the point in the title of a paper:
*Algorithm = Logic + Control* [3]. The logic says what is true. The control
says how to look for it. If the two are kept apart, the same knowledge can
be used in different ways.

eyemind offers two ways of looking. A rule can run **forward**: whenever its
conditions hold, its conclusion is added to what is known, round after
round, until nothing new appears. This suits questions such as which cities
can be reached by train, where a loop in the network must not send the
search in circles. A rule can also run **backward**, starting from a
question and working toward the facts that would settle it. This suits
questions that need only a small part of what could be concluded. One
program can use both, and each conclusion is recorded in the same kind of
proof.

Just as important is what these rules cannot do. A rule cannot quietly
change a fact while the program runs, read a file halfway through, or
contact a website in the middle of a step. What follows from a program
depends only on the program and its inputs. Without that property, a proof
made today could not be checked tomorrow.

## 3. An example: who is a British citizen?

In 1986 Marek Sergot, Robert Kowalski and their colleagues published *The
British Nationality Act as a Logic Program* [4]. They showed that a real
statute could be written as rules that a computer can apply. One of
eyemind's examples follows their treatment of the first section of the 1981
Act.

The rules are written in Logical English, a controlled form of English
designed by Kowalski [5]. It looks like ordinary prose, but a fixed grammar
gives every sentence one reading. Here is the rule for a child born in the
United Kingdom, exactly as eyemind reads it:

```text
a person is a British citizen
    if the person is born in the UK on a date
    and the date is after commencement
    and another person is a qualifying parent of the person.
```

The words "a person" introduce somebody, and "the person" refers back to
that same somebody. The author chooses the sentences, such as "is a
qualifying parent of", and declares them once at the top of the document.
The connecting words, such as "if", "and" and "it is not the case that",
belong to the language.

The example describes a small invented family. Anna was born in the UK in
1990, and her father Farid had been settled there since 1975. Ben is Anna's
son, born in 2015. When asked who is a citizen, and why, eyemind gives this
explanation for Ben, shortened here:

```text
Ben is a British citizen
    because Ben is born in the UK on 2015-08-20
    and 2015-08-20 is after commencement
        because 2015-08-20 is after 1983-01-01
    and Anna is a qualifying parent of Ben
        because Anna is a parent of Ben
        and Anna is a British citizen
            because Anna is born in the UK on 1990-05-12
            ...
```

Each "because" leads to a fact in the file or to another rule. A reader who
doubts the outcome can find the exact line with which to disagree. The
explanation is assembled from the checked proof, using the sentences that
the author of the rules declared. It is not composed afterwards by a system
trying to sound convincing.

The Act also contains a presumption. A newborn found abandoned in the UK is
treated as a citizen "unless the contrary is shown". In the example this
becomes a rule with a negative condition. Eve, a foundling, is a citizen,
and the explanation ends with "it is not the case that the contrary is shown
for Eve". For another foundling, Finn, the contrary has been shown, and the
rule no longer applies. Law is full of such defaults and exceptions, and
handling them carefully is the subject of Section 5.

Another example applies parts of the European Consumer Rights Directive to a
web shop. It works out the last day on which a customer may withdraw from a
purchase and adds up the refund. Its author can also state the answers that
are expected for a set of test cases. If a rule is later amended, eyemind
points out which of those answers changed.

## 4. What a proof contains, and who checks it

An explanation in sentences is meant for people. Behind it stands a more
detailed document meant for a machine: the proof. It has three parts.

The first part lists the **claims**, which are the answers. The second lists
the **steps**. Each step names a conclusion, the rule that justifies it, the
particular people, dates or things the rule was applied to, and the earlier
conclusions it used. For Socrates, a step looks like this:

```text
step(type('socrates', 'mortal'), clause(3),
     {S: 'socrates', A: 'human', B: 'mortal'},
     [type('socrates', 'human'), subclass_of('human', 'mortal')])
```

In words: Socrates is mortal, by the third statement of the program, because
Socrates is human and humans are mortal.

The third part, the **certificate**, deals with a subtler matter. Steps can
show that each answer is right, but they cannot show that no answer is
missing. For many decisions this matters just as much. A refund is wrong if
one charge was left out of the sum. A clearance is wrong if one exception was
overlooked. The certificate therefore records every answer to each smaller
question that the search had to ask, so that the checker can confirm that
the lists are complete.

How can a list show that nothing is missing from it? Suppose somebody hands
you a list of all towns between which you can travel by road, and has left
out the journey from Ghent to Liège. You do not have to search the map. Take
each journey on the list and look one road further. From Ghent you can reach
Leuven, says the list, and a road leads from Leuven to Liège, so Ghent to
Liège should be there, and the gap is exposed. If one road further never
brings anything new, the list is complete.

<figure>
<img src="assets/diagrams/eyemind-workflow.svg" alt="How eyemind produces answers and checks proofs" width="350">
<figcaption aria-hidden="true">How eyemind produces answers and checks proofs</figcaption>
</figure>

The checker reads the proof next to the original program. It works through
the questions again, one level at a time, comparing each recorded list of
answers with what the rules allow. It replays the recorded steps from the
beginning. It rejects a proof that claims something unsupported, omits an
answer, cites the wrong rule, or contains a step that serves no purpose.
Above all, it never asks the reasoner to fill a gap. If somebody slips the
line "Plato is mortal" into the proof about Socrates, the check fails and
says that the question does not return this answer.

This separation has a distinguished history. In the late 1960s Nicolaas de
Bruijn began the Automath project, so that a computer could verify
mathematical texts [6]. In the 1990s George Necula and Peter Lee developed
*proof-carrying code*, in which a program arrives with a proof that it is
safe to run [7]. The burden of proof lies with whoever makes the claim.

Three practical consequences follow.

A proof can be **kept**. Stored with the program and the data, it allows a
decision to be re-examined years later by somebody who was not present when
it was made.

A proof can be **exchanged**. It is a document in a published format, and
reading it never executes anything inside it. The format has a public
specification with conformance tests, so another team can write a checker of
its own. A mistake would then have to occur in both to go unnoticed.

A proof can be **refused**. There are results whose completeness the proof
format cannot establish. In those cases eyemind can still print the
conclusions, but it declines to issue a proof. It also checks every proof it
generates before handing it over.

## 5. Knowing what is not known

Many mistakes in automated decisions come from treating silence as an
answer. A form has an empty field for income. Does that mean the income is
zero, that the person declined to say, or that nobody asked?

In eyemind, "not" has a precise meaning: something does not follow from the
facts and rules at hand. That is the right reading for a train timetable. If
no train is listed at noon, there is no train at noon. Computer scientists
have studied this reading since the late 1970s under the names *closed-world
assumption* and *negation as failure* [8]. It is the wrong reading for an
incomplete medical record.

eyemind cannot know which kind of record it has been given, but rules can
make the distinction. One example keeps three situations apart: a decision
that the register confirms has not been made, a value that is known, and a
value about which the register is silent. If an applicant must meet two
conditions and is known to fail one, the outcome does not depend on the
other. For the remaining questions, the example lists which missing fields
are needed. "We cannot decide yet, because the partner's rent is unknown" is
more useful, and more honest, than a guess.

Order matters here too. It would be unsafe to conclude that no objection
exists while other rules may still produce one. eyemind therefore finishes
everything that could lead to an objection before it relies on the absence
of one. Some programs make this impossible because they are circular: the
absence of a thing would bring about that very thing. When eyemind cannot
establish that a program has a single clear meaning, it reports the problem
and does not pick an interpretation silently.

Sometimes the facts themselves cannot all be right. A door is recorded as
both locked and open, or an account has a balance below zero although that is
not allowed. A rule can state what must never happen, and it then works like a
fuse: eyemind stops, gives no answers, and names the facts that broke the
rule. An answer drawn from records that contradict each other would be worth
little.

In other cases an answer is useful even though something is still open. The
author of a Logical English document can say which things may be assumed.
eyemind then answers that an order can be shipped, *assuming that it is paid*,
and so tells the reader exactly what remains to be confirmed.

The same care applies to numbers. Computers usually represent decimal
fractions approximately, so that 0.1 plus 0.2 comes out slightly different
from 0.3. Logical English, Logic Markdown, Notation3 and SPARQL in eyemind
calculate such decimals exactly, and whole numbers are exact at any size. An
amount of money in a proof is the amount one would find on paper.

## 6. One reasoner, many languages

Rules are written by people with different backgrounds, and one notation
does not suit them all. eyemind reads several languages and translates each
into a common core called **Logic Script**. Reasoning, proofs and checking
are defined once, for that core.

**Logical English** serves people who work with regulations, policies and
contracts. A single opening sentence selects the language of the document,
so the same style of rules can be written in Dutch, French, German, Spanish,
Portuguese, Italian, Swedish, Danish and Polish as well as in English. The
explanations come back in the language of the rules.

**Prolog** serves programmers who already know the classic language of the
field. eyemind reads a subset of it without the features that change facts
or depend on side effects.

**Logic Markdown** puts a policy and its tests on the same page. It builds
on Markdown’s aim of keeping the source readable as plain text.
[John Gruber credits Aaron Swartz](https://daringfireball.net/projects/markdown/)
with helping shape Markdown’s syntax through his ideas, feedback and testing.
A link in a fact names the thing or the property at its address, as RDF does, so pages by
different authors can speak about the same thing. A link to `#name` is a
blank node of one page. Rules can calculate, count and add up the facts that match, and existential rules say that
something exists without knowing what it is. A value can be a list, such as the stops of a route.
A rule can build on its own results, as the plan for a tower of four disks builds on that for three. When it
calculates new values in doing so, it must count its rounds up to a limit, so that every page comes to an end.
A page can also name the
properties and classes of published RDF data, and reason over those facts
beside its own, for a whole graph or for each message of a stream.
With an RDF profile, such as OWL 2 RL or SHACL, it reads the entailments and
reports too. It can quote messages instead of believing them, and say which
signer may state what. A proof shows that an answer follows from the rules, and a check on
the page can show that a rule is wrong: it looks at each answer in a second way, and says
which rules both ways share. The words after a heading keep them apart: a rule concludes its heading `if` its conditions
hold, a check says that an answer is right `only if` they do, and `never if` names what cannot be, and stops the page.

In the
[travel discount example](https://eyereasoner.github.io/eyemind/examples/deck/discount-md),
the facts list passengers, their ages and whether they hold a valid ticket.
The heading `discount(?person) if` appears twice. One list of conditions
covers passengers under 18, the other those aged 65 or over. Both lists
require a valid ticket.

Alice is 16 and David is 15. Only Alice has a valid ticket. A reviewer
checks the box beside `discount(Alice)` and leaves the box beside
`discount(David)` empty. Those marks test the policy. If someone replaces
`true` with `?ticket` in the younger passengers' rule, any ticket status
will do. David qualifies and the second test fails. The proof must account for the complete list
of answers and establish that every box agrees with it. An empty box
expresses absence from the result for these data.

**Datalog** lets a reader work with tables. A rule can extend a route
one stop at a time until every reachable stop is known. A second rule
can then ask which stops have no onward connection. The proof covers
all the rows requested, including any that were given at the start.

The **languages of the Web of data** serve organizations that publish and
combine information. The next section is devoted to them.

The translation is open to inspection: anyone can ask eyemind to show the
Logic Script that a document became.

eyemind itself is written in JavaScript, with no dependencies on other
packages. It runs as a command, as a library inside other applications, and
in an ordinary web browser. The
[playground](https://eyereasoner.github.io/eyemind/playground/) does its
reasoning on the visitor's own computer, with nothing to install.

## 7. Reasoning on the Web of data

### Facts with global names

The Web connects documents. Its inventor, Tim Berners-Lee, also wanted it to
connect facts, and in 2001 he and his colleagues described this vision as
the Semantic Web. Its foundation is RDF, a standard of the World Wide Web
Consortium (W3C) [9]. In RDF every fact is a short sentence with a subject,
a property and an object, such as "Ada is a member of the library". The
things in the sentence are named by Web addresses. Two organizations that
use the same address for Ada are talking about the same Ada, so their data
can be joined without first redesigning their databases.

RDF is an abstract model and can be written down in several ways. Some
formats are pleasant for people to read (Turtle, TriG). Others are simple
for machines to process line by line (N-Triples, N-Quads), fit in with
common Web and office technology (JSON-LD, YAML-LD, RDF/XML), or are compact
for transmission (CBOR-LD, Jelly). eyemind reads and writes all of these.
An organization can keep the format it has, and a file in one format can be
converted to another. Facts can also be grouped into named collections, so
that a rule can take into account which source said what.

Around RDF the W3C community has developed languages for stating rules, asking
questions, describing vocabularies and checking data. They usually need
separate tools. In eyemind they share one reasoner and one kind of proof.

### Rules about statements: Notation3

Notation3, often called N3, extends the readable Turtle format with rules
[10]. This complete document states a fact and a rule:

```text
@prefix : <https://example.org/> .

:ada :memberOf :library .
{ ?person :memberOf :library } => { ?person :mayBorrow :books } .
```

The braces enclose patterns, the words with question marks stand for anyone
or anything, and the arrow means "implies". eyemind concludes that Ada may
borrow books, and can prove it. N3 can also talk *about* statements without
endorsing them. "The report claims that the bridge is safe" is then a fact
about the report, and it does not make the bridge safe. This distinction is
essential when information from many sources is combined.

### Choices nobody has made yet

Can a mechanic sign an inspection order before she knows the colour of
the car? A Volkswagen Beetle is green or blue. In Logic Markdown, Notation3,
Logical English and Logic Script a rule can conclude just that. The Logic Markdown heading
`### green(?car) or blue(?car) if` says that at least one of the two holds and
not which. If green requires inspection and blue does too, the question `certain inspect(?car)` has the
answer yes. We can sign the order and leave the colour blank. In Logical
English the rule reads `a car is green or the car is blue`, and the question
`it is certain that which car needs an inspection`. In a
[fleet of 64 cars](https://eyereasoner.github.io/eyemind/examples/deck/beetle-independent-md)
eyemind repeats the argument for each car. It never has to assemble
a possible colour scheme for the whole fleet.

Now let the decision depend on the finish as well. The car is matte or
glossy, and three of the four combinations require inspection. The
[first program](https://eyereasoner.github.io/eyemind/playground/#example=beetle-limit-md)
reports that the question is open, and it describes a car that needs no inspection.
That car is blue and glossy. The
[second program](https://eyereasoner.github.io/eyemind/playground/#example=beetle-covered-md)
adds a rule for that combination, and the inspection becomes certain.

**Both answers pass the checker.** The first proof holds a case that
satisfies every rule. The second shows that no case without an
inspection is left. A rule can also state with `never` that something is false.
That is more than failing to find it, and the difference decides what may be
concluded from it. [Section 9.1 of the book](https://eyereasoner.github.io/eyemind/BOOK#91-either-way)
describes the method and its limits.

### Questions: SPARQL

SPARQL is to RDF what SQL is to databases [11]. A query describes a pattern,
such as "people who know Rust, with their manager if one is recorded, but
not those on leave", and the answer is a table. With eyemind that table can
come with a checked proof. A figure in a report can then be traced back to the
records behind it, and the absence of a row can be examined as well as its
presence. eyemind also carries out SPARQL updates, which change a dataset.
Those have no proof, because they alter data and draw no conclusions.

### From questions to rules: SPARQL RL

A query answers a question once. Often one would like to keep the result and
reason on from there. That is the purpose of SPARQL RL, a rule language
drafted by the W3C group that also looks after SHACL [12]. Anyone who writes
SPARQL can write such rules, because their conditions look just like the
pattern of a query:

```text
PREFIX : <https://example.org/>

RULE { ?person :memberOf ?network }
WHERE { ?person :memberOf ?library . ?library :partOf ?network }

RULE { ?person :mayBorrow ?item }
WHERE {
  ?person :memberOf ?place . ?item :heldBy ?place .
  NOT { ?person :hasOverdue ?loan }
}
```

What follows `WHERE` is looked up, and what follows `RULE` is added. The
first rule says that a member of a library is also a member of the network
the library belongs to. The second lets members borrow what is held there,
unless they have a loan that is overdue. Suppose Ada is a member of the town
library, the library is part of a city network, and the network holds a film.
Nobody has recorded that Ada may borrow the film, and no single rule says so,
but the two rules together lead to it.

The first rule can also use its own conclusions. If the city network is part
of a national one, Ada is a member there too, however many levels there are.
eyemind applies the rules until nothing new appears, as in Section 2.

The word `NOT` needs the care described in Section 5. Before eyemind decides
that Ada has no overdue loans, it completes everything that could show that
she has one. Totals are treated likewise: a rule can count the copies of a
book in all branches, but only once the list is complete.

The result is ordinary RDF, which can be published, queried or checked like
any other data, and each new fact comes with a proof if one is asked for. An
organization without a rule engine can still use its rules: eyemind can
rewrite each of them as a standard SPARQL query, to be run by any SPARQL
system in turn until nothing new appears.

### Shared vocabularies: OWL, SKOS and QUDT

Data often comes with a vocabulary that says more than the data itself. If
the vocabulary states that every researcher is an employee, then a list of
researchers is also a list of employees, although no record says so. eyemind
can draw such conclusions for three families of vocabulary.

- **OWL 2 RL** describes classes and properties and how they relate. It can
  also expose contradictions, for example when one individual belongs to two
  classes that are declared to have no members in common.
- **SKOS** describes thesauri and classification schemes, as used in
  libraries and statistics. Someone who searches for "active travel" can
  also find what was filed under the narrower term "cycling".
- **QUDT** describes quantities and units, so that 36 kilometres per hour and
  10 metres per second are recognized as the same speed. A unit without a
  usable conversion is reported and never guessed.

These conclusions are drawn only when the user asks for them. Loading a
vocabulary does not by itself change the outcome.

### Quality: SHACL

SHACL describes what good data looks like [13]. Every person has exactly one
name; an end date does not precede a start date. eyemind compares data with
such descriptions, called shapes, and writes a standard report that names
each record with a problem and the requirement it violates. Vocabulary
reasoning can run first. In that way a requirement for employees is also
applied to somebody who was only listed as a researcher.

### Working together, and keeping to the standards

Because everything meets in one core, the languages can be combined. A
SPARQL query can be asked of the conclusions of an OWL vocabulary. Logical
English rules can read RDF data, by linking a sentence such as "a loan is due
on a date" to a property on the Web. Someone who has never seen RDF can then
write and review rules about data published in it.

Support for a standard is only useful if it means the same as everybody
else's. For these languages the public test collections decide what is
correct, as Section 9 explains. In the recorded run for this release,
eyemind passed every applicable case for RDF, SPARQL queries and updates,
SPARQL RL, SHACL and Notation3. SPARQL 1.2, SPARQL RL and SHACL 1.2
are still being developed at the W3C, so details may change.

## 8. Where checkable reasoning helps

### Regulations and public services

A Dutch example assesses invented files for a disability
parking space and a European disability card. One person's file is
sufficient for the first and incomplete for the second, because one score
has not been recorded. The explanation, in Dutch, names the missing score.
The applicant learns what to supply, and the administration can see that
the file was not rejected.

### Data sharing and permissions

Organizations that share data attach conditions: for research only, not for
marketing, credit the source. The Open Digital Rights Language, a W3C
standard, expresses such policies [14]. eyemind can evaluate requests against
them and reports whether each one is allowed, prohibited, not covered by any
policy, or undetermined. The last category is worth having. A request that
still lacks evidence of a required duty has not been refused, and the report
says what it is waiting for.

### Streams of measurements

Sensors and services send a continuous flow of messages. eyemind can apply
rules to each message as it arrives, so an alarm raised by one reading does
not leak into the next. It can also replay a complete log afterwards, with a
proof, when somebody wants to know why an alarm went off, or why it did not.

### Science and engineering

A formula is a rule as well: it says what follows from a few measured
numbers. One example works out the stress in a beam under a load and compares
it with a limit. Another weighs the possible causes of a printer fault, given
two symptoms, and answers with chances instead of a verdict. The proof shows
every step of the calculation. Whether the formula suits this particular beam
remains a question for an engineer.

### A partner for artificial intelligence

Language models are good at reading documents, and they are weak at showing
that a conclusion follows. Reasoners have the opposite profile: they follow
rules exactly, but somebody has to supply the rules. The two can be combined.
A model proposes facts and rules drawn from a document. People review them.
eyemind derives the answers, and the checker verifies the proof. The model,
or eyemind itself, then explains the checked result in plain words, and for
a missing answer it names the condition that failed.
Researchers have argued for joining learning and reasoning in this spirit
under the name *neurosymbolic AI* [15].

The human review cannot be skipped. If a model misreads the regulation and
proposes a wrong rule, eyemind will faithfully prove a wrong answer. The
gain is that the review becomes possible. A page of readable rules can be
compared with a page of law, whereas the inner workings of a model cannot.
eyemind supplies the reasoning, the checking and the explanation. Connecting
it to a particular model is left to the application.

### Proving something without telling everything

Sometimes a proof reveals too much. A city may need to know that Ana's
income is below a threshold, but it does not need to know her income.
eyemind includes a way to handle such cases. An issuer, such as a social
service, digitally signs facts about Ana, for a limited period. Ana's own
program shows that she qualifies and adds a mathematical proof that the
hidden amount is below the limit. She signs the result with her own key, for
this city and this request only, so a copy is of no use to anybody else. The
city checks the signatures, the rule and the comparison without ever seeing
the number, and the issuer can withdraw what it signed.

How is that possible? Think of the signed amount as a note in a sealed
envelope. Nobody can look inside, and Ana cannot swap the note without
breaking the seal. These envelopes have a remarkable property: it is possible
to calculate with them unopened. The city can turn the envelope with Ana's
income into one that holds the difference between her income and the limit.
Ana then only has to show that this difference is not negative, and she can do
so without opening the envelope.

A rule can also calculate with hidden numbers. A housing agency may ask that a
tenant's wage, less the repayments on loans, is at least three times the
rent. The employer signs one amount and a credit register the other, and the
agency learns only that the condition holds. To keep two agencies from
recognizing the same tenant, the tenant can ask for a batch of credentials
without a name, and show each of them once.

The underlying technique, the *zero-knowledge proof*, dates from the 1980s,
and the roles of issuer, holder and verifier match those of the W3C standard
for verifiable credentials [16].

This part of eyemind is for demonstration only. An independent expert has
not audited the cryptography, and it should not be used with real personal
data. An issuer that compares notes with a verifier can still recognize the
credentials it signed. A published [threat model](https://eyereasoner.github.io/eyemind/LS-SPEC#2410-threat-model)
states what is protected and what is not.

## 9. Why believe the checker?

Who checks the checker? No single answer is enough, so eyemind relies on
several.

The first is **specification before software**. Published documents say what
the languages mean and what a valid proof is. The project's own conformance
tests are written from those documents and never copied from eyemind's
output. When the software and the specification disagree, the specification
decides which one is wrong.

The second is **tests written by others**. For Web standards, the W3C and
other communities publish large collections of test cases. The recorded test
run for this release covers more than 18,000 cases, including the project's
own. All passed.
The [test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md)
is public.

The third is **attempted forgery**. The tests take valid proofs, alter them,
and require the checker to reject the result. A checker that has only ever
seen honest proofs has not been tested.

The fourth is **openness**. The source code, examples, saved proofs and
tests are available under the permissive MIT licence. The conformance tests
can be run in a browser.

Openness includes how the software is made. Its author uses AI coding tools
for much of the reading, writing and testing. The answer to the risks of that
is the same as for automated reasoning in general: let the tool propose, and
rely on independent checks.

None of this amounts to a mathematical guarantee that the checker has no
errors. The checker is itself a program, and it has not been formally
verified. What the approach offers is a smaller and better-defined thing to
trust, open to scrutiny and to replacement by an independent implementation.

## 10. What a proof does not say

**A proof does not make the facts true.** If the file says that Farid settled
in 1975 and he did not, the conclusion rests on a falsehood. The proof
does show exactly which facts were used, which tells an investigator where
to look.

**A proof does not make the rules right.** It shows that the answers follow
from the rules as written. Whether those rules say what the law says is a
matter for human judgment. Readable rules, expected answers for known cases,
and a report of rules that affect no conclusion all help with that judgment.
They do not replace it.

**Not everything should be a rule.** Laws deliberately use words such as
"reasonable" and "good faith". A program can record that an authorized
person judged a delay to be reasonable, and reason onward from there. It
should not pretend to make that judgment. Recognizing a tumour in
an image also calls for other methods.

**Not everything will finish quickly.** Some questions need more work than
is practical, and some rules describe searches without an end. eyemind has
limits on the effort it spends. When it reaches one it stops with an error,
so that a partial answer is never mistaken for a complete one. Large
problems can take longer than in software built for one purpose, and their
proofs can become very large documents.

**Not every result comes with a proof.** As Section 4 explained, eyemind
declines to certify what the format cannot establish. Operations that change
data, as opposed to drawing conclusions from it, have no proof either.

## 11. Conclusion

We are used to judging an automated answer by the reputation of the system
that gave it. But a reputation says little about the case at hand. The
alternative is to ask each answer for its evidence.

eyemind shows that this is workable for a broad class of questions: those in
which facts and rules can be written down. Its rules can be read by the
people responsible for them. Its answers come with reasons in the language
of those rules. Its proofs can be stored, exchanged and checked by a program
that does not trust the one that produced them. It leaves to people what
belongs to people: deciding whether the facts are true, whether the rules are
right, and what ought to be done.

The quickest way to form an opinion is to try it. The [Socrates
example](https://eyereasoner.github.io/eyemind/playground/#example=socrates)
opens in a browser, and so does the [citizenship
example](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-en-le).
Change a fact, run it again, and see which conclusions survive. Readers who
want to go further will find an illustrated introduction in [*The Art of
eyemind*](https://eyereasoner.github.io/eyemind/BOOK), the exact definitions
in the [Logic Script
specification](https://eyereasoner.github.io/eyemind/LS-SPEC), and the
source code [on GitHub](https://github.com/eyereasoner/eyemind).

## References

1. A. Colmerauer and P. Roussel. [*The Birth of Prolog*](https://prolog.academy/DOCS/the%20birth%20of%20prolog%20-%20Colmerauer%20-%20nov%201992.pdf). 1992.
2. R. Kowalski. [*Predicate Logic as Programming Language*](https://www.doc.ic.ac.uk/~rak/papers/IFIP74.pdf). 1974.
3. R. Kowalski. [*Algorithm = Logic + Control*](https://www.doc.ic.ac.uk/~rak/papers/algorithm%20%3D%20logic%20%2B%20control.pdf). 1979.
4. M. Sergot, F. Sadri, R. Kowalski, F. Kriwaczek, P. Hammond and T. Cory. [*The British Nationality Act as a Logic Program*](https://www.doc.ic.ac.uk/~rak/papers/British%20Nationality%20Act.pdf). 1986.
5. R. Kowalski. [*Logical English*](https://www.doc.ic.ac.uk/~rak/papers/LPOP.pdf). 2020.
6. N. G. de Bruijn. [*The AUTOMATH Mathematics Checking Project*](https://pure.tue.nl/ws/portalfiles/portal/4304253/696505.pdf). 1974.
7. G. Necula and P. Lee. [*Safe Kernel Extensions Without Run-Time Checking*](https://www.usenix.org/conference/osdi-96/safe-kernel-extensions-without-run-time-checking). 1996.
8. K. Clark. [*Negation as Failure*](https://www.krichardson.me/files/naf.pdf). 1978.
9. W3C. [*RDF 1.1 Concepts and Abstract Syntax*](https://www.w3.org/TR/rdf11-concepts/). 2014.
10. W3C Notation3 Community Group. [*Notation3 Language*](https://w3c-cg.github.io/N3/spec/). 2023.
11. W3C. [*SPARQL 1.1 Overview*](https://www.w3.org/TR/sparql11-overview/). 2013.
12. W3C. [*SPARQL 1.2 RL*](https://www.w3.org/TR/sparql12-rl/). Working Draft.
13. W3C. [*Shapes Constraint Language (SHACL)*](https://www.w3.org/TR/shacl/). 2017.
14. W3C. [*ODRL Information Model 2.2*](https://www.w3.org/TR/odrl-model/). 2018.
15. A. d'Avila Garcez and L. Lamb. [*Neurosymbolic AI: The 3rd Wave*](https://arxiv.org/abs/2012.05876). 2020.
16. W3C. [*Verifiable Credentials Data Model v2.0*](https://www.w3.org/TR/vc-data-model-2.0/). 2025.
