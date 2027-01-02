# Research access with ODRL, OWL 2 RL and SKOS in Logic Markdown

*Translate the partner's own words first, and then let the policy decide about three studies.*

[research-access-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/research-access-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/research-access-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/research-access-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/research-access-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=research-access-md)

## The question

An archive lets a partner use a dataset for academic research when consent
is given and attribution is completed, and prohibits marketing; an applicable
prohibition wins. The partner describes three studies in its own words: a
cohort study, a sponsored study and a cohort study that has not recorded
attribution yet. Each study names its legal basis, not its consent status.

Which studies may go ahead?

## Intuitive answer

The cohort study may, the sponsored study may not, and the third has to wait for its attribution. The partner uses its
own words, so first translate them into the words of the policy. The sponsored study turns out to be research *and*
marketing. It is allowed for the one and forbidden for the other, and a prohibition wins.

## Historical background

ODRL 2.2 standardized a vocabulary for expressing permissions and duties in
2018. SKOS had already supplied relations for connecting a local thesaurus to
another vocabulary. This page combines these ideas in plain rules: it maps a
local purpose before it tests the policy.
[W3C, ODRL 2.2](https://www.w3.org/TR/odrl-model/) · [W3C, SKOS Reference](https://www.w3.org/TR/2009/REC-skos-reference-20090818/)

## What we tell eyemind

The facts `means` are the dictionary. The policy is a handful of rules, and the ones that decide each have another last word.

```markdown
<!-- A partner describes its studies in its own words, and an archive has a policy in the words of a shared vocabulary. Shows the translation, the
     consent that follows from a legal basis, and a prohibition that wins, as rules of the page itself. -->

# Which study may go ahead?

The partner says "sponsored study". The policy knows only "research" and "marketing". **Translate first.**

## Facts

Each study with its purpose, in the words of the partner, and its legal basis.

- study(study, cohort study, consent form)
- study(mixed, sponsored study, consent form)
- study(pending, cohort study, consent form)

What the words of the partner mean.

- means(cohort study, academic research)
- means(sponsored study, academic research)
- means(sponsored study, marketing)

The status of a legal basis, and the attribution that is on record.

- status(consent form, given)
- credited(study)
- credited(mixed)

## Rules

### purpose(?study, ?category) if

- study(?study, ?purpose, ?basis)
- means(?purpose, ?category)

### consented(?study) if

- study(?study, ?purpose, ?basis)
- status(?basis, given)

Both conditions of the permission.

### covered(?study) if

- purpose(?study, academic research)
- consented(?study)

### forbidden(?study) if

- purpose(?study, marketing)

A prohibition wins over a permission.

### decision(?study, prohibited) if

- forbidden(?study)

### decision(?study, allowed) if

- covered(?study)
- credited(?study)
- not forbidden(?study)

### decision(?study, wait for the attribution) if

- covered(?study)
- not credited(?study)
- not forbidden(?study)

### conflict(?study) if

- covered(?study)
- credited(?study)
- forbidden(?study)

## Questions

- decision(?study, ?decision)
- conflict(?study)

## Checks

Every study gets one decision.

### decision(?study, ?decision) only if

- count(decision(?study, ?any)) = 1
- count(decision(?a, ?b)) = count(study(?c, ?d, ?e))

### conflict(?study) only if

- decision(?study, prohibited)

## Expectations

- [x] decision(study, allowed)
- [x] decision(mixed, prohibited)
- [x] decision(pending, wait for the attribution)
- [x] conflict(mixed)
- [ ] conflict(study)
```

## What eyemind concludes

```text
### decision(?study, ?decision)

- decision(mixed, prohibited)
- decision(pending, wait for the attribution)
- decision(study, allowed)

### conflict(?study)

- conflict(mixed)
```

The cohort study is allowed. The sponsored study is research and marketing at once: both rules apply, and the prohibition wins. The third study waits for its attribution.

## What the proof establishes

The verdict is **checked**. The checker sees the words that were translated, and confirms that no prohibition applies to the study that may go ahead.

## Try it

```sh
node bin/eyemind.js examples/research-access-md.md
node bin/eyemind.js --prove-and-check --to md examples/research-access-md.md
```

Add `- credited(pending)` and remove the expectations. Now the third study is allowed too.
