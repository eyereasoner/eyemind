# Three out of five in Logical English

[three-out-of-five-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/three-out-of-five-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/three-out-of-five-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/three-out-of-five-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/three-out-of-five-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=three-out-of-five-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-pl-le)

---

## The question

A submission qualifies if it meets at least three of five checklist
criteria. Some records also contain criteria outside the checklist. Which
submissions qualify, and how many checklist criteria does each one meet?

## Intuitive answer

The sample qualifies with 3 and the complete submission with 5. The near miss has 2, and the empty one has 0. Take the
checklist and count the ticks. Only what is on the list counts, so the extra criteria of the sample are nice but give
no points.

## Historical background

Warren McCulloch and Walter Pitts proposed the artificial neuron in their
1943 paper "A Logical Calculus of the Ideas Immanent in Nervous Activity",
a threshold logic unit with binary inputs. It fires when the weighted sum
of its active inputs reaches a threshold. The qualifying rule here is such a
threshold: it counts the checklist criteria a submission meets and
compares the count with three.
[Artificial neuron](https://en.wikipedia.org/wiki/Artificial_neuron)

## What we tell eyemind

The scoring rule enumerates criteria 1 through 5 and counts those the
submission meets. The count is zero when no criterion matches. A separate
rule compares the score with the threshold of three.

## What eyemind concludes

| Submission | Checklist score | Qualifies |
| --- | ---: | --- |
| Sample | 3 | Yes |
| Near miss | 2 | |
| Complete submission | 5 | Yes |
| Empty submission | 0 | |

The sample meets criteria 1, 3, 4, 6 and 7. The checked score counts the
three that are on the checklist.

```js
struct('le:answer', 'scores', 'checklist', 'sample', 3)
```

## What the proof establishes

The saved proof is **checked**. It accounts for every match in the count and
every submission that reaches the threshold.

## Try it

```sh
node bin/eyemind.js examples/three-out-of-five-en.le
node bin/eyemind.js --check-proof examples/proof/three-out-of-five-en-le.jsonld examples/three-out-of-five-en.le
```

Add `near miss meets criterion 5.` to the scenario. Its score rises to three
and it qualifies.
