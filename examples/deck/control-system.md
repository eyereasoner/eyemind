# Control system

*Two machine settings computed from sensor readings, with every sum shown.*

[control-system.jsonld](https://github.com/eyereasoner/eyemind/blob/main/examples/control-system.jsonld) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/control-system.jsonld) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/control-system.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/control-system.jsonld) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=control-system)

---

## The question

A controller reads sensors and decides how hard to drive its **actuators**:
the parts of a machine that act, such as a valve, a motor or a heater.

This example computes commands for two actuators:

- **Actuator 1** pushes in proportion to a measurement, minus a correction
  for a disturbance it can measure in advance (**feedforward**: compensate
  before the disturbance shows up in the output).
- **Actuator 2** reacts to the gap between a target and the actual output
  (**feedback**: correct based on the error you see).

The formulas and constants are illustrative, not taken from a real machine.

**What should each command be, and can every intermediate number be checked?**

---

## Intuitive answer

About 39.27 for the first actuator and 26.08 for the second. The first one acts in advance, as you put on a coat when
you see that it is cold. The second one acts afterwards, as you turn up the heating when the room is not yet warm.
Each has its own formula, and eyemind fills in the sensor values step by step.

---

## Historical background

James Clerk Maxwell's 1868 paper On Governors analyzed how a mechanism senses
and corrects changes in speed. It is an early mathematical treatment of
feedback. This example pairs a feedback command with a feedforward command
that uses a measured disturbance.
[Maxwell, On Governors](https://www.damtp.cam.ac.uk/user/gold/pdfs/teaching/old_literature/Maxwell1868.pdf)

---

## What we tell eyemind

The Logic Script file is a JSON-LD document: a list of `statements`, each with a
`@type` that says what kind of statement it is. First the readings, as
facts (the program has a few more that no rule uses):

```json
{
  "@type": "Fact",
  "comment": "measurements",
  "then": { "call": "measurement1", "args": ["input1", { "list": [6, 11] }] }
},
…
{ "@type": "Fact", "then": { "call": "measurement2", "args": ["input2", "true"] } },
…
{ "@type": "Fact", "then": { "call": "measurement3", "args": ["disturbance1", 35766] } },
{ "@type": "Fact", "then": { "call": "measurement4", "args": ["output2", 24] } },
…
{ "@type": "Fact", "then": { "call": "observation3", "args": ["state3", 22] } },
{
  "@type": "Fact",
  "comment": "targets",
  "then": { "call": "target2", "args": ["output2", 29] }
},
```

A `Fact` states its `then` as true. A `call` names a relation and its
`args` are its arguments; a plain string such as `"input1"` is a name, and
`{ "list": [6, 11] }` is the pair [6, 11].

Then the rule for actuator 1:

```json
{
  "@type": "BackwardRule",
  "comment": "Actuator 1, simple feedforward control: a proportional part minus a compensation part, the base-10 logarithm of the disturbance, which must be positive.",
  "and": [
    { "call": "measurement10", "args": ["input1", { "@id": "var:M1" }] },
    { "call": "measurement2", "args": ["input2", "true"] },
    { "call": "measurement3", "args": ["disturbance1", { "@id": "var:D1" }] },
    { "call": "gt", "args": [{ "@id": "var:D1" }, 0] },
    {
      "call": "is",
      "args": [
        { "@id": "var:C1" },
        { "call": "mul", "args": [{ "@id": "var:M1" }, { "@value": "19.6", "@type": "Float" }] }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:C2" },
        {
          "call": "div",
          "args": [
            { "call": "log", "args": [{ "@id": "var:D1" }] },
            { "call": "log", "args": [10] }
          ]
        }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:C" },
        { "call": "sub", "args": [{ "@id": "var:C1" }, { "@id": "var:C2" }] }
      ]
    }
  ],
  "then": { "call": "control1", "args": ["actuator1", { "@id": "var:C" }] }
},
```

A `BackwardRule` says *"the `then` holds if every goal of the `and`
holds"*, worked out on demand. `{ "@id": "var:C" }` and
`{ "@id": "var:M1" }` are variables, placeholders filled in as the rule
runs.

An `is` call means *"calculate"*: it sets its first argument to the value
of the arithmetic expression in its second, built from `mul` (times), `div`
(divided by), `sub` (minus), `add` (plus), `log` and `sqrt`. `gt(A, B)`
tests *A is greater than B*. These are **builtins**: operations built into
eyemind rather than defined by rules. Because a logarithm of zero or less
is undefined, the rule first checks with `gt` that the disturbance is
positive.

`measurement10` is a helper that turns a pair like `[6, 11]` into one
number: if the first value is smaller, the square root of the difference
(here √5); otherwise the first value. It has two rules, one for each case,
and the cases exclude each other.

Numbers with a decimal point, written `{ "@value": "19.6", "@type": "Float" }`,
are *floating-point* numbers, which a computer stores to about 16 digits;
JSON numbers like `29` are exact integers.

---

## Actuator 2, and guarding a division

```json
{
  "@type": "BackwardRule",
  "comment": "Actuator 2, PND feedback control: a proportional part of the error (target minus output) plus a nonlinear differential part of the error and the differential error (observed state minus output).",
  "and": [
    { "call": "observation3", "args": ["state3", { "@id": "var:P3" }] },
    { "call": "measurement4", "args": ["output2", { "@id": "var:M4" }] },
    { "call": "target2", "args": ["output2", { "@id": "var:T2" }] },
    {
      "call": "is",
      "args": [
        { "@id": "var:E" },
        { "call": "sub", "args": [{ "@id": "var:T2" }, { "@id": "var:M4" }] }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:D" },
        { "call": "sub", "args": [{ "@id": "var:P3" }, { "@id": "var:M4" }] }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:C1" },
        { "call": "mul", "args": [{ "@value": "5.8", "@type": "Float" }, { "@id": "var:E" }] }
      ]
    },
    {
      "call": "nonlinear_part",
      "args": [{ "@id": "var:E" }, { "@id": "var:D" }, { "@id": "var:C2" }]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:C" },
        { "call": "add", "args": [{ "@id": "var:C1" }, { "@id": "var:C2" }] }
      ]
    }
  ],
  "then": { "call": "control1", "args": ["actuator2", { "@id": "var:C" }] }
},
{
  "@type": "BackwardRule",
  "comment": "The nonlinear factor 7.3 / E grows without bound as the error shrinks, and is undefined at zero error; on target, the nonlinear part is left out.",
  "and": [
    { "call": "ne", "args": [{ "@id": "var:E" }, 0] },
    {
      "call": "is",
      "args": [
        { "@id": "var:N" },
        { "call": "div", "args": [{ "@value": "7.3", "@type": "Float" }, { "@id": "var:E" }] }
      ]
    },
    {
      "call": "is",
      "args": [
        { "@id": "var:C2" },
        { "call": "mul", "args": [{ "@id": "var:N" }, { "@id": "var:D" }] }
      ]
    }
  ],
  "then": {
    "call": "nonlinear_part",
    "args": [{ "@id": "var:E" }, { "@id": "var:D" }, { "@id": "var:C2" }]
  }
},
{
  "@type": "BackwardRule",
  "and": [{ "call": "eq", "args": [{ "@id": "var:E" }, 0] }],
  "then": { "call": "nonlinear_part", "args": [{ "@id": "var:E" }, { "@id": "var:_0" }, 0] }
},
```

Actuator 2 adds a *proportional* part (5.8 times the error) and a
*nonlinear* part. The nonlinear factor divides by the error. On target the
error is zero, and dividing by zero would stop the run, so two exclusive
rules split the cases: the one whose `and` starts with `ne(E, 0)` (*E is
not 0*) computes the factor, and the one with `eq(E, 0)` (*E equals 0*)
leaves the nonlinear part out as 0.

---

## What eyemind concludes

```js
control1('actuator1', 39.27346198678276)
control1('actuator2', 26.08)
```

eyemind writes its conclusions as JSON-LD: one `ls:Answer` for each answer,
whose `ls:term` is the answer written as a term. The program's `Query`
asks for `control1(_0, _1)`, *"which commands can be computed?"*, and gets one
answer per actuator: actuator 1 gets about 39.27, actuator 2 gets 26.08. The
numbers are printed in full, as the computer holds them.

---

## The proof, line by line

`eyemind --proof` writes down how it reached each answer. This is the
complete proof:

```js
// Answers: each instance of a query() that holds.
control1('actuator1', 39.27346198678276)
control1('actuator2', 26.08)

// Certificate: the derived facts and every answer of each call the questions make.
called(control1(_0, _1), [control1('actuator1', 39.27346198678276), control1('actuator2', 26.08)])
called(measurement10('input1', C), [measurement10('input1', 2.23606797749979)])
called(nonlinear_part(5, -2, D), [nonlinear_part(5, -2, -2.92)])
```

It has two parts:

- **The claims**: the two answers the proof is about.
- **The certificate**: three **call tables**. `called(Call, Answers)` says
  *this call, made while answering the query, has exactly these answers*.
  `_0` and `_1` are the open places of the query; `C` and `D` are the
  unknowns still open when the inner calls were made.

Every rule here is a backward rule, worked out only when the query asks for
it, so the proof has no `step(...)` records: those record how forward rules
derived facts. Nor does it write down the readings or the arithmetic: the
checker looks up the one and computes the other.

Read the tables as sentences:

1. *Asking for the actuator commands gives exactly two answers*: actuator 1
   gets 39.27346198678276 and actuator 2 gets 26.08.
2. *The input pair of `input1` reduces to exactly 2.23606797749979*: rule 15
   takes the pair [6, 11], checks 6 < 11 and computes √(11 − 6).
3. *The nonlinear part for error 5 and differential error −2 is exactly
   −2.92*: rule 13 checks that 5 is not 0, computes the factor 7.3 / 5 =
   1.46, and multiplies it by −2.

---

## Checked: what the report says

A proof is only worth something if someone else can check it. `eyemind -c`
generates the proof and checks it against the program; `--check-proof` checks
a saved proof. The checker never reasons by itself. It answers the query by
applying the program's rules one level at a time, taking the answer of every
inner call from its table:

- For **actuator 1**, rule 11 takes the reduced input 2.236… from the
  `measurement10` table, finds input 2 switched on and the disturbance
  35766, checks 35766 > 0, and computes the proportional part
  2.236… × 19.6 = 43.826…, the base-10 logarithm 4.553… and their
  difference, 39.27346198678276.
- For **actuator 2**, rule 12 finds the state 22, the output 24 and the
  target 29, computes the error 5, the differential error −2 and the
  proportional part 29.0, takes −2.92 from the `nonlinear_part` table and
  adds them up to 26.08.

Each table is checked the same way, by expanding its own call against the
program, so every calculation and comparison is recomputed, not taken on
faith, and a table with a wrong or a missing value shows up as a
disagreement. A table the check does not use fails it too. This is the
complete report:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
control1('actuator1', 39.27346198678276)
control1('actuator2', 26.08)

verdict('checked')
```

The verdict is **checked**: both commands follow from the readings and
formulas, and they are every answer of the original questions. It does not
say the formulas are good control engineering.

---

## Try it

```sh
eyemind examples/control-system.jsonld            # the commands
eyemind --proof examples/control-system.jsonld    # answers with their proof
```

Raise the target to 34, with the `args` of the `target2` fact
`["output2", 34]`: the error becomes 10,
and actuator 2's command becomes `56.54` instead of `26.08`; actuator 1 is
unchanged. Set the target to `24`, the current output: the error is zero, the
nonlinear part is left out, and the command is `0.0`. Set the disturbance to
`0`: actuator 1 gets no command, since its compensation is undefined, and
actuator 2 is unaffected.

---

## Takeaway

When a machine setting comes from a chain of formulas, a proof whose every
intermediate value is recomputed by the checker turns "the controller said
so" into something an engineer can audit line by line.
