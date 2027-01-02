# Proof in Logic Markdown

## Answers

### over(?station, ?hour, ?more)

- over(Stationsplein, 8, 5)
- over(Stationsplein, 9, 31)
- over(Havenkade, 9, 14)
- over(Havenkade, 10, 2)

### times(?station, ?number)

- times(Stationsplein, 2)
- times(Parkweg, 0)
- times(Havenkade, 2)

### highest(?station, ?value)

- highest(Stationsplein, 231)
- highest(Parkweg, 81)
- highest(Havenkade, 214)

### gap(?station, ?hour, ?reason)

- gap(Stationsplein, 10, maintenance)
- gap(Parkweg, 9, nobody knows)

## Check results

### cell(?station, ?hour, ?value)

- [x] cell(Stationsplein, 7, 148)
- [x] cell(Stationsplein, 8, 205)
- [x] cell(Stationsplein, 9, 231)
- [x] cell(Stationsplein, 10, none)
- [x] cell(Stationsplein, 11, 187)
- [x] cell(Parkweg, 7, 64)
- [x] cell(Parkweg, 8, 81)
- [x] cell(Parkweg, 9, none)
- [x] cell(Parkweg, 10, 77)
- [x] cell(Parkweg, 11, 70)
- [x] cell(Havenkade, 7, 176)
- [x] cell(Havenkade, 8, 199)
- [x] cell(Havenkade, 9, 214)
- [x] cell(Havenkade, 10, 202)
- [x] cell(Havenkade, 11, 168)

### highest(?station, ?value)

- [x] highest(Stationsplein, 231)
- [x] highest(Parkweg, 81)
- [x] highest(Havenkade, 214)

## Steps

### question 1(Stationsplein, 8, 5)

Clause 15, line 65:

?station = Stationsplein, ?hour = 8, ?more = 5

- over(Stationsplein, 8, 5)

### over(Stationsplein, 8, 5)

Clause 10, line 34:

?station = Stationsplein, ?hour = 8, ?value = 205, ?limit = 200, ?more = 5

- measured(Stationsplein, 8, 205)
- limit(200)
- ?value must be a number or a date
- ?limit must be a number or a date
- 205 \> 200
- ?value must be a number
- ?limit must be a number
- 5 = 205 - 200

### measured(Stationsplein, 8, 205)

Clause 9, line 29:

?station = Stationsplein, ?hour = 8, ?value = 205

- cell(Stationsplein, 8, 205)
- 205 \!= none

### cell(Stationsplein, 8, 205)

Clause 8, line 24:

?station = Stationsplein, ?row = \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\], ?hour = 8, ?value = 205

- row(Stationsplein, \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- \[8, 205\] in \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\]

### question 1(Stationsplein, 9, 31)

Clause 15, line 65:

?station = Stationsplein, ?hour = 9, ?more = 31

- over(Stationsplein, 9, 31)

### over(Stationsplein, 9, 31)

Clause 10, line 34:

?station = Stationsplein, ?hour = 9, ?value = 231, ?limit = 200, ?more = 31

- measured(Stationsplein, 9, 231)
- limit(200)
- ?value must be a number or a date
- ?limit must be a number or a date
- 231 \> 200
- ?value must be a number
- ?limit must be a number
- 31 = 231 - 200

### measured(Stationsplein, 9, 231)

Clause 9, line 29:

?station = Stationsplein, ?hour = 9, ?value = 231

- cell(Stationsplein, 9, 231)
- 231 \!= none

### cell(Stationsplein, 9, 231)

Clause 8, line 24:

?station = Stationsplein, ?row = \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\], ?hour = 9, ?value = 231

- row(Stationsplein, \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- \[9, 231\] in \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\]

### question 1(Havenkade, 9, 14)

Clause 15, line 65:

?station = Havenkade, ?hour = 9, ?more = 14

- over(Havenkade, 9, 14)

### over(Havenkade, 9, 14)

Clause 10, line 34:

?station = Havenkade, ?hour = 9, ?value = 214, ?limit = 200, ?more = 14

- measured(Havenkade, 9, 214)
- limit(200)
- ?value must be a number or a date
- ?limit must be a number or a date
- 214 \> 200
- ?value must be a number
- ?limit must be a number
- 14 = 214 - 200

### measured(Havenkade, 9, 214)

Clause 9, line 29:

?station = Havenkade, ?hour = 9, ?value = 214

- cell(Havenkade, 9, 214)
- 214 \!= none

### cell(Havenkade, 9, 214)

Clause 8, line 24:

?station = Havenkade, ?row = \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\], ?hour = 9, ?value = 214

- row(Havenkade, \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- \[9, 214\] in \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\]

### question 1(Havenkade, 10, 2)

Clause 15, line 65:

?station = Havenkade, ?hour = 10, ?more = 2

- over(Havenkade, 10, 2)

### over(Havenkade, 10, 2)

Clause 10, line 34:

?station = Havenkade, ?hour = 10, ?value = 202, ?limit = 200, ?more = 2

- measured(Havenkade, 10, 202)
- limit(200)
- ?value must be a number or a date
- ?limit must be a number or a date
- 202 \> 200
- ?value must be a number
- ?limit must be a number
- 2 = 202 - 200

### measured(Havenkade, 10, 202)

Clause 9, line 29:

?station = Havenkade, ?hour = 10, ?value = 202

- cell(Havenkade, 10, 202)
- 202 \!= none

### cell(Havenkade, 10, 202)

Clause 8, line 24:

?station = Havenkade, ?row = \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\], ?hour = 10, ?value = 202

- row(Havenkade, \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- \[10, 202\] in \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\]

### measured(Stationsplein, 7, 148)

Clause 9, line 29:

?station = Stationsplein, ?hour = 7, ?value = 148

- cell(Stationsplein, 7, 148)
- 148 \!= none

### cell(Stationsplein, 7, 148)

Clause 8, line 24:

?station = Stationsplein, ?row = \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\], ?hour = 7, ?value = 148

- row(Stationsplein, \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- \[7, 148\] in \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\]

### measured(Stationsplein, 11, 187)

Clause 9, line 29:

?station = Stationsplein, ?hour = 11, ?value = 187

- cell(Stationsplein, 11, 187)
- 187 \!= none

### cell(Stationsplein, 11, 187)

Clause 8, line 24:

?station = Stationsplein, ?row = \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\], ?hour = 11, ?value = 187

- row(Stationsplein, \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- \[11, 187\] in \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\]

### measured(Parkweg, 7, 64)

Clause 9, line 29:

?station = Parkweg, ?hour = 7, ?value = 64

- cell(Parkweg, 7, 64)
- 64 \!= none

### cell(Parkweg, 7, 64)

Clause 8, line 24:

?station = Parkweg, ?row = \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\], ?hour = 7, ?value = 64

- row(Parkweg, \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- \[7, 64\] in \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\]

### measured(Parkweg, 8, 81)

Clause 9, line 29:

?station = Parkweg, ?hour = 8, ?value = 81

- cell(Parkweg, 8, 81)
- 81 \!= none

### cell(Parkweg, 8, 81)

Clause 8, line 24:

?station = Parkweg, ?row = \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\], ?hour = 8, ?value = 81

- row(Parkweg, \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- \[8, 81\] in \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\]

### measured(Parkweg, 10, 77)

Clause 9, line 29:

?station = Parkweg, ?hour = 10, ?value = 77

- cell(Parkweg, 10, 77)
- 77 \!= none

### cell(Parkweg, 10, 77)

Clause 8, line 24:

?station = Parkweg, ?row = \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\], ?hour = 10, ?value = 77

- row(Parkweg, \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- \[10, 77\] in \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\]

### measured(Parkweg, 11, 70)

Clause 9, line 29:

?station = Parkweg, ?hour = 11, ?value = 70

- cell(Parkweg, 11, 70)
- 70 \!= none

### cell(Parkweg, 11, 70)

Clause 8, line 24:

?station = Parkweg, ?row = \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\], ?hour = 11, ?value = 70

- row(Parkweg, \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- \[11, 70\] in \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\]

### measured(Havenkade, 7, 176)

Clause 9, line 29:

?station = Havenkade, ?hour = 7, ?value = 176

- cell(Havenkade, 7, 176)
- 176 \!= none

### cell(Havenkade, 7, 176)

Clause 8, line 24:

?station = Havenkade, ?row = \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\], ?hour = 7, ?value = 176

- row(Havenkade, \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- \[7, 176\] in \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\]

### measured(Havenkade, 8, 199)

Clause 9, line 29:

?station = Havenkade, ?hour = 8, ?value = 199

- cell(Havenkade, 8, 199)
- 199 \!= none

### cell(Havenkade, 8, 199)

Clause 8, line 24:

?station = Havenkade, ?row = \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\], ?hour = 8, ?value = 199

- row(Havenkade, \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- \[8, 199\] in \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\]

### measured(Havenkade, 11, 168)

Clause 9, line 29:

?station = Havenkade, ?hour = 11, ?value = 168

- cell(Havenkade, 11, 168)
- 168 \!= none

### cell(Havenkade, 11, 168)

Clause 8, line 24:

?station = Havenkade, ?row = \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\], ?hour = 11, ?value = 168

- row(Havenkade, \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- \[11, 168\] in \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\]

### cell(Stationsplein, 10, none)

Clause 8, line 24:

?station = Stationsplein, ?row = \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\], ?hour = 10, ?value = none

- row(Stationsplein, \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- \[10, none\] in \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\]

### cell(Parkweg, 9, none)

Clause 8, line 24:

?station = Parkweg, ?row = \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\], ?hour = 9, ?value = none

- row(Parkweg, \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- \[9, none\] in \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\]

### question 2(Stationsplein, 2)

Clause 17, line 66:

?station = Stationsplein, ?number = 2

- times(Stationsplein, 2)

### times(Stationsplein, 2)

Clause 11, line 41:

?station = Stationsplein, ?row = \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\], ?hour = ?A, ?more = ?B, `List0` = \[\[8, 5\], \[9, 31\]\], ?number = 2

- row(Stationsplein, \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- every \[?A, ?B\] for over(Stationsplein, ?A, ?B): \[\[8, 5\], \[9, 31\]\]
- 2 = count(\[\[8, 5\], \[9, 31\]\])

### question 2(Parkweg, 0)

Clause 17, line 66:

?station = Parkweg, ?number = 0

- times(Parkweg, 0)

### times(Parkweg, 0)

Clause 11, line 41:

?station = Parkweg, ?row = \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\], ?hour = ?A, ?more = ?B, `List0` = "\[\]", ?number = 0

- row(Parkweg, \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- every \[?A, ?B\] for over(Parkweg, ?A, ?B): \[\]
- 0 = count(\[\])

### question 2(Havenkade, 2)

Clause 17, line 66:

?station = Havenkade, ?number = 2

- times(Havenkade, 2)

### times(Havenkade, 2)

Clause 11, line 41:

?station = Havenkade, ?row = \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\], ?hour = ?A, ?more = ?B, `List0` = \[\[9, 14\], \[10, 2\]\], ?number = 2

- row(Havenkade, \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- every \[?A, ?B\] for over(Havenkade, ?A, ?B): \[\[9, 14\], \[10, 2\]\]
- 2 = count(\[\[9, 14\], \[10, 2\]\])

### question 3(Stationsplein, 231)

Clause 19, line 67:

?station = Stationsplein, ?value = 231

- highest(Stationsplein, 231)

### highest(Stationsplein, 231)

Clause 12, line 46:

?station = Stationsplein, ?row = \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\], ?any = ?C, ?hour = ?D, `List0` = \[148, 187, 205, 231\], ?value = 231

- row(Stationsplein, \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- every ?C for measured(Stationsplein, ?D, ?C), ?any must be a number or a date: \[148, 187, 205, 231\]
- 231 = max(\[148, 187, 205, 231\])

### 231 = max(\[148, 187, 205, 231\])

Clause 223:

`A` = 148, `As` = \[187, 205, 231\], `V` = 231

- md:furthest(max, \[187, 205, 231\], 148, 231)

### question 3(Parkweg, 81)

Clause 19, line 67:

?station = Parkweg, ?value = 81

- highest(Parkweg, 81)

### highest(Parkweg, 81)

Clause 12, line 46:

?station = Parkweg, ?row = \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\], ?any = ?C, ?hour = ?D, `List0` = \[64, 70, 77, 81\], ?value = 81

- row(Parkweg, \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- every ?C for measured(Parkweg, ?D, ?C), ?any must be a number or a date: \[64, 70, 77, 81\]
- 81 = max(\[64, 70, 77, 81\])

### 81 = max(\[64, 70, 77, 81\])

Clause 223:

`A` = 64, `As` = \[70, 77, 81\], `V` = 81

- md:furthest(max, \[70, 77, 81\], 64, 81)

### question 3(Havenkade, 214)

Clause 19, line 67:

?station = Havenkade, ?value = 214

- highest(Havenkade, 214)

### highest(Havenkade, 214)

Clause 12, line 46:

?station = Havenkade, ?row = \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\], ?any = ?C, ?hour = ?D, `List0` = \[168, 176, 199, 202, 214\], ?value = 214

- row(Havenkade, \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- every ?C for measured(Havenkade, ?D, ?C), ?any must be a number or a date: \[168, 176, 199, 202, 214\]
- 214 = max(\[168, 176, 199, 202, 214\])

### 214 = max(\[168, 176, 199, 202, 214\])

Clause 223:

`A` = 168, `As` = \[176, 199, 202, 214\], `V` = 214

- md:furthest(max, \[176, 199, 202, 214\], 168, 214)

### question 4(Stationsplein, 10, maintenance)

Clause 21, line 68:

?station = Stationsplein, ?hour = 10, ?reason = maintenance

- gap(Stationsplein, 10, maintenance)

### gap(Stationsplein, 10, maintenance)

Clause 13, line 51:

?station = Stationsplein, ?hour = 10, ?hours = \[10\]

- cell(Stationsplein, 10, none)
- maintenance(Stationsplein, \[10\])
- 10 in \[10\]

### question 4(Parkweg, 9, nobody knows)

Clause 21, line 68:

?station = Parkweg, ?hour = 9, ?reason = nobody knows

- gap(Parkweg, 9, nobody knows)

### gap(Parkweg, 9, nobody knows)

Clause 14, line 57:

?station = Parkweg, ?hour = 9, ?hours = "\[\]"

- cell(Parkweg, 9, none)
- maintenance(Parkweg, "\[\]")
- 9 not in "\[\]"

### check 1 holds(Stationsplein, 7, 148)

Clause 23, line 74:

?station = Stationsplein, ?hour = 7, ?value = 148, ?any = ?E, `List0` = \[148\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Stationsplein, 7, 148)
- every ?E for measured(Stationsplein, 7, ?E): \[148\]
- 1 = count(\[148\])
- every ?F for gap(Stationsplein, 7, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Stationsplein, 8, 205)

Clause 23, line 74:

?station = Stationsplein, ?hour = 8, ?value = 205, ?any = ?E, `List0` = \[205\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Stationsplein, 8, 205)
- every ?E for measured(Stationsplein, 8, ?E): \[205\]
- 1 = count(\[205\])
- every ?F for gap(Stationsplein, 8, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Stationsplein, 9, 231)

Clause 23, line 74:

?station = Stationsplein, ?hour = 9, ?value = 231, ?any = ?E, `List0` = \[231\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Stationsplein, 9, 231)
- every ?E for measured(Stationsplein, 9, ?E): \[231\]
- 1 = count(\[231\])
- every ?F for gap(Stationsplein, 9, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Stationsplein, 10, none)

Clause 23, line 74:

?station = Stationsplein, ?hour = 10, ?value = none, ?any = ?E, `List0` = "\[\]", `Total0` = 0, ?reason = ?F, `List1` = \[maintenance\], `Total1` = 1

- cell(Stationsplein, 10, none)
- every ?E for measured(Stationsplein, 10, ?E): \[\]
- 0 = count(\[\])
- every ?F for gap(Stationsplein, 10, ?F): \[maintenance\]
- 1 = count(\[maintenance\])
- 0 + 1 = 1

### check 1 holds(Stationsplein, 11, 187)

Clause 23, line 74:

?station = Stationsplein, ?hour = 11, ?value = 187, ?any = ?E, `List0` = \[187\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Stationsplein, 11, 187)
- every ?E for measured(Stationsplein, 11, ?E): \[187\]
- 1 = count(\[187\])
- every ?F for gap(Stationsplein, 11, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Parkweg, 7, 64)

Clause 23, line 74:

?station = Parkweg, ?hour = 7, ?value = 64, ?any = ?E, `List0` = \[64\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Parkweg, 7, 64)
- every ?E for measured(Parkweg, 7, ?E): \[64\]
- 1 = count(\[64\])
- every ?F for gap(Parkweg, 7, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Parkweg, 8, 81)

Clause 23, line 74:

?station = Parkweg, ?hour = 8, ?value = 81, ?any = ?E, `List0` = \[81\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Parkweg, 8, 81)
- every ?E for measured(Parkweg, 8, ?E): \[81\]
- 1 = count(\[81\])
- every ?F for gap(Parkweg, 8, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Parkweg, 9, none)

Clause 23, line 74:

?station = Parkweg, ?hour = 9, ?value = none, ?any = ?E, `List0` = "\[\]", `Total0` = 0, ?reason = ?F, `List1` = \[nobody knows\], `Total1` = 1

- cell(Parkweg, 9, none)
- every ?E for measured(Parkweg, 9, ?E): \[\]
- 0 = count(\[\])
- every ?F for gap(Parkweg, 9, ?F): \[nobody knows\]
- 1 = count(\[nobody knows\])
- 0 + 1 = 1

### check 1 holds(Parkweg, 10, 77)

Clause 23, line 74:

?station = Parkweg, ?hour = 10, ?value = 77, ?any = ?E, `List0` = \[77\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Parkweg, 10, 77)
- every ?E for measured(Parkweg, 10, ?E): \[77\]
- 1 = count(\[77\])
- every ?F for gap(Parkweg, 10, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Parkweg, 11, 70)

Clause 23, line 74:

?station = Parkweg, ?hour = 11, ?value = 70, ?any = ?E, `List0` = \[70\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Parkweg, 11, 70)
- every ?E for measured(Parkweg, 11, ?E): \[70\]
- 1 = count(\[70\])
- every ?F for gap(Parkweg, 11, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Havenkade, 7, 176)

Clause 23, line 74:

?station = Havenkade, ?hour = 7, ?value = 176, ?any = ?E, `List0` = \[176\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Havenkade, 7, 176)
- every ?E for measured(Havenkade, 7, ?E): \[176\]
- 1 = count(\[176\])
- every ?F for gap(Havenkade, 7, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Havenkade, 8, 199)

Clause 23, line 74:

?station = Havenkade, ?hour = 8, ?value = 199, ?any = ?E, `List0` = \[199\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Havenkade, 8, 199)
- every ?E for measured(Havenkade, 8, ?E): \[199\]
- 1 = count(\[199\])
- every ?F for gap(Havenkade, 8, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Havenkade, 9, 214)

Clause 23, line 74:

?station = Havenkade, ?hour = 9, ?value = 214, ?any = ?E, `List0` = \[214\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Havenkade, 9, 214)
- every ?E for measured(Havenkade, 9, ?E): \[214\]
- 1 = count(\[214\])
- every ?F for gap(Havenkade, 9, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Havenkade, 10, 202)

Clause 23, line 74:

?station = Havenkade, ?hour = 10, ?value = 202, ?any = ?E, `List0` = \[202\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Havenkade, 10, 202)
- every ?E for measured(Havenkade, 10, ?E): \[202\]
- 1 = count(\[202\])
- every ?F for gap(Havenkade, 10, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 1 holds(Havenkade, 11, 168)

Clause 23, line 74:

?station = Havenkade, ?hour = 11, ?value = 168, ?any = ?E, `List0` = \[168\], `Total0` = 1, ?reason = ?F, `List1` = "\[\]", `Total1` = 0

- cell(Havenkade, 11, 168)
- every ?E for measured(Havenkade, 11, ?E): \[168\]
- 1 = count(\[168\])
- every ?F for gap(Havenkade, 11, ?F): \[\]
- 0 = count(\[\])
- 1 + 0 = 1

### check 2 holds(Stationsplein, 231)

Clause 27, line 78:

?station = Stationsplein, ?value = 231, ?hour = 9

- highest(Stationsplein, 231)
- cell(Stationsplein, 9, 231)
- ?value must be a number or a date
- 231 \< 232

### check 2 holds(Parkweg, 81)

Clause 27, line 78:

?station = Parkweg, ?value = 81, ?hour = 8

- highest(Parkweg, 81)
- cell(Parkweg, 8, 81)
- ?value must be a number or a date
- 81 \< 232

### check 2 holds(Havenkade, 214)

Clause 27, line 78:

?station = Havenkade, ?value = 214, ?hour = 9

- highest(Havenkade, 214)
- cell(Havenkade, 9, 214)
- ?value must be a number or a date
- 214 \< 232

## Derived facts

### question 1(?G, ?H, ?I)

- question 1(Stationsplein, 8, 5)
- question 1(Stationsplein, 9, 31)
- question 1(Havenkade, 9, 14)
- question 1(Havenkade, 10, 2)

### over(?G, ?H, ?I)

- over(Stationsplein, 8, 5)
- over(Stationsplein, 9, 31)
- over(Havenkade, 9, 14)
- over(Havenkade, 10, 2)

### measured(?G, ?H, ?I)

- measured(Stationsplein, 7, 148)
- measured(Stationsplein, 8, 205)
- measured(Stationsplein, 9, 231)
- measured(Stationsplein, 11, 187)
- measured(Parkweg, 7, 64)
- measured(Parkweg, 8, 81)
- measured(Parkweg, 10, 77)
- measured(Parkweg, 11, 70)
- measured(Havenkade, 7, 176)
- measured(Havenkade, 8, 199)
- measured(Havenkade, 9, 214)
- measured(Havenkade, 10, 202)
- measured(Havenkade, 11, 168)

### cell(?G, ?H, ?I)

- cell(Stationsplein, 7, 148)
- cell(Stationsplein, 8, 205)
- cell(Stationsplein, 9, 231)
- cell(Stationsplein, 10, none)
- cell(Stationsplein, 11, 187)
- cell(Parkweg, 7, 64)
- cell(Parkweg, 8, 81)
- cell(Parkweg, 9, none)
- cell(Parkweg, 10, 77)
- cell(Parkweg, 11, 70)
- cell(Havenkade, 7, 176)
- cell(Havenkade, 8, 199)
- cell(Havenkade, 9, 214)
- cell(Havenkade, 10, 202)
- cell(Havenkade, 11, 168)

### question 2(?G, ?H)

- question 2(Stationsplein, 2)
- question 2(Parkweg, 0)
- question 2(Havenkade, 2)

### times(?G, ?H)

- times(Stationsplein, 2)
- times(Parkweg, 0)
- times(Havenkade, 2)

### question 3(?G, ?H)

- question 3(Stationsplein, 231)
- question 3(Parkweg, 81)
- question 3(Havenkade, 214)

### highest(?G, ?H)

- highest(Stationsplein, 231)
- highest(Parkweg, 81)
- highest(Havenkade, 214)

### question 4(?G, ?H, ?I)

- question 4(Stationsplein, 10, maintenance)
- question 4(Parkweg, 9, nobody knows)

### gap(?G, ?H, ?I)

- gap(Stationsplein, 10, maintenance)
- gap(Parkweg, 9, nobody knows)

### check 1 holds(?G, ?H, ?I)

- check 1 holds(Stationsplein, 7, 148)
- check 1 holds(Stationsplein, 8, 205)
- check 1 holds(Stationsplein, 9, 231)
- check 1 holds(Stationsplein, 10, none)
- check 1 holds(Stationsplein, 11, 187)
- check 1 holds(Parkweg, 7, 64)
- check 1 holds(Parkweg, 8, 81)
- check 1 holds(Parkweg, 9, none)
- check 1 holds(Parkweg, 10, 77)
- check 1 holds(Parkweg, 11, 70)
- check 1 holds(Havenkade, 7, 176)
- check 1 holds(Havenkade, 8, 199)
- check 1 holds(Havenkade, 9, 214)
- check 1 holds(Havenkade, 10, 202)
- check 1 holds(Havenkade, 11, 168)

### check 1 fails(?G, ?H, ?I)

No answers.

### check 2 holds(?G, ?H)

- check 2 holds(Stationsplein, 231)
- check 2 holds(Parkweg, 81)
- check 2 holds(Havenkade, 214)

### check 2 fails(?G, ?H)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(Stationsplein, 8, 5)
- question 1(Stationsplein, 9, 31)
- question 1(Havenkade, 9, 14)
- question 1(Havenkade, 10, 2)

### over(?D, ?E, ?F)

- over(Stationsplein, 8, 5)
- over(Stationsplein, 9, 31)
- over(Havenkade, 9, 14)
- over(Havenkade, 10, 2)

### measured(?G, ?H, ?I)

- measured(Stationsplein, 7, 148)
- measured(Stationsplein, 8, 205)
- measured(Stationsplein, 9, 231)
- measured(Stationsplein, 11, 187)
- measured(Parkweg, 7, 64)
- measured(Parkweg, 8, 81)
- measured(Parkweg, 10, 77)
- measured(Parkweg, 11, 70)
- measured(Havenkade, 7, 176)
- measured(Havenkade, 8, 199)
- measured(Havenkade, 9, 214)
- measured(Havenkade, 10, 202)
- measured(Havenkade, 11, 168)

### md:ordered(148)

Yes.

### md:number(148)

Yes.

### md:ordered(200)

Yes.

### md:number(200)

Yes.

### md:compare(gt, 148, 200)

No.

### md:order(148, 200, ?J)

- md:order(148, 200, "\<")

### md:srl\_compare(148, 200, ?K)

- md:srl\_compare(148, 200, "\<")

### md:ordered(205)

Yes.

### md:number(205)

Yes.

### md:compare(gt, 205, 200)

Yes.

### md:order(205, 200, ?L)

- md:order(205, 200, "\>")

### md:srl\_compare(205, 200, ?M)

- md:srl\_compare(205, 200, "\>")

### md:is(?N, md:native(`sub(205, 200)`, \[205, 200\]))

- md:is(5, md:native(`sub(205, 200)`, \[205, 200\]))

### md:eval(md:native(`sub(205, 200)`, \[205, 200\]), ?O)

- md:eval(md:native(`sub(205, 200)`, \[205, 200\]), 5)

### md:all\_native(\[205, 200\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:ordered(231)

Yes.

### md:number(231)

Yes.

### md:compare(gt, 231, 200)

Yes.

### md:order(231, 200, ?P)

- md:order(231, 200, "\>")

### md:srl\_compare(231, 200, ?Q)

- md:srl\_compare(231, 200, "\>")

### md:is(?N, md:native(`sub(231, 200)`, \[231, 200\]))

- md:is(31, md:native(`sub(231, 200)`, \[231, 200\]))

### md:eval(md:native(`sub(231, 200)`, \[231, 200\]), ?R)

- md:eval(md:native(`sub(231, 200)`, \[231, 200\]), 31)

### md:all\_native(\[231, 200\])

Yes.

### md:ordered(187)

Yes.

### md:number(187)

Yes.

### md:compare(gt, 187, 200)

No.

### md:order(187, 200, ?S)

- md:order(187, 200, "\<")

### md:srl\_compare(187, 200, ?T)

- md:srl\_compare(187, 200, "\<")

### md:ordered(64)

Yes.

### md:number(64)

Yes.

### md:compare(gt, 64, 200)

No.

### md:order(64, 200, ?U)

- md:order(64, 200, "\<")

### md:srl\_compare(64, 200, ?V)

- md:srl\_compare(64, 200, "\<")

### md:ordered(81)

Yes.

### md:number(81)

Yes.

### md:compare(gt, 81, 200)

No.

### md:order(81, 200, ?W)

- md:order(81, 200, "\<")

### md:srl\_compare(81, 200, ?X)

- md:srl\_compare(81, 200, "\<")

### md:ordered(77)

Yes.

### md:number(77)

Yes.

### md:compare(gt, 77, 200)

No.

### md:order(77, 200, ?Y)

- md:order(77, 200, "\<")

### md:srl\_compare(77, 200, ?Z)

- md:srl\_compare(77, 200, "\<")

### md:ordered(70)

Yes.

### md:number(70)

Yes.

### md:compare(gt, 70, 200)

No.

### md:order(70, 200, ?A1)

- md:order(70, 200, "\<")

### md:srl\_compare(70, 200, ?B1)

- md:srl\_compare(70, 200, "\<")

### md:ordered(176)

Yes.

### md:number(176)

Yes.

### md:compare(gt, 176, 200)

No.

### md:order(176, 200, ?C1)

- md:order(176, 200, "\<")

### md:srl\_compare(176, 200, ?D1)

- md:srl\_compare(176, 200, "\<")

### md:ordered(199)

Yes.

### md:number(199)

Yes.

### md:compare(gt, 199, 200)

No.

### md:order(199, 200, ?E1)

- md:order(199, 200, "\<")

### md:srl\_compare(199, 200, ?F1)

- md:srl\_compare(199, 200, "\<")

### md:ordered(214)

Yes.

### md:number(214)

Yes.

### md:compare(gt, 214, 200)

Yes.

### md:order(214, 200, ?G1)

- md:order(214, 200, "\>")

### md:srl\_compare(214, 200, ?H1)

- md:srl\_compare(214, 200, "\>")

### md:is(?N, md:native(`sub(214, 200)`, \[214, 200\]))

- md:is(14, md:native(`sub(214, 200)`, \[214, 200\]))

### md:eval(md:native(`sub(214, 200)`, \[214, 200\]), ?I1)

- md:eval(md:native(`sub(214, 200)`, \[214, 200\]), 14)

### md:all\_native(\[214, 200\])

Yes.

### md:ordered(202)

Yes.

### md:number(202)

Yes.

### md:compare(gt, 202, 200)

Yes.

### md:order(202, 200, ?J1)

- md:order(202, 200, "\>")

### md:srl\_compare(202, 200, ?K1)

- md:srl\_compare(202, 200, "\>")

### md:is(?N, md:native(`sub(202, 200)`, \[202, 200\]))

- md:is(2, md:native(`sub(202, 200)`, \[202, 200\]))

### md:eval(md:native(`sub(202, 200)`, \[202, 200\]), ?L1)

- md:eval(md:native(`sub(202, 200)`, \[202, 200\]), 2)

### md:all\_native(\[202, 200\])

Yes.

### md:ordered(168)

Yes.

### md:number(168)

Yes.

### md:compare(gt, 168, 200)

No.

### md:order(168, 200, ?M1)

- md:order(168, 200, "\<")

### md:srl\_compare(168, 200, ?N1)

- md:srl\_compare(168, 200, "\<")

### cell(?O1, ?P1, ?Q1)

- cell(Stationsplein, 7, 148)
- cell(Stationsplein, 8, 205)
- cell(Stationsplein, 9, 231)
- cell(Stationsplein, 10, none)
- cell(Stationsplein, 11, 187)
- cell(Parkweg, 7, 64)
- cell(Parkweg, 8, 81)
- cell(Parkweg, 9, none)
- cell(Parkweg, 10, 77)
- cell(Parkweg, 11, 70)
- cell(Havenkade, 7, 176)
- cell(Havenkade, 8, 199)
- cell(Havenkade, 9, 214)
- cell(Havenkade, 10, 202)
- cell(Havenkade, 11, 168)

### md:in(\[?R1, ?S1\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])

- md:in(\[7, 148\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:in(\[8, 205\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:in(\[9, 231\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:in(\[10, none\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:in(\[11, 187\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])

### md:list(\[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])

Yes.

### md:member(\[?T1, ?U1\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])

- md:member(\[7, 148\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[8, 205\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[9, 231\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[10, none\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[11, 187\], \[\[7, 148\], \[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])

### md:member(\[?V1, ?W1\], \[\[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])

- md:member(\[8, 205\], \[\[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[9, 231\], \[\[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[10, none\], \[\[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[11, 187\], \[\[8, 205\], \[9, 231\], \[10, none\], \[11, 187\]\])

### md:member(\[?X1, ?Y1\], \[\[9, 231\], \[10, none\], \[11, 187\]\])

- md:member(\[9, 231\], \[\[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[10, none\], \[\[9, 231\], \[10, none\], \[11, 187\]\])
- md:member(\[11, 187\], \[\[9, 231\], \[10, none\], \[11, 187\]\])

### md:member(\[?Z1, ?A2\], \[\[10, none\], \[11, 187\]\])

- md:member(\[10, none\], \[\[10, none\], \[11, 187\]\])
- md:member(\[11, 187\], \[\[10, none\], \[11, 187\]\])

### md:member(\[?B2, ?C2\], \[\[11, 187\]\])

- md:member(\[11, 187\], \[\[11, 187\]\])

### md:member(\[?D2, ?E2\], "\[\]")

No answers.

### md:in(\[?R1, ?S1\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])

- md:in(\[7, 64\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:in(\[8, 81\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:in(\[9, none\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:in(\[10, 77\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:in(\[11, 70\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])

### md:list(\[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])

Yes.

### md:member(\[?F2, ?G2\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])

- md:member(\[7, 64\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[8, 81\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[9, none\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[10, 77\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[11, 70\], \[\[7, 64\], \[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])

### md:member(\[?H2, ?I2\], \[\[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])

- md:member(\[8, 81\], \[\[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[9, none\], \[\[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[10, 77\], \[\[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[11, 70\], \[\[8, 81\], \[9, none\], \[10, 77\], \[11, 70\]\])

### md:member(\[?J2, ?K2\], \[\[9, none\], \[10, 77\], \[11, 70\]\])

- md:member(\[9, none\], \[\[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[10, 77\], \[\[9, none\], \[10, 77\], \[11, 70\]\])
- md:member(\[11, 70\], \[\[9, none\], \[10, 77\], \[11, 70\]\])

### md:member(\[?L2, ?M2\], \[\[10, 77\], \[11, 70\]\])

- md:member(\[10, 77\], \[\[10, 77\], \[11, 70\]\])
- md:member(\[11, 70\], \[\[10, 77\], \[11, 70\]\])

### md:member(\[?N2, ?O2\], \[\[11, 70\]\])

- md:member(\[11, 70\], \[\[11, 70\]\])

### md:in(\[?R1, ?S1\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])

- md:in(\[7, 176\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:in(\[8, 199\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:in(\[9, 214\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:in(\[10, 202\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:in(\[11, 168\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])

### md:list(\[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])

Yes.

### md:member(\[?P2, ?Q2\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])

- md:member(\[7, 176\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[8, 199\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[9, 214\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[10, 202\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[11, 168\], \[\[7, 176\], \[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])

### md:member(\[?R2, ?S2\], \[\[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])

- md:member(\[8, 199\], \[\[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[9, 214\], \[\[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[10, 202\], \[\[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[11, 168\], \[\[8, 199\], \[9, 214\], \[10, 202\], \[11, 168\]\])

### md:member(\[?T2, ?U2\], \[\[9, 214\], \[10, 202\], \[11, 168\]\])

- md:member(\[9, 214\], \[\[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[10, 202\], \[\[9, 214\], \[10, 202\], \[11, 168\]\])
- md:member(\[11, 168\], \[\[9, 214\], \[10, 202\], \[11, 168\]\])

### md:member(\[?V2, ?W2\], \[\[10, 202\], \[11, 168\]\])

- md:member(\[10, 202\], \[\[10, 202\], \[11, 168\]\])
- md:member(\[11, 168\], \[\[10, 202\], \[11, 168\]\])

### md:member(\[?X2, ?Y2\], \[\[11, 168\]\])

- md:member(\[11, 168\], \[\[11, 168\]\])

### question 2(?Z2, ?A3)

- question 2(Stationsplein, 2)
- question 2(Parkweg, 0)
- question 2(Havenkade, 2)

### times(?B3, ?C3)

- times(Stationsplein, 2)
- times(Parkweg, 0)
- times(Havenkade, 2)

### over(Stationsplein, ?D3, ?E3)

- over(Stationsplein, 8, 5)
- over(Stationsplein, 9, 31)

### md:count(\[\[8, 5\], \[9, 31\]\], ?F3)

- md:count(\[\[8, 5\], \[9, 31\]\], 2)

### over(Parkweg, ?D3, ?E3)

No answers.

### md:count("\[\]", ?F3)

- md:count("\[\]", 0)

### over(Havenkade, ?D3, ?E3)

- over(Havenkade, 9, 14)
- over(Havenkade, 10, 2)

### md:count(\[\[9, 14\], \[10, 2\]\], ?F3)

- md:count(\[\[9, 14\], \[10, 2\]\], 2)

### question 3(?G3, ?H3)

- question 3(Stationsplein, 231)
- question 3(Parkweg, 81)
- question 3(Havenkade, 214)

### highest(?I3, ?J3)

- highest(Stationsplein, 231)
- highest(Parkweg, 81)
- highest(Havenkade, 214)

### measured(Stationsplein, ?K3, ?L3)

- measured(Stationsplein, 7, 148)
- measured(Stationsplein, 8, 205)
- measured(Stationsplein, 9, 231)
- measured(Stationsplein, 11, 187)

### md:max(\[148, 187, 205, 231\], ?M3)

- md:max(\[148, 187, 205, 231\], 231)

### measured(Parkweg, ?K3, ?L3)

- measured(Parkweg, 7, 64)
- measured(Parkweg, 8, 81)
- measured(Parkweg, 10, 77)
- measured(Parkweg, 11, 70)

### md:max(\[64, 70, 77, 81\], ?M3)

- md:max(\[64, 70, 77, 81\], 81)

### measured(Havenkade, ?K3, ?L3)

- measured(Havenkade, 7, 176)
- measured(Havenkade, 8, 199)
- measured(Havenkade, 9, 214)
- measured(Havenkade, 10, 202)
- measured(Havenkade, 11, 168)

### md:max(\[168, 176, 199, 202, 214\], ?M3)

- md:max(\[168, 176, 199, 202, 214\], 214)

### md:furthest(max, \[176, 199, 202, 214\], 168, ?N3)

- md:furthest(max, \[176, 199, 202, 214\], 168, 214)

### md:run(max, \[176, 199, 202, 214\], ?O3, ?P3)

No answers.

### md:further(max, 176, 168, ?Q3)

- md:further(max, 176, 168, 176)

### md:apply(max, \[176, 168\], ?R3)

- md:apply(max, \[176, 168\], 176)

### md:calculate(max, \[176, 168\], ?S3)

- md:calculate(max, \[176, 168\], 176)

### md:order(176, 168, ?T3)

- md:order(176, 168, "\>")

### md:srl\_compare(176, 168, ?U3)

- md:srl\_compare(176, 168, "\>")

### md:furthest(max, \[199, 202, 214\], 176, ?V3)

- md:furthest(max, \[199, 202, 214\], 176, 214)

### md:run(max, \[199, 202, 214\], ?W3, ?X3)

No answers.

### md:further(max, 199, 176, ?Y3)

- md:further(max, 199, 176, 199)

### md:apply(max, \[199, 176\], ?Z3)

- md:apply(max, \[199, 176\], 199)

### md:calculate(max, \[199, 176\], ?A4)

- md:calculate(max, \[199, 176\], 199)

### md:order(199, 176, ?B4)

- md:order(199, 176, "\>")

### md:srl\_compare(199, 176, ?C4)

- md:srl\_compare(199, 176, "\>")

### md:furthest(max, \[202, 214\], 199, ?D4)

- md:furthest(max, \[202, 214\], 199, 214)

### md:run(max, \[202, 214\], ?E4, ?F4)

No answers.

### md:further(max, 202, 199, ?G4)

- md:further(max, 202, 199, 202)

### md:apply(max, \[202, 199\], ?H4)

- md:apply(max, \[202, 199\], 202)

### md:calculate(max, \[202, 199\], ?I4)

- md:calculate(max, \[202, 199\], 202)

### md:order(202, 199, ?J4)

- md:order(202, 199, "\>")

### md:srl\_compare(202, 199, ?K4)

- md:srl\_compare(202, 199, "\>")

### md:furthest(max, \[214\], 202, ?L4)

- md:furthest(max, \[214\], 202, 214)

### md:run(max, \[214\], ?M4, ?N4)

No answers.

### md:further(max, 214, 202, ?O4)

- md:further(max, 214, 202, 214)

### md:apply(max, \[214, 202\], ?P4)

- md:apply(max, \[214, 202\], 214)

### md:calculate(max, \[214, 202\], ?Q4)

- md:calculate(max, \[214, 202\], 214)

### md:order(214, 202, ?R4)

- md:order(214, 202, "\>")

### md:srl\_compare(214, 202, ?S4)

- md:srl\_compare(214, 202, "\>")

### md:furthest(max, "\[\]", 214, ?T4)

- md:furthest(max, "\[\]", 214, 214)

### md:furthest(max, \[70, 77, 81\], 64, ?U4)

- md:furthest(max, \[70, 77, 81\], 64, 81)

### md:run(max, \[70, 77, 81\], ?V4, ?W4)

No answers.

### md:further(max, 70, 64, ?X4)

- md:further(max, 70, 64, 70)

### md:apply(max, \[70, 64\], ?Y4)

- md:apply(max, \[70, 64\], 70)

### md:calculate(max, \[70, 64\], ?Z4)

- md:calculate(max, \[70, 64\], 70)

### md:order(70, 64, ?A5)

- md:order(70, 64, "\>")

### md:srl\_compare(70, 64, ?B5)

- md:srl\_compare(70, 64, "\>")

### md:furthest(max, \[77, 81\], 70, ?C5)

- md:furthest(max, \[77, 81\], 70, 81)

### md:run(max, \[77, 81\], ?D5, ?E5)

No answers.

### md:further(max, 77, 70, ?F5)

- md:further(max, 77, 70, 77)

### md:apply(max, \[77, 70\], ?G5)

- md:apply(max, \[77, 70\], 77)

### md:calculate(max, \[77, 70\], ?H5)

- md:calculate(max, \[77, 70\], 77)

### md:order(77, 70, ?I5)

- md:order(77, 70, "\>")

### md:srl\_compare(77, 70, ?J5)

- md:srl\_compare(77, 70, "\>")

### md:furthest(max, \[81\], 77, ?K5)

- md:furthest(max, \[81\], 77, 81)

### md:run(max, \[81\], ?L5, ?M5)

No answers.

### md:further(max, 81, 77, ?N5)

- md:further(max, 81, 77, 81)

### md:apply(max, \[81, 77\], ?O5)

- md:apply(max, \[81, 77\], 81)

### md:calculate(max, \[81, 77\], ?P5)

- md:calculate(max, \[81, 77\], 81)

### md:order(81, 77, ?Q5)

- md:order(81, 77, "\>")

### md:srl\_compare(81, 77, ?R5)

- md:srl\_compare(81, 77, "\>")

### md:furthest(max, "\[\]", 81, ?S5)

- md:furthest(max, "\[\]", 81, 81)

### md:furthest(max, \[187, 205, 231\], 148, ?T5)

- md:furthest(max, \[187, 205, 231\], 148, 231)

### md:run(max, \[187, 205, 231\], ?U5, ?V5)

No answers.

### md:further(max, 187, 148, ?W5)

- md:further(max, 187, 148, 187)

### md:apply(max, \[187, 148\], ?X5)

- md:apply(max, \[187, 148\], 187)

### md:calculate(max, \[187, 148\], ?Y5)

- md:calculate(max, \[187, 148\], 187)

### md:order(187, 148, ?Z5)

- md:order(187, 148, "\>")

### md:srl\_compare(187, 148, ?A6)

- md:srl\_compare(187, 148, "\>")

### md:furthest(max, \[205, 231\], 187, ?B6)

- md:furthest(max, \[205, 231\], 187, 231)

### md:run(max, \[205, 231\], ?C6, ?D6)

No answers.

### md:further(max, 205, 187, ?E6)

- md:further(max, 205, 187, 205)

### md:apply(max, \[205, 187\], ?F6)

- md:apply(max, \[205, 187\], 205)

### md:calculate(max, \[205, 187\], ?G6)

- md:calculate(max, \[205, 187\], 205)

### md:order(205, 187, ?H6)

- md:order(205, 187, "\>")

### md:srl\_compare(205, 187, ?I6)

- md:srl\_compare(205, 187, "\>")

### md:furthest(max, \[231\], 205, ?J6)

- md:furthest(max, \[231\], 205, 231)

### md:run(max, \[231\], ?K6, ?L6)

No answers.

### md:further(max, 231, 205, ?M6)

- md:further(max, 231, 205, 231)

### md:apply(max, \[231, 205\], ?N6)

- md:apply(max, \[231, 205\], 231)

### md:calculate(max, \[231, 205\], ?O6)

- md:calculate(max, \[231, 205\], 231)

### md:order(231, 205, ?P6)

- md:order(231, 205, "\>")

### md:srl\_compare(231, 205, ?Q6)

- md:srl\_compare(231, 205, "\>")

### md:furthest(max, "\[\]", 231, ?R6)

- md:furthest(max, "\[\]", 231, 231)

### question 4(?S6, ?T6, ?U6)

- question 4(Stationsplein, 10, maintenance)
- question 4(Parkweg, 9, nobody knows)

### gap(?V6, ?W6, ?X6)

- gap(Stationsplein, 10, maintenance)
- gap(Parkweg, 9, nobody knows)

### cell(?Y6, ?Z6, none)

- cell(Stationsplein, 10, none)
- cell(Parkweg, 9, none)

### md:in(10, \[10\])

Yes.

### md:list(\[10\])

Yes.

### md:member(10, \[10\])

Yes.

### md:member(10, "\[\]")

No.

### md:in(9, "\[\]")

No.

### md:list("\[\]")

Yes.

### md:member(9, "\[\]")

No.

### check 1 holds(?A7, ?B7, ?C7)

- check 1 holds(Stationsplein, 7, 148)
- check 1 holds(Stationsplein, 8, 205)
- check 1 holds(Stationsplein, 9, 231)
- check 1 holds(Stationsplein, 10, none)
- check 1 holds(Stationsplein, 11, 187)
- check 1 holds(Parkweg, 7, 64)
- check 1 holds(Parkweg, 8, 81)
- check 1 holds(Parkweg, 9, none)
- check 1 holds(Parkweg, 10, 77)
- check 1 holds(Parkweg, 11, 70)
- check 1 holds(Havenkade, 7, 176)
- check 1 holds(Havenkade, 8, 199)
- check 1 holds(Havenkade, 9, 214)
- check 1 holds(Havenkade, 10, 202)
- check 1 holds(Havenkade, 11, 168)

### measured(Stationsplein, 7, ?D7)

- measured(Stationsplein, 7, 148)

### md:count(\[148\], ?E7)

- md:count(\[148\], 1)

### gap(Stationsplein, 7, ?F7)

No answers.

### md:compare(eq, md:native(`add(1, 0)`, \[1, 0\]), 1)

Yes.

### md:eval(md:native(`add(1, 0)`, \[1, 0\]), ?G7)

- md:eval(md:native(`add(1, 0)`, \[1, 0\]), 1)

### md:all\_native(\[1, 0\])

Yes.

### md:order(1, 1, ?H7)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?I7)

- md:srl\_compare(1, 1, "=")

### measured(Stationsplein, 8, ?D7)

- measured(Stationsplein, 8, 205)

### md:count(\[205\], ?E7)

- md:count(\[205\], 1)

### gap(Stationsplein, 8, ?F7)

No answers.

### measured(Stationsplein, 9, ?D7)

- measured(Stationsplein, 9, 231)

### md:count(\[231\], ?E7)

- md:count(\[231\], 1)

### gap(Stationsplein, 9, ?F7)

No answers.

### measured(Stationsplein, 10, ?D7)

No answers.

### gap(Stationsplein, 10, ?F7)

- gap(Stationsplein, 10, maintenance)

### md:count(\[maintenance\], ?J7)

- md:count(\[maintenance\], 1)

### md:compare(eq, md:native(`add(0, 1)`, \[0, 1\]), 1)

Yes.

### md:eval(md:native(`add(0, 1)`, \[0, 1\]), ?K7)

- md:eval(md:native(`add(0, 1)`, \[0, 1\]), 1)

### md:all\_native(\[0, 1\])

Yes.

### measured(Stationsplein, 11, ?D7)

- measured(Stationsplein, 11, 187)

### md:count(\[187\], ?E7)

- md:count(\[187\], 1)

### gap(Stationsplein, 11, ?F7)

No answers.

### measured(Parkweg, 7, ?D7)

- measured(Parkweg, 7, 64)

### md:count(\[64\], ?E7)

- md:count(\[64\], 1)

### gap(Parkweg, 7, ?F7)

No answers.

### measured(Parkweg, 8, ?D7)

- measured(Parkweg, 8, 81)

### md:count(\[81\], ?E7)

- md:count(\[81\], 1)

### gap(Parkweg, 8, ?F7)

No answers.

### measured(Parkweg, 9, ?D7)

No answers.

### gap(Parkweg, 9, ?F7)

- gap(Parkweg, 9, nobody knows)

### md:count(\[nobody knows\], ?J7)

- md:count(\[nobody knows\], 1)

### measured(Parkweg, 10, ?D7)

- measured(Parkweg, 10, 77)

### md:count(\[77\], ?E7)

- md:count(\[77\], 1)

### gap(Parkweg, 10, ?F7)

No answers.

### measured(Parkweg, 11, ?D7)

- measured(Parkweg, 11, 70)

### md:count(\[70\], ?E7)

- md:count(\[70\], 1)

### gap(Parkweg, 11, ?F7)

No answers.

### measured(Havenkade, 7, ?D7)

- measured(Havenkade, 7, 176)

### md:count(\[176\], ?E7)

- md:count(\[176\], 1)

### gap(Havenkade, 7, ?F7)

No answers.

### measured(Havenkade, 8, ?D7)

- measured(Havenkade, 8, 199)

### md:count(\[199\], ?E7)

- md:count(\[199\], 1)

### gap(Havenkade, 8, ?F7)

No answers.

### measured(Havenkade, 9, ?D7)

- measured(Havenkade, 9, 214)

### md:count(\[214\], ?E7)

- md:count(\[214\], 1)

### gap(Havenkade, 9, ?F7)

No answers.

### measured(Havenkade, 10, ?D7)

- measured(Havenkade, 10, 202)

### md:count(\[202\], ?E7)

- md:count(\[202\], 1)

### gap(Havenkade, 10, ?F7)

No answers.

### measured(Havenkade, 11, ?D7)

- measured(Havenkade, 11, 168)

### md:count(\[168\], ?E7)

- md:count(\[168\], 1)

### gap(Havenkade, 11, ?F7)

No answers.

### check 1 fails(?L7, ?M7, ?N7)

No answers.

### check 1 holds(Stationsplein, 7, 148)

Yes.

### check 1 holds(Stationsplein, 8, 205)

Yes.

### check 1 holds(Stationsplein, 9, 231)

Yes.

### check 1 holds(Stationsplein, 10, none)

Yes.

### check 1 holds(Stationsplein, 11, 187)

Yes.

### check 1 holds(Parkweg, 7, 64)

Yes.

### check 1 holds(Parkweg, 8, 81)

Yes.

### check 1 holds(Parkweg, 9, none)

Yes.

### check 1 holds(Parkweg, 10, 77)

Yes.

### check 1 holds(Parkweg, 11, 70)

Yes.

### check 1 holds(Havenkade, 7, 176)

Yes.

### check 1 holds(Havenkade, 8, 199)

Yes.

### check 1 holds(Havenkade, 9, 214)

Yes.

### check 1 holds(Havenkade, 10, 202)

Yes.

### check 1 holds(Havenkade, 11, 168)

Yes.

### check 2 holds(?O7, ?P7)

- check 2 holds(Stationsplein, 231)
- check 2 holds(Parkweg, 81)
- check 2 holds(Havenkade, 214)

### cell(Stationsplein, ?Q7, 231)

- cell(Stationsplein, 9, 231)

### md:compare(lt, 231, 232)

Yes.

### md:order(231, 232, ?R7)

- md:order(231, 232, "\<")

### md:srl\_compare(231, 232, ?S7)

- md:srl\_compare(231, 232, "\<")

### cell(Parkweg, ?Q7, 81)

- cell(Parkweg, 8, 81)

### md:compare(lt, 81, 232)

Yes.

### md:order(81, 232, ?T7)

- md:order(81, 232, "\<")

### md:srl\_compare(81, 232, ?U7)

- md:srl\_compare(81, 232, "\<")

### cell(Havenkade, ?Q7, 214)

- cell(Havenkade, 9, 214)

### md:compare(lt, 214, 232)

Yes.

### md:order(214, 232, ?V7)

- md:order(214, 232, "\<")

### md:srl\_compare(214, 232, ?W7)

- md:srl\_compare(214, 232, "\<")

### check 2 fails(?X7, ?Y7)

No answers.

### check 2 holds(Stationsplein, 231)

Yes.

### check 2 holds(Parkweg, 81)

Yes.

### check 2 holds(Havenkade, 214)

Yes.

### over(Stationsplein, 8, 5)

Yes.

### over(Stationsplein, 9, 31)

Yes.

### over(Havenkade, 9, 14)

Yes.

### over(Havenkade, 10, 2)

Yes.

### times(Parkweg, 0)

Yes.

### times(Stationsplein, 2)

Yes.

### highest(Stationsplein, 231)

Yes.

### highest(Parkweg, 81)

Yes.

### highest(Havenkade, 214)

Yes.

### gap(Stationsplein, 10, maintenance)

Yes.

### gap(Parkweg, 9, nobody knows)

Yes.

### md:furthest(max, \[176, 199, 202, 214\], 168, 214)

Yes.

### md:furthest(max, \[199, 202, 214\], 176, 214)

Yes.

### md:furthest(max, \[202, 214\], 199, 214)

Yes.

### md:furthest(max, \[214\], 202, 214)

Yes.

### md:furthest(max, "\[\]", 214, 214)

Yes.

### md:furthest(max, \[70, 77, 81\], 64, 81)

Yes.

### md:furthest(max, \[77, 81\], 70, 81)

Yes.

### md:furthest(max, \[81\], 77, 81)

Yes.

### md:furthest(max, "\[\]", 81, 81)

Yes.

### md:furthest(max, \[187, 205, 231\], 148, 231)

Yes.

### md:furthest(max, \[205, 231\], 187, 231)

Yes.

### md:furthest(max, \[231\], 205, 231)

Yes.

### md:furthest(max, "\[\]", 231, 231)

Yes.
