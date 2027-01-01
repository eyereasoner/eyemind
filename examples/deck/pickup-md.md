# Can I get there before the doors close?

*The train arrives at 17:30. The Express leaves at 17:35. Can I catch it?*

[pickup-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pickup-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pickup-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pickup-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pickup-md.md) · [questions and answers](https://github.com/eyereasoner/eyemind/blob/main/examples/qa/pickup-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pickup-md)

## The question

After-school care closes at six. What's the latest train I can take
from work to pick up my daughter? I have to change to a bus at Central.

## Historical background

In 2005, [Portland's TriMet and Google](https://en.wikipedia.org/wiki/GTFS)
put Portland's public transport timetable into a journey planner.
The timetable format grew into GTFS. Its
[transfer rules](https://gtfs.org/documentation/schedule/reference/#transferstxt)
can specify how much time a passenger needs to change services.
Here we can do the same check with a watch. The third time of each
train tells us when we finish walking to the bus stop.

## What we tell eyemind

Try answering from the two timetables before reading the rules.
Each train can be paired with each bus. For each of the nine pairs,
ask whether I can board the bus and whether it gets me to school by six.

```markdown
<!-- A parent must pick up a child by six. The 17:12 train is the last
     one that works. Joining two timetables and ruling out later journeys
     exposes a missed connection and a bus that arrives too late. -->

# Can I get there before the doors close?

I have to pick up my daughter by **18:00**. Can I stay at work
for the 17:20 train, or do I need to leave earlier?

The trains leave from work. At Central I walk from the platform to
the bus stop. The bus drops me at the school gate.

## Facts

Today's times include the walk. Read 1736 as 17:36. These are
illustrative times. I can board right up to the departure time.

Each train: when it leaves work, when it arrives at Central, and when I am at the
bus stop.

- train(1705, 1720, 1726)
- train(1712, 1728, 1734)
- train(1720, 1730, 1736)

Each bus: its name, when it leaves Central, and when it is at the school gate.

- bus(Local, 1728, 1756)
- bus(Express, 1735, 1750)
- bus(Riverside, 1740, 1803)

The school closes at six.

- pickupBy(1800)

## Rules

Compare the departure with the time I reach the stop.

### whyNot(?train, ?bus, "I reach the stop after the bus leaves", ?atStop, ?leaves) if

- train(?train, ?arrived, ?atStop)
- bus(?bus, ?leaves, ?atSchool)
- ?atStop > ?leaves

### whyNot(?train, ?bus, "I reach school after it closes", ?atSchool, ?closing) if

- train(?train, ?arrived, ?atStop)
- bus(?bus, ?leaves, ?atSchool)
- pickupBy(?closing)
- ?atStop <= ?leaves
- ?atSchool > ?closing

### inTime(?train, ?bus, ?atStop, ?leaves, ?atSchool) if

- train(?train, ?arrived, ?atStop)
- bus(?bus, ?leaves, ?atSchool)
- pickupBy(?closing)
- ?atStop <= ?leaves
- ?atSchool <= ?closing

Of the journeys that work, keep those with the latest train.

### canLeaveLater(?train) if

- inTime(?train, ?bus, ?stop, ?departure, ?time)
- inTime(?later, ?otherBus, ?otherStop, ?otherDeparture, ?otherTime)
- ?later > ?train

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool) if

- inTime(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)
- not canLeaveLater(?train)

## Questions

Which is the last train I can take, and which bus do I catch?

- take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

Why can't I take the 17:20 train?

- whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

## Checks

Follow the clock along the whole journey, and compare with the last train of
all the journeys that work.

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool) only if

- pickupBy(?closing)
- ?train < ?atStop
- ?atStop <= ?busLeaves
- ?busLeaves < ?atSchool
- ?atSchool <= ?closing
- ?train = max(?departure for inTime(?departure, ?anyBus, ?stop, ?leaves, ?arrives))

With every train, each bus gets me there in time or has one reason why not.

### train(?train, ?arrived, ?atStop) only if

- count(bus(?bus, ?leaves, ?atSchool)) = count(inTime(?train, ?anyBus, ?stop, ?departure, ?time)) + count(whyNot(?train, ?otherBus, ?reason, ?arrival, ?deadline))

## Expectations

- [x] inTime(1705, Local, 1726, 1728, 1756)
- [ ] take(1705, Local, 1726, 1728, 1756)
- [x] take(1712, Express, 1734, 1735, 1750)
- [ ] inTime(1720, Express, 1736, 1735, 1750)
- [ ] inTime(1720, Riverside, 1736, 1740, 1803)
```

## What eyemind concludes

Take the **17:12 train**. I reach the stop at 17:34, catch the Express
one minute later and get to school with ten minutes to spare.

```text
### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

- take(1712, Express, 1734, 1735, 1750)
```

The page also has checks, which look at the results in a second way:

```text
- [x] take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool): holds for 1 answer, shares the rules of inTime
- [x] train(?train, ?arrived, ?atStop): holds for 3 answers, shares only train
```

Why leave work eight minutes earlier? On the 17:20 train I reach the
platform at 17:30. By the time I get to the stop, the Express has gone.

```text
### whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

- whyNot(1720, Express, I reach the stop after the bus leaves, 1736, 1735)
- whyNot(1720, Local, I reach the stop after the bus leaves, 1736, 1728)
- whyNot(1720, Riverside, I reach school after it closes, 1803, 1800)
```

## What the proof establishes

The verdict is **checked**. No later train in this timetable has a bus
that meets both deadlines. The Riverside bus is still there when I
arrive, but it gets me to school three minutes late. The result assumes
the times in the facts, including the walk.

The [questions and answers](https://github.com/eyereasoner/eyemind/blob/main/examples/qa/pickup-md.md) can also
travel in one file, where each answer has its explanation and the proof stands at the end.
[Make that file in the playground](https://eyereasoner.github.io/eyemind/playground/#example=pickup-md&mode=--qa) with **Run**. Anyone who has
this page can check that file: an answer or explanation that was changed on the way makes the check fail.
For websites and datasets there is the same content as
[Schema.org data](https://github.com/eyereasoner/eyemind/blob/main/examples/qa/pickup-md.jsonld).

## Try it

```sh
node bin/eyemind.js --explain examples/pickup-md.md
node bin/eyemind.js --prove-and-check --to md examples/pickup-md.md
node bin/eyemind.js --qa examples/pickup-md.md > pickup-answers.md
node bin/eyemind.js --check-proof pickup-answers.md --to md examples/pickup-md.md
```

In the playground, choose **Edit source**. Change the Express departure
from 1735 to 1736 in the bus facts. Run it. The old expectation about
the 17:12 train fails. Remove the Expectations section and run again.
Now the 17:20 train works. I reach the stop at the very minute the
Express leaves, and I still get to school at 17:50.
