# Delfour

[Source](https://github.com/eyereasoner/eyemind/blob/main/examples/delfour.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/delfour.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/delfour.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/delfour.jsonld) · [Try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=delfour)

## The question

May the store scanner use the shared insight, and what should it display?

## Intuitive answer

Yes, for help with shopping. It should show that the Classic Tea Biscuits are high in sugar, and suggest the low-sugar
ones in aisle 7. The scanner first checks the note it received: is it meant for this purpose, and is it still valid?
Then it compares the sugar of the product with the limit, and looks for one with less.

## Historical background

Ruben Verborgh’s 2025 Delfour scenario uses a scoped shopping insight derived on the customer’s device. The example models a scanner that uses the insight to display sugar content and suggest a substitute. [Inside the Insight Economy](https://ruben.verborgh.org/blog/2025/08/12/inside-the-insight-economy/)

## What we tell eyemind

The scanner reads the phone’s saved low-sugar need with `FactsFrom`. Its other inputs describe the signed envelope, a usage policy, the scan and four products. The rules recompute the payload digest and use the upstream signature verdict as a fact.

```json
{
      "@type": "FactsFrom",
      "comment": "The phone's side runs privately, as a program of its own, delfour-phone: the household's diabetes becomes a neutral low-sugar need for the insight the phone shares. Only that need leaves the phone, as the answers this statement reads, so neither the scanner's facts nor any proof of its conclusions contain the medical condition.",
      "document": "output/delfour-phone.jsonld"
    }
```

## What eyemind concludes

The scanner may use the insight for shopping assistance. The Classic Tea Biscuits have 12.0 g of sugar per serving, above the 10.0 g threshold. The scanner suggests the Low-Sugar Tea Biscuits in aisle 7.

```js
case_name('delfour', 'delfour')
derived_need('sugar_insight', 'low_sugar')
decision('delfour', 'Allowed', 'sugar_insight')
headline('delfour', 'Track sugar per serving while you scan')
banner('delfour', 'Classic Tea Biscuits', 12.0)
note('delfour', 'High sugar')
metric('sugar_insight', 'sugar_g_per_serving')
threshold_display('sugar_insight', '10.0')
scope('sugar_insight', ['self-scanner', 'pick_up_scanner'])
retailer('sugar_insight', 'Delfour')
expires('sugar_insight', '2025-10-05T22:33:48.907185+00:00')
algorithm('scanner_signature', 'HMAC-SHA256')
audit_entries('delfour', 1)
files_written('delfour', 6)
banner_alternative('delfour', 'Low-Sugar Tea Biscuits', 'aisle 7')
passed('delfour', 'trusted_signature')
passed('delfour', 'matching_hash')
passed('delfour', 'complete_scope')
passed('delfour', 'authorization')
passed('delfour', 'high_sugar')
passed('delfour', 'duty_timing')
passed('delfour', 'marketing_prohibited')
passed('delfour', 'expected_file_count')
passed('delfour', 'minimal_payload')
passed('delfour', 'lower_sugar')
all_checks_pass('delfour')
```

## What the proof establishes

The proof establishes authorization, the alternative and the ten checks over the supplied facts. The signed envelope’s upstream verification serves as an input to the reasoning. The verdict is **checked**.

## Try it

```sh
eyemind examples/delfour.jsonld
eyemind --check-proof examples/proof/delfour.jsonld examples/delfour.jsonld
```

The [Delfour phone](delfour-phone) deck shows how to reproduce the shared answer.
