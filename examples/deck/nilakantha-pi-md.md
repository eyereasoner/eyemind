# Nilakantha series for pi in Logic Markdown

*A series from India comes close to pi after eleven small corrections.*

[nilakantha-pi-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/nilakantha-pi-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nilakantha-pi-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nilakantha-pi-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nilakantha-pi-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=nilakantha-pi-md)

## The question

The Nilakantha series is π = 3 + 4/(2·3·4) − 4/(4·5·6) + 4/(6·7·8) − ….
What does it give after 3, 7 and 11 corrections, and how close is each to π?

## Intuitive answer

It gives 3.1452, 3.14207 and 3.14174, and each time closer to π. Start at 3. Take a step up, a smaller one down, a
still smaller one up. You keep jumping over the target, a little less each time. So you are never further away than
the size of the next jump.

## Historical background

The series is attributed to Nilakantha Somayaji of the Kerala school, whose
*Tantrasaṅgraha* dates from about 1501, and it is set out with its
derivation in Jyeṣṭhadeva's *Yuktibhāṣā* (about 1530). It converges much
faster than the Madhava–Leibniz series π/4 = 1 − 1/3 + 1/5 − …. Here the
alternating signs give the error bound the goal checks use: the error is
less than the next correction.
[Nilakantha Somayaji](https://en.wikipedia.org/wiki/Nilakantha_Somayaji)

## What we tell eyemind

The rule carries three things along: how many corrections there are, the sum so far, and the sign of the next one.

```markdown
<!-- The series of Nilakantha: 3 + 4/(2*3*4) - 4/(4*5*6) + 4/(6*7*8) and so on. Shows recursion that
     carries a sum and a sign, and a bound for the error. -->

# How close to pi do you get with a few fractions?

Start with 3. Add a small fraction, subtract a smaller one, and go on.

## Facts

- start(3)
- last(11)

- asked(3)
- asked(7)
- asked(11)

## Rules

### partial(0, ?start, 1) if

- start(?start)

### partial(?next, ?sum, ?other) if

- partial(?n, ?before, ?sign)
- last(?last)
- ?next = ?n + 1
- ?next <= ?last
- ?sum = ?before + 4 * ?sign / (2 * ?next * (2 * ?next + 1) * (2 * ?next + 2))
- ?other = 0 - ?sign

### near(?n, ?number) if

- asked(?n)
- partial(?n, ?sum, ?sign)
- ?number = round(1000000000000 * ?sum) / 1000000000000

## Questions

- near(?n, ?number)

## Checks

The sums jump over pi, each time by less. So the error is smaller than the next correction, and on the side of the sign.

### partial(?n, ?sum, ?sign) only if

- last(?last)
- ?n <= ?last
- ?sign * (pi - ?sum) > 0
- ?sign * (pi - ?sum) < 4 / ((2 * ?n + 2) * (2 * ?n + 3) * (2 * ?n + 4))

## Expectations

- [x] near(3, 3.145238095238)
- [x] near(7, 3.142071817072)
- [ ] near(0, 3)
- [x] near(11, 3.141736099261)
```

## What eyemind concludes

```text
### near(?n, ?number)

- near(3, 3.145238095238)
- near(7, 3.142071817072)
- near(11, 3.141736099261)
```

After eleven corrections the number differs from pi by less than 0.00015.

## What the proof establishes

The verdict is **checked**. The check compares every sum with pi and finds that no error is larger than the next correction.

## Try it

```sh
node bin/eyemind.js examples/nilakantha-pi-md.md
node bin/eyemind.js --prove-and-check --to md examples/nilakantha-pi-md.md
```

Change `last(11)` to `last(40)` and add `- asked(40)`. The error becomes smaller, but slowly.
