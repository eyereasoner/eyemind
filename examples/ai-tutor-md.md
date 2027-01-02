<!-- Three papers praise a tutor with AI, and all numbers in them are right. Shows a sum per group, rates as fractions of whole numbers, and a
     reversal: Simpson's paradox, after E. H. Simpson (1951). All students are invented. -->

# Should we buy the tutor?

74 percent passed with the tutor, and 36 with the workbook. **Before you vote**, look at the groups.

## Facts

- cites("the review", "first paper")
- cites("the review", "second paper")
- cites("the review", "third paper")

- about("first paper", "class 2026")
- about("second paper", "class 2026")
- about("third paper", "class 2026")

Class, method, where the students started, how many passed, and how many there were.

- result("class 2026", tutor, ahead, 72, 90)
- result("class 2026", workbook, ahead, 9, 10)
- result("class 2026", tutor, behind, 2, 10)
- result("class 2026", workbook, behind, 27, 90)

What if both methods had the same mix of students?

- result("equal mix", tutor, ahead, 40, 50)
- result("equal mix", workbook, ahead, 45, 50)
- result("equal mix", tutor, behind, 10, 50)
- result("equal mix", workbook, behind, 15, 50)

- claims("the review", tutor)

## Rules

### total(?class, ?method, ?passed, ?students) if

- result(?class, ?method, ?group, ?some, ?size)
- ?passed = sum(?any for result(?class, ?method, ?start, ?any, ?all))
- ?students = sum(?all for result(?class, ?method, ?start, ?any, ?all))

Compare two fractions by multiplying crosswise.

### leads(?class, ?method, ?group) if

- result(?class, ?method, ?group, ?passed, ?students)
- result(?class, ?other, ?group, ?fewer, ?size)
- ?passed * ?size > ?fewer * ?students

### leads(?class, ?method, everybody) if

- total(?class, ?method, ?passed, ?students)
- total(?class, ?other, ?fewer, ?size)
- ?passed * ?size > ?fewer * ?students

### reversal(?class, ?method, ?other) if

- leads(?class, ?method, everybody)
- leads(?class, ?other, ahead)
- leads(?class, ?other, behind)
- ?method != ?other

### draws(?review, ?class) if

- cites(?review, ?paper)
- about(?paper, ?class)

### sources(?review, ?papers, ?classes) if

- claims(?review, ?method)
- ?papers = count(cites(?review, ?paper))
- ?classes = count(draws(?review, ?class))

### overlooks(?review, ?class) if

- claims(?review, ?method)
- cites(?review, ?paper)
- about(?paper, ?class)
- reversal(?class, ?method, ?other)

## Questions

- sources(?review, ?papers, ?classes)
- total("class 2026", ?method, ?passed, ?students)
- leads(?class, ?method, ?group)
- overlooks(?review, ?class)

## Checks

### leads(?class, ?method, ?group) only if

- count(leads(?class, ?any, ?group)) = 1

### total(?class, ?method, ?passed, ?students) only if

- ?students = 100
- ?passed < ?students

### overlooks(?review, ?class) only if

- leads(?class, tutor, everybody)
- count(leads(?class, workbook, ?group)) = 2

## Expectations

- [x] total("class 2026", tutor, 74, 100)
- [x] total("class 2026", workbook, 36, 100)
- [x] leads("class 2026", tutor, everybody)
- [x] leads("class 2026", workbook, ahead)
- [x] leads("class 2026", workbook, behind)
- [x] leads("equal mix", workbook, everybody)
- [x] sources("the review", 3, 1)
- [x] overlooks("the review", "class 2026")
- [ ] reversal("equal mix", workbook, workbook)
