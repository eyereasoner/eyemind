## Answers

### rate(?release, ?rate)

- rate(canary42, 0.015)

### fast(?release)

- fast(canary42)

### rollback(?release, ?reason)

- rollback(canary42, too many errors)

## Check results

- [x] rollback(?release, ?reason): holds for 1 answer, shares only requests and errors
- [x] rate(?release, ?rate): holds for 1 answer, shares only requests and errors
