# Proof in Logic Markdown

## Answers

### has(?program, ?point, ?sign)

- has(countdown, start, negative)
- has(countdown, start, zero)
- has(countdown, start, positive)
- has(guarded, start, negative)
- has(guarded, start, zero)
- has(guarded, start, positive)
- has(countdown, left, positive)
- has(countdown, right, zero)
- has(countdown, right, positive)
- has(guarded, left, positive)
- has(guarded, right, zero)
- has(guarded, right, positive)
- has(countdown, loop, positive)
- has(countdown, loop, zero)
- has(guarded, test, positive)
- has(guarded, test, zero)
- has(countdown, body, zero)
- has(countdown, body, positive)
- has(countdown, divide, zero)
- has(guarded, divide, positive)
- has(guarded, stop, zero)

### warning(?program)

- warning(countdown)

### safe(?program)

- safe(guarded)

## Check results

### has(?program, divide, ?sign)

- [x] has(countdown, divide, zero)
- [x] has(guarded, divide, positive)

## Steps

### question 1(countdown, start, negative)

Clause 38, line 86:

?program = countdown, ?point = start, ?sign = negative

- has(countdown, start, negative)

### has(countdown, start, negative)

Clause 34, line 63:

?program = countdown, ?to = left, ?when = if negative, ?what = negate, ?sign = negative

- step(countdown, start, left, if negative, negate)
- sign(negative)

### question 1(countdown, start, zero)

Clause 38, line 86:

?program = countdown, ?point = start, ?sign = zero

- has(countdown, start, zero)

### has(countdown, start, zero)

Clause 34, line 63:

?program = countdown, ?to = left, ?when = if negative, ?what = negate, ?sign = zero

- step(countdown, start, left, if negative, negate)
- sign(zero)

### question 1(countdown, start, positive)

Clause 38, line 86:

?program = countdown, ?point = start, ?sign = positive

- has(countdown, start, positive)

### has(countdown, start, positive)

Clause 34, line 63:

?program = countdown, ?to = left, ?when = if negative, ?what = negate, ?sign = positive

- step(countdown, start, left, if negative, negate)
- sign(positive)

### question 1(guarded, start, negative)

Clause 38, line 86:

?program = guarded, ?point = start, ?sign = negative

- has(guarded, start, negative)

### has(guarded, start, negative)

Clause 34, line 63:

?program = guarded, ?to = left, ?when = if negative, ?what = negate, ?sign = negative

- step(guarded, start, left, if negative, negate)
- sign(negative)

### question 1(guarded, start, zero)

Clause 38, line 86:

?program = guarded, ?point = start, ?sign = zero

- has(guarded, start, zero)

### has(guarded, start, zero)

Clause 34, line 63:

?program = guarded, ?to = left, ?when = if negative, ?what = negate, ?sign = zero

- step(guarded, start, left, if negative, negate)
- sign(zero)

### question 1(guarded, start, positive)

Clause 38, line 86:

?program = guarded, ?point = start, ?sign = positive

- has(guarded, start, positive)

### has(guarded, start, positive)

Clause 34, line 63:

?program = guarded, ?to = left, ?when = if negative, ?what = negate, ?sign = positive

- step(guarded, start, left, if negative, negate)
- sign(positive)

### question 1(countdown, left, positive)

Clause 38, line 86:

?program = countdown, ?point = left, ?sign = positive

- has(countdown, left, positive)

### has(countdown, left, positive)

Clause 35, line 68:

?program = countdown, ?from = start, ?sign = negative, ?to = left, ?when = if negative, ?what = negate, ?new = positive

- has(countdown, start, negative)
- step(countdown, start, left, if negative, negate)
- passes(if negative, negative)
- makes(negate, negative, positive)

### makes(negate, negative, positive)

Clause 26, line 44.

### question 1(countdown, right, zero)

Clause 38, line 86:

?program = countdown, ?point = right, ?sign = zero

- has(countdown, right, zero)

### has(countdown, right, zero)

Clause 35, line 68:

?program = countdown, ?from = start, ?sign = zero, ?to = right, ?when = if not negative, ?what = keep, ?new = zero

- has(countdown, start, zero)
- step(countdown, start, right, if not negative, keep)
- passes(if not negative, zero)
- makes(keep, zero, zero)

### makes(keep, zero, zero)

Clause 33, line 57:

?sign = zero

- sign(zero)

### question 1(countdown, right, positive)

Clause 38, line 86:

?program = countdown, ?point = right, ?sign = positive

- has(countdown, right, positive)

### has(countdown, right, positive)

Clause 35, line 68:

?program = countdown, ?from = start, ?sign = positive, ?to = right, ?when = if not negative, ?what = keep, ?new = positive

- has(countdown, start, positive)
- step(countdown, start, right, if not negative, keep)
- passes(if not negative, positive)
- makes(keep, positive, positive)

### makes(keep, positive, positive)

Clause 33, line 57:

?sign = positive

- sign(positive)

### question 1(guarded, left, positive)

Clause 38, line 86:

?program = guarded, ?point = left, ?sign = positive

- has(guarded, left, positive)

### has(guarded, left, positive)

Clause 35, line 68:

?program = guarded, ?from = start, ?sign = negative, ?to = left, ?when = if negative, ?what = negate, ?new = positive

- has(guarded, start, negative)
- step(guarded, start, left, if negative, negate)
- passes(if negative, negative)
- makes(negate, negative, positive)

### question 1(guarded, right, zero)

Clause 38, line 86:

?program = guarded, ?point = right, ?sign = zero

- has(guarded, right, zero)

### has(guarded, right, zero)

Clause 35, line 68:

?program = guarded, ?from = start, ?sign = zero, ?to = right, ?when = if not negative, ?what = keep, ?new = zero

- has(guarded, start, zero)
- step(guarded, start, right, if not negative, keep)
- passes(if not negative, zero)
- makes(keep, zero, zero)

### question 1(guarded, right, positive)

Clause 38, line 86:

?program = guarded, ?point = right, ?sign = positive

- has(guarded, right, positive)

### has(guarded, right, positive)

Clause 35, line 68:

?program = guarded, ?from = start, ?sign = positive, ?to = right, ?when = if not negative, ?what = keep, ?new = positive

- has(guarded, start, positive)
- step(guarded, start, right, if not negative, keep)
- passes(if not negative, positive)
- makes(keep, positive, positive)

### question 1(countdown, loop, positive)

Clause 38, line 86:

?program = countdown, ?point = loop, ?sign = positive

- has(countdown, loop, positive)

### has(countdown, loop, positive)

Clause 35, line 68:

?program = countdown, ?from = left, ?sign = positive, ?to = loop, ?when = always, ?what = keep, ?new = positive

- has(countdown, left, positive)
- step(countdown, left, loop, always, keep)
- passes(always, positive)
- makes(keep, positive, positive)

### question 1(countdown, loop, zero)

Clause 38, line 86:

?program = countdown, ?point = loop, ?sign = zero

- has(countdown, loop, zero)

### has(countdown, loop, zero)

Clause 35, line 68:

?program = countdown, ?from = right, ?sign = zero, ?to = loop, ?when = always, ?what = keep, ?new = zero

- has(countdown, right, zero)
- step(countdown, right, loop, always, keep)
- passes(always, zero)
- makes(keep, zero, zero)

### question 1(guarded, test, positive)

Clause 38, line 86:

?program = guarded, ?point = test, ?sign = positive

- has(guarded, test, positive)

### has(guarded, test, positive)

Clause 35, line 68:

?program = guarded, ?from = left, ?sign = positive, ?to = test, ?when = always, ?what = keep, ?new = positive

- has(guarded, left, positive)
- step(guarded, left, test, always, keep)
- passes(always, positive)
- makes(keep, positive, positive)

### question 1(guarded, test, zero)

Clause 38, line 86:

?program = guarded, ?point = test, ?sign = zero

- has(guarded, test, zero)

### has(guarded, test, zero)

Clause 35, line 68:

?program = guarded, ?from = right, ?sign = zero, ?to = test, ?when = always, ?what = keep, ?new = zero

- has(guarded, right, zero)
- step(guarded, right, test, always, keep)
- passes(always, zero)
- makes(keep, zero, zero)

### question 1(countdown, body, zero)

Clause 38, line 86:

?program = countdown, ?point = body, ?sign = zero

- has(countdown, body, zero)

### has(countdown, body, zero)

Clause 35, line 68:

?program = countdown, ?from = loop, ?sign = positive, ?to = body, ?when = if positive, ?what = decrease, ?new = zero

- has(countdown, loop, positive)
- step(countdown, loop, body, if positive, decrease)
- passes(if positive, positive)
- makes(decrease, positive, zero)

### makes(decrease, positive, zero)

Clause 31, line 52.

### question 1(countdown, body, positive)

Clause 38, line 86:

?program = countdown, ?point = body, ?sign = positive

- has(countdown, body, positive)

### has(countdown, body, positive)

Clause 35, line 68:

?program = countdown, ?from = loop, ?sign = positive, ?to = body, ?when = if positive, ?what = decrease, ?new = positive

- has(countdown, loop, positive)
- step(countdown, loop, body, if positive, decrease)
- passes(if positive, positive)
- makes(decrease, positive, positive)

### makes(decrease, positive, positive)

Clause 32, line 53.

### question 1(countdown, divide, zero)

Clause 38, line 86:

?program = countdown, ?point = divide, ?sign = zero

- has(countdown, divide, zero)

### has(countdown, divide, zero)

Clause 35, line 68:

?program = countdown, ?from = loop, ?sign = zero, ?to = divide, ?when = if not positive, ?what = keep, ?new = zero

- has(countdown, loop, zero)
- step(countdown, loop, divide, if not positive, keep)
- passes(if not positive, zero)
- makes(keep, zero, zero)

### question 1(guarded, divide, positive)

Clause 38, line 86:

?program = guarded, ?point = divide, ?sign = positive

- has(guarded, divide, positive)

### has(guarded, divide, positive)

Clause 35, line 68:

?program = guarded, ?from = test, ?sign = positive, ?to = divide, ?when = if positive, ?what = keep, ?new = positive

- has(guarded, test, positive)
- step(guarded, test, divide, if positive, keep)
- passes(if positive, positive)
- makes(keep, positive, positive)

### question 1(guarded, stop, zero)

Clause 38, line 86:

?program = guarded, ?point = stop, ?sign = zero

- has(guarded, stop, zero)

### has(guarded, stop, zero)

Clause 35, line 68:

?program = guarded, ?from = test, ?sign = zero, ?to = stop, ?when = if not positive, ?what = keep, ?new = zero

- has(guarded, test, zero)
- step(guarded, test, stop, if not positive, keep)
- passes(if not positive, zero)
- makes(keep, zero, zero)

### makes(keep, negative, negative)

Clause 33, line 57:

?sign = negative

- sign(negative)

### question 2(countdown)

Clause 40, line 87:

?program = countdown

- warning(countdown)

### warning(countdown)

Clause 36, line 75:

?program = countdown

- has(countdown, divide, zero)

### question 3(guarded)

Clause 42, line 88:

?program = guarded

- safe(guarded)

### safe(guarded)

Clause 37, line 79:

?program = guarded, ?sign = positive

- has(guarded, divide, positive)
- not has(guarded, divide, zero)

### check 1 holds(countdown, zero)

Clause 44, line 94:

?program = countdown, ?sign = zero, ?from = loop, ?when = if not positive

- has(countdown, divide, zero)
- step(countdown, loop, divide, if not positive, keep)
- passes(if not positive, zero)
- has(countdown, loop, zero)

### check 1 holds(guarded, positive)

Clause 44, line 94:

?program = guarded, ?sign = positive, ?from = test, ?when = if positive

- has(guarded, divide, positive)
- step(guarded, test, divide, if positive, keep)
- passes(if positive, positive)
- has(guarded, test, positive)

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(countdown, start, negative)
- question 1(countdown, start, zero)
- question 1(countdown, start, positive)
- question 1(guarded, start, negative)
- question 1(guarded, start, zero)
- question 1(guarded, start, positive)
- question 1(countdown, left, positive)
- question 1(countdown, right, zero)
- question 1(countdown, right, positive)
- question 1(guarded, left, positive)
- question 1(guarded, right, zero)
- question 1(guarded, right, positive)
- question 1(countdown, loop, positive)
- question 1(countdown, loop, zero)
- question 1(guarded, test, positive)
- question 1(guarded, test, zero)
- question 1(countdown, body, zero)
- question 1(countdown, body, positive)
- question 1(countdown, divide, zero)
- question 1(guarded, divide, positive)
- question 1(guarded, stop, zero)

### has(?A, ?B, ?C)

- has(countdown, start, negative)
- has(countdown, start, zero)
- has(countdown, start, positive)
- has(guarded, start, negative)
- has(guarded, start, zero)
- has(guarded, start, positive)
- has(countdown, left, positive)
- has(countdown, right, zero)
- has(countdown, right, positive)
- has(guarded, left, positive)
- has(guarded, right, zero)
- has(guarded, right, positive)
- has(countdown, loop, positive)
- has(countdown, loop, zero)
- has(guarded, test, positive)
- has(guarded, test, zero)
- has(countdown, body, zero)
- has(countdown, body, positive)
- has(countdown, divide, zero)
- has(guarded, divide, positive)
- has(guarded, stop, zero)

### makes(?A, ?B, ?C)

- makes(keep, negative, negative)
- makes(keep, zero, zero)
- makes(keep, positive, positive)

### question 2(?A)

- question 2(countdown)

### warning(?A)

- warning(countdown)

### question 3(?A)

- question 3(guarded)

### safe(?A)

- safe(guarded)

### check 1 holds(?A, ?B)

- check 1 holds(countdown, zero)
- check 1 holds(guarded, positive)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(countdown, start, negative)
- question 1(countdown, start, zero)
- question 1(countdown, start, positive)
- question 1(guarded, start, negative)
- question 1(guarded, start, zero)
- question 1(guarded, start, positive)
- question 1(countdown, left, positive)
- question 1(countdown, right, zero)
- question 1(countdown, right, positive)
- question 1(guarded, left, positive)
- question 1(guarded, right, zero)
- question 1(guarded, right, positive)
- question 1(countdown, loop, positive)
- question 1(countdown, loop, zero)
- question 1(guarded, test, positive)
- question 1(guarded, test, zero)
- question 1(countdown, body, zero)
- question 1(countdown, body, positive)
- question 1(countdown, divide, zero)
- question 1(guarded, divide, positive)
- question 1(guarded, stop, zero)

### has(?D, ?E, ?F)

- has(countdown, start, negative)
- has(countdown, start, zero)
- has(countdown, start, positive)
- has(guarded, start, negative)
- has(guarded, start, zero)
- has(guarded, start, positive)
- has(countdown, left, positive)
- has(countdown, right, zero)
- has(countdown, right, positive)
- has(guarded, left, positive)
- has(guarded, right, zero)
- has(guarded, right, positive)
- has(countdown, loop, positive)
- has(countdown, loop, zero)
- has(guarded, test, positive)
- has(guarded, test, zero)
- has(countdown, body, zero)
- has(countdown, body, positive)
- has(countdown, divide, zero)
- has(guarded, divide, positive)
- has(guarded, stop, zero)

### makes(negate, negative, ?G)

- makes(negate, negative, positive)

### makes(keep, zero, ?G)

- makes(keep, zero, zero)

### makes(keep, positive, ?G)

- makes(keep, positive, positive)

### makes(decrease, positive, ?G)

- makes(decrease, positive, zero)
- makes(decrease, positive, positive)

### question 2(?H)

- question 2(countdown)

### warning(?I)

- warning(countdown)

### has(?J, divide, zero)

- has(countdown, divide, zero)

### question 3(?K)

- question 3(guarded)

### safe(?L)

- safe(guarded)

### has(?M, divide, ?N)

- has(countdown, divide, zero)
- has(guarded, divide, positive)

### has(countdown, divide, zero)

Yes.

### has(guarded, divide, zero)

No.

### check 1 holds(?O, ?P)

- check 1 holds(countdown, zero)
- check 1 holds(guarded, positive)

### has(countdown, loop, zero)

Yes.

### has(guarded, test, positive)

Yes.

### check 1 fails(?Q, ?R)

No answers.

### check 1 holds(countdown, zero)

Yes.

### check 1 holds(guarded, positive)

Yes.

### warning(countdown)

Yes.

### safe(guarded)

Yes.

### safe(countdown)

No.

### has(countdown, divide, positive)

No.

### has(guarded, divide, negative)

No.

### has(countdown, loop, negative)

No.

### has(guarded, stop, zero)

Yes.
