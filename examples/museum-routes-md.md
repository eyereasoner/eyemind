<!-- A museum has forks, and nobody says which way a visitor takes. Shows `or` inside `or`, and `certain` for what holds on every
     route. See https://en.wikipedia.org/wiki/Disjunction_elimination -->

# Will Alex see the exhibit?

From the entrance you go to the courtyard **or** to the gallery. Each of them has a fork again.

## Facts

- pass(Alex, Monday)
- pass(Alex, Tuesday)

Halls with an open door to the exhibit.

- door(Monday, "east hall")
- door(Monday, "west hall")
- door(Monday, atrium)

On Tuesday the door of the atrium is closed.

- door(Tuesday, "east hall")
- door(Tuesday, "west hall")

## Rules

### visits(?who, ?day, courtyard) or visits(?who, ?day, gallery) if

- pass(?who, ?day)

### enters(?who, ?day, "east hall") or enters(?who, ?day, "west hall") if

- visits(?who, ?day, courtyard)

### enters(?who, ?day, "west hall") or enters(?who, ?day, atrium) if

- visits(?who, ?day, gallery)

### sees(?who, ?day, exhibit) if

- enters(?who, ?day, ?hall)
- door(?day, ?hall)

## Questions

- certain sees(Alex, ?day, exhibit)
- open sees(Alex, ?day, exhibit)
- open enters(Alex, Monday, ?hall)

## Checks

### pass(?who, Monday) only if

- certain sees(?who, Monday, exhibit)

On Tuesday something can go wrong.

### pass(?who, Tuesday) only if

- not certain sees(?who, Tuesday, exhibit)

## Expectations

- [x] certain sees(Alex, Monday, exhibit)
- [ ] certain sees(Alex, Tuesday, exhibit)
- [x] open visits(Alex, Monday, gallery)
- [x] open enters(Alex, Monday, "west hall")
