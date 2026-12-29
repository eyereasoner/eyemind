## Answers

### granted(?person, ?department)

| person | department |
| --- | --- |
| [Alice](https://example.org/badges#alice) | [finance](https://example.org/badges#finance) |
| [Alice](https://example.org/badges#alice) | [payroll](https://example.org/badges#payroll) |

### refused(?person, ?department)

| person | department |
| --- | --- |
| [Bob](https://example.org/badges#bob) | [finance](https://example.org/badges#finance) |
| [Mallory](https://example.org/badges#mallory) | [finance](https://example.org/badges#finance) |
| [Mallory](https://example.org/badges#mallory) | [payroll](https://example.org/badges#payroll) |

### ignored(?number, ?statement)

| number | statement |
| --- | --- |
| 3 | [same as](http://www.w3.org/2002/07/owl#sameAs) |
| 4 | [clearance](https://example.org/badges#clearance) |
| 5 | [clearance](https://example.org/badges#clearance) |
| 6 | [required clearance](https://example.org/badges#requiredClearance) |
