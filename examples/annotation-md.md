<!-- A list of sentences, and notes that say who stated a sentence and when. One note is incomplete and one is about a
     sentence that does not stand there. Shows how a fact is matched with a quote of itself. -->

# Which sentence has a complete note?

A sentence can stand in the text. A note can **quote** a sentence. We want both.

## Facts

The text.

- stands(Alice, name, "Alice Martin")
- stands(Alice, city, Ghent)

The notes.

- note(claim1, (Alice, name, "Alice Martin"))
- by(claim1, Carol)
- recorded(claim1, 2025-01-15)

- note(claim2, (Alice, city, Ghent))
- by(claim2, Dave)

- note(claim3, (Alice, city, Bruges))
- by(claim3, Carol)
- recorded(claim3, 2025-02-01)

## Rules

### documented(?s, ?p, ?o, ?who, ?date) if

- stands(?s, ?p, ?o)
- note(?note, (?s, ?p, ?o))
- by(?note, ?who)
- recorded(?note, ?date)

### dated(?note) if

- recorded(?note, ?date)

### undated(?note, ?who) if

- by(?note, ?who)
- not dated(?note)

## Questions

- documented(?s, ?p, ?o, ?who, ?date)
- undated(?note, ?who)

## Checks

### documented(?s, ?p, ?o, ?who, ?date) only if

- count(stands(?s, ?p, ?o)) = 1

### undated(?note, ?who) only if

- count(recorded(?note, ?date)) = 0

## Expectations

- [ ] documented(Alice, city, Ghent, Carol, 2025-01-15)
- [x] documented(Alice, name, "Alice Martin", Carol, 2025-01-15)
- [ ] documented(Alice, city, Bruges, Carol, 2025-02-01)
- [x] undated(claim2, Dave)
