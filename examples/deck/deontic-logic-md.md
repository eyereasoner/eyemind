# Deontic logic in Logic Markdown

*Two norms are broken, one is made up for, and the other one needs a review.*

[deontic-logic-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/deontic-logic-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/deontic-logic-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/deontic-logic-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/deontic-logic-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=deontic-logic-md)

## The question

Alice had to obtain consent and was not allowed to share a record. She
shared it anyway, then notified the data protection officer, which the
rules accept as compensation for sharing. She never obtained consent.
Which norms did she break, and does her case need a review?

## Intuitive answer

She broke two norms, and yes, her case needs a review. Making up for something does not undo it. Sharing the record
was wrong and stays on the list, but the notification makes up for it. Nothing makes up for the missing consent, and
that is why somebody has to look at the case.

## Historical background

Georg Henrik von Wright's 1951 paper in *Mind* helped establish modern
deontic logic as a formal study of obligation and permission. Roderick
Chisholm's 1963 note on contrary-to-duty imperatives asked how to reason
about duties that arise after a violation. The notification here is such a
duty, and the rules keep the violation on record beside the amends.
[Von Wright, Deontic Logic](https://academic.oup.com/mind/article-abstract/LX/237/1/941536) · [Chisholm, Contrary-To-Duty Imperatives and Deontic Logic](https://academic.oup.com/analysis/article-abstract/24/2/33/192772)

## What we tell eyemind

There are two ways to break a norm, and each has its rule. The amends are a separate matter: they change the review and not the violation.

```markdown
<!-- Alice had to ask for consent, and was not allowed to share a record. Shows duties and bans, and amends that do not
     erase a violation. The norms are illustrative. -->

# What did Alice do wrong?

Alice shared a record and did not ask for consent. Afterwards Alice told the data protection officer. **Is everything fine now?**

## Facts

- must(Alice, "ask for consent")
- forbidden(Alice, "share the record")

- did(Alice, "share the record")
- did(Alice, "tell the officer")
- omitted(Alice, "ask for consent")
- omitted(Alice, "delete a spare copy")

Telling the officer makes up for sharing.

- amends("share the record", "tell the officer")

## Rules

### violation(?person, ?action, "duty not done") if

- must(?person, ?action)
- omitted(?person, ?action)

### violation(?person, ?action, "forbidden, and done") if

- forbidden(?person, ?action)
- did(?person, ?action)

### repaired(?person, ?action) if

- violation(?person, ?action, ?kind)
- amends(?action, ?repair)
- did(?person, ?repair)

### review(?person, ?action) if

- violation(?person, ?action, ?kind)
- not repaired(?person, ?action)

## Questions

- violation(?person, ?action, ?kind)
- repaired(?person, ?action)
- review(?person, ?action)

## Checks

Leaving something out is only wrong when it was a duty.

### violation(?person, ?action, "duty not done") only if

- must(?person, ?action)
- omitted(?person, ?action)

What is repaired stays on the list, and needs no review.

### repaired(?person, ?action) only if

- violation(?person, ?action, ?kind)
- did(?person, "tell the officer")
- count(review(?person, ?action)) = 0

## Expectations

- [x] violation(Alice, "ask for consent", "duty not done")
- [x] violation(Alice, "share the record", "forbidden, and done")
- [ ] violation(Alice, "delete a spare copy", "duty not done")
- [ ] violation(Alice, "tell the officer", "forbidden, and done")
- [x] repaired(Alice, "share the record")
- [x] review(Alice, "ask for consent")
- [ ] review(Alice, "share the record")
```

## What eyemind concludes

```text
### violation(?person, ?action, ?kind)

- violation(Alice, ask for consent, duty not done)
- violation(Alice, share the record, "forbidden, and done")

### repaired(?person, ?action)

- repaired(Alice, share the record)

### review(?person, ?action)

- review(Alice, ask for consent)
```

Alice broke two norms. Telling the officer makes up for the sharing, and the missing consent still needs a review.

## What the proof establishes

The verdict is **checked**. The review rests on an absence. The checker confirms that the list of repaired violations does not have the consent.

## Try it

```sh
node bin/eyemind.js examples/deontic-logic-md.md
node bin/eyemind.js --prove-and-check --to md examples/deontic-logic-md.md
```

Add `- amends("ask for consent", "tell the officer")` and remove the expectations. Nothing needs a review now, and both violations are still on the list.
