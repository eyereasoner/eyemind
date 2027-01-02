<!-- A new version of a service first gets a small part of the requests, like a canary in a mine.
     Shows a rate, limits, and two tests that are decided apart. Nothing is deployed. -->

# Do we keep the new version?

It served 5000 requests, and 75 went wrong. Most answers came within 180 milliseconds.

## Facts

- requests(canary42, 5000)
- errors(canary42, 75)
- latency(canary42, 180)

- budget(0.01)
- slowest(200)

## Rules

### rate(?release, ?rate) if

- errors(?release, ?errors)
- requests(?release, ?requests)
- ?rate = ?errors / ?requests

### fast(?release) if

- latency(?release, ?milliseconds)
- slowest(?limit)
- ?milliseconds < ?limit

### rollback(?release, "too many errors") if

- rate(?release, ?rate)
- budget(?limit)
- ?rate > ?limit

### rollback(?release, "too slow") if

- requests(?release, ?requests)
- not fast(?release)

## Questions

- rate(?release, ?rate)
- fast(?release)
- rollback(?release, ?reason)

## Checks

Count instead of divide: how many errors does the budget allow?

### rollback(?release, ?reason) only if

- requests(?release, ?requests)
- errors(?release, ?errors)
- ?errors > ?requests / 100

### rate(?release, ?rate) only if

- requests(?release, ?requests)
- errors(?release, ?errors)
- ?requests * ?rate = ?errors

## Expectations

- [x] rate(canary42, 0.015)
- [x] fast(canary42)
- [x] rollback(canary42, "too many errors")
- [ ] rollback(canary42, "too slow")
