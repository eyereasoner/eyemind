<!-- A monitor decides from the last three messages whether a door is open. Shows a window that slides along, a maximum within it, and an
     answer for a tie. -->

# Is the door open?

The monitor sees only **the last three** messages. They may disagree, and some weigh more.

## Facts

Number, what it says, and how much it weighs.

- message(2, closed, 1)
- message(3, open, 1)
- message(4, closed, 1)
- message(5, closed, 3)
- message(6, closed, 1)

- moment(4)
- moment(5)
- moment(6)

- size(3)

## Rules

### sees(?now, ?number) if

- moment(?now)
- message(?number, ?state, ?weight)
- size(?size)
- ?number <= ?now
- ?number > ?now - ?size

### entered(?now, ?number) if

- sees(?now, ?number)
- moment(?before)
- ?before = ?now - 1
- not sees(?before, ?number)

### dropped(?now, ?number) if

- moment(?now)
- sees(?before, ?number)
- ?before = ?now - 1
- not sees(?now, ?number)

### reading(?now, ?state, ?weight) if

- sees(?now, ?number)
- message(?number, ?state, ?weight)

### conflict(?now) if

- reading(?now, open, ?one)
- reading(?now, closed, ?other)

### strongest(?now, ?state) if

- reading(?now, ?state, ?weight)
- ?weight = max(?any for reading(?now, ?some, ?any))

### tie(?now) if

- strongest(?now, open)
- strongest(?now, closed)

### verdict(?now, ?state) if

- strongest(?now, ?state)
- not tie(?now)

### verdict(?now, "not known yet") if

- tie(?now)

## Questions

- entered(?now, ?number)
- dropped(?now, ?number)
- conflict(?now)
- verdict(?now, ?verdict)

## Checks

### sees(?now, ?number) only if

- count(sees(?now, ?any)) = 3

### verdict(?now, ?verdict) only if

- count(verdict(?now, ?any)) = 1

What comes in and what goes out keep the window equally large.

### entered(?now, ?number) only if

- count(entered(?now, ?any)) = count(dropped(?now, ?some))

## Expectations

- [x] verdict(4, "not known yet")
- [x] verdict(5, closed)
- [x] verdict(6, closed)
- [x] conflict(5)
- [ ] conflict(6)
- [x] entered(5, 5)
- [x] dropped(5, 2)
- [x] entered(6, 6)
- [x] dropped(6, 3)
