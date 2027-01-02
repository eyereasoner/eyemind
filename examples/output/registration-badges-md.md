## Answers

### badge(?visitor, ?badge)

- badge(Alice, (badge, Alice))
- badge(Bob, (badge, Bob))

### badge(Alice, blue)

No.

### badge(?visitor, (badge, Bob))

- badge(Bob, (badge, Bob))

### ready(?day, ?badge)

- ready(Monday, (badge, Alice))
- ready(Tuesday, (badge, Bob))

### spare(?visitor, ?badge)

- spare(a walk-in, *badge 1*)

## Check results

- [x] badge(?visitor, ?badge): holds for 2 answers, shares the rules of badge
- [x] spare(?visitor, ?badge): holds for 1 answer, shares only seen
