# Reviewing conflicting readings in a sliding window

*Updated 9 December 2026*

![Mind reviews a window with both open and closed readings. The highest-priority readings tie, so the verdict is unresolved.](../assets/guides/message-windows/01-tie.svg)

<p aria-hidden="true"><em>Mind reviews a window with both open and closed readings. The highest-priority readings tie, so the verdict is unresolved.</em></p>

A door monitor gets readings that sometimes disagree. Its operator needs
both a verdict and a record of disagreement. In this Logical English
example, the monitor looks back over the last three consecutively
numbered messages at each review point.
[Open the door monitor in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=sliding-window-repair-en-le) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-en-le)

## Decide what is in view

At review point 4 the window covers messages 2 through 4. At review
point 5 it covers messages 3 through 5. The `changes` query reports 5
entering and 2 expiring. It compares windows only where the previous
number is also a review point. The `conflicts` query asks whether both
states appear anywhere in the current window.

The program represents the sample log as numbered facts and compares
its windows in one run. For processing separate RDF messages as they
arrive, see [RDF Messages and streaming](rdf-messages.md).

## Report a verdict alongside the conflict

![Checker sees a stronger closed reading enter. The verdict becomes closed while the earlier open reading still causes a raw conflict.](../assets/guides/message-windows/02-priority.svg)

<p aria-hidden="true"><em>Checker sees a stronger closed reading enter. The verdict becomes closed while the earlier open reading still causes a raw conflict.</em></p>

The verdict rule looks at every state reported at the highest priority.
If those readings agree, it returns their state. If they report both
open and closed, it returns `unresolved`. The two queries can therefore
give different kinds of information for the same window.

| Review point | Raw readings | Verdict |
| --- | --- | --- |
| 4 | Open and closed readings disagree | Unresolved |
| 5 | The open reading is still in view | Closed, from the higher-priority reading |
| 6 | The open reading has expired | Closed |

![Quill watches the open reading leave the window. The readings now agree and the verdict remains closed.](../assets/guides/message-windows/03-expiry.svg)

<p aria-hidden="true"><em>Quill watches the open reading leave the window. The readings now agree and the verdict remains closed.</em></p>

## Try a tie at the highest priority

In the Playground, change the priority of message 5 from 3 to 1 and run
again. Window 5 now has an unresolved verdict. Its conflict and the
window membership changes are the same as before. Window 6 still
reports closed because all readings there agree. The scenario flags its
original `verdicts` expectation as out of date.

From a repository checkout, use the saved proof to verify the original
log. Its report ends with `verdict('checked')`.

```sh
node bin/eyemind.js --check-proof examples/proof/sliding-window-repair-en-le.js examples/sliding-window-repair-en.le
```
