<!-- Shared Beetle rules. Establish a requested consequence of two
     conditions through one intermediate result or two matching checks. -->

# Which checks can we combine?

## Rules

A single check may already imply the target.

### joint(?car, ?a, ?b, ?target)

- caseTarget(?car, ?target)
- leads(?car, ?x, ?target)
- joint(?car, ?a, ?b, ?x)

When the target needs two checks, both must follow for the same
vehicle under the very same conditions.

### joint(?car, ?a, ?b, ?target)

- caseTarget(?car, ?target)
- joint(?car, ?x, ?y, ?target)
- joint(?car, ?a, ?b, ?x)
- joint(?car, ?a, ?b, ?y)
