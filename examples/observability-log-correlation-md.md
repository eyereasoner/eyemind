<!-- Log lines of several services carry the trace of the request they belong to. Shows records as lists
     of names and values, `in` to find a value, and `not` for lines without the fields. All
     names, addresses and traces are made up. -->

# Which alarms belong together?

One request passes many services, and each writes its own lines. The **trace** tells which lines belong to one request.

## Facts

- line(1, ((time, "10:00:00"), (level, warn), (event, "login failed"), (user, Alice), (ip, "203.0.113.9"), (trace, "4bf92f35")))
- line(2, ((time, "10:00:03"), (level, error), (event, "payment denied"), (user, Alice), (ip, "203.0.113.9"), (trace, "4bf92f35")))
- line(3, ((time, "10:01:12"), (level, info), (event, "login succeeded"), (user, Bob), (ip, "198.51.100.4"), (trace, "aaaaaaaa")))
- line(4, (health, check, ok))

- needed(event)
- needed(user)
- needed(ip)
- needed(trace)

## Rules

### field(?line, ?name, ?value) if

- line(?line, ?fields)
- (?name, ?value) in ?fields

### event(?line, ?event, ?user, ?ip, ?trace) if

- field(?line, event, ?event)
- field(?line, user, ?user)
- field(?line, ip, ?ip)
- field(?line, trace, ?trace)

### alarm(?user, ?ip, ?trace) if

- event(?one, "login failed", ?user, ?ip, ?trace)
- event(?other, "payment denied", ?user, ?ip, ?trace)

### known(?line) if

- event(?line, ?event, ?user, ?ip, ?trace)

### unreadable(?line) if

- line(?line, ?fields)
- not known(?line)

## Questions

- event(?line, ?event, ?user, ?ip, ?trace)
- alarm(?user, ?ip, ?trace)
- unreadable(?line)

## Checks

An alarm rests on two different lines, and no good login belongs to the same trace.

### alarm(?user, ?ip, ?trace) only if

- field(?line, trace, ?trace)
- count(field(?any, trace, ?trace)) = 2
- count(event(?other, "login succeeded", ?user, ?ip, ?trace)) = 0

### unreadable(?line) only if

- line(?line, ?fields)
- count(field(?line, trace, ?trace)) = 0

## Expectations

- [x] alarm(Alice, "203.0.113.9", "4bf92f35")
- [x] event(3, "login succeeded", Bob, "198.51.100.4", "aaaaaaaa")
- [x] unreadable(4)
