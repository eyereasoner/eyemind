# Sliding-window message repair in Logical English

[sliding-window-repair-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/sliding-window-repair-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/sliding-window-repair-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/sliding-window-repair-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/sliding-window-repair-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-pl-le)

---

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

A window ending at message W contains messages W−2 through W. Compare
consecutive windows to find their entering and expiring messages. Within
a window, the rules first identify conflicts in the raw readings. Then
they give precedence to the highest priority. Opposite readings tied
at the maximum leave the verdict unresolved.

The log is represented as ordered LE facts so one run can reason over
multiple windows and certify their answers.

## What eyemind concludes

| End message | Entered | Expired | Raw readings | Verdict |
| --- | --- | --- | --- | --- |
| 4 | | | Conflict | Unresolved |
| 5 | 5 | 2 | Conflict | Closed |
| 6 | 6 | 3 | Agree | Closed |

```js
struct('le:answer', 'verdicts', 'door log', 4, 'unresolved')
struct('le:answer', 'verdicts', 'door log', 5, 'closed')
```

## What the proof establishes

The proof is **checked**. The verdict at 5 uses the highest priority
among the readings in that window. The lower-priority open reading
remains visible in the raw conflict until it expires.

## Try it

```sh
node bin/eyemind.js examples/sliding-window-repair-en.le
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-en-le.jsonld examples/sliding-window-repair-en.le
```

Lower message 5's priority to 1. Window 5 then has an unresolved verdict.
