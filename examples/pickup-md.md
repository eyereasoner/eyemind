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
