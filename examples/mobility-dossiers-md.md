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
