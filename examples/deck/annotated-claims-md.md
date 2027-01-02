# Choosing between reports in Logic Markdown

*Two reports about a bridge disagree, and confidence times trust decides which one to follow.*

[annotated-claims-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/annotated-claims-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/annotated-claims-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/annotated-claims-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/annotated-claims-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=annotated-claims-md)

## The question

Should a traveller cross the bridge when reports disagree?

## Intuitive answer

No, better avoid it. Two voices disagree, and they do not weigh the same. Multiply how sure somebody is by how far you
trust them. The transport authority gets 9310 and an anonymous post 700. The heaviest voice decides, and it is heavy
enough to act on.

## Historical background

What to do when witnesses contradict each other is a question for
mathematicians as well as judges. Arthur Dempster proposed a rule for
combining evidence in 1967, on which Glenn Shafer built a theory. In 1979
Lotfi Zadeh showed that the rule can give odd answers when the sources
disagree strongly. This traveller uses something simpler and easier to
defend: rank the reports by trust and confidence.
[Dempster–Shafer theory](https://en.wikipedia.org/wiki/Dempster%E2%80%93Shafer_theory)

## What we tell eyemind

Sure times trust is the score. The rank counts who is higher. Only rank 1 may decide, and only with 8000 or more.

```markdown
<!-- One report says that a bridge is closed, and another one that it is open. Shows a score from two numbers, a rank by
     counting higher scores, and a decision only when the best score is high enough. -->

# Should we cross the bridge?

Two voices disagree. **They do not weigh the same.**

## Facts

Who says what, and how sure they are, in percent.

- report(authority, closed, 98)
- report(anonymous post, open, 35)

How much we trust them, in percent.

- trust(authority, 95)
- trust(anonymous post, 20)

What to do, and the score that we demand.

- action(closed, avoid the bridge)
- action(open, cross the bridge)
- threshold(8000)

## Rules

### score(?source, ?status, ?score) if

- report(?source, ?status, ?sure)
- trust(?source, ?trust)
- ?score = ?sure * ?trust

Your rank is the number of higher scores, plus one.

### higher(?source, ?other) if

- score(?source, ?status, ?score)
- score(?other, ?claim, ?more)
- ?more > ?score

### rank(?source, ?status, ?score, ?rank) if

- score(?source, ?status, ?score)
- ?rank = count(higher(?source, ?other)) + 1

### decision(?action, ?source, ?score) if

- rank(?source, ?status, ?score, 1)
- threshold(?limit)
- ?score >= ?limit
- action(?status, ?action)

Nobody weighs enough: then go and look.

### decision(look for yourself, nobody, ?score) if

- rank(?source, ?status, ?score, 1)
- threshold(?limit)
- ?score < ?limit

## Questions

- decision(?action, ?source, ?score)
- rank(?source, ?status, ?score, ?rank)

## Checks

The decision rests on the highest score.

### decision(?action, ?source, ?score) only if

- ?score = max(?s for score(?who, ?status, ?s))
- report(?source, ?status, ?sure)
- ?score / ?sure <= 100
- ?sure <= 100
- count(decision(?a, ?b, ?c)) = 1

## Expectations

- [x] decision(avoid the bridge, authority, 9310)
- [x] rank(anonymous post, open, 700, 2)
- [ ] decision(look for yourself, nobody, 9310)
```

## What eyemind concludes

```text
### decision(?action, ?source, ?score)

- decision(avoid the bridge, authority, 9310)

### rank(?source, ?status, ?score, ?rank)

- rank(anonymous post, open, 700, 2)
- rank(authority, closed, 9310, 1)
```

Avoid the bridge: the authority has 9310 and the anonymous post 700.

## What the proof establishes

The verdict is **checked**. The checker multiplies again and counts the higher scores, so it confirms that nobody scores more than the authority.

## Try it

```sh
node bin/eyemind.js examples/annotated-claims-md.md
node bin/eyemind.js --prove-and-check --to md examples/annotated-claims-md.md
```

Change the trust in the authority to 60 and remove the expectations and the check. Its score is 5880, still the best but too low, so go and look for yourself.
