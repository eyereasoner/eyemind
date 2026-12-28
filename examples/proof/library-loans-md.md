# Proof in Logic Markdown

## Answers

### overdue(?loan)

| loan |
| --- |
| [the first loan](https://example.org/library#loan1) |

### reminder(?name, ?title, ?cost)

| name | title | cost |
| --- | --- | --- |
| Ann | Emma | 15.45 |

## Steps

### question 1([the first loan](https://example.org/library#loan1))

Clause 25, line 69:

| ?loan |
| --- |
| [the first loan](https://example.org/library#loan1) |

- overdue([the first loan](https://example.org/library#loan1))

### overdue([the first loan](https://example.org/library#loan1))

Clause 23, line 48:

| ?loan | ?date | ?today |
| --- | --- | --- |
| [the first loan](https://example.org/library#loan1) | 2026-11-20 | 2026-11-28 |

- loan([the first loan](https://example.org/library#loan1))
- due([the first loan](https://example.org/library#loan1), 2026-11-20)
- today(2026-11-28)
- ?today must be a number or a date
- ?date must be a number or a date
- 2026-11-28 \> 2026-11-20
- not back([the first loan](https://example.org/library#loan1))

### back([the second loan](https://example.org/library#loan2))

Clause 22, line 44:

| ?loan | ?date |
| --- | --- |
| [the second loan](https://example.org/library#loan2) | 2026-11-14 |

- returned([the second loan](https://example.org/library#loan2), 2026-11-14)

### question 2(Ann, Emma, 15.45)

Clause 27, line 70:

| ?name | ?title | ?cost |
| --- | --- | --- |
| Ann | Emma | 15.45 |

- reminder(Ann, Emma, 15.45)

### reminder(Ann, Emma, 15.45)

Clause 24, line 56:

| ?loan | ?member | ?name | ?book | ?title | ?price | ?fee | ?cost |
| --- | --- | --- | --- | --- | --- | --- | --- |
| [the first loan](https://example.org/library#loan1) | <https://example.org/library#ann> | Ann | <https://example.org/library#emma> | Emma | 12.95 | 2.5 | 15.45 |

- overdue([the first loan](https://example.org/library#loan1))
- borrower([the first loan](https://example.org/library#loan1), <https://example.org/library#ann>)
- name(<https://example.org/library#ann>, Ann)
- book([the first loan](https://example.org/library#loan1), <https://example.org/library#emma>)
- title(<https://example.org/library#emma>, Emma)
- price(<https://example.org/library#emma>, 12.95)
- fee(2.5)
- ?price must be a number
- ?fee must be a number
- 15.45 = 12.95 + 2.5

## Derived facts

### question 1(?A)

| ?A |
| --- |
| [the first loan](https://example.org/library#loan1) |

### overdue(?A)

| ?A |
| --- |
| [the first loan](https://example.org/library#loan1) |

### back(?A)

| ?A |
| --- |
| [the second loan](https://example.org/library#loan2) |

### question 2(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| Ann | Emma | 15.45 |

### reminder(?A, ?B, ?C)

| ?A | ?B | ?C |
| --- | --- | --- |
| Ann | Emma | 15.45 |

## Calls

### question 1(?A)

| ?A |
| --- |
| [the first loan](https://example.org/library#loan1) |

### overdue(?B)

| ?B |
| --- |
| [the first loan](https://example.org/library#loan1) |

### md:ordered(2026-11-28)

Yes.

### md:number(2026-11-28)

No.

### md:ordered(2026-11-20)

Yes.

### md:number(2026-11-20)

No.

### md:compare(gt, 2026-11-28, 2026-11-20)

Yes.

### md:order(2026-11-28, 2026-11-20, ?C)

| ?C |
| --- |
| "\>" |

### md:srl\_compare(20261128, 20261120, ?D)

| ?D |
| --- |
| "\>" |

### back([the first loan](https://example.org/library#loan1))

No.

### md:ordered(2026-11-15)

Yes.

### md:number(2026-11-15)

No.

### md:compare(gt, 2026-11-28, 2026-11-15)

Yes.

### md:order(2026-11-28, 2026-11-15, ?E)

| ?E |
| --- |
| "\>" |

### md:srl\_compare(20261128, 20261115, ?F)

| ?F |
| --- |
| "\>" |

### back([the second loan](https://example.org/library#loan2))

Yes.

### md:ordered(2026-12-05)

Yes.

### md:number(2026-12-05)

No.

### md:compare(gt, 2026-11-28, 2026-12-05)

No.

### md:order(2026-11-28, 2026-12-05, ?G)

| ?G |
| --- |
| "\<" |

### md:srl\_compare(20261128, 20261205, ?H)

| ?H |
| --- |
| "\<" |

### question 2(?I, ?J, ?K)

| ?I | ?J | ?K |
| --- | --- | --- |
| Ann | Emma | 15.45 |

### reminder(?L, ?M, ?N)

| ?L | ?M | ?N |
| --- | --- | --- |
| Ann | Emma | 15.45 |

### md:number(12.95)

Yes.

### md:number(2.5)

Yes.

### md:is(?O, md:native(`add(decimal(1295, 2), decimal(25, 1))`, \[12.95, 2.5\]))

| ?O |
| --- |
| 15.45 |

### md:eval(md:native(`add(decimal(1295, 2), decimal(25, 1))`, \[12.95, 2.5\]), ?P)

| ?P |
| --- |
| 15.45 |

### md:all\_native(\[12.95, 2.5\])

No.

### md:eval(`add(decimal(1295, 2), decimal(25, 1))`, ?Q)

| ?Q |
| --- |
| 15.45 |

### md:eval\_args(\[12.95, 2.5\], ?R)

| ?R |
| --- |
| \[12.95, 2.5\] |

### md:apply(add, \[12.95, 2.5\], ?S)

| ?S |
| --- |
| 15.45 |

### md:calculate(add, \[12.95, 2.5\], ?T)

| ?T |
| --- |
| 15.45 |

### md:shortest(1545, 2, ?U)

| ?U |
| --- |
| 15.45 |

### overdue([the first loan](https://example.org/library#loan1))

Yes.

### overdue([the second loan](https://example.org/library#loan2))

No.

### overdue([the third loan](https://example.org/library#loan3))

No.
