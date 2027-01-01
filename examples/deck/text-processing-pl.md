# Text processing

*Code lists build a sensor name and read a decimal number, with one code point per Unicode character.*

[text-processing-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/text-processing-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/text-processing-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/text-processing-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/text-processing-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=text-processing-pl)

## The question

A sensor reading arrives as the text `"0042"`. What name does the sensor
get, and what number does it read? What are the code points of the label
`'café 😀'`, and does reading reject empty text, signs and nondigits?

## Intuitive answer

The sensor is called `sensor_0042`, and it reads 42. The zeros matter in a name and not in a number, as with a house
key numbered 007. Every character has a number of its own in one large list, and the emoji has number 128512. Empty
text, a sign or a letter is not a digit, so it is refused.

## Historical background

The Unicode Standard 1.0 was published in October 1991 as a 16-bit code.
Unicode 2.0, of July 1996, added surrogates, so that code points are no
longer restricted to 16 bits and run from U+0000 to U+10FFFF. The emoji
😀, U+1F600 GRINNING FACE, came with Unicode 6.1 in 2012. That is why the
code list of `'café 😀'` holds the single code 128512, beyond 16 bits.
[Unicode](https://en.wikipedia.org/wiki/Unicode) · [Emoticons (Unicode block)](https://en.wikipedia.org/wiki/Emoticons_(Unicode_block))

## What we tell eyemind

`atom_codes/2` and `string_codes/2` turn atoms and strings into lists of
code points. `decimal_digits/3` reads the digits with an accumulator, one
decimal place per code:

```prolog
decimal_digits([], Value, Value).
decimal_digits([Code | Rest], Accumulator, Value) :-
  Code >= 48,
  Code =< 57,
  Next is Accumulator * 10 + Code - 48,
  decimal_digits(Rest, Next, Value).
```

`sensor_record/2` appends the codes of `sensor_` and of the reading and
turns them back into an atom.

## What eyemind concludes

```text
% Answer 1
sensor_record(sensor_0042, 42).

% Answer 2
label_text(sensor, "café 😀").

% Answer 3
answer(3, [
    binding("Codes", [99, 97, 102, 233, 32, 128512])
]).
```

The emoji is the single code point 128512. The goal checks confirm that the
21-digit text `"900719925474099312345"` reads as that exact integer, that
`""`, `"4x"` and `"-42"` are rejected, and that empty atoms and strings have
empty code lists.

The proof records each answer as a term, such as

```js
struct('$pl:answer', 1, ['sensor_0042', 42])
```

## What the proof establishes

The saved proof is **checked**: each answer replays the code conversions and
the arithmetic of its firings, and each rejection rests on the digit rule
having no answer for that text.

## Try it

```sh
node bin/eyemind.js examples/text-processing-pl.pl
node bin/eyemind.js --proof examples/text-processing-pl.pl
node bin/eyemind.js --check-proof examples/proof/text-processing-pl.jsonld examples/text-processing-pl.pl
```
