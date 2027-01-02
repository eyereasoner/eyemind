# Scoped audit in Logic Markdown

*Look for consent in the same record, and not in another one.*

[scoped-audit-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/scoped-audit-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/scoped-audit-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/scoped-audit-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/scoped-audit-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=scoped-audit-md)

## The question

An auditor has three separate records. The *approved* record says that Alice is an editor who gave consent. The *incomplete* record says that Bob is
an editor, and nothing else. An old *archive* has a consent of Bob. Within each record, which editors gave consent, and which need review?

## Intuitive answer

Alice gave consent in the approved record, and Bob needs review in the incomplete one. Treat the records as closed folders. Open one, look for an editor, and
look for consent *in that same folder*. What the archive says does not count for another folder.

## Historical background

The word *audit* comes from the Latin *audire*, to hear. In medieval Britain
the accounts were read aloud to the auditor, who checked that nobody had
been careless or dishonest. An auditor judges one set of books at a time,
and so does this program. A consent recorded in one file says nothing about
another, and what is missing is missing from that file.
[Audit](https://en.wikipedia.org/wiki/Audit) · [Reiter, *On Closed World Data Bases*](https://www.cs.ubc.ca/tr/1977/tr-77-16)

## What we tell eyemind

Each fact begins with the record it stands in. The rule `review` has the same variable `?record` in both lines, and so it stays in one folder.

```markdown
<!-- Two records are audited apart. Shows a value that says in which record something stands, and `not` within that one
     record only. -->

# Who still has to give consent?

An auditor opens one folder at a time. What another folder says **does not count**.

## Facts

- says(approved, Alice, role, editor)
- says(approved, Alice, consent, yes)
- says(incomplete, Bob, role, editor)

Bob gave consent once, but that is in another folder.

- says(archive, Bob, consent, yes)

## Rules

### consented(?record, ?person) if

- says(?record, ?person, consent, yes)

### review(?record, ?person) if

- says(?record, ?person, role, editor)
- not consented(?record, ?person)

## Questions

- consented(?record, ?person)
- review(?record, ?person)

## Checks

Nobody is on both lists of one record.

### review(?record, ?person) only if

- says(?record, ?person, role, editor)
- count(says(?record, ?person, consent, yes)) = 0

## Expectations

- [x] consented(approved, Alice)
- [x] review(incomplete, Bob)
- [ ] review(approved, Alice)
```

## What eyemind concludes

```text
### consented(?record, ?person)

- consented(approved, Alice)
- consented(archive, Bob)

### review(?record, ?person)

- review(incomplete, Bob)
```

Alice is fine in the approved record. Bob needs a review in the incomplete one, in spite of the consent in the archive.

## What the proof establishes

The verdict is **checked**. The checker confirms that the incomplete record has no consent of Bob.

## Try it

```sh
node bin/eyemind.js examples/scoped-audit-md.md
node bin/eyemind.js --prove-and-check --to md examples/scoped-audit-md.md
```

Add `- says(incomplete, Bob, consent, yes)` and remove the expectations. Now the consent is in the right folder, and nobody needs a review.
