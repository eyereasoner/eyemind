# The last three messages in Logic Markdown

*A door monitor looks at three messages at a time, and says so when it does not know.*

[sliding-window-repair-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-md)

## The question

A door monitor considers the last three numbered messages. Which readings
enter and expire, when do they disagree, and what state can the monitor
report?

## Intuitive answer

At message 4 it cannot say, and at 5 and 6 the door is closed. The monitor looks through a window that shows three
messages. When a new one comes in, the oldest drops out. If two of them disagree, the one with the highest priority
wins. If they are equally strong, the monitor does not guess. It says that it does not know yet.

## Historical background

Data stream management systems, such as Aurora (SIGMOD 2003) and Stanford's
STREAM (2004), process unbounded streams by looking at only a portion of
the data at a time. A sliding window works like a first-in, first-out list;
an element-based window keeps a fixed number of the most recent items. The
door monitor here keeps such a window of its last three messages.
[Data stream management system, Wikipedia](https://en.wikipedia.org/wiki/Data_stream_management_system)

## What we tell eyemind

One rule makes the window. The others only look inside it, so they need not know how large it is.

```markdown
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
```

## What eyemind concludes

```text
### entered(?now, ?number)

- entered(5, 5)
- entered(6, 6)

### dropped(?now, ?number)

- dropped(5, 2)
- dropped(6, 3)

### conflict(?now)

- conflict(4)
- conflict(5)

### verdict(?now, ?verdict)

- verdict(4, not known yet)
- verdict(5, closed)
- verdict(6, closed)
```

At 4 two messages are equally strong and the page does not guess. At 5 a strong message settles it. At 6 the message that said open has dropped out, and nobody disagrees any more.

## What the proof establishes

The verdict is **checked**. The checker confirms what is not in each window, and that no message there weighs more.

## Try it

```sh
node bin/eyemind.js examples/sliding-window-repair-md.md
node bin/eyemind.js --prove-and-check --to md examples/sliding-window-repair-md.md
```

Change `size(3)` to `size(2)` and remove the checks and expectations. The window is smaller, and message 3 drops out one moment earlier, so there is no conflict at 5.
