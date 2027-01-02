# Mobility dossiers in Logic Markdown

*A score that is too low means no, and a score that is missing means not yet.*

[mobility-dossiers-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/mobility-dossiers-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/mobility-dossiers-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/mobility-dossiers-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/mobility-dossiers-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=mobility-dossiers-md)

## The question

Which mobility scores does each dossier hold? For which provision is the
dossier eligible under the demo rules? Which required score is missing?

## Intuitive answer

Each dossier has its own scores, and they decide which provision fits. A provision is a list of demands, each with a
minimum. Lay the dossier next to the list. If a score is too low, the answer is no. If a score is *missing*, the
answer is not no, but "incomplete", and the page says which score we still need.

## Historical background

A 1998 EU recommendation laid the basis for mutual recognition of parking
cards for people with disabilities. Directive (EU) 2024/2841 introduced a
European Disability Card and a renewed European Parking Card. The demo uses
fictional scores and thresholds to show how one assessment model can handle
several provisions.
[Directive (EU) 2024/2841](https://eur-lex.europa.eu/eli/dir/2024/2841/oj/nld)

## What we tell eyemind

The demands are facts, and the same rules read them for every provision. First comes what is missing, and only then what is too low.

```markdown
<!-- Three made-up dossiers are held against two provisions, each with its own demands. Shows the difference between a low score and
     a missing one. All scores and limits are fictional. -->

# Who gets a parking space, and who the card?

Each provision asks for a few scores. If one is too low, the answer is no. If one is **missing**, we do not know yet.

## Facts

What each provision asks for.

- asks(parking, walking, 3)
- asks(parking, moving, 2)
- asks("disability card", moving, 2)
- asks("disability card", transport, 2)

- dossier(Zoë)
- dossier(Milan)
- dossier(Samira)

- score(Zoë, walking, 3)
- score(Zoë, moving, 2)
- score(Zoë, transport, 1)
- score(Milan, walking, 4)
- score(Milan, moving, 3)
- score(Samira, walking, 1)
- score(Samira, moving, 2)
- score(Samira, transport, 3)

## Rules

### known(?who, ?part) if

- score(?who, ?part, ?points)

### lacks(?who, ?provision, ?part) if

- dossier(?who)
- asks(?provision, ?part, ?least)
- not known(?who, ?part)

### low(?who, ?provision, ?part) if

- asks(?provision, ?part, ?least)
- score(?who, ?part, ?points)
- ?points < ?least

### incomplete(?who, ?provision) if

- lacks(?who, ?provision, ?part)

### short(?who, ?provision) if

- low(?who, ?provision, ?part)

### verdict(?who, ?provision, incomplete) if

- incomplete(?who, ?provision)

### verdict(?who, ?provision, no) if

- short(?who, ?provision)
- not incomplete(?who, ?provision)

### verdict(?who, ?provision, yes) if

- dossier(?who)
- asks(?provision, ?part, ?least)
- not short(?who, ?provision)
- not incomplete(?who, ?provision)

## Questions

- verdict(?who, ?provision, ?verdict)
- lacks(?who, ?provision, ?part)
- low(?who, ?provision, ?part)

## Checks

Everybody gets one verdict for each provision.

### verdict(?who, ?provision, ?verdict) only if

- dossier(?who)
- count(verdict(?who, ?provision, ?any)) = 1
- count(asks(?provision, ?part, ?least)) = 2

### lacks(?who, ?provision, ?part) only if

- count(score(?who, ?part, ?points)) = 0
- verdict(?who, ?provision, incomplete)

## Expectations

- [x] verdict(Zoë, parking, yes)
- [x] verdict(Zoë, "disability card", no)
- [x] verdict(Milan, parking, yes)
- [x] verdict(Milan, "disability card", incomplete)
- [x] verdict(Samira, parking, no)
- [x] verdict(Samira, "disability card", yes)
- [x] lacks(Milan, "disability card", transport)
- [x] low(Samira, parking, walking)
```

## What eyemind concludes

```text
### verdict(?who, ?provision, ?verdict)

- verdict(Milan, disability card, incomplete)
- verdict(Milan, parking, yes)
- verdict(Samira, disability card, yes)
- verdict(Samira, parking, no)
- verdict(Zoë, disability card, no)
- verdict(Zoë, parking, yes)

### lacks(?who, ?provision, ?part)

- lacks(Milan, disability card, transport)

### low(?who, ?provision, ?part)

- low(Samira, parking, walking)
- low(Zoë, disability card, transport)
```

All three get one of the two provisions. Zoë and Samira do not get the other one. For Milan we first need the score for transport.

## What the proof establishes

The verdict is **checked**. A missing score is an absence, and the checker confirms that the dossier of Milan has none for transport.

## Try it

```sh
node bin/eyemind.js examples/mobility-dossiers-md.md
node bin/eyemind.js --prove-and-check --to md examples/mobility-dossiers-md.md
```

Add `- score(Milan, transport, 2)` and remove the expectations. The missing score is there, and Milan gets the card as well.
