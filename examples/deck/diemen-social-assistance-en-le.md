# Social assistance in Diemen in Logical English

*The national norm sets the starting amount. Diemen fills in the percentage.*

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/diemen-social-assistance-en.le) · [Answers](https://github.com/eyereasoner/eyemind/blob/main/examples/output/diemen-social-assistance-en.le) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/diemen-social-assistance-en-le.jsonld) · [Check report](https://github.com/eyereasoner/eyemind/blob/main/examples/check/diemen-social-assistance-en-le.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=diemen-social-assistance-en-le)

[All language versions](https://eyereasoner.github.io/eyemind/examples/deck/diemen-social-assistance-nl-le)

## The question

A fictional single person aged 35 lives in Diemen. The case falls in
conduct category 2. How large are the reduction and the benefit in
this model?

## Intuitive answer

The reduction is 30 percent for one month: € 327.51 off, and € 764.20 left. National law says that there has to be a
reduction and leaves the amount to the municipality. So first find which municipality it is, then look up the category
in its own rule, and then calculate. Another category gives another percentage by the same road.

## Historical background

Article 21 of the Dutch Participation Act (Participatiewet) sets a
national norm, and article 8 requires municipalities to lay down rules
on reductions. Article 9 of Diemen's 2015 regulation links the second
category to 30 percent for one month.
[Participatiewet](https://wetten.overheid.nl/BWBR0015703/2022-04-01) · [Afstemmingsverordening Diemen 2015](https://lokaleregelgeving.overheid.nl/CVDR345917/1)

## What we tell eyemind

The assessment date, municipality code and conduct category are in
the case. The model uses a norm of 109171 euro cents. The reduction
counts hundredths of a euro cent, so norm times percentage is at once a
whole number in the chosen unit. Article 43 subtracts the reduction
from the norm in the same unit.

## What eyemind concludes

Category 2 gives **30 percent for one month**. The calculation gives
a reduction of 32751.30 euro cents and a benefit of 76419.70 euro
cents. With category 1 it becomes 5 percent and a benefit of
103712.45 euro cents. Both decisions require a statement of reasons
(Awb 3:46) and leave six weeks for an objection (Awb 6:7).

```text
dossier-Diemen meets article 21 of the Participation Act in the model.
dossier-Diemen gets under article 8 via Diemen art. 9 a reduction of 30 percent for 1 month.
dossier-Diemen gets under article 43 a reduction of 3275130 hundredths of a euro cent.
dossier-Diemen gets under article 43 a benefit of 7641970 hundredths of a euro cent.
dossier-Diemen must be reasoned on the basis of Awb 3:46.
dossier-Diemen gets an objection period of 6 weeks on the basis of Awb 6:7.
dossier-lichter meets article 21 of the Participation Act in the model.
dossier-lichter gets under article 8 via Diemen art. 9 a reduction of 5 percent for 1 month.
dossier-lichter gets under article 43 a reduction of 545855 hundredths of a euro cent.
dossier-lichter gets under article 43 a benefit of 10371245 hundredths of a euro cent.
dossier-lichter must be reasoned on the basis of Awb 3:46.
dossier-lichter gets an objection period of 6 weeks on the basis of Awb 6:7.
```

## What the proof establishes

The check report ends with `verdict('checked')`. The proof traces the
chosen municipal rule back to place, date and category, and then checks
the multiplication and the subtraction with integers.

## Try it

```sh
node bin/eyemind.js examples/diemen-social-assistance-en.le
node bin/eyemind.js --check-proof examples/proof/diemen-social-assistance-en-le.jsonld examples/diemen-social-assistance-en.le
```

In scenario `Diemen`, change conduct category 2 to 1. The benefit then
matches that of the second case.
