<!-- Eli and Noor accept an invitation for dinner. Eli also asked for time off
     to be abroad that day, and who is abroad never comes. So the page says
     that Eli comes and that it is false that Eli comes.
     It shows never in Logic Markdown: a rule can state that something is
     false. When another rule states the same thing as true, no question gets
     an answer, and the page names both statements with their lines. The exit
     status is then 65. -->

# Who comes to dinner?

The cook wants to know how many plates to put on the table.

## Facts

- accepted(Eli)
- accepted(Noor)
- abroad(Eli)

## Rules

Who accepts the invitation comes.

### comes(?guest) if

- accepted(?guest)

Nobody can be in two places at once.

### never comes(?guest) if

- abroad(?guest)

## Questions

- certain comes(?guest)

## Checks

The cook lays no plate for somebody who is abroad.

### certain comes(?guest) only if

- not abroad(?guest)

## Expectations

- [x] certain comes(Noor)
