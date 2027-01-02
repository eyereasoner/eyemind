# Proof in Logic Markdown

## Answers

### borrowed(?member, ?title)

- borrowed([Ada], Dune)
- borrowed([Grace], Solaris)
- borrowed([Ada], Good Omens)

### overdue(?loan, ?title)

- overdue([loan 1], Dune)
- overdue([loan 3], Good Omens)

## Check results

### overdue(?loan, ?title)

- [x] overdue([loan 1], Dune)
- [x] overdue([loan 3], Good Omens)

### borrowed(?member, ?title)

- [x] borrowed([Ada], Dune)
- [x] borrowed([Grace], Solaris)
- [x] borrowed([Ada], Good Omens)

## Steps

### question 1([Ada], Dune)

Clause 16, line 37:

?member = [Ada], ?title = Dune

- borrowed([Ada], Dune)

### borrowed([Ada], Dune)

Clause 14, line 21:

?loan = [loan 1], ?member = [Ada], ?book = <https://example.org/books/dune>, ?title = Dune

- borrower([loan 1], [Ada])
- loan([loan 1], <https://example.org/books/dune>)
- title(<https://example.org/books/dune>, Dune)

### question 1([Grace], Solaris)

Clause 16, line 37:

?member = [Grace], ?title = Solaris

- borrowed([Grace], Solaris)

### borrowed([Grace], Solaris)

Clause 14, line 21:

?loan = [loan 2], ?member = [Grace], ?book = <https://example.org/books/solaris>, ?title = Solaris

- borrower([loan 2], [Grace])
- loan([loan 2], <https://example.org/books/solaris>)
- title(<https://example.org/books/solaris>, Solaris)

### question 1([Ada], Good Omens)

Clause 16, line 37:

?member = [Ada], ?title = Good Omens

- borrowed([Ada], Good Omens)

### borrowed([Ada], Good Omens)

Clause 14, line 21:

?loan = [loan 3], ?member = [Ada], ?book = <https://example.org/books/good-omens>, ?title = Good Omens

- borrower([loan 3], [Ada])
- loan([loan 3], <https://example.org/books/good-omens>)
- title(<https://example.org/books/good-omens>, Good Omens)

### question 2([loan 1], Dune)

Clause 18, line 38:

?loan = [loan 1], ?title = Dune

- overdue([loan 1], Dune)

### overdue([loan 1], Dune)

Clause 15, line 27:

?loan = [loan 1], ?book = <https://example.org/books/dune>, ?title = Dune, ?day = 2026-11-20, ?today = 2026-11-28

- loan([loan 1], <https://example.org/books/dune>)
- title(<https://example.org/books/dune>, Dune)
- due([loan 1], 2026-11-20)
- today(2026-11-28)
- ?day must be a number or a date
- ?today must be a number or a date
- 2026-11-20 \< 2026-11-28

### question 2([loan 3], Good Omens)

Clause 18, line 38:

?loan = [loan 3], ?title = Good Omens

- overdue([loan 3], Good Omens)

### overdue([loan 3], Good Omens)

Clause 15, line 27:

?loan = [loan 3], ?book = <https://example.org/books/good-omens>, ?title = Good Omens, ?day = 2026-11-27, ?today = 2026-11-28

- loan([loan 3], <https://example.org/books/good-omens>)
- title(<https://example.org/books/good-omens>, Good Omens)
- due([loan 3], 2026-11-27)
- today(2026-11-28)
- ?day must be a number or a date
- ?today must be a number or a date
- 2026-11-27 \< 2026-11-28

### check 1 holds([loan 1], Dune)

Clause 20, line 44:

?loan = [loan 1], ?title = Dune, ?day = 2026-11-20, ?member = [Ada]

- overdue([loan 1], Dune)
- due([loan 1], 2026-11-20)
- borrower([loan 1], [Ada])
- borrowed([Ada], Dune)
- ?day must be a number or a date
- 2026-11-28 - 2026-11-20 \> 0

### check 1 holds([loan 3], Good Omens)

Clause 20, line 44:

?loan = [loan 3], ?title = Good Omens, ?day = 2026-11-27, ?member = [Ada]

- overdue([loan 3], Good Omens)
- due([loan 3], 2026-11-27)
- borrower([loan 3], [Ada])
- borrowed([Ada], Good Omens)
- ?day must be a number or a date
- 2026-11-28 - 2026-11-27 \> 0

### check 2 holds([Ada], Dune)

Clause 24, line 53:

?member = [Ada], ?title = Dune, ?m = ?A, ?t = ?B, `List0` = \[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\], `Total0` = 3, ?loan = ?C, ?book = ?D, `List1` = \[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\]

- borrowed([Ada], Dune)
- every \[?A, ?B\] for borrowed(?A, ?B): \[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\]
- 3 = count(\[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\])
- every \[?C, ?D\] for loan(?C, ?D): \[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\]
- 3 = count(\[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\])

### check 2 holds([Grace], Solaris)

Clause 24, line 53:

?member = [Grace], ?title = Solaris, ?m = ?A, ?t = ?B, `List0` = \[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\], `Total0` = 3, ?loan = ?C, ?book = ?D, `List1` = \[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\]

- borrowed([Grace], Solaris)
- every \[?A, ?B\] for borrowed(?A, ?B): \[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\]
- 3 = count(\[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\])
- every \[?C, ?D\] for loan(?C, ?D): \[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\]
- 3 = count(\[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\])

### check 2 holds([Ada], Good Omens)

Clause 24, line 53:

?member = [Ada], ?title = Good Omens, ?m = ?A, ?t = ?B, `List0` = \[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\], `Total0` = 3, ?loan = ?C, ?book = ?D, `List1` = \[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\]

- borrowed([Ada], Good Omens)
- every \[?A, ?B\] for borrowed(?A, ?B): \[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\]
- 3 = count(\[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\])
- every \[?C, ?D\] for loan(?C, ?D): \[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\]
- 3 = count(\[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\])

## Derived facts

### question 1(?E, ?F)

- question 1([Ada], Dune)
- question 1([Grace], Solaris)
- question 1([Ada], Good Omens)

### borrowed(?E, ?F)

- borrowed([Ada], Dune)
- borrowed([Grace], Solaris)
- borrowed([Ada], Good Omens)

### question 2(?E, ?F)

- question 2([loan 1], Dune)
- question 2([loan 3], Good Omens)

### overdue(?E, ?F)

- overdue([loan 1], Dune)
- overdue([loan 3], Good Omens)

### check 1 holds(?E, ?F)

- check 1 holds([loan 1], Dune)
- check 1 holds([loan 3], Good Omens)

### check 1 fails(?E, ?F)

No answers.

### check 2 holds(?E, ?F)

- check 2 holds([Ada], Dune)
- check 2 holds([Grace], Solaris)
- check 2 holds([Ada], Good Omens)

### check 2 fails(?E, ?F)

No answers.

## Calls

### question 1(?A, ?B)

- question 1([Ada], Dune)
- question 1([Grace], Solaris)
- question 1([Ada], Good Omens)

### borrowed(?C, ?D)

- borrowed([Ada], Dune)
- borrowed([Grace], Solaris)
- borrowed([Ada], Good Omens)

### question 2(?E, ?F)

- question 2([loan 1], Dune)
- question 2([loan 3], Good Omens)

### overdue(?G, ?H)

- overdue([loan 1], Dune)
- overdue([loan 3], Good Omens)

### md:ordered(2026-11-20)

Yes.

### md:number(2026-11-20)

No.

### md:ordered(2026-11-28)

Yes.

### md:number(2026-11-28)

No.

### md:compare(lt, 2026-11-20, 2026-11-28)

Yes.

### md:order(2026-11-20, 2026-11-28, ?I)

- md:order(2026-11-20, 2026-11-28, "\<")

### md:srl\_compare(20261120, 20261128, ?J)

- md:srl\_compare(20261120, 20261128, "\<")

### md:ordered(2026-12-04)

Yes.

### md:number(2026-12-04)

No.

### md:compare(lt, 2026-12-04, 2026-11-28)

No.

### md:order(2026-12-04, 2026-11-28, ?K)

- md:order(2026-12-04, 2026-11-28, "\>")

### md:srl\_compare(20261204, 20261128, ?L)

- md:srl\_compare(20261204, 20261128, "\>")

### md:ordered(2026-11-27)

Yes.

### md:number(2026-11-27)

No.

### md:compare(lt, 2026-11-27, 2026-11-28)

Yes.

### md:order(2026-11-27, 2026-11-28, ?M)

- md:order(2026-11-27, 2026-11-28, "\<")

### md:srl\_compare(20261127, 20261128, ?N)

- md:srl\_compare(20261127, 20261128, "\<")

### check 1 holds(?O, ?P)

- check 1 holds([loan 1], Dune)
- check 1 holds([loan 3], Good Omens)

### borrowed([Ada], Dune)

Yes.

### md:compare(gt, `sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, 0)

Yes.

### md:eval(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, ?Q)

- md:eval(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 20))`, 8)

### md:eval\_args(\[2026-11-28, 2026-11-20\], ?R)

- md:eval\_args(\[2026-11-28, 2026-11-20\], \[2026-11-28, 2026-11-20\])

### md:apply(sub, \[2026-11-28, 2026-11-20\], ?S)

- md:apply(sub, \[2026-11-28, 2026-11-20\], 8)

### md:calculate(sub, \[2026-11-28, 2026-11-20\], ?T)

No answers.

### md:dated(sub, 2026-11-28, 2026-11-20, ?U)

- md:dated(sub, 2026-11-28, 2026-11-20, 8)

### md:day\_number(2026-11-28, ?V)

- md:day\_number(2026-11-28, 20785)

### md:day\_number(2026-11-20, ?W)

- md:day\_number(2026-11-20, 20777)

### md:day\_step(sub, 2026-11-28, 2026-11-20)

Yes.

### md:order(8, 0, ?X)

- md:order(8, 0, "\>")

### md:srl\_compare(8, 0, ?Y)

- md:srl\_compare(8, 0, "\>")

### borrowed([Ada], Good Omens)

Yes.

### md:compare(gt, `sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 27))`, 0)

Yes.

### md:eval(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 27))`, ?Z)

- md:eval(`sub(struct('$date', 2026, 11, 28), struct('$date', 2026, 11, 27))`, 1)

### md:eval\_args(\[2026-11-28, 2026-11-27\], ?A1)

- md:eval\_args(\[2026-11-28, 2026-11-27\], \[2026-11-28, 2026-11-27\])

### md:apply(sub, \[2026-11-28, 2026-11-27\], ?B1)

- md:apply(sub, \[2026-11-28, 2026-11-27\], 1)

### md:calculate(sub, \[2026-11-28, 2026-11-27\], ?C1)

No answers.

### md:dated(sub, 2026-11-28, 2026-11-27, ?D1)

- md:dated(sub, 2026-11-28, 2026-11-27, 1)

### md:day\_number(2026-11-27, ?E1)

- md:day\_number(2026-11-27, 20784)

### md:day\_step(sub, 2026-11-28, 2026-11-27)

Yes.

### md:order(1, 0, ?F1)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?G1)

- md:srl\_compare(1, 0, "\>")

### check 1 fails(?H1, ?I1)

No answers.

### check 1 holds([loan 1], Dune)

Yes.

### check 1 holds([loan 3], Good Omens)

Yes.

### check 2 holds(?J1, ?K1)

- check 2 holds([Ada], Dune)
- check 2 holds([Grace], Solaris)
- check 2 holds([Ada], Good Omens)

### md:count(\[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\], ?L1)

- md:count(\[\[[Ada], Dune\], \[[Ada], Good Omens\], \[[Grace], Solaris\]\], 3)

### md:count(\[\[[loan 1], <https://example.org/books/dune>\], \[[loan 2], <https://example.org/books/solaris>\], \[[loan 3], <https://example.org/books/good-omens>\]\], 3)

Yes.

### check 2 fails(?M1, ?N1)

No answers.

### check 2 holds([Ada], Dune)

Yes.

### check 2 holds([Grace], Solaris)

Yes.

### check 2 holds([Ada], Good Omens)

Yes.

### borrowed([Grace], Solaris)

Yes.

### overdue([loan 1], Dune)

Yes.

### overdue([loan 3], Good Omens)

Yes.

### overdue([loan 2], Solaris)

No.

[Ada]: https://example.org/members/ada
[Grace]: https://example.org/members/grace
[loan 1]: https://example.org/loans/1
[loan 3]: https://example.org/loans/3
[loan 2]: https://example.org/loans/2
