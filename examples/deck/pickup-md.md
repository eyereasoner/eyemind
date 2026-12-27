# Can I get there before the doors close?

*The train arrives at 17:30. The Express leaves at 17:35. Can I catch it?*

[pickup-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/pickup-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pickup-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pickup-md.jsonld) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pickup-md.jsonld) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=pickup-md)

## The question

After-school care closes at six. What's the latest train I can take
from work to pick up my daughter? I have to change to a bus at Central.

## Historical background

In 2005, [Portland's TriMet and Google](https://en.wikipedia.org/wiki/GTFS)
put Portland's public transport timetable into a journey planner.
The timetable format grew into GTFS. Its
[transfer rules](https://gtfs.org/documentation/schedule/reference/#transferstxt)
can specify how much time a passenger needs to change services.
Here we can do the same check with a watch. The third column of the
train timetable tells us when we finish walking to the bus stop.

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

### train

| Leaves work | Arrives at Central | At bus stop after walk |
| ---: | ---: | ---: |
| 1705 | 1720 | 1726 |
| 1712 | 1728 | 1734 |
| 1720 | 1730 | 1736 |

### bus

| Bus | Leaves Central | At school gate |
| --- | ---: | ---: |
| Local | 1728 | 1756 |
| Express | 1735 | 1750 |
| Riverside | 1740 | 1803 |

### pickupBy

| Closing time |
| ---: |
| 1800 |

## Rules

Compare the departure with the time I reach the stop.

### whyNot(?train, ?bus, "I reach the stop after the bus leaves", ?atStop, ?leaves)

- train(?train, ?arrived, ?atStop)
- bus(?bus, ?leaves, ?atSchool)
- ?atStop > ?leaves

### whyNot(?train, ?bus, "I reach school after it closes", ?atSchool, ?closing)

- train(?train, ?arrived, ?atStop)
- bus(?bus, ?leaves, ?atSchool)
- pickupBy(?closing)
- ?atStop <= ?leaves
- ?atSchool > ?closing

### inTime(?train, ?bus, ?atStop, ?leaves, ?atSchool)

- train(?train, ?arrived, ?atStop)
- bus(?bus, ?leaves, ?atSchool)
- pickupBy(?closing)
- ?atStop <= ?leaves
- ?atSchool <= ?closing

Of the journeys that work, keep those with the latest train.

### canLeaveLater(?train)

- inTime(?train, ?bus, ?stop, ?departure, ?time)
- inTime(?later, ?otherBus, ?otherStop, ?otherDeparture, ?otherTime)
- ?later > ?train

### take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)

- inTime(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)
- not canLeaveLater(?train)

## Questions

- take(?train, ?bus, ?atStop, ?busLeaves, ?atSchool)
- whyNot(1720, ?bus, ?reason, ?arrival, ?deadline)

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
| train | bus | atStop | busLeaves | atSchool |
| --- | --- | --- | --- | --- |
| 1712 | Express | 1734 | 1735 | 1750 |
```

Why leave work eight minutes earlier? On the 17:20 train I reach the
platform at 17:30. By the time I get to the stop, the Express has gone.

```text
| bus | reason | arrival | deadline |
| --- | --- | --- | --- |
| Express | "I reach the stop after the bus leaves" | 1736 | 1735 |
| Local | "I reach the stop after the bus leaves" | 1736 | 1728 |
| Riverside | "I reach school after it closes" | 1803 | 1800 |
```

## What the proof establishes

The verdict is **checked**. No later train in this timetable has a bus
that meets both deadlines. The Riverside bus is still there when I
arrive, but it gets me to school three minutes late. The result assumes
the times in the tables, including the walk.

## Try it

```sh
node bin/eyemind.js --explain examples/pickup-md.md
node bin/eyemind.js --prove-and-check examples/pickup-md.md
```

In the playground, choose **Edit source**. Change the Express departure
from 1735 to 1736 in the bus table. Run it. The old expectation about
the 17:12 train fails. Remove the Expectations section and run again.
Now the 17:20 train works. I reach the stop at the very minute the
Express leaves, and I still get to school at 17:50.
