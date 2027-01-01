# Anagram groups

*Sorted letters as a key and setof group the words that are anagrams of one another.*

[anagram-groups-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/anagram-groups-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/anagram-groups-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/anagram-groups-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/anagram-groups-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=anagram-groups-pl)

## The question

Among fourteen words, which are anagrams of one another, made of the same
letters in another order?

## Intuitive answer

There are four groups, such as *listen*, *silent* and *enlist*. Put the letters of each word in alphabetical order.
All three become *eilnst*. So you need not compare every word with every other. Words with the same sorted letters
belong together, like keys that fit the same lock.

## Historical background

Anagrams can be traced back to the ancient Greeks. They are said to date
back at least to the poet Lycophron in the third century BCE, though that
rests on an account written by John Tzetzes in the twelfth century. Two
words are anagrams exactly when they have the same letters, so sorting the
letters of each word gives a key that anagrams share. In Prolog, `msort/2`
sorts a list and keeps its duplicates, which a word's letters need, while
`sort/2` would remove them. `setof/3` then gathers the words of each key.
[Anagram](https://en.wikipedia.org/wiki/Anagram) · [SWI-Prolog: msort/2](https://www.swi-prolog.org/pldoc/man?predicate=msort/2) · [SWI-Prolog: setof/3](https://www.swi-prolog.org/pldoc/man?predicate=setof/3)

## What we tell eyemind

The input is [Prolog](https://eyereasoner.github.io/eyemind/PL-SPEC) with a
fact for each word. `key/2` takes a word's letters with `atom_chars/2`,
sorts them with `msort/2` and joins them back into an atom: `listen`,
`silent` and `enlist` share the key `eilnst`. `anagrams/2` uses
`setof(Word, key(Word, Key), Words)`, whose free variable `Key` makes one
group per key, and keeps the groups of more than one word with `length/2`.

## What eyemind concludes

```text
% Answer 1
anagrams(eilnst, [enlist, listen, silent]).
anagrams(enost, [notes, onset, stone, tones]).
anagrams(below, [below, bowel, elbow]).
anagrams(ghint, [night, thing]).
```

`apple` and `table` have no anagram among the words, so their groups are
left out. The check report holds the same answers as terms of the compiled LS
program:

```js
struct('$pl:answer', 1, ['eilnst', ['enlist', 'listen', 'silent']])
struct('$pl:answer', 1, ['enost', ['notes', 'onset', 'stone', 'tones']])
struct('$pl:answer', 1, ['below', ['below', 'bowel', 'elbow']])
struct('$pl:answer', 1, ['ghint', ['night', 'thing']])
```

## What the proof establishes

The saved proof is **checked** against the compiled LS program, in which
`setof/3` is a helper that gives each key, followed by an aggregate over the
words of that key and a sort. The proof establishes the four groups under
those rules and the words.

## Try it

```sh
node bin/eyemind.js examples/anagram-groups-pl.pl
node bin/eyemind.js --program examples/anagram-groups-pl.pl > /tmp/anagram-groups-pl.js
node bin/eyemind.js --prove-and-check examples/anagram-groups-pl.pl
```
