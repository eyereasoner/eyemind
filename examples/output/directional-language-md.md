## Answers

### display(?sign, ?text, ?language, ?direction)

- display(welcome, Welcome, en, ltr)
- display(welcome, مرحبا, ar, rtl)

### align(?text, ?side)

- align(Welcome, left)
- align(مرحبا, right)

### mixed(?sign)

- mixed(welcome)

## Check results

- [x] align(?text, ?side): holds for 2 answers, shares the rules of align and display
- [x] mixed(?sign): holds for 1 answer, shares only label
