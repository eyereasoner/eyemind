<!-- A register confirms that one field is absent, and leaves two others open. Shows `not` for what nobody filled in, and
     two outcomes that hold whatever the rent turns out to be. -->

# What can we say without the rent?

The open file has no decision, and the register **confirms** that. Its rent is another matter: **nobody knows it yet**.

## Facts

- file(open)
- file(complete)

- field(rent)
- field("partner rent")
- field("partner code")
- field(decision)

- filled(open, "partner code", A)
- absent(open, decision)

- filled(complete, rent, 650)
- filled(complete, "partner rent", 650)
- filled(complete, "partner code", A)
- absent(complete, decision)

- limit(500)

What each outcome needs to know.

- needs("rent is high", rent)
- needs("rent plus 100", rent)
- needs("both rents are equal", rent)
- needs("both rents are equal", "partner rent")
- needs("high and true", rent)
- needs("high or false", rent)

## Rules

### has(?file, ?field) if

- filled(?file, ?field, ?value)

### status(?file, ?field, known) if

- has(?file, ?field)

### status(?file, ?field, absent) if

- absent(?file, ?field)

### status(?file, ?field, unknown) if

- file(?file)
- field(?field)
- not has(?file, ?field)
- not absent(?file, ?field)

### result(?file, "rent is high", true) if

- filled(?file, rent, ?rent)
- limit(?limit)
- ?rent > ?limit

### result(?file, "rent is high", false) if

- filled(?file, rent, ?rent)
- limit(?limit)
- ?rent <= ?limit

### result(?file, "rent plus 100", ?amount) if

- filled(?file, rent, ?rent)
- ?amount = ?rent + 100

### result(?file, "both rents are equal", true) if

- filled(?file, rent, ?rent)
- filled(?file, "partner rent", ?rent)

### result(?file, "both rents are equal", false) if

- filled(?file, rent, ?one)
- filled(?file, "partner rent", ?other)
- ?one != ?other

With `and true` or `or false` the rent decides.

### result(?file, "high and true", ?truth) if

- result(?file, "rent is high", ?truth)

### result(?file, "high or false", ?truth) if

- result(?file, "rent is high", ?truth)

With `and false` or `or true` the rent does not matter.

### result(?file, "high and false", false) if

- file(?file)

### result(?file, "high or true", true) if

- file(?file)

### lacks(?file, ?outcome, ?field) if

- needs(?outcome, ?field)
- status(?file, ?field, unknown)

## Questions

- status(open, ?field, ?status)
- result(?file, ?outcome, ?value)
- lacks(?file, ?outcome, ?field)

## Checks

An outcome with a result lacks nothing.

### result(?file, ?outcome, ?value) only if

- file(?file)
- count(lacks(?file, ?outcome, ?field)) = 0
- count(result(?file, ?outcome, ?any)) = 1

### lacks(?file, ?outcome, ?field) only if

- needs(?outcome, ?field)
- count(filled(?file, ?field, ?value)) = 0

Each field has one status.

### status(?file, ?field, ?status) only if

- field(?field)
- count(status(?file, ?field, ?any)) = 1

## Expectations

- [x] status(open, decision, absent)
- [x] status(open, rent, unknown)
- [x] status(open, "partner code", known)
- [x] result(open, "high and false", false)
- [x] result(open, "high or true", true)
- [ ] result(open, "rent is high", false)
- [x] result(complete, "rent is high", true)
- [x] result(complete, "rent plus 100", 750)
- [x] result(complete, "both rents are equal", true)
- [x] result(complete, "high and true", true)
- [x] result(complete, "high or false", true)
- [x] lacks(open, "both rents are equal", "partner rent")
