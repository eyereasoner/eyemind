# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### ask(?question, ?answer)

- ask((does, [usedBy], turn around every link of, [uses]), the same pairs)
- ask((give examples of, [Dataset]), a list of things)
- ask((give examples of, [Replication]), a list of things)
- ask((give examples of, [Study]), a list of things)
- ask((what makes, [Replication], different from, [Study]), a definition)
- ask((which, [Study], is linked by, [uses], to which, [Dataset]), a list of pairs)

## Check results

- [x] class(?class): holds for 3 answers, shares only class
- [x] ask(?question, ?answer): holds for 6 answers, shares the rules of ask

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.

[usedBy]: https://example.org/research-catalog#usedBy
[uses]: https://example.org/research-catalog#uses
[Dataset]: https://example.org/research-catalog#Dataset
[Replication]: https://example.org/research-catalog#Replication
[Study]: https://example.org/research-catalog#Study
