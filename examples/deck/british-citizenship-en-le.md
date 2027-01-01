# British citizenship in Logical English

*Section 1 of the British Nationality Act 1981, with alternatives and a rebuttable presumption.*

[british-citizenship-en.le](https://github.com/eyereasoner/eyemind/blob/main/examples/british-citizenship-en.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/british-citizenship-en.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/british-citizenship-en-le.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/british-citizenship-en-le.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=british-citizenship-en-le)

[Nederlands](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-nl-le) · [Português](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-pt-le) · [Español](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-es-le) · [Français](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-fr-le) · [Italiano](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-it-le) · [Deutsch](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-de-le) · [Svenska](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-sv-le) · [Dansk](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-da-le) · [Polski](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-pl-le)

---

## The question

Section 1 of the British Nationality Act 1981 makes a person a British citizen
by birth in the United Kingdom after the Act's commencement, when a parent was
then a British citizen or settled there. A new-born infant found abandoned in
the United Kingdom is treated the same way, unless the contrary is shown. Which
of eight people are citizens under these two subsections?

---

## Intuitive answer

Anna, Ben and Eve. Citizenship is handed on, like a torch. Farid was settled, so Anna is a citizen, and so her son Ben
is one too. Eve was found as a baby, and nobody has shown that the conditions fail, so she gets the benefit of the
doubt. For Finn somebody has. The others miss something: born too early, born abroad, or a parent who settled too
late.

---

## Historical background

The British Nationality Act 1981 came into force on 1 January 1983. Sergot,
Sadri, Kowalski, Kriwaczek, Hammond and Cory published their formalization of
the Act as a logic program in 1986 in *Communications of the ACM*. This
example follows that work for citizenship at birth and foundlings, using
Logical English, developed by Kowalski and his colleagues.
[Home Office, history of nationality law](https://www.gov.uk/government/publications/historical-background-information-on-nationality/historical-background-information-on-nationality-accessible) · [The British Nationality Act as a Logic Program](https://doi.org/10.1145/5689.5920)

---

## What we tell eyemind

The templates declare sentences such as
`*a person* is born in *a place* on *a date*`. Each subsection is one rule.
Subsection 1(2) ends with `the contrary is not shown for the person`, the
rebuttable presumption, negated in place.

A parent qualifies as a British citizen, or as settled on or before the birth.
The rule writes the alternatives with indentation: the `or` line is deeper than
the `and` lines around it, and the lines deeper still belong to the second
alternative, so the rule reads *parent, and (citizen, or (born, settled, and
settled first))*. Dates such as `1983-01-01` compare in time order.

The families are one scenario. Gwen is a citizen under earlier law, stated as a
fact, because the program models only section 1. The scenario also states the
answers the two queries are expected to give.

---

## What eyemind concludes

```text
% query citizens with scenario families
Anna is a British citizen.
Ben is a British citizen.
Eve is a British citizen.
Gwen is a British citizen.

% query parents with scenario families
Farid is a qualifying parent of Anna.
Anna is a qualifying parent of Ben.
Anna is a qualifying parent of Jo.
Gwen is a qualifying parent of Hugo.
```

Anna's father Farid had been settled since 1975, so Anna, born in 1990, is a
citizen. Ben is a citizen through Anna: her citizenship is itself derived, and
it qualifies her as a parent. Eve is a foundling with nothing shown to the
contrary.

Hugo was born before commencement, so section 1 does not apply although his
mother Gwen is a citizen. Dara was born in 2001, before her father settled in
2005. Jo was born in France. For the foundling Finn the contrary is shown.

The answers agree with the expected ones; otherwise the output would add a
`% not as expected` line. In the check report each answer names its query and
scenario:

```js
struct('le:answer', 'citizens', 'families', 'Ben')
struct('le:answer', 'parents', 'families', 'Anna', 'Jo')
```

Anna is a qualifying parent of Jo, but Jo was not born in the United Kingdom,
so this alone gives no citizenship.

---

## What the proof establishes

The saved proof is **checked** against the compiled LS program. Each citizen
follows from one of the two section 1 rules, Ben's through Anna's derived
citizenship. The absence of Finn's and Eve's contrary evidence is decided from
the recorded facts. The proof checks the compiled rules; that they match the
Act is a matter of reading the program.

---

## Try it

```sh
node bin/eyemind.js examples/british-citizenship-en.le
node bin/eyemind.js --program examples/british-citizenship-en.le > /tmp/british-citizenship-en-le.js
node bin/eyemind.js --proof examples/british-citizenship-en.le
node bin/eyemind.js --check-proof examples/proof/british-citizenship-en-le.jsonld examples/british-citizenship-en.le
node bin/eyemind.js --explain examples/british-citizenship-en.le
```

Change Ivan's settlement date to `1999-01-01`: he was then settled at Dara's
birth, and Dara becomes a citizen. Remove `the contrary is shown for Finn.` to
make Finn a citizen too. Either change makes the output report that the
answers are not as expected.
