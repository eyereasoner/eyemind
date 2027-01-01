# Reachable numbers in Logical English, with tabling

[reachable-number-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/reachable-number-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/reachable-number-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/reachable-number-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/reachable-number-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=reachable-number-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/reachable-number-pl-le)

---

## The question

Zero is reachable, and a number is reachable when the number before it is.
**Is 3 reachable?**

The rule is written the way the sentence goes, which makes the question
harder for a search than it looks:

```text
  a number is reachable
    if another number is reachable
    and the number = the other number + 1.
```

Its first condition asks for *some* reachable number, not for 2.

## Intuitive answer

Yes: 3 comes from 2, 2 from 1, and 1 from 0. It is like a ladder. You are on the lowest rung, and from each rung you
can get to the next. The trouble is in how the rule asks. It asks for *any* rung that can be reached, and there is no
end to those. eyemind remembers what it has found, and stops as soon as it has the 3.

## Historical background

Hisao Tamaki and Taisuke Sato presented OLD resolution with tabulation
(OLDT) at the Third International Conference on Logic Programming in
London in 1986; Sato recalls that tabling arose from an analyzer that kept
making infinite calls. Weidong Chen and David S. Warren's SLG resolution
(Journal of the ACM, 1996) is a tabled evaluation that avoids such loops
and always terminates for programs with the bounded-term-size property.
XSB, developed at Stony Brook and launched in 1993–94, was the first
implementation of tabled resolution. The left-recursive rule here needs
exactly that remembering of calls and answers to stop.
[Taisuke Sato, Program Transformation and OLDT, ALP Newsletter](https://dtai.cs.kuleuven.be/projects/ALP/newsletter/nov06/content/Historical/content.html) · [Chen and Warren, Tabled evaluation with delaying for general logic programs](https://projects.csail.mit.edu/jacm/References/chenw1996:20.html) · [XSB, Wikipedia](https://en.wikipedia.org/wiki/XSB)

## What we tell eyemind

Run without `--tabling`, the rule stays a backward rule, as in LE's Prolog
target. To decide `3 is reachable`, the search asks `another number is
reachable` with the other number still open. Searched depth-first, that
question gives 0, then 1, then 2, each from one more level of the same rule,
and 2 + 1 is 3: Prolog's first solution. But eyemind answers a question with
every answer, which its proof must show, so the search goes on for another
way to reach 3. It tries 3, 4, 5 and so on, each one level deeper, and never
comes back. With `--max-inferences 1000`, eyemind stops with this error.

```text
eyemind: reasoning exceeded max_inferences. Use --max-inferences N to raise the limit.
```

The relation depends on itself, and its rule is not one whose conclusion its
conditions' relations bind, since the number comes from arithmetic. So it is
not turned into a forward rule either: there, too, every number would follow,
one after another, without end.

With `--tabling`, the relation is declared `tabled("is_reachable", 1)` in the
compiled program, and each call of it gets a table. The open call collects
reachable numbers, 0, then 1, then 2, a round at a time, and the question
`3 is reachable` reads them as they come. It is ground, so it can have no
answer but itself: once it has that answer, it is complete, and the tables
it started are dropped, although they would grow forever.

## What eyemind concludes

```text
% query three
3 is reachable.
```

The compiled program states the answer as the term

```js
struct('le:answer', 'three')
```

`--explain` reads the derivation from the checked proof:

```text
% query three
3 is reachable
    because 2 is reachable
        because 1 is reachable
            because 0 is reachable
            and 1 = 0 + 1
        and 2 = 1 + 1
    and 3 = 2 + 1.
```

## What the proof establishes

The proof is **checked**. It holds one step for each of 3, 2, 1 and 0, and
the call table `called(is_reachable(3), [is_reachable(3)])`. That table is
not expanded against the program, since its expansion would ask the open
question again: a ground call has no answer but itself, so the table leaves
nothing out. That its answer holds, the replay shows, step by step down to
the fact that 0 is reachable, and a step that rested on itself would not
replay.

## Try it

```sh
node bin/eyemind.js --tabling examples/reachable-number-en.le
node bin/eyemind.js --check-proof examples/proof/reachable-number-en-le.jsonld --tabling examples/reachable-number-en.le
```

Ask `which number is reachable` instead. That question is open, so its answer
is every natural number, and with tabling, too, it does not end.
