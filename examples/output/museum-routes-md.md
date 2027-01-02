## Answers

### certain sees(Alex, ?day, exhibit)

- certain sees(Alex, Monday, exhibit)

### open sees(Alex, ?day, exhibit)

- open sees(Alex, Tuesday, exhibit): enters(Alex, Tuesday, atrium), visits(Alex, Tuesday, gallery), never enters(Alex, Tuesday, east hall), never enters(Alex, Tuesday, west hall), never sees(Alex, Tuesday, exhibit), never visits(Alex, Tuesday, courtyard)

### open enters(Alex, Monday, ?hall)

- open enters(Alex, Monday, atrium): enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, atrium)
- open enters(Alex, Monday, east hall): enters(Alex, Monday, west hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, east hall)
- open enters(Alex, Monday, west hall): enters(Alex, Monday, atrium), enters(Alex, Monday, east hall), sees(Alex, Monday, exhibit), visits(Alex, Monday, courtyard), never enters(Alex, Monday, west hall)

## Check results

- [x] pass(?who, Monday): holds for 1 answer, shares only pass
- [x] pass(?who, Tuesday): holds for 1 answer, shares only pass
