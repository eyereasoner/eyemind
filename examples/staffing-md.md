<!-- A project looks for Rust developers of level 2 or more who are not on leave. Shows a comparison, `not`, and two rules
     where the data may say nothing. -->

# Who can join the project?

Hold the list against three demands: Rust, level 2 or more, and **not on leave**.

## Data

- skill(?person, ?skill) is [skill](https://example.org/staff#skill)
- level(?person, ?level) is [level](https://example.org/staff#level)
- manager(?person, ?manager) is [reports to](https://example.org/staff#reportsTo)
- leave(?person, ?when) is [leave](https://example.org/staff#leave)

## Rules

### away(?person) if

- leave(?person, ?when)

### developer(?person, ?level) if

- skill(?person, [rust])
- level(?person, ?level)
- ?level >= 2
- not away(?person)

From level 3 on you join the platform team, and below it the tools team.

### joins(?person, platform) if

- developer(?person, ?level)
- ?level >= 3

### joins(?person, tools) if

- developer(?person, ?level)
- ?level < 3

### managed(?person) if

- manager(?person, ?manager)

### contact(?person, ?manager) if

- developer(?person, ?level)
- manager(?person, ?manager)

### contact(?person, nobody) if

- developer(?person, ?level)
- not managed(?person)

## Questions

- developer(?person, ?level)
- joins(?person, ?team)
- contact(?person, ?manager)

## Checks

Everybody gets one team and one contact.

### developer(?person, ?level) only if

- count(joins(?person, ?team)) = 1
- count(contact(?person, ?manager)) = 1
- count(leave(?person, ?when)) = 0
- ?level > 1

## Expectations

- [x] joins([Ada], platform)
- [x] contact([Ada], [Grace])
- [x] joins([Linus], tools)
- [x] contact([Linus], nobody)
- [ ] developer([Alan], 4)
- [ ] developer([Barbara], 3)
- [ ] joins([Ken], tools)

[Ada]: https://example.org/staff#ada
[Grace]: https://example.org/staff#grace
[Linus]: https://example.org/staff#linus
[Alan]: https://example.org/staff#alan
[Barbara]: https://example.org/staff#barbara
[Ken]: https://example.org/staff#ken
[rust]: https://example.org/staff#rust
