# Nilakantha series for pi

*A tabled recursion with an accumulator and a sign sums the Nilakantha series, and each approximation lies within the next correction of pi.*

[nilakantha-pi-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/nilakantha-pi-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/nilakantha-pi-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/nilakantha-pi-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/nilakantha-pi-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=nilakantha-pi-pl)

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

`series/5` carries the running sum and the sign of the next correction:

```prolog
series(K, Last, Accumulated, Sign, Sum) :-
    K =< Last,
    Twice is 2*K,
    Denominator is Twice*(Twice+1)*(Twice+2),
    Updated is Accumulated + Sign/Denominator,
    Opposite is -Sign, Next is K + 1,
    series(Next, Last, Updated, Opposite, Sum).
```

`within_next_term/1` compares each approximation with the constant `pi`,
and the last goal check confirms that more terms come closer.

## What eyemind concludes

```text
approximation(3, 3.145238095238).
approximation(7, 3.142071817072).
approximation(11, 3.141736099261).
```

The values are rounded to twelve decimal places; the checks use the
unrounded floats.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, [3, 3.145238095238])
```

## What the proof establishes

The saved proof is **checked**: each approximation replays the recorded
calls of the series, step by step, and the count of three within the bound
rests on the complete listing of `within_next_term/1`.

## Try it

```sh
node bin/eyemind.js examples/nilakantha-pi-pl.pl
node bin/eyemind.js --proof examples/nilakantha-pi-pl.pl
node bin/eyemind.js --check-proof examples/proof/nilakantha-pi-pl.jsonld examples/nilakantha-pi-pl.pl
```
