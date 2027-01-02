# Two ways to show a condition in Logic Markdown

*One shows a birthday and an income, and the other only two notes from a verifier.*

[partial-conditions-proof-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-md)

## The question

A fictional discount pass requires that you are older than 65 on 1 July 2026
and earned less than € 20,000 in 2025. Can you show that while keeping your
privacy?

## Intuitive answer

Yes. There are two ways to show something: lay the data on the table, or bring a confirmation from somebody who has seen them. Ada shows a date of birth and an income. Bo shows
only two notes that say "older than 65" and "less than 20000". Both qualify, and we know nothing more about Bo. Of course the notes must be for Bo and for these conditions. Cleo's
note is not for Cleo, so it does not count.

## Historical background

In 1982 Andrew Yao asked how two millionaires, Alice and Bob, can find out
which of them is richer without telling each other what they own. The puzzle
opened a field of research into computing with numbers that stay secret.
Bo's question has the same form. Is a hidden income below a limit, and a
hidden birth date before a certain day?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C on predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## What we tell eyemind

Each condition has two rules, one for data and one for a note. The rule for the pass does not ask which of the two it was.

```markdown
<!-- A made-up discount pass has two conditions. Shows two kinds of evidence for the same condition, where a note counts only for its own
     person and application. See https://www.w3.org/TR/vc-imp-guide/#predicate-proofs -->

# Who gets the discount pass?

You must be older than 65 and earn less than 20,000 euros. You can show **your data**, or **a note** from somebody who saw them.

## Facts

Whoever was born on this day or before is older than 65 on July 1, 2026.

- day(2026-07-01)
- before(1960-07-01)
- limit(2025, 20000)

Ada shows the data.

- applies(Ada, "application 1")
- born("application 1", 1959-04-04)
- earned("application 1", 2025, 18000)

Bo shows two notes of the verifier, and no data.

- applies(Bo, "application 2")
- note(Bo, "application 2", "older than 65", 2026-07-01)
- note(Bo, "application 2", "less than 20000", 2025)

Cleo borrows a note that is for Bo.

- applies(Cleo, "application 3")
- note(Bo, "application 3", "older than 65", 2026-07-01)
- earned("application 3", 2025, 15000)

## Rules

### shows(?who, age, "birth date") if

- applies(?who, ?application)
- born(?application, ?birthday)
- before(?last)
- ?birthday <= ?last

### shows(?who, age, note) if

- applies(?who, ?application)
- day(?day)
- note(?who, ?application, "older than 65", ?day)

### shows(?who, income, "income data") if

- applies(?who, ?application)
- earned(?application, ?year, ?euros)
- limit(?year, ?limit)
- ?euros < ?limit

### shows(?who, income, note) if

- applies(?who, ?application)
- limit(?year, ?limit)
- note(?who, ?application, "less than 20000", ?year)

### pass(?who) if

- shows(?who, age, ?how)
- shows(?who, income, ?way)

## Questions

- shows(?who, ?condition, ?how)
- pass(?who)

## Checks

### pass(?who) only if

- applies(?who, ?application)
- count(shows(?who, ?condition, ?how)) = 2

A note counts only for the person it names.

### shows(?who, ?condition, note) only if

- note(?who, ?application, ?what, ?when)
- applies(?who, ?application)

## Expectations

- [x] pass(Ada)
- [x] pass(Bo)
- [ ] pass(Cleo)
- [x] shows(Ada, age, "birth date")
- [x] shows(Bo, age, note)
- [x] shows(Cleo, income, "income data")
```

## What eyemind concludes

```text
### shows(?who, ?condition, ?how)

- shows(Ada, age, birth date)
- shows(Ada, income, income data)
- shows(Bo, age, note)
- shows(Bo, income, note)
- shows(Cleo, income, income data)

### pass(?who)

- pass(Ada)
- pass(Bo)
```

Ada and Bo get the pass. Cleo does not, because the note about the age names Bo.

## What the proof establishes

The verdict is **checked**. Here a note is a fact that the page believes. Whether the verifier really wrote it must be checked elsewhere, for example with a signature.

## Try it

```sh
node bin/eyemind.js examples/partial-conditions-proof-md.md
node bin/eyemind.js --prove-and-check --to md examples/partial-conditions-proof-md.md
```

Change Bo's income note to the year 2024 and remove the expectations. It is a real note, but for another year, and Bo gets no pass.
