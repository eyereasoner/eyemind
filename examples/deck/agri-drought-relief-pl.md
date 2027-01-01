# Drought relief for a farm

*Three policy tests approve an application and give it a payment record of its own, without replacing its submitted status.*

[agri-drought-relief-pl.pl](https://github.com/eyereasoner/eyemind/blob/main/examples/agri-drought-relief-pl.pl) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/agri-drought-relief-pl.pl) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/agri-drought-relief-pl.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/agri-drought-relief-pl.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=agri-drought-relief-pl)

## The question

Farm Alpha covers 8 hectares, had 12 millimeters of rain in the last 30
days, and its yield fell from 100 to 60 kilograms per hectare. Under an
illustrative policy, a farm qualifies with at least 5 hectares, less than 20
millimeters of rain and a yield drop of at least 30. Is application dr01
approved, and does it get a payment record?

## Intuitive answer

Yes, and yes. There are three hurdles, and the farm takes them all: large enough, dry enough, and enough of the
harvest lost, 40 where 30 is asked. One missed hurdle would be enough for a no. The payment gets a record of its own,
made from this application, so it can never be made twice.

## Historical background

In the 1880s the British Indian government drew up the Famine Codes, among
the first scales for the shortage of food. They distinguished near-scarcity,
scarcity and famine, so that relief could start from agreed signs instead of
a quarrel about words. A present-day programme for drought relief needs such
agreed conditions too. The rules here state them and show for every farm
which ones are met.
[Indian Famine Codes](https://en.wikipedia.org/wiki/Indian_Famine_Codes)

## What we tell eyemind

`qualifies/4` is tabled and states the three tests, with the drop computed
as an absolute difference:

```prolog
qualifies(Area, Rain, Baseline, Current) :-
    Area >= 5, Rain < 20, Drop is Baseline-Current, Drop >= 30.
```

`eligible/2` joins the application with its farm's figures. A decision adds
a status beside `submitted` rather than replacing it, rejection needs an
explicit `eligible(App, false)`, and `issued_payment/2` ends with
`fresh(Payment)`, a new value for each approved application.

## What eyemind concludes

```text
% Answer 1
status(dr01, approved).
status(dr01, submitted).

% Answer 2
issued_payment(dr01, skolem(11, 'Payment', [dr01])).
```

All ten goal checks report `true`: among them, exactly one payment and three
pieces of evidence, the boundary case `qualifies(5, 19, 100, 70)`, the three
cases that each fail one test, and no `rejected` status.

```js
struct('$pl:answer', 2, ['dr01', skolem(11, 'Payment', ['dr01'])])
```

## What the proof establishes

The saved proof is **checked**: the approval rests on the farm's figures and
the three comparisons, the payment witness is recomputed from the firing that
made it, and the counts rest on complete listings of payments and evidence.

## Try it

```sh
node bin/eyemind.js examples/agri-drought-relief-pl.pl
node bin/eyemind.js --proof examples/agri-drought-relief-pl.pl
node bin/eyemind.js --check-proof examples/proof/agri-drought-relief-pl.jsonld examples/agri-drought-relief-pl.pl
```
