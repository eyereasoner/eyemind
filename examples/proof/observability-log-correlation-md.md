# Proof in Logic Markdown

## Answers

### event(?line, ?event, ?user, ?ip, ?trace)

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)
- event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### alarm(?user, ?ip, ?trace)

- alarm(Alice, "203.0.113.9", 4bf92f35)

### unreadable(?line)

- unreadable(4)

## Check results

### alarm(?user, ?ip, ?trace)

- [x] alarm(Alice, "203.0.113.9", 4bf92f35)

### unreadable(?line)

- [x] unreadable(4)

## Steps

### question 1(1, login failed, Alice, "203.0.113.9", 4bf92f35)

Clause 14, line 51:

?line = 1, ?event = login failed, ?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)

### event(1, login failed, Alice, "203.0.113.9", 4bf92f35)

Clause 10, line 28:

?line = 1, ?event = login failed, ?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35

- field(1, event, login failed)
- field(1, user, Alice)
- field(1, ip, "203.0.113.9")
- field(1, trace, 4bf92f35)

### field(1, event, login failed)

Clause 9, line 23:

?line = 1, ?fields = \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = event, ?value = login failed

- line(1, \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[event, login failed\] in \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(1, user, Alice)

Clause 9, line 23:

?line = 1, ?fields = \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = user, ?value = Alice

- line(1, \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[user, Alice\] in \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(1, ip, "203.0.113.9")

Clause 9, line 23:

?line = 1, ?fields = \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = ip, ?value = "203.0.113.9"

- line(1, \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[ip, "203.0.113.9"\] in \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(1, trace, 4bf92f35)

Clause 9, line 23:

?line = 1, ?fields = \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = trace, ?value = 4bf92f35

- line(1, \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[trace, 4bf92f35\] in \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### question 1(2, payment denied, Alice, "203.0.113.9", 4bf92f35)

Clause 14, line 51:

?line = 2, ?event = payment denied, ?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35

- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)

### event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)

Clause 10, line 28:

?line = 2, ?event = payment denied, ?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35

- field(2, event, payment denied)
- field(2, user, Alice)
- field(2, ip, "203.0.113.9")
- field(2, trace, 4bf92f35)

### field(2, event, payment denied)

Clause 9, line 23:

?line = 2, ?fields = \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = event, ?value = payment denied

- line(2, \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[event, payment denied\] in \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(2, user, Alice)

Clause 9, line 23:

?line = 2, ?fields = \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = user, ?value = Alice

- line(2, \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[user, Alice\] in \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(2, ip, "203.0.113.9")

Clause 9, line 23:

?line = 2, ?fields = \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = ip, ?value = "203.0.113.9"

- line(2, \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[ip, "203.0.113.9"\] in \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(2, trace, 4bf92f35)

Clause 9, line 23:

?line = 2, ?fields = \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = trace, ?value = 4bf92f35

- line(2, \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[trace, 4bf92f35\] in \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### question 1(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

Clause 14, line 51:

?line = 3, ?event = login succeeded, ?user = Bob, ?ip = "198.51.100.4", ?trace = aaaaaaaa

- event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

Clause 10, line 28:

?line = 3, ?event = login succeeded, ?user = Bob, ?ip = "198.51.100.4", ?trace = aaaaaaaa

- field(3, event, login succeeded)
- field(3, user, Bob)
- field(3, ip, "198.51.100.4")
- field(3, trace, aaaaaaaa)

### field(3, event, login succeeded)

Clause 9, line 23:

?line = 3, ?fields = \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\], ?name = event, ?value = login succeeded

- line(3, \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- \[event, login succeeded\] in \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\]

### field(3, user, Bob)

Clause 9, line 23:

?line = 3, ?fields = \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\], ?name = user, ?value = Bob

- line(3, \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- \[user, Bob\] in \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\]

### field(3, ip, "198.51.100.4")

Clause 9, line 23:

?line = 3, ?fields = \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\], ?name = ip, ?value = "198.51.100.4"

- line(3, \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- \[ip, "198.51.100.4"\] in \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\]

### field(3, trace, aaaaaaaa)

Clause 9, line 23:

?line = 3, ?fields = \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\], ?name = trace, ?value = aaaaaaaa

- line(3, \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- \[trace, aaaaaaaa\] in \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\]

### field(1, time, 10:00:00)

Clause 9, line 23:

?line = 1, ?fields = \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = time, ?value = 10:00:00

- line(1, \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[time, 10:00:00\] in \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(1, level, warn)

Clause 9, line 23:

?line = 1, ?fields = \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = level, ?value = warn

- line(1, \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[level, warn\] in \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(2, time, 10:00:03)

Clause 9, line 23:

?line = 2, ?fields = \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = time, ?value = 10:00:03

- line(2, \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[time, 10:00:03\] in \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(2, level, error)

Clause 9, line 23:

?line = 2, ?fields = \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\], ?name = level, ?value = error

- line(2, \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- \[level, error\] in \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\]

### field(3, time, 10:01:12)

Clause 9, line 23:

?line = 3, ?fields = \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\], ?name = time, ?value = 10:01:12

- line(3, \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- \[time, 10:01:12\] in \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\]

### field(3, level, info)

Clause 9, line 23:

?line = 3, ?fields = \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\], ?name = level, ?value = info

- line(3, \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- \[level, info\] in \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\]

### question 2(Alice, "203.0.113.9", 4bf92f35)

Clause 16, line 52:

?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35

- alarm(Alice, "203.0.113.9", 4bf92f35)

### alarm(Alice, "203.0.113.9", 4bf92f35)

Clause 11, line 35:

?one = 1, ?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35, ?other = 2

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)

### question 3(4)

Clause 18, line 53:

?line = 4

- unreadable(4)

### unreadable(4)

Clause 13, line 44:

?line = 4, ?fields = \[health, check, ok\]

- line(4, \[health, check, ok\])
- not known(4)

### known(1)

Clause 12, line 40:

?line = 1, ?event = login failed, ?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)

### known(2)

Clause 12, line 40:

?line = 2, ?event = payment denied, ?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35

- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)

### known(3)

Clause 12, line 40:

?line = 3, ?event = login succeeded, ?user = Bob, ?ip = "198.51.100.4", ?trace = aaaaaaaa

- event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### check 1 holds(Alice, "203.0.113.9", 4bf92f35)

Clause 20, line 59:

?user = Alice, ?ip = "203.0.113.9", ?trace = 4bf92f35, ?line = 1, ?any = ?A, `List0` = \[1, 2\], `Total0` = 2, ?other = ?B, `List1` = "\[\]", `Total1` = 0

- alarm(Alice, "203.0.113.9", 4bf92f35)
- field(1, trace, 4bf92f35)
- every ?A for field(?A, trace, 4bf92f35): \[1, 2\]
- 2 = count(\[1, 2\])
- 2 = 2
- every ?B for event(?B, login succeeded, Alice, "203.0.113.9", 4bf92f35): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(4)

Clause 24, line 65:

?line = 4, ?fields = \[health, check, ok\], ?trace = ?C, `List0` = "\[\]", `Total0` = 0

- unreadable(4)
- line(4, \[health, check, ok\])
- every ?C for field(4, trace, ?C): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?D, ?E, ?F, ?G, ?H)

- question 1(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- question 1(2, payment denied, Alice, "203.0.113.9", 4bf92f35)
- question 1(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### event(?D, ?E, ?F, ?G, ?H)

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)
- event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### field(?D, ?E, ?F)

- field(1, time, 10:00:00)
- field(1, level, warn)
- field(1, event, login failed)
- field(1, user, Alice)
- field(1, ip, "203.0.113.9")
- field(1, trace, 4bf92f35)
- field(2, time, 10:00:03)
- field(2, level, error)
- field(2, event, payment denied)
- field(2, user, Alice)
- field(2, ip, "203.0.113.9")
- field(2, trace, 4bf92f35)
- field(3, time, 10:01:12)
- field(3, level, info)
- field(3, event, login succeeded)
- field(3, user, Bob)
- field(3, ip, "198.51.100.4")
- field(3, trace, aaaaaaaa)

### question 2(?D, ?E, ?F)

- question 2(Alice, "203.0.113.9", 4bf92f35)

### alarm(?D, ?E, ?F)

- alarm(Alice, "203.0.113.9", 4bf92f35)

### question 3(?D)

- question 3(4)

### unreadable(?D)

- unreadable(4)

### known(?D)

- known(1)
- known(2)
- known(3)

### check 1 holds(?D, ?E, ?F)

- check 1 holds(Alice, "203.0.113.9", 4bf92f35)

### check 1 fails(?D, ?E, ?F)

No answers.

### check 2 holds(?D)

- check 2 holds(4)

### check 2 fails(?D)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D, ?E)

- question 1(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- question 1(2, payment denied, Alice, "203.0.113.9", 4bf92f35)
- question 1(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### event(?F, ?G, ?H, ?I, ?J)

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)
- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)
- event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

### field(?K, event, ?L)

- field(1, event, login failed)
- field(2, event, payment denied)
- field(3, event, login succeeded)

### field(1, user, ?M)

- field(1, user, Alice)

### field(1, ip, ?N)

- field(1, ip, "203.0.113.9")

### field(1, trace, ?O)

- field(1, trace, 4bf92f35)

### field(2, user, ?M)

- field(2, user, Alice)

### field(2, ip, ?N)

- field(2, ip, "203.0.113.9")

### field(2, trace, ?O)

- field(2, trace, 4bf92f35)

### field(3, user, ?M)

- field(3, user, Bob)

### field(3, ip, ?N)

- field(3, ip, "198.51.100.4")

### field(3, trace, ?O)

- field(3, trace, aaaaaaaa)

### md:in(\[?P, ?Q\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:in(\[time, 10:00:00\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[level, warn\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[event, login failed\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[user, Alice\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[ip, "203.0.113.9"\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[trace, 4bf92f35\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:list(\[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

Yes.

### md:member(\[?R, ?S\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[time, 10:00:00\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[level, warn\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[event, login failed\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[user, Alice\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[ip, "203.0.113.9"\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[time, 10:00:00\], \[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:member(\[?T, ?U\], \[\[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[level, warn\], \[\[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[event, login failed\], \[\[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[user, Alice\], \[\[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[ip, "203.0.113.9"\], \[\[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[level, warn\], \[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:member(\[?V, ?W\], \[\[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[event, login failed\], \[\[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[user, Alice\], \[\[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[ip, "203.0.113.9"\], \[\[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[event, login failed\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:member(\[?X, ?Y\], \[\[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[user, Alice\], \[\[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[ip, "203.0.113.9"\], \[\[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:member(\[?Z, ?A1\], \[\[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[ip, "203.0.113.9"\], \[\[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:member(\[?B1, ?C1\], \[\[trace, 4bf92f35\]\])

- md:member(\[trace, 4bf92f35\], \[\[trace, 4bf92f35\]\])

### md:member(\[?D1, ?E1\], "\[\]")

No answers.

### md:in(\[?P, ?Q\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:in(\[time, 10:00:03\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[level, error\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[event, payment denied\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[user, Alice\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[ip, "203.0.113.9"\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:in(\[trace, 4bf92f35\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:list(\[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

Yes.

### md:member(\[?F1, ?G1\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[time, 10:00:03\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[level, error\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[event, payment denied\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[user, Alice\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[ip, "203.0.113.9"\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[time, 10:00:03\], \[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:member(\[?H1, ?I1\], \[\[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[level, error\], \[\[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[event, payment denied\], \[\[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[user, Alice\], \[\[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[ip, "203.0.113.9"\], \[\[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[level, error\], \[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:member(\[?J1, ?K1\], \[\[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

- md:member(\[event, payment denied\], \[\[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[user, Alice\], \[\[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[ip, "203.0.113.9"\], \[\[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])
- md:member(\[trace, 4bf92f35\], \[\[event, payment denied\], \[user, Alice\], \[ip, "203.0.113.9"\], \[trace, 4bf92f35\]\])

### md:in(\[?P, ?Q\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

- md:in(\[time, 10:01:12\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:in(\[level, info\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:in(\[event, login succeeded\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:in(\[user, Bob\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:in(\[ip, "198.51.100.4"\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:in(\[trace, aaaaaaaa\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

### md:list(\[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

Yes.

### md:member(\[?L1, ?M1\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

- md:member(\[time, 10:01:12\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[level, info\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[event, login succeeded\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[user, Bob\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[ip, "198.51.100.4"\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[trace, aaaaaaaa\], \[\[time, 10:01:12\], \[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

### md:member(\[?N1, ?O1\], \[\[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

- md:member(\[level, info\], \[\[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[event, login succeeded\], \[\[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[user, Bob\], \[\[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[ip, "198.51.100.4"\], \[\[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[trace, aaaaaaaa\], \[\[level, info\], \[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

### md:member(\[?P1, ?Q1\], \[\[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

- md:member(\[event, login succeeded\], \[\[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[user, Bob\], \[\[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[ip, "198.51.100.4"\], \[\[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[trace, aaaaaaaa\], \[\[event, login succeeded\], \[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

### md:member(\[?R1, ?S1\], \[\[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

- md:member(\[user, Bob\], \[\[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[ip, "198.51.100.4"\], \[\[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[trace, aaaaaaaa\], \[\[user, Bob\], \[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

### md:member(\[?T1, ?U1\], \[\[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

- md:member(\[ip, "198.51.100.4"\], \[\[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])
- md:member(\[trace, aaaaaaaa\], \[\[ip, "198.51.100.4"\], \[trace, aaaaaaaa\]\])

### md:member(\[?V1, ?W1\], \[\[trace, aaaaaaaa\]\])

- md:member(\[trace, aaaaaaaa\], \[\[trace, aaaaaaaa\]\])

### md:in(\[?P, ?Q\], \[health, check, ok\])

No answers.

### md:list(\[health, check, ok\])

Yes.

### md:member(\[?X1, ?Y1\], \[health, check, ok\])

No answers.

### md:member(\[?Z1, ?A2\], \[check, ok\])

No answers.

### md:member(\[?B2, ?C2\], \[ok\])

No answers.

### question 2(?D2, ?E2, ?F2)

- question 2(Alice, "203.0.113.9", 4bf92f35)

### alarm(?G2, ?H2, ?I2)

- alarm(Alice, "203.0.113.9", 4bf92f35)

### event(?J2, login failed, ?K2, ?L2, ?M2)

- event(1, login failed, Alice, "203.0.113.9", 4bf92f35)

### event(?N2, payment denied, Alice, "203.0.113.9", 4bf92f35)

- event(2, payment denied, Alice, "203.0.113.9", 4bf92f35)

### question 3(?O2)

- question 3(4)

### unreadable(?P2)

- unreadable(4)

### known(1)

Yes.

### known(2)

Yes.

### known(3)

Yes.

### known(4)

No.

### check 1 holds(?Q2, ?R2, ?S2)

- check 1 holds(Alice, "203.0.113.9", 4bf92f35)

### field(?T2, trace, 4bf92f35)

- field(1, trace, 4bf92f35)
- field(2, trace, 4bf92f35)

### md:count(\[1, 2\], ?U2)

- md:count(\[1, 2\], 2)

### event(?V2, login succeeded, Alice, "203.0.113.9", 4bf92f35)

No answers.

### md:count("\[\]", ?W2)

- md:count("\[\]", 0)

### check 1 fails(?X2, ?Y2, ?Z2)

No answers.

### check 1 holds(Alice, "203.0.113.9", 4bf92f35)

Yes.

### check 2 holds(?A3)

- check 2 holds(4)

### field(4, trace, ?B3)

No answers.

### check 2 fails(?C3)

No answers.

### check 2 holds(4)

Yes.

### alarm(Alice, "203.0.113.9", 4bf92f35)

Yes.

### event(3, login succeeded, Bob, "198.51.100.4", aaaaaaaa)

Yes.

### unreadable(4)

Yes.
