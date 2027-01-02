# Proof in Logic Markdown

## Answers

### best(?items, ?weight, ?value)

- best(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### feasible\_packs(?number)

- feasible\_packs(113)

## Check results

### best(?items, ?weight, ?value)

- [x] best(\[atlas, battery, camera, medkit, sensor\], 15, 40)

## Steps

### question 1(\[atlas, battery, camera, medkit, sensor\], 15, 40)

Clause 18, line 80:

?items = \[atlas, battery, camera, medkit, sensor\], ?weight = 15, ?value = 40

- best(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### best(\[atlas, battery, camera, medkit, sensor\], 15, 40)

Clause 15, line 59:

?items = \[atlas, battery, camera, medkit, sensor\], ?weight = 15, ?value = 40

- feasible(\[atlas, battery, camera, medkit, sensor\], 15, 40)
- not beaten(40)

### feasible(\[atlas, battery, camera, medkit, sensor\], 15, 40)

Clause 13, line 49:

?items = \[atlas, battery, camera, medkit, sensor\], ?weight = 15, ?value = 40

- pack(8, \[atlas, battery, camera, medkit, sensor\], 15, 40)

### pack(8, \[atlas, battery, camera, medkit, sensor\], 15, 40)

Clause 12, line 37:

?n = 7, ?items = \[atlas, battery, camera, medkit\], ?weight = 13, ?value = 33, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 40, `Joined0` = \[atlas, battery, camera, medkit, sensor\]

- pack(7, \[atlas, battery, camera, medkit\], 13, 33)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 40 = 33 + 7
- \[atlas, battery, camera, medkit, sensor\] = (...\[atlas, battery, camera, medkit\], sensor)

### pack(7, \[atlas, battery, camera, medkit\], 13, 33)

Clause 12, line 37:

?n = 6, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 13, ?worth = 33, `Joined0` = \[atlas, battery, camera, medkit\]

- pack(6, \[atlas, battery, camera\], 9, 24)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 13 = 9 + 4
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 33 = 24 + 9
- \[atlas, battery, camera, medkit\] = (...\[atlas, battery, camera\], medkit)

### pack(6, \[atlas, battery, camera\], 9, 24)

Clause 11, line 31:

?n = 5, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?next = 6

- pack(5, \[atlas, battery, camera\], 9, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, battery, camera\], 9, 24)

Clause 11, line 31:

?n = 4, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?next = 5

- pack(4, \[atlas, battery, camera\], 9, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[atlas, battery, camera\], 9, 24)

Clause 11, line 31:

?n = 3, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?next = 4

- pack(3, \[atlas, battery, camera\], 9, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### pack(3, \[atlas, battery, camera\], 9, 24)

Clause 12, line 37:

?n = 2, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?number = 3, ?item = camera, ?own = 3, ?good = 8, ?most = 15, ?next = 3, ?heavy = 9, ?worth = 24, `Joined0` = \[atlas, battery, camera\]

- pack(2, \[atlas, battery\], 6, 16)
- item(3, camera, 3, 8)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- 3 = 3
- ?weight must be a number
- ?own must be a number
- 9 = 6 + 3
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 24 = 16 + 8
- \[atlas, battery, camera\] = (...\[atlas, battery\], camera)

### pack(2, \[atlas, battery\], 6, 16)

Clause 12, line 37:

?n = 1, ?items = \[atlas\], ?weight = 2, ?value = 6, ?number = 2, ?item = battery, ?own = 4, ?good = 10, ?most = 15, ?next = 2, ?heavy = 6, ?worth = 16, `Joined0` = \[atlas, battery\]

- pack(1, \[atlas\], 2, 6)
- item(2, battery, 4, 10)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- 2 = 2
- ?weight must be a number
- ?own must be a number
- 6 = 2 + 4
- ?most must be a number or a date
- 6 \<= 15
- ?value must be a number
- ?good must be a number
- 16 = 6 + 10
- \[atlas, battery\] = (...\[atlas\], battery)

### pack(1, \[atlas\], 2, 6)

Clause 12, line 37:

?n = 0, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 1, ?item = atlas, ?own = 2, ?good = 6, ?most = 15, ?next = 1, ?heavy = 2, ?worth = 6, `Joined0` = \[atlas\]

- pack(0, "\[\]", 0, 0)
- item(1, atlas, 2, 6)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 8
- 1 = 1
- ?weight must be a number
- ?own must be a number
- 2 = 0 + 2
- ?most must be a number or a date
- 2 \<= 15
- ?value must be a number
- ?good must be a number
- 6 = 0 + 6
- \[atlas\] = (..."\[\]", atlas)

### pack(0, "\[\]", 0, 0)

Clause 10, line 27:

?most = 15

- capacity(15)

### feasible(\[battery, drone, medkit\], 14, 32)

Clause 13, line 49:

?items = \[battery, drone, medkit\], ?weight = 14, ?value = 32

- pack(8, \[battery, drone, medkit\], 14, 32)

### pack(8, \[battery, drone, medkit\], 14, 32)

Clause 11, line 31:

?n = 7, ?items = \[battery, drone, medkit\], ?weight = 14, ?value = 32, ?next = 8

- pack(7, \[battery, drone, medkit\], 14, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[battery, drone, medkit\], 14, 32)

Clause 12, line 37:

?n = 6, ?items = \[battery, drone\], ?weight = 10, ?value = 23, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 14, ?worth = 32, `Joined0` = \[battery, drone, medkit\]

- pack(6, \[battery, drone\], 10, 23)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 14 = 10 + 4
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 32 = 23 + 9
- \[battery, drone, medkit\] = (...\[battery, drone\], medkit)

### pack(6, \[battery, drone\], 10, 23)

Clause 11, line 31:

?n = 5, ?items = \[battery, drone\], ?weight = 10, ?value = 23, ?next = 6

- pack(5, \[battery, drone\], 10, 23)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[battery, drone\], 10, 23)

Clause 11, line 31:

?n = 4, ?items = \[battery, drone\], ?weight = 10, ?value = 23, ?next = 5

- pack(4, \[battery, drone\], 10, 23)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[battery, drone\], 10, 23)

Clause 12, line 37:

?n = 3, ?items = \[battery\], ?weight = 4, ?value = 10, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 10, ?worth = 23, `Joined0` = \[battery, drone\]

- pack(3, \[battery\], 4, 10)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 10 = 4 + 6
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 23 = 10 + 13
- \[battery, drone\] = (...\[battery\], drone)

### pack(3, \[battery\], 4, 10)

Clause 11, line 31:

?n = 2, ?items = \[battery\], ?weight = 4, ?value = 10, ?next = 3

- pack(2, \[battery\], 4, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8

### pack(2, \[battery\], 4, 10)

Clause 12, line 37:

?n = 1, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 2, ?item = battery, ?own = 4, ?good = 10, ?most = 15, ?next = 2, ?heavy = 4, ?worth = 10, `Joined0` = \[battery\]

- pack(1, "\[\]", 0, 0)
- item(2, battery, 4, 10)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8
- 2 = 2
- ?weight must be a number
- ?own must be a number
- 4 = 0 + 4
- ?most must be a number or a date
- 4 \<= 15
- ?value must be a number
- ?good must be a number
- 10 = 0 + 10
- \[battery\] = (..."\[\]", battery)

### pack(1, "\[\]", 0, 0)

Clause 11, line 31:

?n = 0, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 1

- pack(0, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 8

### feasible(\[battery, emergency radio, medkit\], 13, 30)

Clause 13, line 49:

?items = \[battery, emergency radio, medkit\], ?weight = 13, ?value = 30

- pack(8, \[battery, emergency radio, medkit\], 13, 30)

### pack(8, \[battery, emergency radio, medkit\], 13, 30)

Clause 11, line 31:

?n = 7, ?items = \[battery, emergency radio, medkit\], ?weight = 13, ?value = 30, ?next = 8

- pack(7, \[battery, emergency radio, medkit\], 13, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[battery, emergency radio, medkit\], 13, 30)

Clause 12, line 37:

?n = 6, ?items = \[battery, emergency radio\], ?weight = 9, ?value = 21, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 13, ?worth = 30, `Joined0` = \[battery, emergency radio, medkit\]

- pack(6, \[battery, emergency radio\], 9, 21)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 13 = 9 + 4
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 30 = 21 + 9
- \[battery, emergency radio, medkit\] = (...\[battery, emergency radio\], medkit)

### pack(6, \[battery, emergency radio\], 9, 21)

Clause 11, line 31:

?n = 5, ?items = \[battery, emergency radio\], ?weight = 9, ?value = 21, ?next = 6

- pack(5, \[battery, emergency radio\], 9, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[battery, emergency radio\], 9, 21)

Clause 12, line 37:

?n = 4, ?items = \[battery\], ?weight = 4, ?value = 10, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 9, ?worth = 21, `Joined0` = \[battery, emergency radio\]

- pack(4, \[battery\], 4, 10)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 9 = 4 + 5
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 21 = 10 + 11
- \[battery, emergency radio\] = (...\[battery\], emergency radio)

### pack(4, \[battery\], 4, 10)

Clause 11, line 31:

?n = 3, ?items = \[battery\], ?weight = 4, ?value = 10, ?next = 4

- pack(3, \[battery\], 4, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### feasible(\[camera, emergency radio, medkit\], 12, 28)

Clause 13, line 49:

?items = \[camera, emergency radio, medkit\], ?weight = 12, ?value = 28

- pack(8, \[camera, emergency radio, medkit\], 12, 28)

### pack(8, \[camera, emergency radio, medkit\], 12, 28)

Clause 11, line 31:

?n = 7, ?items = \[camera, emergency radio, medkit\], ?weight = 12, ?value = 28, ?next = 8

- pack(7, \[camera, emergency radio, medkit\], 12, 28)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[camera, emergency radio, medkit\], 12, 28)

Clause 12, line 37:

?n = 6, ?items = \[camera, emergency radio\], ?weight = 8, ?value = 19, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 12, ?worth = 28, `Joined0` = \[camera, emergency radio, medkit\]

- pack(6, \[camera, emergency radio\], 8, 19)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 12 = 8 + 4
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 28 = 19 + 9
- \[camera, emergency radio, medkit\] = (...\[camera, emergency radio\], medkit)

### pack(6, \[camera, emergency radio\], 8, 19)

Clause 11, line 31:

?n = 5, ?items = \[camera, emergency radio\], ?weight = 8, ?value = 19, ?next = 6

- pack(5, \[camera, emergency radio\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[camera, emergency radio\], 8, 19)

Clause 12, line 37:

?n = 4, ?items = \[camera\], ?weight = 3, ?value = 8, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 8, ?worth = 19, `Joined0` = \[camera, emergency radio\]

- pack(4, \[camera\], 3, 8)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 8 = 3 + 5
- ?most must be a number or a date
- 8 \<= 15
- ?value must be a number
- ?good must be a number
- 19 = 8 + 11
- \[camera, emergency radio\] = (...\[camera\], emergency radio)

### pack(4, \[camera\], 3, 8)

Clause 11, line 31:

?n = 3, ?items = \[camera\], ?weight = 3, ?value = 8, ?next = 4

- pack(3, \[camera\], 3, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### pack(3, \[camera\], 3, 8)

Clause 12, line 37:

?n = 2, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 3, ?item = camera, ?own = 3, ?good = 8, ?most = 15, ?next = 3, ?heavy = 3, ?worth = 8, `Joined0` = \[camera\]

- pack(2, "\[\]", 0, 0)
- item(3, camera, 3, 8)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- 3 = 3
- ?weight must be a number
- ?own must be a number
- 3 = 0 + 3
- ?most must be a number or a date
- 3 \<= 15
- ?value must be a number
- ?good must be a number
- 8 = 0 + 8
- \[camera\] = (..."\[\]", camera)

### pack(2, "\[\]", 0, 0)

Clause 11, line 31:

?n = 1, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 2

- pack(1, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8

### feasible(\[atlas, camera, emergency radio, medkit\], 14, 34)

Clause 13, line 49:

?items = \[atlas, camera, emergency radio, medkit\], ?weight = 14, ?value = 34

- pack(8, \[atlas, camera, emergency radio, medkit\], 14, 34)

### pack(8, \[atlas, camera, emergency radio, medkit\], 14, 34)

Clause 11, line 31:

?n = 7, ?items = \[atlas, camera, emergency radio, medkit\], ?weight = 14, ?value = 34, ?next = 8

- pack(7, \[atlas, camera, emergency radio, medkit\], 14, 34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, camera, emergency radio, medkit\], 14, 34)

Clause 12, line 37:

?n = 6, ?items = \[atlas, camera, emergency radio\], ?weight = 10, ?value = 25, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 14, ?worth = 34, `Joined0` = \[atlas, camera, emergency radio, medkit\]

- pack(6, \[atlas, camera, emergency radio\], 10, 25)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 14 = 10 + 4
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 34 = 25 + 9
- \[atlas, camera, emergency radio, medkit\] = (...\[atlas, camera, emergency radio\], medkit)

### pack(6, \[atlas, camera, emergency radio\], 10, 25)

Clause 11, line 31:

?n = 5, ?items = \[atlas, camera, emergency radio\], ?weight = 10, ?value = 25, ?next = 6

- pack(5, \[atlas, camera, emergency radio\], 10, 25)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, camera, emergency radio\], 10, 25)

Clause 12, line 37:

?n = 4, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 10, ?worth = 25, `Joined0` = \[atlas, camera, emergency radio\]

- pack(4, \[atlas, camera\], 5, 14)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 10 = 5 + 5
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 25 = 14 + 11
- \[atlas, camera, emergency radio\] = (...\[atlas, camera\], emergency radio)

### pack(4, \[atlas, camera\], 5, 14)

Clause 11, line 31:

?n = 3, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?next = 4

- pack(3, \[atlas, camera\], 5, 14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### pack(3, \[atlas, camera\], 5, 14)

Clause 12, line 37:

?n = 2, ?items = \[atlas\], ?weight = 2, ?value = 6, ?number = 3, ?item = camera, ?own = 3, ?good = 8, ?most = 15, ?next = 3, ?heavy = 5, ?worth = 14, `Joined0` = \[atlas, camera\]

- pack(2, \[atlas\], 2, 6)
- item(3, camera, 3, 8)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- 3 = 3
- ?weight must be a number
- ?own must be a number
- 5 = 2 + 3
- ?most must be a number or a date
- 5 \<= 15
- ?value must be a number
- ?good must be a number
- 14 = 6 + 8
- \[atlas, camera\] = (...\[atlas\], camera)

### pack(2, \[atlas\], 2, 6)

Clause 11, line 31:

?n = 1, ?items = \[atlas\], ?weight = 2, ?value = 6, ?next = 2

- pack(1, \[atlas\], 2, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 8

### feasible(\[battery, emergency radio, medkit, sensor\], 15, 37)

Clause 13, line 49:

?items = \[battery, emergency radio, medkit, sensor\], ?weight = 15, ?value = 37

- pack(8, \[battery, emergency radio, medkit, sensor\], 15, 37)

### pack(8, \[battery, emergency radio, medkit, sensor\], 15, 37)

Clause 12, line 37:

?n = 7, ?items = \[battery, emergency radio, medkit\], ?weight = 13, ?value = 30, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 37, `Joined0` = \[battery, emergency radio, medkit, sensor\]

- pack(7, \[battery, emergency radio, medkit\], 13, 30)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 37 = 30 + 7
- \[battery, emergency radio, medkit, sensor\] = (...\[battery, emergency radio, medkit\], sensor)

### feasible(\[camera, emergency radio, medkit, sensor\], 14, 35)

Clause 13, line 49:

?items = \[camera, emergency radio, medkit, sensor\], ?weight = 14, ?value = 35

- pack(8, \[camera, emergency radio, medkit, sensor\], 14, 35)

### pack(8, \[camera, emergency radio, medkit, sensor\], 14, 35)

Clause 12, line 37:

?n = 7, ?items = \[camera, emergency radio, medkit\], ?weight = 12, ?value = 28, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 14, ?worth = 35, `Joined0` = \[camera, emergency radio, medkit, sensor\]

- pack(7, \[camera, emergency radio, medkit\], 12, 28)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 14 = 12 + 2
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 35 = 28 + 7
- \[camera, emergency radio, medkit, sensor\] = (...\[camera, emergency radio, medkit\], sensor)

### feasible(\[battery, drone, sensor\], 12, 30)

Clause 13, line 49:

?items = \[battery, drone, sensor\], ?weight = 12, ?value = 30

- pack(8, \[battery, drone, sensor\], 12, 30)

### pack(8, \[battery, drone, sensor\], 12, 30)

Clause 12, line 37:

?n = 7, ?items = \[battery, drone\], ?weight = 10, ?value = 23, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 12, ?worth = 30, `Joined0` = \[battery, drone, sensor\]

- pack(7, \[battery, drone\], 10, 23)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 12 = 10 + 2
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 30 = 23 + 7
- \[battery, drone, sensor\] = (...\[battery, drone\], sensor)

### pack(7, \[battery, drone\], 10, 23)

Clause 11, line 31:

?n = 6, ?items = \[battery, drone\], ?weight = 10, ?value = 23, ?next = 7

- pack(6, \[battery, drone\], 10, 23)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[battery, emergency radio, sensor\], 11, 28)

Clause 13, line 49:

?items = \[battery, emergency radio, sensor\], ?weight = 11, ?value = 28

- pack(8, \[battery, emergency radio, sensor\], 11, 28)

### pack(8, \[battery, emergency radio, sensor\], 11, 28)

Clause 12, line 37:

?n = 7, ?items = \[battery, emergency radio\], ?weight = 9, ?value = 21, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 11, ?worth = 28, `Joined0` = \[battery, emergency radio, sensor\]

- pack(7, \[battery, emergency radio\], 9, 21)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 11 = 9 + 2
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 28 = 21 + 7
- \[battery, emergency radio, sensor\] = (...\[battery, emergency radio\], sensor)

### pack(7, \[battery, emergency radio\], 9, 21)

Clause 11, line 31:

?n = 6, ?items = \[battery, emergency radio\], ?weight = 9, ?value = 21, ?next = 7

- pack(6, \[battery, emergency radio\], 9, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[battery, camera, emergency radio, sensor\], 14, 36)

Clause 13, line 49:

?items = \[battery, camera, emergency radio, sensor\], ?weight = 14, ?value = 36

- pack(8, \[battery, camera, emergency radio, sensor\], 14, 36)

### pack(8, \[battery, camera, emergency radio, sensor\], 14, 36)

Clause 12, line 37:

?n = 7, ?items = \[battery, camera, emergency radio\], ?weight = 12, ?value = 29, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 14, ?worth = 36, `Joined0` = \[battery, camera, emergency radio, sensor\]

- pack(7, \[battery, camera, emergency radio\], 12, 29)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 14 = 12 + 2
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 36 = 29 + 7
- \[battery, camera, emergency radio, sensor\] = (...\[battery, camera, emergency radio\], sensor)

### pack(7, \[battery, camera, emergency radio\], 12, 29)

Clause 11, line 31:

?n = 6, ?items = \[battery, camera, emergency radio\], ?weight = 12, ?value = 29, ?next = 7

- pack(6, \[battery, camera, emergency radio\], 12, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[battery, camera, emergency radio\], 12, 29)

Clause 11, line 31:

?n = 5, ?items = \[battery, camera, emergency radio\], ?weight = 12, ?value = 29, ?next = 6

- pack(5, \[battery, camera, emergency radio\], 12, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[battery, camera, emergency radio\], 12, 29)

Clause 12, line 37:

?n = 4, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 12, ?worth = 29, `Joined0` = \[battery, camera, emergency radio\]

- pack(4, \[battery, camera\], 7, 18)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 12 = 7 + 5
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 29 = 18 + 11
- \[battery, camera, emergency radio\] = (...\[battery, camera\], emergency radio)

### pack(4, \[battery, camera\], 7, 18)

Clause 11, line 31:

?n = 3, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?next = 4

- pack(3, \[battery, camera\], 7, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### pack(3, \[battery, camera\], 7, 18)

Clause 12, line 37:

?n = 2, ?items = \[battery\], ?weight = 4, ?value = 10, ?number = 3, ?item = camera, ?own = 3, ?good = 8, ?most = 15, ?next = 3, ?heavy = 7, ?worth = 18, `Joined0` = \[battery, camera\]

- pack(2, \[battery\], 4, 10)
- item(3, camera, 3, 8)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8
- 3 = 3
- ?weight must be a number
- ?own must be a number
- 7 = 4 + 3
- ?most must be a number or a date
- 7 \<= 15
- ?value must be a number
- ?good must be a number
- 18 = 10 + 8
- \[battery, camera\] = (...\[battery\], camera)

### feasible(\[camera, emergency radio, sensor\], 10, 26)

Clause 13, line 49:

?items = \[camera, emergency radio, sensor\], ?weight = 10, ?value = 26

- pack(8, \[camera, emergency radio, sensor\], 10, 26)

### pack(8, \[camera, emergency radio, sensor\], 10, 26)

Clause 12, line 37:

?n = 7, ?items = \[camera, emergency radio\], ?weight = 8, ?value = 19, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 10, ?worth = 26, `Joined0` = \[camera, emergency radio, sensor\]

- pack(7, \[camera, emergency radio\], 8, 19)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 10 = 8 + 2
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 26 = 19 + 7
- \[camera, emergency radio, sensor\] = (...\[camera, emergency radio\], sensor)

### pack(7, \[camera, emergency radio\], 8, 19)

Clause 11, line 31:

?n = 6, ?items = \[camera, emergency radio\], ?weight = 8, ?value = 19, ?next = 7

- pack(6, \[camera, emergency radio\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, camera, emergency radio, sensor\], 12, 32)

Clause 13, line 49:

?items = \[atlas, camera, emergency radio, sensor\], ?weight = 12, ?value = 32

- pack(8, \[atlas, camera, emergency radio, sensor\], 12, 32)

### pack(8, \[atlas, camera, emergency radio, sensor\], 12, 32)

Clause 12, line 37:

?n = 7, ?items = \[atlas, camera, emergency radio\], ?weight = 10, ?value = 25, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 12, ?worth = 32, `Joined0` = \[atlas, camera, emergency radio, sensor\]

- pack(7, \[atlas, camera, emergency radio\], 10, 25)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 12 = 10 + 2
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 32 = 25 + 7
- \[atlas, camera, emergency radio, sensor\] = (...\[atlas, camera, emergency radio\], sensor)

### pack(7, \[atlas, camera, emergency radio\], 10, 25)

Clause 11, line 31:

?n = 6, ?items = \[atlas, camera, emergency radio\], ?weight = 10, ?value = 25, ?next = 7

- pack(6, \[atlas, camera, emergency radio\], 10, 25)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[battery, field laptop, sensor\], 13, 33)

Clause 13, line 49:

?items = \[battery, field laptop, sensor\], ?weight = 13, ?value = 33

- pack(8, \[battery, field laptop, sensor\], 13, 33)

### pack(8, \[battery, field laptop, sensor\], 13, 33)

Clause 12, line 37:

?n = 7, ?items = \[battery, field laptop\], ?weight = 11, ?value = 26, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 13, ?worth = 33, `Joined0` = \[battery, field laptop, sensor\]

- pack(7, \[battery, field laptop\], 11, 26)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 13 = 11 + 2
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 33 = 26 + 7
- \[battery, field laptop, sensor\] = (...\[battery, field laptop\], sensor)

### pack(7, \[battery, field laptop\], 11, 26)

Clause 11, line 31:

?n = 6, ?items = \[battery, field laptop\], ?weight = 11, ?value = 26, ?next = 7

- pack(6, \[battery, field laptop\], 11, 26)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[battery, field laptop\], 11, 26)

Clause 12, line 37:

?n = 5, ?items = \[battery\], ?weight = 4, ?value = 10, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 11, ?worth = 26, `Joined0` = \[battery, field laptop\]

- pack(5, \[battery\], 4, 10)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 11 = 4 + 7
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 26 = 10 + 16
- \[battery, field laptop\] = (...\[battery\], field laptop)

### pack(5, \[battery\], 4, 10)

Clause 11, line 31:

?n = 4, ?items = \[battery\], ?weight = 4, ?value = 10, ?next = 5

- pack(4, \[battery\], 4, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### feasible(\[camera, field laptop, sensor\], 12, 31)

Clause 13, line 49:

?items = \[camera, field laptop, sensor\], ?weight = 12, ?value = 31

- pack(8, \[camera, field laptop, sensor\], 12, 31)

### pack(8, \[camera, field laptop, sensor\], 12, 31)

Clause 12, line 37:

?n = 7, ?items = \[camera, field laptop\], ?weight = 10, ?value = 24, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 12, ?worth = 31, `Joined0` = \[camera, field laptop, sensor\]

- pack(7, \[camera, field laptop\], 10, 24)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 12 = 10 + 2
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 31 = 24 + 7
- \[camera, field laptop, sensor\] = (...\[camera, field laptop\], sensor)

### pack(7, \[camera, field laptop\], 10, 24)

Clause 11, line 31:

?n = 6, ?items = \[camera, field laptop\], ?weight = 10, ?value = 24, ?next = 7

- pack(6, \[camera, field laptop\], 10, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[camera, field laptop\], 10, 24)

Clause 12, line 37:

?n = 5, ?items = \[camera\], ?weight = 3, ?value = 8, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 10, ?worth = 24, `Joined0` = \[camera, field laptop\]

- pack(5, \[camera\], 3, 8)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 10 = 3 + 7
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 24 = 8 + 16
- \[camera, field laptop\] = (...\[camera\], field laptop)

### pack(5, \[camera\], 3, 8)

Clause 11, line 31:

?n = 4, ?items = \[camera\], ?weight = 3, ?value = 8, ?next = 5

- pack(4, \[camera\], 3, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### feasible(\[atlas, camera, field laptop, sensor\], 14, 37)

Clause 13, line 49:

?items = \[atlas, camera, field laptop, sensor\], ?weight = 14, ?value = 37

- pack(8, \[atlas, camera, field laptop, sensor\], 14, 37)

### pack(8, \[atlas, camera, field laptop, sensor\], 14, 37)

Clause 12, line 37:

?n = 7, ?items = \[atlas, camera, field laptop\], ?weight = 12, ?value = 30, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 14, ?worth = 37, `Joined0` = \[atlas, camera, field laptop, sensor\]

- pack(7, \[atlas, camera, field laptop\], 12, 30)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 14 = 12 + 2
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 37 = 30 + 7
- \[atlas, camera, field laptop, sensor\] = (...\[atlas, camera, field laptop\], sensor)

### pack(7, \[atlas, camera, field laptop\], 12, 30)

Clause 11, line 31:

?n = 6, ?items = \[atlas, camera, field laptop\], ?weight = 12, ?value = 30, ?next = 7

- pack(6, \[atlas, camera, field laptop\], 12, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, camera, field laptop\], 12, 30)

Clause 12, line 37:

?n = 5, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 12, ?worth = 30, `Joined0` = \[atlas, camera, field laptop\]

- pack(5, \[atlas, camera\], 5, 14)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 12 = 5 + 7
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 30 = 14 + 16
- \[atlas, camera, field laptop\] = (...\[atlas, camera\], field laptop)

### pack(5, \[atlas, camera\], 5, 14)

Clause 11, line 31:

?n = 4, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?next = 5

- pack(4, \[atlas, camera\], 5, 14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### feasible(\[drone, field laptop, sensor\], 15, 36)

Clause 13, line 49:

?items = \[drone, field laptop, sensor\], ?weight = 15, ?value = 36

- pack(8, \[drone, field laptop, sensor\], 15, 36)

### pack(8, \[drone, field laptop, sensor\], 15, 36)

Clause 12, line 37:

?n = 7, ?items = \[drone, field laptop\], ?weight = 13, ?value = 29, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 36, `Joined0` = \[drone, field laptop, sensor\]

- pack(7, \[drone, field laptop\], 13, 29)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 36 = 29 + 7
- \[drone, field laptop, sensor\] = (...\[drone, field laptop\], sensor)

### pack(7, \[drone, field laptop\], 13, 29)

Clause 11, line 31:

?n = 6, ?items = \[drone, field laptop\], ?weight = 13, ?value = 29, ?next = 7

- pack(6, \[drone, field laptop\], 13, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[drone, field laptop\], 13, 29)

Clause 12, line 37:

?n = 5, ?items = \[drone\], ?weight = 6, ?value = 13, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 13, ?worth = 29, `Joined0` = \[drone, field laptop\]

- pack(5, \[drone\], 6, 13)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 13 = 6 + 7
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 29 = 13 + 16
- \[drone, field laptop\] = (...\[drone\], field laptop)

### pack(5, \[drone\], 6, 13)

Clause 11, line 31:

?n = 4, ?items = \[drone\], ?weight = 6, ?value = 13, ?next = 5

- pack(4, \[drone\], 6, 13)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[drone\], 6, 13)

Clause 12, line 37:

?n = 3, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 6, ?worth = 13, `Joined0` = \[drone\]

- pack(3, "\[\]", 0, 0)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 6 = 0 + 6
- ?most must be a number or a date
- 6 \<= 15
- ?value must be a number
- ?good must be a number
- 13 = 0 + 13
- \[drone\] = (..."\[\]", drone)

### pack(3, "\[\]", 0, 0)

Clause 11, line 31:

?n = 2, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 3

- pack(2, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8

### feasible(\[battery, drone\], 10, 23)

Clause 13, line 49:

?items = \[battery, drone\], ?weight = 10, ?value = 23

- pack(8, \[battery, drone\], 10, 23)

### pack(8, \[battery, drone\], 10, 23)

Clause 11, line 31:

?n = 7, ?items = \[battery, drone\], ?weight = 10, ?value = 23, ?next = 8

- pack(7, \[battery, drone\], 10, 23)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[battery, drone, emergency radio\], 15, 34)

Clause 13, line 49:

?items = \[battery, drone, emergency radio\], ?weight = 15, ?value = 34

- pack(8, \[battery, drone, emergency radio\], 15, 34)

### pack(8, \[battery, drone, emergency radio\], 15, 34)

Clause 11, line 31:

?n = 7, ?items = \[battery, drone, emergency radio\], ?weight = 15, ?value = 34, ?next = 8

- pack(7, \[battery, drone, emergency radio\], 15, 34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[battery, drone, emergency radio\], 15, 34)

Clause 11, line 31:

?n = 6, ?items = \[battery, drone, emergency radio\], ?weight = 15, ?value = 34, ?next = 7

- pack(6, \[battery, drone, emergency radio\], 15, 34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[battery, drone, emergency radio\], 15, 34)

Clause 11, line 31:

?n = 5, ?items = \[battery, drone, emergency radio\], ?weight = 15, ?value = 34, ?next = 6

- pack(5, \[battery, drone, emergency radio\], 15, 34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[battery, drone, emergency radio\], 15, 34)

Clause 12, line 37:

?n = 4, ?items = \[battery, drone\], ?weight = 10, ?value = 23, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 15, ?worth = 34, `Joined0` = \[battery, drone, emergency radio\]

- pack(4, \[battery, drone\], 10, 23)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 15 = 10 + 5
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 34 = 23 + 11
- \[battery, drone, emergency radio\] = (...\[battery, drone\], emergency radio)

### feasible(\[battery, emergency radio\], 9, 21)

Clause 13, line 49:

?items = \[battery, emergency radio\], ?weight = 9, ?value = 21

- pack(8, \[battery, emergency radio\], 9, 21)

### pack(8, \[battery, emergency radio\], 9, 21)

Clause 11, line 31:

?n = 7, ?items = \[battery, emergency radio\], ?weight = 9, ?value = 21, ?next = 8

- pack(7, \[battery, emergency radio\], 9, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[battery, camera, emergency radio\], 12, 29)

Clause 13, line 49:

?items = \[battery, camera, emergency radio\], ?weight = 12, ?value = 29

- pack(8, \[battery, camera, emergency radio\], 12, 29)

### pack(8, \[battery, camera, emergency radio\], 12, 29)

Clause 11, line 31:

?n = 7, ?items = \[battery, camera, emergency radio\], ?weight = 12, ?value = 29, ?next = 8

- pack(7, \[battery, camera, emergency radio\], 12, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[camera, emergency radio\], 8, 19)

Clause 13, line 49:

?items = \[camera, emergency radio\], ?weight = 8, ?value = 19

- pack(8, \[camera, emergency radio\], 8, 19)

### pack(8, \[camera, emergency radio\], 8, 19)

Clause 11, line 31:

?n = 7, ?items = \[camera, emergency radio\], ?weight = 8, ?value = 19, ?next = 8

- pack(7, \[camera, emergency radio\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, camera, emergency radio\], 10, 25)

Clause 13, line 49:

?items = \[atlas, camera, emergency radio\], ?weight = 10, ?value = 25

- pack(8, \[atlas, camera, emergency radio\], 10, 25)

### pack(8, \[atlas, camera, emergency radio\], 10, 25)

Clause 11, line 31:

?n = 7, ?items = \[atlas, camera, emergency radio\], ?weight = 10, ?value = 25, ?next = 8

- pack(7, \[atlas, camera, emergency radio\], 10, 25)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[camera, emergency radio, field laptop\], 15, 35)

Clause 13, line 49:

?items = \[camera, emergency radio, field laptop\], ?weight = 15, ?value = 35

- pack(8, \[camera, emergency radio, field laptop\], 15, 35)

### pack(8, \[camera, emergency radio, field laptop\], 15, 35)

Clause 11, line 31:

?n = 7, ?items = \[camera, emergency radio, field laptop\], ?weight = 15, ?value = 35, ?next = 8

- pack(7, \[camera, emergency radio, field laptop\], 15, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[camera, emergency radio, field laptop\], 15, 35)

Clause 11, line 31:

?n = 6, ?items = \[camera, emergency radio, field laptop\], ?weight = 15, ?value = 35, ?next = 7

- pack(6, \[camera, emergency radio, field laptop\], 15, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[camera, emergency radio, field laptop\], 15, 35)

Clause 12, line 37:

?n = 5, ?items = \[camera, emergency radio\], ?weight = 8, ?value = 19, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 15, ?worth = 35, `Joined0` = \[camera, emergency radio, field laptop\]

- pack(5, \[camera, emergency radio\], 8, 19)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 15 = 8 + 7
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 35 = 19 + 16
- \[camera, emergency radio, field laptop\] = (...\[camera, emergency radio\], field laptop)

### feasible(\[battery, field laptop\], 11, 26)

Clause 13, line 49:

?items = \[battery, field laptop\], ?weight = 11, ?value = 26

- pack(8, \[battery, field laptop\], 11, 26)

### pack(8, \[battery, field laptop\], 11, 26)

Clause 11, line 31:

?n = 7, ?items = \[battery, field laptop\], ?weight = 11, ?value = 26, ?next = 8

- pack(7, \[battery, field laptop\], 11, 26)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[battery, camera, field laptop\], 14, 34)

Clause 13, line 49:

?items = \[battery, camera, field laptop\], ?weight = 14, ?value = 34

- pack(8, \[battery, camera, field laptop\], 14, 34)

### pack(8, \[battery, camera, field laptop\], 14, 34)

Clause 11, line 31:

?n = 7, ?items = \[battery, camera, field laptop\], ?weight = 14, ?value = 34, ?next = 8

- pack(7, \[battery, camera, field laptop\], 14, 34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[battery, camera, field laptop\], 14, 34)

Clause 11, line 31:

?n = 6, ?items = \[battery, camera, field laptop\], ?weight = 14, ?value = 34, ?next = 7

- pack(6, \[battery, camera, field laptop\], 14, 34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[battery, camera, field laptop\], 14, 34)

Clause 12, line 37:

?n = 5, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 14, ?worth = 34, `Joined0` = \[battery, camera, field laptop\]

- pack(5, \[battery, camera\], 7, 18)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 14 = 7 + 7
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 34 = 18 + 16
- \[battery, camera, field laptop\] = (...\[battery, camera\], field laptop)

### pack(5, \[battery, camera\], 7, 18)

Clause 11, line 31:

?n = 4, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?next = 5

- pack(4, \[battery, camera\], 7, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### feasible(\[camera, field laptop\], 10, 24)

Clause 13, line 49:

?items = \[camera, field laptop\], ?weight = 10, ?value = 24

- pack(8, \[camera, field laptop\], 10, 24)

### pack(8, \[camera, field laptop\], 10, 24)

Clause 11, line 31:

?n = 7, ?items = \[camera, field laptop\], ?weight = 10, ?value = 24, ?next = 8

- pack(7, \[camera, field laptop\], 10, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, camera, field laptop\], 12, 30)

Clause 13, line 49:

?items = \[atlas, camera, field laptop\], ?weight = 12, ?value = 30

- pack(8, \[atlas, camera, field laptop\], 12, 30)

### pack(8, \[atlas, camera, field laptop\], 12, 30)

Clause 11, line 31:

?n = 7, ?items = \[atlas, camera, field laptop\], ?weight = 12, ?value = 30, ?next = 8

- pack(7, \[atlas, camera, field laptop\], 12, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[drone, field laptop\], 13, 29)

Clause 13, line 49:

?items = \[drone, field laptop\], ?weight = 13, ?value = 29

- pack(8, \[drone, field laptop\], 13, 29)

### pack(8, \[drone, field laptop\], 13, 29)

Clause 11, line 31:

?n = 7, ?items = \[drone, field laptop\], ?weight = 13, ?value = 29, ?next = 8

- pack(7, \[drone, field laptop\], 13, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, drone, field laptop\], 15, 35)

Clause 13, line 49:

?items = \[atlas, drone, field laptop\], ?weight = 15, ?value = 35

- pack(8, \[atlas, drone, field laptop\], 15, 35)

### pack(8, \[atlas, drone, field laptop\], 15, 35)

Clause 11, line 31:

?n = 7, ?items = \[atlas, drone, field laptop\], ?weight = 15, ?value = 35, ?next = 8

- pack(7, \[atlas, drone, field laptop\], 15, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, drone, field laptop\], 15, 35)

Clause 11, line 31:

?n = 6, ?items = \[atlas, drone, field laptop\], ?weight = 15, ?value = 35, ?next = 7

- pack(6, \[atlas, drone, field laptop\], 15, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, drone, field laptop\], 15, 35)

Clause 12, line 37:

?n = 5, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 15, ?worth = 35, `Joined0` = \[atlas, drone, field laptop\]

- pack(5, \[atlas, drone\], 8, 19)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 15 = 8 + 7
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 35 = 19 + 16
- \[atlas, drone, field laptop\] = (...\[atlas, drone\], field laptop)

### pack(5, \[atlas, drone\], 8, 19)

Clause 11, line 31:

?n = 4, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?next = 5

- pack(4, \[atlas, drone\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[atlas, drone\], 8, 19)

Clause 12, line 37:

?n = 3, ?items = \[atlas\], ?weight = 2, ?value = 6, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 8, ?worth = 19, `Joined0` = \[atlas, drone\]

- pack(3, \[atlas\], 2, 6)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 8 = 2 + 6
- ?most must be a number or a date
- 8 \<= 15
- ?value must be a number
- ?good must be a number
- 19 = 6 + 13
- \[atlas, drone\] = (...\[atlas\], drone)

### pack(3, \[atlas\], 2, 6)

Clause 11, line 31:

?n = 2, ?items = \[atlas\], ?weight = 2, ?value = 6, ?next = 3

- pack(2, \[atlas\], 2, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8

### feasible(\[battery, field laptop, medkit\], 15, 35)

Clause 13, line 49:

?items = \[battery, field laptop, medkit\], ?weight = 15, ?value = 35

- pack(8, \[battery, field laptop, medkit\], 15, 35)

### pack(8, \[battery, field laptop, medkit\], 15, 35)

Clause 11, line 31:

?n = 7, ?items = \[battery, field laptop, medkit\], ?weight = 15, ?value = 35, ?next = 8

- pack(7, \[battery, field laptop, medkit\], 15, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[battery, field laptop, medkit\], 15, 35)

Clause 12, line 37:

?n = 6, ?items = \[battery, field laptop\], ?weight = 11, ?value = 26, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 15, ?worth = 35, `Joined0` = \[battery, field laptop, medkit\]

- pack(6, \[battery, field laptop\], 11, 26)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 15 = 11 + 4
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 35 = 26 + 9
- \[battery, field laptop, medkit\] = (...\[battery, field laptop\], medkit)

### feasible(\[camera, field laptop, medkit\], 14, 33)

Clause 13, line 49:

?items = \[camera, field laptop, medkit\], ?weight = 14, ?value = 33

- pack(8, \[camera, field laptop, medkit\], 14, 33)

### pack(8, \[camera, field laptop, medkit\], 14, 33)

Clause 11, line 31:

?n = 7, ?items = \[camera, field laptop, medkit\], ?weight = 14, ?value = 33, ?next = 8

- pack(7, \[camera, field laptop, medkit\], 14, 33)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[camera, field laptop, medkit\], 14, 33)

Clause 12, line 37:

?n = 6, ?items = \[camera, field laptop\], ?weight = 10, ?value = 24, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 14, ?worth = 33, `Joined0` = \[camera, field laptop, medkit\]

- pack(6, \[camera, field laptop\], 10, 24)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 14 = 10 + 4
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 33 = 24 + 9
- \[camera, field laptop, medkit\] = (...\[camera, field laptop\], medkit)

### feasible(\[battery, medkit\], 8, 19)

Clause 13, line 49:

?items = \[battery, medkit\], ?weight = 8, ?value = 19

- pack(8, \[battery, medkit\], 8, 19)

### pack(8, \[battery, medkit\], 8, 19)

Clause 11, line 31:

?n = 7, ?items = \[battery, medkit\], ?weight = 8, ?value = 19, ?next = 8

- pack(7, \[battery, medkit\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[battery, medkit\], 8, 19)

Clause 12, line 37:

?n = 6, ?items = \[battery\], ?weight = 4, ?value = 10, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 8, ?worth = 19, `Joined0` = \[battery, medkit\]

- pack(6, \[battery\], 4, 10)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 8 = 4 + 4
- ?most must be a number or a date
- 8 \<= 15
- ?value must be a number
- ?good must be a number
- 19 = 10 + 9
- \[battery, medkit\] = (...\[battery\], medkit)

### pack(6, \[battery\], 4, 10)

Clause 11, line 31:

?n = 5, ?items = \[battery\], ?weight = 4, ?value = 10, ?next = 6

- pack(5, \[battery\], 4, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[battery, camera, medkit\], 11, 27)

Clause 13, line 49:

?items = \[battery, camera, medkit\], ?weight = 11, ?value = 27

- pack(8, \[battery, camera, medkit\], 11, 27)

### pack(8, \[battery, camera, medkit\], 11, 27)

Clause 11, line 31:

?n = 7, ?items = \[battery, camera, medkit\], ?weight = 11, ?value = 27, ?next = 8

- pack(7, \[battery, camera, medkit\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[battery, camera, medkit\], 11, 27)

Clause 12, line 37:

?n = 6, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 11, ?worth = 27, `Joined0` = \[battery, camera, medkit\]

- pack(6, \[battery, camera\], 7, 18)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 11 = 7 + 4
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 27 = 18 + 9
- \[battery, camera, medkit\] = (...\[battery, camera\], medkit)

### pack(6, \[battery, camera\], 7, 18)

Clause 11, line 31:

?n = 5, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?next = 6

- pack(5, \[battery, camera\], 7, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[camera, medkit\], 7, 17)

Clause 13, line 49:

?items = \[camera, medkit\], ?weight = 7, ?value = 17

- pack(8, \[camera, medkit\], 7, 17)

### pack(8, \[camera, medkit\], 7, 17)

Clause 11, line 31:

?n = 7, ?items = \[camera, medkit\], ?weight = 7, ?value = 17, ?next = 8

- pack(7, \[camera, medkit\], 7, 17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[camera, medkit\], 7, 17)

Clause 12, line 37:

?n = 6, ?items = \[camera\], ?weight = 3, ?value = 8, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 7, ?worth = 17, `Joined0` = \[camera, medkit\]

- pack(6, \[camera\], 3, 8)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 7 = 3 + 4
- ?most must be a number or a date
- 7 \<= 15
- ?value must be a number
- ?good must be a number
- 17 = 8 + 9
- \[camera, medkit\] = (...\[camera\], medkit)

### pack(6, \[camera\], 3, 8)

Clause 11, line 31:

?n = 5, ?items = \[camera\], ?weight = 3, ?value = 8, ?next = 6

- pack(5, \[camera\], 3, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[atlas, camera, medkit\], 9, 23)

Clause 13, line 49:

?items = \[atlas, camera, medkit\], ?weight = 9, ?value = 23

- pack(8, \[atlas, camera, medkit\], 9, 23)

### pack(8, \[atlas, camera, medkit\], 9, 23)

Clause 11, line 31:

?n = 7, ?items = \[atlas, camera, medkit\], ?weight = 9, ?value = 23, ?next = 8

- pack(7, \[atlas, camera, medkit\], 9, 23)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, camera, medkit\], 9, 23)

Clause 12, line 37:

?n = 6, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 9, ?worth = 23, `Joined0` = \[atlas, camera, medkit\]

- pack(6, \[atlas, camera\], 5, 14)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 9 = 5 + 4
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 23 = 14 + 9
- \[atlas, camera, medkit\] = (...\[atlas, camera\], medkit)

### pack(6, \[atlas, camera\], 5, 14)

Clause 11, line 31:

?n = 5, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?next = 6

- pack(5, \[atlas, camera\], 5, 14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[camera, drone, medkit\], 13, 30)

Clause 13, line 49:

?items = \[camera, drone, medkit\], ?weight = 13, ?value = 30

- pack(8, \[camera, drone, medkit\], 13, 30)

### pack(8, \[camera, drone, medkit\], 13, 30)

Clause 11, line 31:

?n = 7, ?items = \[camera, drone, medkit\], ?weight = 13, ?value = 30, ?next = 8

- pack(7, \[camera, drone, medkit\], 13, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[camera, drone, medkit\], 13, 30)

Clause 12, line 37:

?n = 6, ?items = \[camera, drone\], ?weight = 9, ?value = 21, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 13, ?worth = 30, `Joined0` = \[camera, drone, medkit\]

- pack(6, \[camera, drone\], 9, 21)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 13 = 9 + 4
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 30 = 21 + 9
- \[camera, drone, medkit\] = (...\[camera, drone\], medkit)

### pack(6, \[camera, drone\], 9, 21)

Clause 11, line 31:

?n = 5, ?items = \[camera, drone\], ?weight = 9, ?value = 21, ?next = 6

- pack(5, \[camera, drone\], 9, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[camera, drone\], 9, 21)

Clause 11, line 31:

?n = 4, ?items = \[camera, drone\], ?weight = 9, ?value = 21, ?next = 5

- pack(4, \[camera, drone\], 9, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[camera, drone\], 9, 21)

Clause 12, line 37:

?n = 3, ?items = \[camera\], ?weight = 3, ?value = 8, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 9, ?worth = 21, `Joined0` = \[camera, drone\]

- pack(3, \[camera\], 3, 8)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 9 = 3 + 6
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 21 = 8 + 13
- \[camera, drone\] = (...\[camera\], drone)

### feasible(\[atlas, camera, drone, medkit\], 15, 36)

Clause 13, line 49:

?items = \[atlas, camera, drone, medkit\], ?weight = 15, ?value = 36

- pack(8, \[atlas, camera, drone, medkit\], 15, 36)

### pack(8, \[atlas, camera, drone, medkit\], 15, 36)

Clause 11, line 31:

?n = 7, ?items = \[atlas, camera, drone, medkit\], ?weight = 15, ?value = 36, ?next = 8

- pack(7, \[atlas, camera, drone, medkit\], 15, 36)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, camera, drone, medkit\], 15, 36)

Clause 12, line 37:

?n = 6, ?items = \[atlas, camera, drone\], ?weight = 11, ?value = 27, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 15, ?worth = 36, `Joined0` = \[atlas, camera, drone, medkit\]

- pack(6, \[atlas, camera, drone\], 11, 27)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 15 = 11 + 4
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 36 = 27 + 9
- \[atlas, camera, drone, medkit\] = (...\[atlas, camera, drone\], medkit)

### pack(6, \[atlas, camera, drone\], 11, 27)

Clause 11, line 31:

?n = 5, ?items = \[atlas, camera, drone\], ?weight = 11, ?value = 27, ?next = 6

- pack(5, \[atlas, camera, drone\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, camera, drone\], 11, 27)

Clause 11, line 31:

?n = 4, ?items = \[atlas, camera, drone\], ?weight = 11, ?value = 27, ?next = 5

- pack(4, \[atlas, camera, drone\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[atlas, camera, drone\], 11, 27)

Clause 12, line 37:

?n = 3, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 11, ?worth = 27, `Joined0` = \[atlas, camera, drone\]

- pack(3, \[atlas, camera\], 5, 14)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 11 = 5 + 6
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 27 = 14 + 13
- \[atlas, camera, drone\] = (...\[atlas, camera\], drone)

### feasible(\[drone, medkit\], 10, 22)

Clause 13, line 49:

?items = \[drone, medkit\], ?weight = 10, ?value = 22

- pack(8, \[drone, medkit\], 10, 22)

### pack(8, \[drone, medkit\], 10, 22)

Clause 11, line 31:

?n = 7, ?items = \[drone, medkit\], ?weight = 10, ?value = 22, ?next = 8

- pack(7, \[drone, medkit\], 10, 22)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[drone, medkit\], 10, 22)

Clause 12, line 37:

?n = 6, ?items = \[drone\], ?weight = 6, ?value = 13, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 10, ?worth = 22, `Joined0` = \[drone, medkit\]

- pack(6, \[drone\], 6, 13)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 10 = 6 + 4
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 22 = 13 + 9
- \[drone, medkit\] = (...\[drone\], medkit)

### pack(6, \[drone\], 6, 13)

Clause 11, line 31:

?n = 5, ?items = \[drone\], ?weight = 6, ?value = 13, ?next = 6

- pack(5, \[drone\], 6, 13)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[atlas, drone, medkit\], 12, 28)

Clause 13, line 49:

?items = \[atlas, drone, medkit\], ?weight = 12, ?value = 28

- pack(8, \[atlas, drone, medkit\], 12, 28)

### pack(8, \[atlas, drone, medkit\], 12, 28)

Clause 11, line 31:

?n = 7, ?items = \[atlas, drone, medkit\], ?weight = 12, ?value = 28, ?next = 8

- pack(7, \[atlas, drone, medkit\], 12, 28)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, drone, medkit\], 12, 28)

Clause 12, line 37:

?n = 6, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 12, ?worth = 28, `Joined0` = \[atlas, drone, medkit\]

- pack(6, \[atlas, drone\], 8, 19)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 12 = 8 + 4
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 28 = 19 + 9
- \[atlas, drone, medkit\] = (...\[atlas, drone\], medkit)

### pack(6, \[atlas, drone\], 8, 19)

Clause 11, line 31:

?n = 5, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?next = 6

- pack(5, \[atlas, drone\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[drone, emergency radio, medkit\], 15, 33)

Clause 13, line 49:

?items = \[drone, emergency radio, medkit\], ?weight = 15, ?value = 33

- pack(8, \[drone, emergency radio, medkit\], 15, 33)

### pack(8, \[drone, emergency radio, medkit\], 15, 33)

Clause 11, line 31:

?n = 7, ?items = \[drone, emergency radio, medkit\], ?weight = 15, ?value = 33, ?next = 8

- pack(7, \[drone, emergency radio, medkit\], 15, 33)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[drone, emergency radio, medkit\], 15, 33)

Clause 12, line 37:

?n = 6, ?items = \[drone, emergency radio\], ?weight = 11, ?value = 24, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 15, ?worth = 33, `Joined0` = \[drone, emergency radio, medkit\]

- pack(6, \[drone, emergency radio\], 11, 24)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 15 = 11 + 4
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 33 = 24 + 9
- \[drone, emergency radio, medkit\] = (...\[drone, emergency radio\], medkit)

### pack(6, \[drone, emergency radio\], 11, 24)

Clause 11, line 31:

?n = 5, ?items = \[drone, emergency radio\], ?weight = 11, ?value = 24, ?next = 6

- pack(5, \[drone, emergency radio\], 11, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[drone, emergency radio\], 11, 24)

Clause 12, line 37:

?n = 4, ?items = \[drone\], ?weight = 6, ?value = 13, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 11, ?worth = 24, `Joined0` = \[drone, emergency radio\]

- pack(4, \[drone\], 6, 13)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 11 = 6 + 5
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 24 = 13 + 11
- \[drone, emergency radio\] = (...\[drone\], emergency radio)

### feasible(\[emergency radio, medkit\], 9, 20)

Clause 13, line 49:

?items = \[emergency radio, medkit\], ?weight = 9, ?value = 20

- pack(8, \[emergency radio, medkit\], 9, 20)

### pack(8, \[emergency radio, medkit\], 9, 20)

Clause 11, line 31:

?n = 7, ?items = \[emergency radio, medkit\], ?weight = 9, ?value = 20, ?next = 8

- pack(7, \[emergency radio, medkit\], 9, 20)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[emergency radio, medkit\], 9, 20)

Clause 12, line 37:

?n = 6, ?items = \[emergency radio\], ?weight = 5, ?value = 11, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 9, ?worth = 20, `Joined0` = \[emergency radio, medkit\]

- pack(6, \[emergency radio\], 5, 11)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 9 = 5 + 4
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 20 = 11 + 9
- \[emergency radio, medkit\] = (...\[emergency radio\], medkit)

### pack(6, \[emergency radio\], 5, 11)

Clause 11, line 31:

?n = 5, ?items = \[emergency radio\], ?weight = 5, ?value = 11, ?next = 6

- pack(5, \[emergency radio\], 5, 11)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[emergency radio\], 5, 11)

Clause 12, line 37:

?n = 4, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 5, ?worth = 11, `Joined0` = \[emergency radio\]

- pack(4, "\[\]", 0, 0)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 5 = 0 + 5
- ?most must be a number or a date
- 5 \<= 15
- ?value must be a number
- ?good must be a number
- 11 = 0 + 11
- \[emergency radio\] = (..."\[\]", emergency radio)

### pack(4, "\[\]", 0, 0)

Clause 11, line 31:

?n = 3, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 4

- pack(3, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### feasible(\[atlas, emergency radio, medkit\], 11, 26)

Clause 13, line 49:

?items = \[atlas, emergency radio, medkit\], ?weight = 11, ?value = 26

- pack(8, \[atlas, emergency radio, medkit\], 11, 26)

### pack(8, \[atlas, emergency radio, medkit\], 11, 26)

Clause 11, line 31:

?n = 7, ?items = \[atlas, emergency radio, medkit\], ?weight = 11, ?value = 26, ?next = 8

- pack(7, \[atlas, emergency radio, medkit\], 11, 26)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, emergency radio, medkit\], 11, 26)

Clause 12, line 37:

?n = 6, ?items = \[atlas, emergency radio\], ?weight = 7, ?value = 17, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 11, ?worth = 26, `Joined0` = \[atlas, emergency radio, medkit\]

- pack(6, \[atlas, emergency radio\], 7, 17)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 11 = 7 + 4
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 26 = 17 + 9
- \[atlas, emergency radio, medkit\] = (...\[atlas, emergency radio\], medkit)

### pack(6, \[atlas, emergency radio\], 7, 17)

Clause 11, line 31:

?n = 5, ?items = \[atlas, emergency radio\], ?weight = 7, ?value = 17, ?next = 6

- pack(5, \[atlas, emergency radio\], 7, 17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, emergency radio\], 7, 17)

Clause 12, line 37:

?n = 4, ?items = \[atlas\], ?weight = 2, ?value = 6, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 7, ?worth = 17, `Joined0` = \[atlas, emergency radio\]

- pack(4, \[atlas\], 2, 6)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 7 = 2 + 5
- ?most must be a number or a date
- 7 \<= 15
- ?value must be a number
- ?good must be a number
- 17 = 6 + 11
- \[atlas, emergency radio\] = (...\[atlas\], emergency radio)

### pack(4, \[atlas\], 2, 6)

Clause 11, line 31:

?n = 3, ?items = \[atlas\], ?weight = 2, ?value = 6, ?next = 4

- pack(3, \[atlas\], 2, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### feasible(\[atlas, battery, emergency radio, medkit\], 15, 36)

Clause 13, line 49:

?items = \[atlas, battery, emergency radio, medkit\], ?weight = 15, ?value = 36

- pack(8, \[atlas, battery, emergency radio, medkit\], 15, 36)

### pack(8, \[atlas, battery, emergency radio, medkit\], 15, 36)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, emergency radio, medkit\], ?weight = 15, ?value = 36, ?next = 8

- pack(7, \[atlas, battery, emergency radio, medkit\], 15, 36)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, battery, emergency radio, medkit\], 15, 36)

Clause 12, line 37:

?n = 6, ?items = \[atlas, battery, emergency radio\], ?weight = 11, ?value = 27, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 15, ?worth = 36, `Joined0` = \[atlas, battery, emergency radio, medkit\]

- pack(6, \[atlas, battery, emergency radio\], 11, 27)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 15 = 11 + 4
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 36 = 27 + 9
- \[atlas, battery, emergency radio, medkit\] = (...\[atlas, battery, emergency radio\], medkit)

### pack(6, \[atlas, battery, emergency radio\], 11, 27)

Clause 11, line 31:

?n = 5, ?items = \[atlas, battery, emergency radio\], ?weight = 11, ?value = 27, ?next = 6

- pack(5, \[atlas, battery, emergency radio\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, battery, emergency radio\], 11, 27)

Clause 12, line 37:

?n = 4, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 11, ?worth = 27, `Joined0` = \[atlas, battery, emergency radio\]

- pack(4, \[atlas, battery\], 6, 16)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 11 = 6 + 5
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 27 = 16 + 11
- \[atlas, battery, emergency radio\] = (...\[atlas, battery\], emergency radio)

### pack(4, \[atlas, battery\], 6, 16)

Clause 11, line 31:

?n = 3, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?next = 4

- pack(3, \[atlas, battery\], 6, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8

### pack(3, \[atlas, battery\], 6, 16)

Clause 11, line 31:

?n = 2, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?next = 3

- pack(2, \[atlas, battery\], 6, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 8

### feasible(\[battery, medkit, sensor\], 10, 26)

Clause 13, line 49:

?items = \[battery, medkit, sensor\], ?weight = 10, ?value = 26

- pack(8, \[battery, medkit, sensor\], 10, 26)

### pack(8, \[battery, medkit, sensor\], 10, 26)

Clause 12, line 37:

?n = 7, ?items = \[battery, medkit\], ?weight = 8, ?value = 19, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 10, ?worth = 26, `Joined0` = \[battery, medkit, sensor\]

- pack(7, \[battery, medkit\], 8, 19)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 10 = 8 + 2
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 26 = 19 + 7
- \[battery, medkit, sensor\] = (...\[battery, medkit\], sensor)

### feasible(\[battery, camera, medkit, sensor\], 13, 34)

Clause 13, line 49:

?items = \[battery, camera, medkit, sensor\], ?weight = 13, ?value = 34

- pack(8, \[battery, camera, medkit, sensor\], 13, 34)

### pack(8, \[battery, camera, medkit, sensor\], 13, 34)

Clause 12, line 37:

?n = 7, ?items = \[battery, camera, medkit\], ?weight = 11, ?value = 27, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 13, ?worth = 34, `Joined0` = \[battery, camera, medkit, sensor\]

- pack(7, \[battery, camera, medkit\], 11, 27)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 13 = 11 + 2
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 34 = 27 + 7
- \[battery, camera, medkit, sensor\] = (...\[battery, camera, medkit\], sensor)

### feasible(\[camera, medkit, sensor\], 9, 24)

Clause 13, line 49:

?items = \[camera, medkit, sensor\], ?weight = 9, ?value = 24

- pack(8, \[camera, medkit, sensor\], 9, 24)

### pack(8, \[camera, medkit, sensor\], 9, 24)

Clause 12, line 37:

?n = 7, ?items = \[camera, medkit\], ?weight = 7, ?value = 17, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 9, ?worth = 24, `Joined0` = \[camera, medkit, sensor\]

- pack(7, \[camera, medkit\], 7, 17)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 9 = 7 + 2
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 24 = 17 + 7
- \[camera, medkit, sensor\] = (...\[camera, medkit\], sensor)

### feasible(\[atlas, camera, medkit, sensor\], 11, 30)

Clause 13, line 49:

?items = \[atlas, camera, medkit, sensor\], ?weight = 11, ?value = 30

- pack(8, \[atlas, camera, medkit, sensor\], 11, 30)

### pack(8, \[atlas, camera, medkit, sensor\], 11, 30)

Clause 12, line 37:

?n = 7, ?items = \[atlas, camera, medkit\], ?weight = 9, ?value = 23, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 11, ?worth = 30, `Joined0` = \[atlas, camera, medkit, sensor\]

- pack(7, \[atlas, camera, medkit\], 9, 23)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 11 = 9 + 2
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 30 = 23 + 7
- \[atlas, camera, medkit, sensor\] = (...\[atlas, camera, medkit\], sensor)

### feasible(\[camera, drone, medkit, sensor\], 15, 37)

Clause 13, line 49:

?items = \[camera, drone, medkit, sensor\], ?weight = 15, ?value = 37

- pack(8, \[camera, drone, medkit, sensor\], 15, 37)

### pack(8, \[camera, drone, medkit, sensor\], 15, 37)

Clause 12, line 37:

?n = 7, ?items = \[camera, drone, medkit\], ?weight = 13, ?value = 30, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 37, `Joined0` = \[camera, drone, medkit, sensor\]

- pack(7, \[camera, drone, medkit\], 13, 30)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 37 = 30 + 7
- \[camera, drone, medkit, sensor\] = (...\[camera, drone, medkit\], sensor)

### feasible(\[drone, medkit, sensor\], 12, 29)

Clause 13, line 49:

?items = \[drone, medkit, sensor\], ?weight = 12, ?value = 29

- pack(8, \[drone, medkit, sensor\], 12, 29)

### pack(8, \[drone, medkit, sensor\], 12, 29)

Clause 12, line 37:

?n = 7, ?items = \[drone, medkit\], ?weight = 10, ?value = 22, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 12, ?worth = 29, `Joined0` = \[drone, medkit, sensor\]

- pack(7, \[drone, medkit\], 10, 22)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 12 = 10 + 2
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 29 = 22 + 7
- \[drone, medkit, sensor\] = (...\[drone, medkit\], sensor)

### feasible(\[atlas, drone, medkit, sensor\], 14, 35)

Clause 13, line 49:

?items = \[atlas, drone, medkit, sensor\], ?weight = 14, ?value = 35

- pack(8, \[atlas, drone, medkit, sensor\], 14, 35)

### pack(8, \[atlas, drone, medkit, sensor\], 14, 35)

Clause 12, line 37:

?n = 7, ?items = \[atlas, drone, medkit\], ?weight = 12, ?value = 28, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 14, ?worth = 35, `Joined0` = \[atlas, drone, medkit, sensor\]

- pack(7, \[atlas, drone, medkit\], 12, 28)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 14 = 12 + 2
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 35 = 28 + 7
- \[atlas, drone, medkit, sensor\] = (...\[atlas, drone, medkit\], sensor)

### feasible(\[emergency radio, medkit, sensor\], 11, 27)

Clause 13, line 49:

?items = \[emergency radio, medkit, sensor\], ?weight = 11, ?value = 27

- pack(8, \[emergency radio, medkit, sensor\], 11, 27)

### pack(8, \[emergency radio, medkit, sensor\], 11, 27)

Clause 12, line 37:

?n = 7, ?items = \[emergency radio, medkit\], ?weight = 9, ?value = 20, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 11, ?worth = 27, `Joined0` = \[emergency radio, medkit, sensor\]

- pack(7, \[emergency radio, medkit\], 9, 20)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 11 = 9 + 2
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 27 = 20 + 7
- \[emergency radio, medkit, sensor\] = (...\[emergency radio, medkit\], sensor)

### feasible(\[atlas, emergency radio, medkit, sensor\], 13, 33)

Clause 13, line 49:

?items = \[atlas, emergency radio, medkit, sensor\], ?weight = 13, ?value = 33

- pack(8, \[atlas, emergency radio, medkit, sensor\], 13, 33)

### pack(8, \[atlas, emergency radio, medkit, sensor\], 13, 33)

Clause 12, line 37:

?n = 7, ?items = \[atlas, emergency radio, medkit\], ?weight = 11, ?value = 26, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 13, ?worth = 33, `Joined0` = \[atlas, emergency radio, medkit, sensor\]

- pack(7, \[atlas, emergency radio, medkit\], 11, 26)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 13 = 11 + 2
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 33 = 26 + 7
- \[atlas, emergency radio, medkit, sensor\] = (...\[atlas, emergency radio, medkit\], sensor)

### feasible(\[battery, sensor\], 6, 17)

Clause 13, line 49:

?items = \[battery, sensor\], ?weight = 6, ?value = 17

- pack(8, \[battery, sensor\], 6, 17)

### pack(8, \[battery, sensor\], 6, 17)

Clause 12, line 37:

?n = 7, ?items = \[battery\], ?weight = 4, ?value = 10, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 6, ?worth = 17, `Joined0` = \[battery, sensor\]

- pack(7, \[battery\], 4, 10)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 6 = 4 + 2
- ?most must be a number or a date
- 6 \<= 15
- ?value must be a number
- ?good must be a number
- 17 = 10 + 7
- \[battery, sensor\] = (...\[battery\], sensor)

### pack(7, \[battery\], 4, 10)

Clause 11, line 31:

?n = 6, ?items = \[battery\], ?weight = 4, ?value = 10, ?next = 7

- pack(6, \[battery\], 4, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[battery, camera, sensor\], 9, 25)

Clause 13, line 49:

?items = \[battery, camera, sensor\], ?weight = 9, ?value = 25

- pack(8, \[battery, camera, sensor\], 9, 25)

### pack(8, \[battery, camera, sensor\], 9, 25)

Clause 12, line 37:

?n = 7, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 9, ?worth = 25, `Joined0` = \[battery, camera, sensor\]

- pack(7, \[battery, camera\], 7, 18)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 9 = 7 + 2
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 25 = 18 + 7
- \[battery, camera, sensor\] = (...\[battery, camera\], sensor)

### pack(7, \[battery, camera\], 7, 18)

Clause 11, line 31:

?n = 6, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?next = 7

- pack(6, \[battery, camera\], 7, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[camera, sensor\], 5, 15)

Clause 13, line 49:

?items = \[camera, sensor\], ?weight = 5, ?value = 15

- pack(8, \[camera, sensor\], 5, 15)

### pack(8, \[camera, sensor\], 5, 15)

Clause 12, line 37:

?n = 7, ?items = \[camera\], ?weight = 3, ?value = 8, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 5, ?worth = 15, `Joined0` = \[camera, sensor\]

- pack(7, \[camera\], 3, 8)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 5 = 3 + 2
- ?most must be a number or a date
- 5 \<= 15
- ?value must be a number
- ?good must be a number
- 15 = 8 + 7
- \[camera, sensor\] = (...\[camera\], sensor)

### pack(7, \[camera\], 3, 8)

Clause 11, line 31:

?n = 6, ?items = \[camera\], ?weight = 3, ?value = 8, ?next = 7

- pack(6, \[camera\], 3, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, camera, sensor\], 7, 21)

Clause 13, line 49:

?items = \[atlas, camera, sensor\], ?weight = 7, ?value = 21

- pack(8, \[atlas, camera, sensor\], 7, 21)

### pack(8, \[atlas, camera, sensor\], 7, 21)

Clause 12, line 37:

?n = 7, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 7, ?worth = 21, `Joined0` = \[atlas, camera, sensor\]

- pack(7, \[atlas, camera\], 5, 14)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 7 = 5 + 2
- ?most must be a number or a date
- 7 \<= 15
- ?value must be a number
- ?good must be a number
- 21 = 14 + 7
- \[atlas, camera, sensor\] = (...\[atlas, camera\], sensor)

### pack(7, \[atlas, camera\], 5, 14)

Clause 11, line 31:

?n = 6, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?next = 7

- pack(6, \[atlas, camera\], 5, 14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[battery, camera, drone, sensor\], 15, 38)

Clause 13, line 49:

?items = \[battery, camera, drone, sensor\], ?weight = 15, ?value = 38

- pack(8, \[battery, camera, drone, sensor\], 15, 38)

### pack(8, \[battery, camera, drone, sensor\], 15, 38)

Clause 12, line 37:

?n = 7, ?items = \[battery, camera, drone\], ?weight = 13, ?value = 31, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 38, `Joined0` = \[battery, camera, drone, sensor\]

- pack(7, \[battery, camera, drone\], 13, 31)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 38 = 31 + 7
- \[battery, camera, drone, sensor\] = (...\[battery, camera, drone\], sensor)

### pack(7, \[battery, camera, drone\], 13, 31)

Clause 11, line 31:

?n = 6, ?items = \[battery, camera, drone\], ?weight = 13, ?value = 31, ?next = 7

- pack(6, \[battery, camera, drone\], 13, 31)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[battery, camera, drone\], 13, 31)

Clause 11, line 31:

?n = 5, ?items = \[battery, camera, drone\], ?weight = 13, ?value = 31, ?next = 6

- pack(5, \[battery, camera, drone\], 13, 31)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[battery, camera, drone\], 13, 31)

Clause 11, line 31:

?n = 4, ?items = \[battery, camera, drone\], ?weight = 13, ?value = 31, ?next = 5

- pack(4, \[battery, camera, drone\], 13, 31)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[battery, camera, drone\], 13, 31)

Clause 12, line 37:

?n = 3, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 13, ?worth = 31, `Joined0` = \[battery, camera, drone\]

- pack(3, \[battery, camera\], 7, 18)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 13 = 7 + 6
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 31 = 18 + 13
- \[battery, camera, drone\] = (...\[battery, camera\], drone)

### feasible(\[camera, drone, sensor\], 11, 28)

Clause 13, line 49:

?items = \[camera, drone, sensor\], ?weight = 11, ?value = 28

- pack(8, \[camera, drone, sensor\], 11, 28)

### pack(8, \[camera, drone, sensor\], 11, 28)

Clause 12, line 37:

?n = 7, ?items = \[camera, drone\], ?weight = 9, ?value = 21, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 11, ?worth = 28, `Joined0` = \[camera, drone, sensor\]

- pack(7, \[camera, drone\], 9, 21)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 11 = 9 + 2
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 28 = 21 + 7
- \[camera, drone, sensor\] = (...\[camera, drone\], sensor)

### pack(7, \[camera, drone\], 9, 21)

Clause 11, line 31:

?n = 6, ?items = \[camera, drone\], ?weight = 9, ?value = 21, ?next = 7

- pack(6, \[camera, drone\], 9, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, camera, drone, sensor\], 13, 34)

Clause 13, line 49:

?items = \[atlas, camera, drone, sensor\], ?weight = 13, ?value = 34

- pack(8, \[atlas, camera, drone, sensor\], 13, 34)

### pack(8, \[atlas, camera, drone, sensor\], 13, 34)

Clause 12, line 37:

?n = 7, ?items = \[atlas, camera, drone\], ?weight = 11, ?value = 27, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 13, ?worth = 34, `Joined0` = \[atlas, camera, drone, sensor\]

- pack(7, \[atlas, camera, drone\], 11, 27)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 13 = 11 + 2
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 34 = 27 + 7
- \[atlas, camera, drone, sensor\] = (...\[atlas, camera, drone\], sensor)

### pack(7, \[atlas, camera, drone\], 11, 27)

Clause 11, line 31:

?n = 6, ?items = \[atlas, camera, drone\], ?weight = 11, ?value = 27, ?next = 7

- pack(6, \[atlas, camera, drone\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[drone, sensor\], 8, 20)

Clause 13, line 49:

?items = \[drone, sensor\], ?weight = 8, ?value = 20

- pack(8, \[drone, sensor\], 8, 20)

### pack(8, \[drone, sensor\], 8, 20)

Clause 12, line 37:

?n = 7, ?items = \[drone\], ?weight = 6, ?value = 13, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 8, ?worth = 20, `Joined0` = \[drone, sensor\]

- pack(7, \[drone\], 6, 13)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 8 = 6 + 2
- ?most must be a number or a date
- 8 \<= 15
- ?value must be a number
- ?good must be a number
- 20 = 13 + 7
- \[drone, sensor\] = (...\[drone\], sensor)

### pack(7, \[drone\], 6, 13)

Clause 11, line 31:

?n = 6, ?items = \[drone\], ?weight = 6, ?value = 13, ?next = 7

- pack(6, \[drone\], 6, 13)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, drone, sensor\], 10, 26)

Clause 13, line 49:

?items = \[atlas, drone, sensor\], ?weight = 10, ?value = 26

- pack(8, \[atlas, drone, sensor\], 10, 26)

### pack(8, \[atlas, drone, sensor\], 10, 26)

Clause 12, line 37:

?n = 7, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 10, ?worth = 26, `Joined0` = \[atlas, drone, sensor\]

- pack(7, \[atlas, drone\], 8, 19)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 10 = 8 + 2
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 26 = 19 + 7
- \[atlas, drone, sensor\] = (...\[atlas, drone\], sensor)

### pack(7, \[atlas, drone\], 8, 19)

Clause 11, line 31:

?n = 6, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?next = 7

- pack(6, \[atlas, drone\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, battery, drone, sensor\], 14, 36)

Clause 13, line 49:

?items = \[atlas, battery, drone, sensor\], ?weight = 14, ?value = 36

- pack(8, \[atlas, battery, drone, sensor\], 14, 36)

### pack(8, \[atlas, battery, drone, sensor\], 14, 36)

Clause 12, line 37:

?n = 7, ?items = \[atlas, battery, drone\], ?weight = 12, ?value = 29, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 14, ?worth = 36, `Joined0` = \[atlas, battery, drone, sensor\]

- pack(7, \[atlas, battery, drone\], 12, 29)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 14 = 12 + 2
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 36 = 29 + 7
- \[atlas, battery, drone, sensor\] = (...\[atlas, battery, drone\], sensor)

### pack(7, \[atlas, battery, drone\], 12, 29)

Clause 11, line 31:

?n = 6, ?items = \[atlas, battery, drone\], ?weight = 12, ?value = 29, ?next = 7

- pack(6, \[atlas, battery, drone\], 12, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, battery, drone\], 12, 29)

Clause 11, line 31:

?n = 5, ?items = \[atlas, battery, drone\], ?weight = 12, ?value = 29, ?next = 6

- pack(5, \[atlas, battery, drone\], 12, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, battery, drone\], 12, 29)

Clause 11, line 31:

?n = 4, ?items = \[atlas, battery, drone\], ?weight = 12, ?value = 29, ?next = 5

- pack(4, \[atlas, battery, drone\], 12, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[atlas, battery, drone\], 12, 29)

Clause 12, line 37:

?n = 3, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 12, ?worth = 29, `Joined0` = \[atlas, battery, drone\]

- pack(3, \[atlas, battery\], 6, 16)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 12 = 6 + 6
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 29 = 16 + 13
- \[atlas, battery, drone\] = (...\[atlas, battery\], drone)

### feasible(\[drone, emergency radio, sensor\], 13, 31)

Clause 13, line 49:

?items = \[drone, emergency radio, sensor\], ?weight = 13, ?value = 31

- pack(8, \[drone, emergency radio, sensor\], 13, 31)

### pack(8, \[drone, emergency radio, sensor\], 13, 31)

Clause 12, line 37:

?n = 7, ?items = \[drone, emergency radio\], ?weight = 11, ?value = 24, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 13, ?worth = 31, `Joined0` = \[drone, emergency radio, sensor\]

- pack(7, \[drone, emergency radio\], 11, 24)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 13 = 11 + 2
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 31 = 24 + 7
- \[drone, emergency radio, sensor\] = (...\[drone, emergency radio\], sensor)

### pack(7, \[drone, emergency radio\], 11, 24)

Clause 11, line 31:

?n = 6, ?items = \[drone, emergency radio\], ?weight = 11, ?value = 24, ?next = 7

- pack(6, \[drone, emergency radio\], 11, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, drone, emergency radio, sensor\], 15, 37)

Clause 13, line 49:

?items = \[atlas, drone, emergency radio, sensor\], ?weight = 15, ?value = 37

- pack(8, \[atlas, drone, emergency radio, sensor\], 15, 37)

### pack(8, \[atlas, drone, emergency radio, sensor\], 15, 37)

Clause 12, line 37:

?n = 7, ?items = \[atlas, drone, emergency radio\], ?weight = 13, ?value = 30, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 37, `Joined0` = \[atlas, drone, emergency radio, sensor\]

- pack(7, \[atlas, drone, emergency radio\], 13, 30)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 37 = 30 + 7
- \[atlas, drone, emergency radio, sensor\] = (...\[atlas, drone, emergency radio\], sensor)

### pack(7, \[atlas, drone, emergency radio\], 13, 30)

Clause 11, line 31:

?n = 6, ?items = \[atlas, drone, emergency radio\], ?weight = 13, ?value = 30, ?next = 7

- pack(6, \[atlas, drone, emergency radio\], 13, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, drone, emergency radio\], 13, 30)

Clause 11, line 31:

?n = 5, ?items = \[atlas, drone, emergency radio\], ?weight = 13, ?value = 30, ?next = 6

- pack(5, \[atlas, drone, emergency radio\], 13, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, drone, emergency radio\], 13, 30)

Clause 12, line 37:

?n = 4, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 13, ?worth = 30, `Joined0` = \[atlas, drone, emergency radio\]

- pack(4, \[atlas, drone\], 8, 19)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 13 = 8 + 5
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 30 = 19 + 11
- \[atlas, drone, emergency radio\] = (...\[atlas, drone\], emergency radio)

### feasible(\[emergency radio, sensor\], 7, 18)

Clause 13, line 49:

?items = \[emergency radio, sensor\], ?weight = 7, ?value = 18

- pack(8, \[emergency radio, sensor\], 7, 18)

### pack(8, \[emergency radio, sensor\], 7, 18)

Clause 12, line 37:

?n = 7, ?items = \[emergency radio\], ?weight = 5, ?value = 11, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 7, ?worth = 18, `Joined0` = \[emergency radio, sensor\]

- pack(7, \[emergency radio\], 5, 11)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 7 = 5 + 2
- ?most must be a number or a date
- 7 \<= 15
- ?value must be a number
- ?good must be a number
- 18 = 11 + 7
- \[emergency radio, sensor\] = (...\[emergency radio\], sensor)

### pack(7, \[emergency radio\], 5, 11)

Clause 11, line 31:

?n = 6, ?items = \[emergency radio\], ?weight = 5, ?value = 11, ?next = 7

- pack(6, \[emergency radio\], 5, 11)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, emergency radio, sensor\], 9, 24)

Clause 13, line 49:

?items = \[atlas, emergency radio, sensor\], ?weight = 9, ?value = 24

- pack(8, \[atlas, emergency radio, sensor\], 9, 24)

### pack(8, \[atlas, emergency radio, sensor\], 9, 24)

Clause 12, line 37:

?n = 7, ?items = \[atlas, emergency radio\], ?weight = 7, ?value = 17, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 9, ?worth = 24, `Joined0` = \[atlas, emergency radio, sensor\]

- pack(7, \[atlas, emergency radio\], 7, 17)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 9 = 7 + 2
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 24 = 17 + 7
- \[atlas, emergency radio, sensor\] = (...\[atlas, emergency radio\], sensor)

### pack(7, \[atlas, emergency radio\], 7, 17)

Clause 11, line 31:

?n = 6, ?items = \[atlas, emergency radio\], ?weight = 7, ?value = 17, ?next = 7

- pack(6, \[atlas, emergency radio\], 7, 17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, battery, emergency radio, sensor\], 13, 34)

Clause 13, line 49:

?items = \[atlas, battery, emergency radio, sensor\], ?weight = 13, ?value = 34

- pack(8, \[atlas, battery, emergency radio, sensor\], 13, 34)

### pack(8, \[atlas, battery, emergency radio, sensor\], 13, 34)

Clause 12, line 37:

?n = 7, ?items = \[atlas, battery, emergency radio\], ?weight = 11, ?value = 27, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 13, ?worth = 34, `Joined0` = \[atlas, battery, emergency radio, sensor\]

- pack(7, \[atlas, battery, emergency radio\], 11, 27)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 13 = 11 + 2
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 34 = 27 + 7
- \[atlas, battery, emergency radio, sensor\] = (...\[atlas, battery, emergency radio\], sensor)

### pack(7, \[atlas, battery, emergency radio\], 11, 27)

Clause 11, line 31:

?n = 6, ?items = \[atlas, battery, emergency radio\], ?weight = 11, ?value = 27, ?next = 7

- pack(6, \[atlas, battery, emergency radio\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[emergency radio, field laptop, sensor\], 14, 34)

Clause 13, line 49:

?items = \[emergency radio, field laptop, sensor\], ?weight = 14, ?value = 34

- pack(8, \[emergency radio, field laptop, sensor\], 14, 34)

### pack(8, \[emergency radio, field laptop, sensor\], 14, 34)

Clause 12, line 37:

?n = 7, ?items = \[emergency radio, field laptop\], ?weight = 12, ?value = 27, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 14, ?worth = 34, `Joined0` = \[emergency radio, field laptop, sensor\]

- pack(7, \[emergency radio, field laptop\], 12, 27)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 14 = 12 + 2
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 34 = 27 + 7
- \[emergency radio, field laptop, sensor\] = (...\[emergency radio, field laptop\], sensor)

### pack(7, \[emergency radio, field laptop\], 12, 27)

Clause 11, line 31:

?n = 6, ?items = \[emergency radio, field laptop\], ?weight = 12, ?value = 27, ?next = 7

- pack(6, \[emergency radio, field laptop\], 12, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[emergency radio, field laptop\], 12, 27)

Clause 12, line 37:

?n = 5, ?items = \[emergency radio\], ?weight = 5, ?value = 11, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 12, ?worth = 27, `Joined0` = \[emergency radio, field laptop\]

- pack(5, \[emergency radio\], 5, 11)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 12 = 5 + 7
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 27 = 11 + 16
- \[emergency radio, field laptop\] = (...\[emergency radio\], field laptop)

### feasible(\[field laptop, sensor\], 9, 23)

Clause 13, line 49:

?items = \[field laptop, sensor\], ?weight = 9, ?value = 23

- pack(8, \[field laptop, sensor\], 9, 23)

### pack(8, \[field laptop, sensor\], 9, 23)

Clause 12, line 37:

?n = 7, ?items = \[field laptop\], ?weight = 7, ?value = 16, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 9, ?worth = 23, `Joined0` = \[field laptop, sensor\]

- pack(7, \[field laptop\], 7, 16)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 9 = 7 + 2
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 23 = 16 + 7
- \[field laptop, sensor\] = (...\[field laptop\], sensor)

### pack(7, \[field laptop\], 7, 16)

Clause 11, line 31:

?n = 6, ?items = \[field laptop\], ?weight = 7, ?value = 16, ?next = 7

- pack(6, \[field laptop\], 7, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[field laptop\], 7, 16)

Clause 12, line 37:

?n = 5, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 7, ?worth = 16, `Joined0` = \[field laptop\]

- pack(5, "\[\]", 0, 0)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 7 = 0 + 7
- ?most must be a number or a date
- 7 \<= 15
- ?value must be a number
- ?good must be a number
- 16 = 0 + 16
- \[field laptop\] = (..."\[\]", field laptop)

### pack(5, "\[\]", 0, 0)

Clause 11, line 31:

?n = 4, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 5

- pack(4, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### feasible(\[atlas, field laptop, sensor\], 11, 29)

Clause 13, line 49:

?items = \[atlas, field laptop, sensor\], ?weight = 11, ?value = 29

- pack(8, \[atlas, field laptop, sensor\], 11, 29)

### pack(8, \[atlas, field laptop, sensor\], 11, 29)

Clause 12, line 37:

?n = 7, ?items = \[atlas, field laptop\], ?weight = 9, ?value = 22, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 11, ?worth = 29, `Joined0` = \[atlas, field laptop, sensor\]

- pack(7, \[atlas, field laptop\], 9, 22)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 11 = 9 + 2
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 29 = 22 + 7
- \[atlas, field laptop, sensor\] = (...\[atlas, field laptop\], sensor)

### pack(7, \[atlas, field laptop\], 9, 22)

Clause 11, line 31:

?n = 6, ?items = \[atlas, field laptop\], ?weight = 9, ?value = 22, ?next = 7

- pack(6, \[atlas, field laptop\], 9, 22)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, field laptop\], 9, 22)

Clause 12, line 37:

?n = 5, ?items = \[atlas\], ?weight = 2, ?value = 6, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 9, ?worth = 22, `Joined0` = \[atlas, field laptop\]

- pack(5, \[atlas\], 2, 6)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 9 = 2 + 7
- ?most must be a number or a date
- 9 \<= 15
- ?value must be a number
- ?good must be a number
- 22 = 6 + 16
- \[atlas, field laptop\] = (...\[atlas\], field laptop)

### pack(5, \[atlas\], 2, 6)

Clause 11, line 31:

?n = 4, ?items = \[atlas\], ?weight = 2, ?value = 6, ?next = 5

- pack(4, \[atlas\], 2, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### feasible(\[atlas, battery, field laptop, sensor\], 15, 39)

Clause 13, line 49:

?items = \[atlas, battery, field laptop, sensor\], ?weight = 15, ?value = 39

- pack(8, \[atlas, battery, field laptop, sensor\], 15, 39)

### pack(8, \[atlas, battery, field laptop, sensor\], 15, 39)

Clause 12, line 37:

?n = 7, ?items = \[atlas, battery, field laptop\], ?weight = 13, ?value = 32, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 39, `Joined0` = \[atlas, battery, field laptop, sensor\]

- pack(7, \[atlas, battery, field laptop\], 13, 32)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 39 = 32 + 7
- \[atlas, battery, field laptop, sensor\] = (...\[atlas, battery, field laptop\], sensor)

### pack(7, \[atlas, battery, field laptop\], 13, 32)

Clause 11, line 31:

?n = 6, ?items = \[atlas, battery, field laptop\], ?weight = 13, ?value = 32, ?next = 7

- pack(6, \[atlas, battery, field laptop\], 13, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, battery, field laptop\], 13, 32)

Clause 12, line 37:

?n = 5, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 13, ?worth = 32, `Joined0` = \[atlas, battery, field laptop\]

- pack(5, \[atlas, battery\], 6, 16)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 13 = 6 + 7
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 32 = 16 + 16
- \[atlas, battery, field laptop\] = (...\[atlas, battery\], field laptop)

### pack(5, \[atlas, battery\], 6, 16)

Clause 11, line 31:

?n = 4, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?next = 5

- pack(4, \[atlas, battery\], 6, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### feasible(\[battery\], 4, 10)

Clause 13, line 49:

?items = \[battery\], ?weight = 4, ?value = 10

- pack(8, \[battery\], 4, 10)

### pack(8, \[battery\], 4, 10)

Clause 11, line 31:

?n = 7, ?items = \[battery\], ?weight = 4, ?value = 10, ?next = 8

- pack(7, \[battery\], 4, 10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[battery, camera\], 7, 18)

Clause 13, line 49:

?items = \[battery, camera\], ?weight = 7, ?value = 18

- pack(8, \[battery, camera\], 7, 18)

### pack(8, \[battery, camera\], 7, 18)

Clause 11, line 31:

?n = 7, ?items = \[battery, camera\], ?weight = 7, ?value = 18, ?next = 8

- pack(7, \[battery, camera\], 7, 18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[camera\], 3, 8)

Clause 13, line 49:

?items = \[camera\], ?weight = 3, ?value = 8

- pack(8, \[camera\], 3, 8)

### pack(8, \[camera\], 3, 8)

Clause 11, line 31:

?n = 7, ?items = \[camera\], ?weight = 3, ?value = 8, ?next = 8

- pack(7, \[camera\], 3, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, camera\], 5, 14)

Clause 13, line 49:

?items = \[atlas, camera\], ?weight = 5, ?value = 14

- pack(8, \[atlas, camera\], 5, 14)

### pack(8, \[atlas, camera\], 5, 14)

Clause 11, line 31:

?n = 7, ?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?next = 8

- pack(7, \[atlas, camera\], 5, 14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[battery, camera, drone\], 13, 31)

Clause 13, line 49:

?items = \[battery, camera, drone\], ?weight = 13, ?value = 31

- pack(8, \[battery, camera, drone\], 13, 31)

### pack(8, \[battery, camera, drone\], 13, 31)

Clause 11, line 31:

?n = 7, ?items = \[battery, camera, drone\], ?weight = 13, ?value = 31, ?next = 8

- pack(7, \[battery, camera, drone\], 13, 31)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[camera, drone\], 9, 21)

Clause 13, line 49:

?items = \[camera, drone\], ?weight = 9, ?value = 21

- pack(8, \[camera, drone\], 9, 21)

### pack(8, \[camera, drone\], 9, 21)

Clause 11, line 31:

?n = 7, ?items = \[camera, drone\], ?weight = 9, ?value = 21, ?next = 8

- pack(7, \[camera, drone\], 9, 21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, camera, drone\], 11, 27)

Clause 13, line 49:

?items = \[atlas, camera, drone\], ?weight = 11, ?value = 27

- pack(8, \[atlas, camera, drone\], 11, 27)

### pack(8, \[atlas, camera, drone\], 11, 27)

Clause 11, line 31:

?n = 7, ?items = \[atlas, camera, drone\], ?weight = 11, ?value = 27, ?next = 8

- pack(7, \[atlas, camera, drone\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[drone\], 6, 13)

Clause 13, line 49:

?items = \[drone\], ?weight = 6, ?value = 13

- pack(8, \[drone\], 6, 13)

### pack(8, \[drone\], 6, 13)

Clause 11, line 31:

?n = 7, ?items = \[drone\], ?weight = 6, ?value = 13, ?next = 8

- pack(7, \[drone\], 6, 13)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, drone\], 8, 19)

Clause 13, line 49:

?items = \[atlas, drone\], ?weight = 8, ?value = 19

- pack(8, \[atlas, drone\], 8, 19)

### pack(8, \[atlas, drone\], 8, 19)

Clause 11, line 31:

?n = 7, ?items = \[atlas, drone\], ?weight = 8, ?value = 19, ?next = 8

- pack(7, \[atlas, drone\], 8, 19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, battery, drone\], 12, 29)

Clause 13, line 49:

?items = \[atlas, battery, drone\], ?weight = 12, ?value = 29

- pack(8, \[atlas, battery, drone\], 12, 29)

### pack(8, \[atlas, battery, drone\], 12, 29)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, drone\], ?weight = 12, ?value = 29, ?next = 8

- pack(7, \[atlas, battery, drone\], 12, 29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[camera, drone, emergency radio\], 14, 32)

Clause 13, line 49:

?items = \[camera, drone, emergency radio\], ?weight = 14, ?value = 32

- pack(8, \[camera, drone, emergency radio\], 14, 32)

### pack(8, \[camera, drone, emergency radio\], 14, 32)

Clause 11, line 31:

?n = 7, ?items = \[camera, drone, emergency radio\], ?weight = 14, ?value = 32, ?next = 8

- pack(7, \[camera, drone, emergency radio\], 14, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[camera, drone, emergency radio\], 14, 32)

Clause 11, line 31:

?n = 6, ?items = \[camera, drone, emergency radio\], ?weight = 14, ?value = 32, ?next = 7

- pack(6, \[camera, drone, emergency radio\], 14, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[camera, drone, emergency radio\], 14, 32)

Clause 11, line 31:

?n = 5, ?items = \[camera, drone, emergency radio\], ?weight = 14, ?value = 32, ?next = 6

- pack(5, \[camera, drone, emergency radio\], 14, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[camera, drone, emergency radio\], 14, 32)

Clause 12, line 37:

?n = 4, ?items = \[camera, drone\], ?weight = 9, ?value = 21, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 14, ?worth = 32, `Joined0` = \[camera, drone, emergency radio\]

- pack(4, \[camera, drone\], 9, 21)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 14 = 9 + 5
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 32 = 21 + 11
- \[camera, drone, emergency radio\] = (...\[camera, drone\], emergency radio)

### feasible(\[drone, emergency radio\], 11, 24)

Clause 13, line 49:

?items = \[drone, emergency radio\], ?weight = 11, ?value = 24

- pack(8, \[drone, emergency radio\], 11, 24)

### pack(8, \[drone, emergency radio\], 11, 24)

Clause 11, line 31:

?n = 7, ?items = \[drone, emergency radio\], ?weight = 11, ?value = 24, ?next = 8

- pack(7, \[drone, emergency radio\], 11, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, drone, emergency radio\], 13, 30)

Clause 13, line 49:

?items = \[atlas, drone, emergency radio\], ?weight = 13, ?value = 30

- pack(8, \[atlas, drone, emergency radio\], 13, 30)

### pack(8, \[atlas, drone, emergency radio\], 13, 30)

Clause 11, line 31:

?n = 7, ?items = \[atlas, drone, emergency radio\], ?weight = 13, ?value = 30, ?next = 8

- pack(7, \[atlas, drone, emergency radio\], 13, 30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[emergency radio\], 5, 11)

Clause 13, line 49:

?items = \[emergency radio\], ?weight = 5, ?value = 11

- pack(8, \[emergency radio\], 5, 11)

### pack(8, \[emergency radio\], 5, 11)

Clause 11, line 31:

?n = 7, ?items = \[emergency radio\], ?weight = 5, ?value = 11, ?next = 8

- pack(7, \[emergency radio\], 5, 11)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, emergency radio\], 7, 17)

Clause 13, line 49:

?items = \[atlas, emergency radio\], ?weight = 7, ?value = 17

- pack(8, \[atlas, emergency radio\], 7, 17)

### pack(8, \[atlas, emergency radio\], 7, 17)

Clause 11, line 31:

?n = 7, ?items = \[atlas, emergency radio\], ?weight = 7, ?value = 17, ?next = 8

- pack(7, \[atlas, emergency radio\], 7, 17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, battery, emergency radio\], 11, 27)

Clause 13, line 49:

?items = \[atlas, battery, emergency radio\], ?weight = 11, ?value = 27

- pack(8, \[atlas, battery, emergency radio\], 11, 27)

### pack(8, \[atlas, battery, emergency radio\], 11, 27)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, emergency radio\], ?weight = 11, ?value = 27, ?next = 8

- pack(7, \[atlas, battery, emergency radio\], 11, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, battery, camera, emergency radio\], 14, 35)

Clause 13, line 49:

?items = \[atlas, battery, camera, emergency radio\], ?weight = 14, ?value = 35

- pack(8, \[atlas, battery, camera, emergency radio\], 14, 35)

### pack(8, \[atlas, battery, camera, emergency radio\], 14, 35)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, camera, emergency radio\], ?weight = 14, ?value = 35, ?next = 8

- pack(7, \[atlas, battery, camera, emergency radio\], 14, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, battery, camera, emergency radio\], 14, 35)

Clause 11, line 31:

?n = 6, ?items = \[atlas, battery, camera, emergency radio\], ?weight = 14, ?value = 35, ?next = 7

- pack(6, \[atlas, battery, camera, emergency radio\], 14, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, battery, camera, emergency radio\], 14, 35)

Clause 11, line 31:

?n = 5, ?items = \[atlas, battery, camera, emergency radio\], ?weight = 14, ?value = 35, ?next = 6

- pack(5, \[atlas, battery, camera, emergency radio\], 14, 35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, battery, camera, emergency radio\], 14, 35)

Clause 12, line 37:

?n = 4, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?number = 5, ?item = emergency radio, ?own = 5, ?good = 11, ?most = 15, ?next = 5, ?heavy = 14, ?worth = 35, `Joined0` = \[atlas, battery, camera, emergency radio\]

- pack(4, \[atlas, battery, camera\], 9, 24)
- item(5, emergency radio, 5, 11)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8
- 5 = 5
- ?weight must be a number
- ?own must be a number
- 14 = 9 + 5
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 35 = 24 + 11
- \[atlas, battery, camera, emergency radio\] = (...\[atlas, battery, camera\], emergency radio)

### feasible(\[emergency radio, field laptop\], 12, 27)

Clause 13, line 49:

?items = \[emergency radio, field laptop\], ?weight = 12, ?value = 27

- pack(8, \[emergency radio, field laptop\], 12, 27)

### pack(8, \[emergency radio, field laptop\], 12, 27)

Clause 11, line 31:

?n = 7, ?items = \[emergency radio, field laptop\], ?weight = 12, ?value = 27, ?next = 8

- pack(7, \[emergency radio, field laptop\], 12, 27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, emergency radio, field laptop\], 14, 33)

Clause 13, line 49:

?items = \[atlas, emergency radio, field laptop\], ?weight = 14, ?value = 33

- pack(8, \[atlas, emergency radio, field laptop\], 14, 33)

### pack(8, \[atlas, emergency radio, field laptop\], 14, 33)

Clause 11, line 31:

?n = 7, ?items = \[atlas, emergency radio, field laptop\], ?weight = 14, ?value = 33, ?next = 8

- pack(7, \[atlas, emergency radio, field laptop\], 14, 33)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, emergency radio, field laptop\], 14, 33)

Clause 11, line 31:

?n = 6, ?items = \[atlas, emergency radio, field laptop\], ?weight = 14, ?value = 33, ?next = 7

- pack(6, \[atlas, emergency radio, field laptop\], 14, 33)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, emergency radio, field laptop\], 14, 33)

Clause 12, line 37:

?n = 5, ?items = \[atlas, emergency radio\], ?weight = 7, ?value = 17, ?number = 6, ?item = field laptop, ?own = 7, ?good = 16, ?most = 15, ?next = 6, ?heavy = 14, ?worth = 33, `Joined0` = \[atlas, emergency radio, field laptop\]

- pack(5, \[atlas, emergency radio\], 7, 17)
- item(6, field laptop, 7, 16)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8
- 6 = 6
- ?weight must be a number
- ?own must be a number
- 14 = 7 + 7
- ?most must be a number or a date
- 14 \<= 15
- ?value must be a number
- ?good must be a number
- 33 = 17 + 16
- \[atlas, emergency radio, field laptop\] = (...\[atlas, emergency radio\], field laptop)

### feasible(\[field laptop\], 7, 16)

Clause 13, line 49:

?items = \[field laptop\], ?weight = 7, ?value = 16

- pack(8, \[field laptop\], 7, 16)

### pack(8, \[field laptop\], 7, 16)

Clause 11, line 31:

?n = 7, ?items = \[field laptop\], ?weight = 7, ?value = 16, ?next = 8

- pack(7, \[field laptop\], 7, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, field laptop\], 9, 22)

Clause 13, line 49:

?items = \[atlas, field laptop\], ?weight = 9, ?value = 22

- pack(8, \[atlas, field laptop\], 9, 22)

### pack(8, \[atlas, field laptop\], 9, 22)

Clause 11, line 31:

?n = 7, ?items = \[atlas, field laptop\], ?weight = 9, ?value = 22, ?next = 8

- pack(7, \[atlas, field laptop\], 9, 22)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, battery, field laptop\], 13, 32)

Clause 13, line 49:

?items = \[atlas, battery, field laptop\], ?weight = 13, ?value = 32

- pack(8, \[atlas, battery, field laptop\], 13, 32)

### pack(8, \[atlas, battery, field laptop\], 13, 32)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, field laptop\], ?weight = 13, ?value = 32, ?next = 8

- pack(7, \[atlas, battery, field laptop\], 13, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[field laptop, medkit\], 11, 25)

Clause 13, line 49:

?items = \[field laptop, medkit\], ?weight = 11, ?value = 25

- pack(8, \[field laptop, medkit\], 11, 25)

### pack(8, \[field laptop, medkit\], 11, 25)

Clause 11, line 31:

?n = 7, ?items = \[field laptop, medkit\], ?weight = 11, ?value = 25, ?next = 8

- pack(7, \[field laptop, medkit\], 11, 25)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[field laptop, medkit\], 11, 25)

Clause 12, line 37:

?n = 6, ?items = \[field laptop\], ?weight = 7, ?value = 16, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 11, ?worth = 25, `Joined0` = \[field laptop, medkit\]

- pack(6, \[field laptop\], 7, 16)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 11 = 7 + 4
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 25 = 16 + 9
- \[field laptop, medkit\] = (...\[field laptop\], medkit)

### feasible(\[atlas, field laptop, medkit\], 13, 31)

Clause 13, line 49:

?items = \[atlas, field laptop, medkit\], ?weight = 13, ?value = 31

- pack(8, \[atlas, field laptop, medkit\], 13, 31)

### pack(8, \[atlas, field laptop, medkit\], 13, 31)

Clause 11, line 31:

?n = 7, ?items = \[atlas, field laptop, medkit\], ?weight = 13, ?value = 31, ?next = 8

- pack(7, \[atlas, field laptop, medkit\], 13, 31)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, field laptop, medkit\], 13, 31)

Clause 12, line 37:

?n = 6, ?items = \[atlas, field laptop\], ?weight = 9, ?value = 22, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 13, ?worth = 31, `Joined0` = \[atlas, field laptop, medkit\]

- pack(6, \[atlas, field laptop\], 9, 22)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 13 = 9 + 4
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 31 = 22 + 9
- \[atlas, field laptop, medkit\] = (...\[atlas, field laptop\], medkit)

### feasible(\[medkit\], 4, 9)

Clause 13, line 49:

?items = \[medkit\], ?weight = 4, ?value = 9

- pack(8, \[medkit\], 4, 9)

### pack(8, \[medkit\], 4, 9)

Clause 11, line 31:

?n = 7, ?items = \[medkit\], ?weight = 4, ?value = 9, ?next = 8

- pack(7, \[medkit\], 4, 9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[medkit\], 4, 9)

Clause 12, line 37:

?n = 6, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 4, ?worth = 9, `Joined0` = \[medkit\]

- pack(6, "\[\]", 0, 0)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 4 = 0 + 4
- ?most must be a number or a date
- 4 \<= 15
- ?value must be a number
- ?good must be a number
- 9 = 0 + 9
- \[medkit\] = (..."\[\]", medkit)

### pack(6, "\[\]", 0, 0)

Clause 11, line 31:

?n = 5, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 6

- pack(5, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[atlas, medkit\], 6, 15)

Clause 13, line 49:

?items = \[atlas, medkit\], ?weight = 6, ?value = 15

- pack(8, \[atlas, medkit\], 6, 15)

### pack(8, \[atlas, medkit\], 6, 15)

Clause 11, line 31:

?n = 7, ?items = \[atlas, medkit\], ?weight = 6, ?value = 15, ?next = 8

- pack(7, \[atlas, medkit\], 6, 15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, medkit\], 6, 15)

Clause 12, line 37:

?n = 6, ?items = \[atlas\], ?weight = 2, ?value = 6, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 6, ?worth = 15, `Joined0` = \[atlas, medkit\]

- pack(6, \[atlas\], 2, 6)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 6 = 2 + 4
- ?most must be a number or a date
- 6 \<= 15
- ?value must be a number
- ?good must be a number
- 15 = 6 + 9
- \[atlas, medkit\] = (...\[atlas\], medkit)

### pack(6, \[atlas\], 2, 6)

Clause 11, line 31:

?n = 5, ?items = \[atlas\], ?weight = 2, ?value = 6, ?next = 6

- pack(5, \[atlas\], 2, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[atlas, battery, medkit\], 10, 25)

Clause 13, line 49:

?items = \[atlas, battery, medkit\], ?weight = 10, ?value = 25

- pack(8, \[atlas, battery, medkit\], 10, 25)

### pack(8, \[atlas, battery, medkit\], 10, 25)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, medkit\], ?weight = 10, ?value = 25, ?next = 8

- pack(7, \[atlas, battery, medkit\], 10, 25)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, battery, medkit\], 10, 25)

Clause 12, line 37:

?n = 6, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?number = 7, ?item = medkit, ?own = 4, ?good = 9, ?most = 15, ?next = 7, ?heavy = 10, ?worth = 25, `Joined0` = \[atlas, battery, medkit\]

- pack(6, \[atlas, battery\], 6, 16)
- item(7, medkit, 4, 9)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8
- 7 = 7
- ?weight must be a number
- ?own must be a number
- 10 = 6 + 4
- ?most must be a number or a date
- 10 \<= 15
- ?value must be a number
- ?good must be a number
- 25 = 16 + 9
- \[atlas, battery, medkit\] = (...\[atlas, battery\], medkit)

### pack(6, \[atlas, battery\], 6, 16)

Clause 11, line 31:

?n = 5, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?next = 6

- pack(5, \[atlas, battery\], 6, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### feasible(\[atlas, battery, camera, medkit\], 13, 33)

Clause 13, line 49:

?items = \[atlas, battery, camera, medkit\], ?weight = 13, ?value = 33

- pack(8, \[atlas, battery, camera, medkit\], 13, 33)

### pack(8, \[atlas, battery, camera, medkit\], 13, 33)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, camera, medkit\], ?weight = 13, ?value = 33, ?next = 8

- pack(7, \[atlas, battery, camera, medkit\], 13, 33)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[field laptop, medkit, sensor\], 13, 32)

Clause 13, line 49:

?items = \[field laptop, medkit, sensor\], ?weight = 13, ?value = 32

- pack(8, \[field laptop, medkit, sensor\], 13, 32)

### pack(8, \[field laptop, medkit, sensor\], 13, 32)

Clause 12, line 37:

?n = 7, ?items = \[field laptop, medkit\], ?weight = 11, ?value = 25, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 13, ?worth = 32, `Joined0` = \[field laptop, medkit, sensor\]

- pack(7, \[field laptop, medkit\], 11, 25)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 13 = 11 + 2
- ?most must be a number or a date
- 13 \<= 15
- ?value must be a number
- ?good must be a number
- 32 = 25 + 7
- \[field laptop, medkit, sensor\] = (...\[field laptop, medkit\], sensor)

### feasible(\[atlas, field laptop, medkit, sensor\], 15, 38)

Clause 13, line 49:

?items = \[atlas, field laptop, medkit, sensor\], ?weight = 15, ?value = 38

- pack(8, \[atlas, field laptop, medkit, sensor\], 15, 38)

### pack(8, \[atlas, field laptop, medkit, sensor\], 15, 38)

Clause 12, line 37:

?n = 7, ?items = \[atlas, field laptop, medkit\], ?weight = 13, ?value = 31, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 15, ?worth = 38, `Joined0` = \[atlas, field laptop, medkit, sensor\]

- pack(7, \[atlas, field laptop, medkit\], 13, 31)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 15 = 13 + 2
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 38 = 31 + 7
- \[atlas, field laptop, medkit, sensor\] = (...\[atlas, field laptop, medkit\], sensor)

### feasible(\[medkit, sensor\], 6, 16)

Clause 13, line 49:

?items = \[medkit, sensor\], ?weight = 6, ?value = 16

- pack(8, \[medkit, sensor\], 6, 16)

### pack(8, \[medkit, sensor\], 6, 16)

Clause 12, line 37:

?n = 7, ?items = \[medkit\], ?weight = 4, ?value = 9, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 6, ?worth = 16, `Joined0` = \[medkit, sensor\]

- pack(7, \[medkit\], 4, 9)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 6 = 4 + 2
- ?most must be a number or a date
- 6 \<= 15
- ?value must be a number
- ?good must be a number
- 16 = 9 + 7
- \[medkit, sensor\] = (...\[medkit\], sensor)

### feasible(\[atlas, medkit, sensor\], 8, 22)

Clause 13, line 49:

?items = \[atlas, medkit, sensor\], ?weight = 8, ?value = 22

- pack(8, \[atlas, medkit, sensor\], 8, 22)

### pack(8, \[atlas, medkit, sensor\], 8, 22)

Clause 12, line 37:

?n = 7, ?items = \[atlas, medkit\], ?weight = 6, ?value = 15, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 8, ?worth = 22, `Joined0` = \[atlas, medkit, sensor\]

- pack(7, \[atlas, medkit\], 6, 15)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 8 = 6 + 2
- ?most must be a number or a date
- 8 \<= 15
- ?value must be a number
- ?good must be a number
- 22 = 15 + 7
- \[atlas, medkit, sensor\] = (...\[atlas, medkit\], sensor)

### feasible(\[atlas, battery, medkit, sensor\], 12, 32)

Clause 13, line 49:

?items = \[atlas, battery, medkit, sensor\], ?weight = 12, ?value = 32

- pack(8, \[atlas, battery, medkit, sensor\], 12, 32)

### pack(8, \[atlas, battery, medkit, sensor\], 12, 32)

Clause 12, line 37:

?n = 7, ?items = \[atlas, battery, medkit\], ?weight = 10, ?value = 25, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 12, ?worth = 32, `Joined0` = \[atlas, battery, medkit, sensor\]

- pack(7, \[atlas, battery, medkit\], 10, 25)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 12 = 10 + 2
- ?most must be a number or a date
- 12 \<= 15
- ?value must be a number
- ?good must be a number
- 32 = 25 + 7
- \[atlas, battery, medkit, sensor\] = (...\[atlas, battery, medkit\], sensor)

### feasible(\[sensor\], 2, 7)

Clause 13, line 49:

?items = \[sensor\], ?weight = 2, ?value = 7

- pack(8, \[sensor\], 2, 7)

### pack(8, \[sensor\], 2, 7)

Clause 12, line 37:

?n = 7, ?items = "\[\]", ?weight = 0, ?value = 0, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 2, ?worth = 7, `Joined0` = \[sensor\]

- pack(7, "\[\]", 0, 0)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 2 = 0 + 2
- ?most must be a number or a date
- 2 \<= 15
- ?value must be a number
- ?good must be a number
- 7 = 0 + 7
- \[sensor\] = (..."\[\]", sensor)

### pack(7, "\[\]", 0, 0)

Clause 11, line 31:

?n = 6, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 7

- pack(6, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, sensor\], 4, 13)

Clause 13, line 49:

?items = \[atlas, sensor\], ?weight = 4, ?value = 13

- pack(8, \[atlas, sensor\], 4, 13)

### pack(8, \[atlas, sensor\], 4, 13)

Clause 12, line 37:

?n = 7, ?items = \[atlas\], ?weight = 2, ?value = 6, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 4, ?worth = 13, `Joined0` = \[atlas, sensor\]

- pack(7, \[atlas\], 2, 6)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 4 = 2 + 2
- ?most must be a number or a date
- 4 \<= 15
- ?value must be a number
- ?good must be a number
- 13 = 6 + 7
- \[atlas, sensor\] = (...\[atlas\], sensor)

### pack(7, \[atlas\], 2, 6)

Clause 11, line 31:

?n = 6, ?items = \[atlas\], ?weight = 2, ?value = 6, ?next = 7

- pack(6, \[atlas\], 2, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, battery, sensor\], 8, 23)

Clause 13, line 49:

?items = \[atlas, battery, sensor\], ?weight = 8, ?value = 23

- pack(8, \[atlas, battery, sensor\], 8, 23)

### pack(8, \[atlas, battery, sensor\], 8, 23)

Clause 12, line 37:

?n = 7, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 8, ?worth = 23, `Joined0` = \[atlas, battery, sensor\]

- pack(7, \[atlas, battery\], 6, 16)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 8 = 6 + 2
- ?most must be a number or a date
- 8 \<= 15
- ?value must be a number
- ?good must be a number
- 23 = 16 + 7
- \[atlas, battery, sensor\] = (...\[atlas, battery\], sensor)

### pack(7, \[atlas, battery\], 6, 16)

Clause 11, line 31:

?n = 6, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?next = 7

- pack(6, \[atlas, battery\], 6, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible(\[atlas, battery, camera, sensor\], 11, 31)

Clause 13, line 49:

?items = \[atlas, battery, camera, sensor\], ?weight = 11, ?value = 31

- pack(8, \[atlas, battery, camera, sensor\], 11, 31)

### pack(8, \[atlas, battery, camera, sensor\], 11, 31)

Clause 12, line 37:

?n = 7, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?number = 8, ?item = sensor, ?own = 2, ?good = 7, ?most = 15, ?next = 8, ?heavy = 11, ?worth = 31, `Joined0` = \[atlas, battery, camera, sensor\]

- pack(7, \[atlas, battery, camera\], 9, 24)
- item(8, sensor, 2, 7)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8
- 8 = 8
- ?weight must be a number
- ?own must be a number
- 11 = 9 + 2
- ?most must be a number or a date
- 11 \<= 15
- ?value must be a number
- ?good must be a number
- 31 = 24 + 7
- \[atlas, battery, camera, sensor\] = (...\[atlas, battery, camera\], sensor)

### pack(7, \[atlas, battery, camera\], 9, 24)

Clause 11, line 31:

?n = 6, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?next = 7

- pack(6, \[atlas, battery, camera\], 9, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### feasible("\[\]", 0, 0)

Clause 13, line 49:

?items = "\[\]", ?weight = 0, ?value = 0

- pack(8, "\[\]", 0, 0)

### pack(8, "\[\]", 0, 0)

Clause 11, line 31:

?n = 7, ?items = "\[\]", ?weight = 0, ?value = 0, ?next = 8

- pack(7, "\[\]", 0, 0)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas\], 2, 6)

Clause 13, line 49:

?items = \[atlas\], ?weight = 2, ?value = 6

- pack(8, \[atlas\], 2, 6)

### pack(8, \[atlas\], 2, 6)

Clause 11, line 31:

?n = 7, ?items = \[atlas\], ?weight = 2, ?value = 6, ?next = 8

- pack(7, \[atlas\], 2, 6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, battery\], 6, 16)

Clause 13, line 49:

?items = \[atlas, battery\], ?weight = 6, ?value = 16

- pack(8, \[atlas, battery\], 6, 16)

### pack(8, \[atlas, battery\], 6, 16)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery\], ?weight = 6, ?value = 16, ?next = 8

- pack(7, \[atlas, battery\], 6, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, battery, camera\], 9, 24)

Clause 13, line 49:

?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24

- pack(8, \[atlas, battery, camera\], 9, 24)

### pack(8, \[atlas, battery, camera\], 9, 24)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?next = 8

- pack(7, \[atlas, battery, camera\], 9, 24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### feasible(\[atlas, battery, camera, drone\], 15, 37)

Clause 13, line 49:

?items = \[atlas, battery, camera, drone\], ?weight = 15, ?value = 37

- pack(8, \[atlas, battery, camera, drone\], 15, 37)

### pack(8, \[atlas, battery, camera, drone\], 15, 37)

Clause 11, line 31:

?n = 7, ?items = \[atlas, battery, camera, drone\], ?weight = 15, ?value = 37, ?next = 8

- pack(7, \[atlas, battery, camera, drone\], 15, 37)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 8

### pack(7, \[atlas, battery, camera, drone\], 15, 37)

Clause 11, line 31:

?n = 6, ?items = \[atlas, battery, camera, drone\], ?weight = 15, ?value = 37, ?next = 7

- pack(6, \[atlas, battery, camera, drone\], 15, 37)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 8

### pack(6, \[atlas, battery, camera, drone\], 15, 37)

Clause 11, line 31:

?n = 5, ?items = \[atlas, battery, camera, drone\], ?weight = 15, ?value = 37, ?next = 6

- pack(5, \[atlas, battery, camera, drone\], 15, 37)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 8

### pack(5, \[atlas, battery, camera, drone\], 15, 37)

Clause 11, line 31:

?n = 4, ?items = \[atlas, battery, camera, drone\], ?weight = 15, ?value = 37, ?next = 5

- pack(4, \[atlas, battery, camera, drone\], 15, 37)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 8

### pack(4, \[atlas, battery, camera, drone\], 15, 37)

Clause 12, line 37:

?n = 3, ?items = \[atlas, battery, camera\], ?weight = 9, ?value = 24, ?number = 4, ?item = drone, ?own = 6, ?good = 13, ?most = 15, ?next = 4, ?heavy = 15, ?worth = 37, `Joined0` = \[atlas, battery, camera, drone\]

- pack(3, \[atlas, battery, camera\], 9, 24)
- item(4, drone, 6, 13)
- capacity(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 8
- 4 = 4
- ?weight must be a number
- ?own must be a number
- 15 = 9 + 6
- ?most must be a number or a date
- 15 \<= 15
- ?value must be a number
- ?good must be a number
- 37 = 24 + 13
- \[atlas, battery, camera, drone\] = (...\[atlas, battery, camera\], drone)

### beaten(32)

Clause 14, line 53:

?items = \[battery, drone, medkit\], ?weight = 14, ?value = 32, ?others = \[atlas, camera, emergency radio, medkit\], ?heavy = 14, ?more = 34

- feasible(\[battery, drone, medkit\], 14, 32)
- feasible(\[atlas, camera, emergency radio, medkit\], 14, 34)
- ?more must be a number or a date
- ?value must be a number or a date
- 34 \> 32

### beaten(30)

Clause 14, line 53:

?items = \[battery, emergency radio, medkit\], ?weight = 13, ?value = 30, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[battery, emergency radio, medkit\], 13, 30)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 30

### beaten(28)

Clause 14, line 53:

?items = \[camera, emergency radio, medkit\], ?weight = 12, ?value = 28, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera, emergency radio, medkit\], 12, 28)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 28

### beaten(34)

Clause 14, line 53:

?items = \[atlas, camera, emergency radio, medkit\], ?weight = 14, ?value = 34, ?others = \[battery, emergency radio, medkit, sensor\], ?heavy = 15, ?more = 37

- feasible(\[atlas, camera, emergency radio, medkit\], 14, 34)
- feasible(\[battery, emergency radio, medkit, sensor\], 15, 37)
- ?more must be a number or a date
- ?value must be a number or a date
- 37 \> 34

### beaten(35)

Clause 14, line 53:

?items = \[camera, emergency radio, medkit, sensor\], ?weight = 14, ?value = 35, ?others = \[battery, emergency radio, medkit, sensor\], ?heavy = 15, ?more = 37

- feasible(\[camera, emergency radio, medkit, sensor\], 14, 35)
- feasible(\[battery, emergency radio, medkit, sensor\], 15, 37)
- ?more must be a number or a date
- ?value must be a number or a date
- 37 \> 35

### beaten(36)

Clause 14, line 53:

?items = \[battery, camera, emergency radio, sensor\], ?weight = 14, ?value = 36, ?others = \[battery, emergency radio, medkit, sensor\], ?heavy = 15, ?more = 37

- feasible(\[battery, camera, emergency radio, sensor\], 14, 36)
- feasible(\[battery, emergency radio, medkit, sensor\], 15, 37)
- ?more must be a number or a date
- ?value must be a number or a date
- 37 \> 36

### beaten(26)

Clause 14, line 53:

?items = \[camera, emergency radio, sensor\], ?weight = 10, ?value = 26, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera, emergency radio, sensor\], 10, 26)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 26

### beaten(33)

Clause 14, line 53:

?items = \[battery, field laptop, sensor\], ?weight = 13, ?value = 33, ?others = \[atlas, camera, emergency radio, medkit\], ?heavy = 14, ?more = 34

- feasible(\[battery, field laptop, sensor\], 13, 33)
- feasible(\[atlas, camera, emergency radio, medkit\], 14, 34)
- ?more must be a number or a date
- ?value must be a number or a date
- 34 \> 33

### beaten(31)

Clause 14, line 53:

?items = \[camera, field laptop, sensor\], ?weight = 12, ?value = 31, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera, field laptop, sensor\], 12, 31)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 31

### beaten(37)

Clause 14, line 53:

?items = \[battery, emergency radio, medkit, sensor\], ?weight = 15, ?value = 37, ?others = \[battery, camera, drone, sensor\], ?heavy = 15, ?more = 38

- feasible(\[battery, emergency radio, medkit, sensor\], 15, 37)
- feasible(\[battery, camera, drone, sensor\], 15, 38)
- ?more must be a number or a date
- ?value must be a number or a date
- 38 \> 37

### beaten(23)

Clause 14, line 53:

?items = \[battery, drone\], ?weight = 10, ?value = 23, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[battery, drone\], 10, 23)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 23

### beaten(21)

Clause 14, line 53:

?items = \[battery, emergency radio\], ?weight = 9, ?value = 21, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[battery, emergency radio\], 9, 21)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 21

### beaten(29)

Clause 14, line 53:

?items = \[battery, camera, emergency radio\], ?weight = 12, ?value = 29, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[battery, camera, emergency radio\], 12, 29)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 29

### beaten(19)

Clause 14, line 53:

?items = \[camera, emergency radio\], ?weight = 8, ?value = 19, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera, emergency radio\], 8, 19)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 19

### beaten(25)

Clause 14, line 53:

?items = \[atlas, camera, emergency radio\], ?weight = 10, ?value = 25, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[atlas, camera, emergency radio\], 10, 25)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 25

### beaten(24)

Clause 14, line 53:

?items = \[camera, field laptop\], ?weight = 10, ?value = 24, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera, field laptop\], 10, 24)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 24

### beaten(27)

Clause 14, line 53:

?items = \[battery, camera, medkit\], ?weight = 11, ?value = 27, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[battery, camera, medkit\], 11, 27)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 27

### beaten(17)

Clause 14, line 53:

?items = \[camera, medkit\], ?weight = 7, ?value = 17, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera, medkit\], 7, 17)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 17

### beaten(22)

Clause 14, line 53:

?items = \[drone, medkit\], ?weight = 10, ?value = 22, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[drone, medkit\], 10, 22)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 22

### beaten(20)

Clause 14, line 53:

?items = \[emergency radio, medkit\], ?weight = 9, ?value = 20, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[emergency radio, medkit\], 9, 20)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 20

### beaten(15)

Clause 14, line 53:

?items = \[camera, sensor\], ?weight = 5, ?value = 15, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera, sensor\], 5, 15)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 15

### beaten(38)

Clause 14, line 53:

?items = \[battery, camera, drone, sensor\], ?weight = 15, ?value = 38, ?others = \[atlas, battery, field laptop, sensor\], ?heavy = 15, ?more = 39

- feasible(\[battery, camera, drone, sensor\], 15, 38)
- feasible(\[atlas, battery, field laptop, sensor\], 15, 39)
- ?more must be a number or a date
- ?value must be a number or a date
- 39 \> 38

### beaten(18)

Clause 14, line 53:

?items = \[emergency radio, sensor\], ?weight = 7, ?value = 18, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[emergency radio, sensor\], 7, 18)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 18

### beaten(39)

Clause 14, line 53:

?items = \[atlas, battery, field laptop, sensor\], ?weight = 15, ?value = 39, ?others = \[atlas, battery, camera, medkit, sensor\], ?heavy = 15, ?more = 40

- feasible(\[atlas, battery, field laptop, sensor\], 15, 39)
- feasible(\[atlas, battery, camera, medkit, sensor\], 15, 40)
- ?more must be a number or a date
- ?value must be a number or a date
- 40 \> 39

### beaten(10)

Clause 14, line 53:

?items = \[battery\], ?weight = 4, ?value = 10, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[battery\], 4, 10)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 10

### beaten(8)

Clause 14, line 53:

?items = \[camera\], ?weight = 3, ?value = 8, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[camera\], 3, 8)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 8

### beaten(14)

Clause 14, line 53:

?items = \[atlas, camera\], ?weight = 5, ?value = 14, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[atlas, camera\], 5, 14)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 14

### beaten(13)

Clause 14, line 53:

?items = \[drone\], ?weight = 6, ?value = 13, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[drone\], 6, 13)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 13

### beaten(11)

Clause 14, line 53:

?items = \[emergency radio\], ?weight = 5, ?value = 11, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[emergency radio\], 5, 11)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 11

### beaten(16)

Clause 14, line 53:

?items = \[field laptop\], ?weight = 7, ?value = 16, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[field laptop\], 7, 16)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 16

### beaten(9)

Clause 14, line 53:

?items = \[medkit\], ?weight = 4, ?value = 9, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[medkit\], 4, 9)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 9

### beaten(7)

Clause 14, line 53:

?items = \[sensor\], ?weight = 2, ?value = 7, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[sensor\], 2, 7)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 7

### beaten(0)

Clause 14, line 53:

?items = "\[\]", ?weight = 0, ?value = 0, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible("\[\]", 0, 0)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 0

### beaten(6)

Clause 14, line 53:

?items = \[atlas\], ?weight = 2, ?value = 6, ?others = \[battery, drone, medkit\], ?heavy = 14, ?more = 32

- feasible(\[atlas\], 2, 6)
- feasible(\[battery, drone, medkit\], 14, 32)
- ?more must be a number or a date
- ?value must be a number or a date
- 32 \> 6

### question 2(113)

Clause 20, line 81:

?number = 113

- feasible\_packs(113)

### feasible\_packs(113)

Clause 16, line 64:

?items = ?A, ?weight = ?B, ?value = ?C, `List0` = \[\["\[\]", 0, 0\], \[\[atlas\], 2, 6\], \[\[atlas, battery\], 6, 16\], \[\[atlas, battery, camera\], 9, 24\], \[\[atlas, battery, camera, drone\], 15, 37\], \[\[atlas, battery, camera, emergency radio\], 14, 35\], \[\[atlas, battery, camera, medkit\], 13, 33\], \[\[atlas, battery, camera, medkit, sensor\], 15, 40\], \[\[atlas, battery, camera, sensor\], 11, 31\], \[\[atlas, battery, drone\], 12, 29\], \[\[atlas, battery, drone, sensor\], 14, 36\], \[\[atlas, battery, emergency radio\], 11, 27\], \[\[atlas, battery, emergency radio, medkit\], 15, 36\], \[\[atlas, battery, emergency radio, sensor\], 13, 34\], \[\[atlas, battery, field laptop\], 13, 32\], \[\[atlas, battery, field laptop, sensor\], 15, 39\], \[\[atlas, battery, medkit\], 10, 25\], \[\[atlas, battery, medkit, sensor\], 12, 32\], \[\[atlas, battery, sensor\], 8, 23\], \[\[atlas, camera\], 5, 14\], \[\[atlas, camera, drone\], 11, 27\], \[\[atlas, camera, drone, medkit\], 15, 36\], \[\[atlas, camera, drone, sensor\], 13, 34\], \[\[atlas, camera, emergency radio\], 10, 25\], \[\[atlas, camera, emergency radio, medkit\], 14, 34\], \[\[atlas, camera, emergency radio, sensor\], 12, 32\], \[\[atlas, camera, field laptop\], 12, 30\], \[\[atlas, camera, field laptop, sensor\], 14, 37\], \[\[atlas, camera, medkit\], 9, 23\], \[\[atlas, camera, medkit, sensor\], 11, 30\], \[\[atlas, camera, sensor\], 7, 21\], \[\[atlas, drone\], 8, 19\], \[\[atlas, drone, emergency radio\], 13, 30\], \[\[atlas, drone, emergency radio, sensor\], 15, 37\], \[\[atlas, drone, field laptop\], 15, 35\], \[\[atlas, drone, medkit\], 12, 28\], \[\[atlas, drone, medkit, sensor\], 14, 35\], \[\[atlas, drone, sensor\], 10, 26\], \[\[atlas, emergency radio\], 7, 17\], \[\[atlas, emergency radio, field laptop\], 14, 33\], \[\[atlas, emergency radio, medkit\], 11, 26\], \[\[atlas, emergency radio, medkit, sensor\], 13, 33\], \[\[atlas, emergency radio, sensor\], 9, 24\], \[\[atlas, field laptop\], 9, 22\], \[\[atlas, field laptop, medkit\], 13, 31\], \[\[atlas, field laptop, medkit, sensor\], 15, 38\], \[\[atlas, field laptop, sensor\], 11, 29\], \[\[atlas, medkit\], 6, 15\], \[\[atlas, medkit, sensor\], 8, 22\], \[\[atlas, sensor\], 4, 13\], \[\[battery\], 4, 10\], \[\[battery, camera\], 7, 18\], \[\[battery, camera, drone\], 13, 31\], \[\[battery, camera, drone, sensor\], 15, 38\], \[\[battery, camera, emergency radio\], 12, 29\], \[\[battery, camera, emergency radio, sensor\], 14, 36\], \[\[battery, camera, field laptop\], 14, 34\], \[\[battery, camera, medkit\], 11, 27\], \[\[battery, camera, medkit, sensor\], 13, 34\], \[\[battery, camera, sensor\], 9, 25\], \[\[battery, drone\], 10, 23\], \[\[battery, drone, emergency radio\], 15, 34\], \[\[battery, drone, medkit\], 14, 32\], \[\[battery, drone, sensor\], 12, 30\], \[\[battery, emergency radio\], 9, 21\], \[\[battery, emergency radio, medkit\], 13, 30\], \[\[battery, emergency radio, medkit, sensor\], 15, 37\], \[\[battery, emergency radio, sensor\], 11, 28\], \[\[battery, field laptop\], 11, 26\], \[\[battery, field laptop, medkit\], 15, 35\], \[\[battery, field laptop, sensor\], 13, 33\], \[\[battery, medkit\], 8, 19\], \[\[battery, medkit, sensor\], 10, 26\], \[\[battery, sensor\], 6, 17\], \[\[camera\], 3, 8\], \[\[camera, drone\], 9, 21\], \[\[camera, drone, emergency radio\], 14, 32\], \[\[camera, drone, medkit\], 13, 30\], \[\[camera, drone, medkit, sensor\], 15, 37\], \[\[camera, drone, sensor\], 11, 28\], \[\[camera, emergency radio\], 8, 19\], \[\[camera, emergency radio, field laptop\], 15, 35\], \[\[camera, emergency radio, medkit\], 12, 28\], \[\[camera, emergency radio, medkit, sensor\], 14, 35\], \[\[camera, emergency radio, sensor\], 10, 26\], \[\[camera, field laptop\], 10, 24\], \[\[camera, field laptop, medkit\], 14, 33\], \[\[camera, field laptop, sensor\], 12, 31\], \[\[camera, medkit\], 7, 17\], \[\[camera, medkit, sensor\], 9, 24\], \[\[camera, sensor\], 5, 15\], \[\[drone\], 6, 13\], \[\[drone, emergency radio\], 11, 24\], \[\[drone, emergency radio, medkit\], 15, 33\], \[\[drone, emergency radio, sensor\], 13, 31\], \[\[drone, field laptop\], 13, 29\], \[\[drone, field laptop, sensor\], 15, 36\], \[\[drone, medkit\], 10, 22\], \[\[drone, medkit, sensor\], 12, 29\], \[\[drone, sensor\], 8, 20\], \[\[emergency radio\], 5, 11\], \[\[emergency radio, field laptop\], 12, 27\], \[\[emergency radio, field laptop, sensor\], 14, 34\], \[\[emergency radio, medkit\], 9, 20\], \[\[emergency radio, medkit, sensor\], 11, 27\], \[\[emergency radio, sensor\], 7, 18\], \[\[field laptop\], 7, 16\], \[\[field laptop, medkit\], 11, 25\], \[\[field laptop, medkit, sensor\], 13, 32\], \[\[field laptop, sensor\], 9, 23\], \[\[medkit\], 4, 9\], \[\[medkit, sensor\], 6, 16\], \[\[sensor\], 2, 7\]\], ?number = 113

- every \[?A, ?B, ?C\] for feasible(?A, ?B, ?C): \[\["\[\]", 0, 0\], \[\[atlas\], 2, 6\], \[\[atlas, battery\], 6, 16\], \[\[atlas, battery, camera\], 9, 24\], \[\[atlas, battery, camera, drone\], 15, 37\], \[\[atlas, battery, camera, emergency radio\], 14, 35\], \[\[atlas, battery, camera, medkit\], 13, 33\], \[\[atlas, battery, camera, medkit, sensor\], 15, 40\], \[\[atlas, battery, camera, sensor\], 11, 31\], \[\[atlas, battery, drone\], 12, 29\], \[\[atlas, battery, drone, sensor\], 14, 36\], \[\[atlas, battery, emergency radio\], 11, 27\], \[\[atlas, battery, emergency radio, medkit\], 15, 36\], \[\[atlas, battery, emergency radio, sensor\], 13, 34\], \[\[atlas, battery, field laptop\], 13, 32\], \[\[atlas, battery, field laptop, sensor\], 15, 39\], \[\[atlas, battery, medkit\], 10, 25\], \[\[atlas, battery, medkit, sensor\], 12, 32\], \[\[atlas, battery, sensor\], 8, 23\], \[\[atlas, camera\], 5, 14\], \[\[atlas, camera, drone\], 11, 27\], \[\[atlas, camera, drone, medkit\], 15, 36\], \[\[atlas, camera, drone, sensor\], 13, 34\], \[\[atlas, camera, emergency radio\], 10, 25\], \[\[atlas, camera, emergency radio, medkit\], 14, 34\], \[\[atlas, camera, emergency radio, sensor\], 12, 32\], \[\[atlas, camera, field laptop\], 12, 30\], \[\[atlas, camera, field laptop, sensor\], 14, 37\], \[\[atlas, camera, medkit\], 9, 23\], \[\[atlas, camera, medkit, sensor\], 11, 30\], \[\[atlas, camera, sensor\], 7, 21\], \[\[atlas, drone\], 8, 19\], \[\[atlas, drone, emergency radio\], 13, 30\], \[\[atlas, drone, emergency radio, sensor\], 15, 37\], \[\[atlas, drone, field laptop\], 15, 35\], \[\[atlas, drone, medkit\], 12, 28\], \[\[atlas, drone, medkit, sensor\], 14, 35\], \[\[atlas, drone, sensor\], 10, 26\], \[\[atlas, emergency radio\], 7, 17\], \[\[atlas, emergency radio, field laptop\], 14, 33\], \[\[atlas, emergency radio, medkit\], 11, 26\], \[\[atlas, emergency radio, medkit, sensor\], 13, 33\], \[\[atlas, emergency radio, sensor\], 9, 24\], \[\[atlas, field laptop\], 9, 22\], \[\[atlas, field laptop, medkit\], 13, 31\], \[\[atlas, field laptop, medkit, sensor\], 15, 38\], \[\[atlas, field laptop, sensor\], 11, 29\], \[\[atlas, medkit\], 6, 15\], \[\[atlas, medkit, sensor\], 8, 22\], \[\[atlas, sensor\], 4, 13\], \[\[battery\], 4, 10\], \[\[battery, camera\], 7, 18\], \[\[battery, camera, drone\], 13, 31\], \[\[battery, camera, drone, sensor\], 15, 38\], \[\[battery, camera, emergency radio\], 12, 29\], \[\[battery, camera, emergency radio, sensor\], 14, 36\], \[\[battery, camera, field laptop\], 14, 34\], \[\[battery, camera, medkit\], 11, 27\], \[\[battery, camera, medkit, sensor\], 13, 34\], \[\[battery, camera, sensor\], 9, 25\], \[\[battery, drone\], 10, 23\], \[\[battery, drone, emergency radio\], 15, 34\], \[\[battery, drone, medkit\], 14, 32\], \[\[battery, drone, sensor\], 12, 30\], \[\[battery, emergency radio\], 9, 21\], \[\[battery, emergency radio, medkit\], 13, 30\], \[\[battery, emergency radio, medkit, sensor\], 15, 37\], \[\[battery, emergency radio, sensor\], 11, 28\], \[\[battery, field laptop\], 11, 26\], \[\[battery, field laptop, medkit\], 15, 35\], \[\[battery, field laptop, sensor\], 13, 33\], \[\[battery, medkit\], 8, 19\], \[\[battery, medkit, sensor\], 10, 26\], \[\[battery, sensor\], 6, 17\], \[\[camera\], 3, 8\], \[\[camera, drone\], 9, 21\], \[\[camera, drone, emergency radio\], 14, 32\], \[\[camera, drone, medkit\], 13, 30\], \[\[camera, drone, medkit, sensor\], 15, 37\], \[\[camera, drone, sensor\], 11, 28\], \[\[camera, emergency radio\], 8, 19\], \[\[camera, emergency radio, field laptop\], 15, 35\], \[\[camera, emergency radio, medkit\], 12, 28\], \[\[camera, emergency radio, medkit, sensor\], 14, 35\], \[\[camera, emergency radio, sensor\], 10, 26\], \[\[camera, field laptop\], 10, 24\], \[\[camera, field laptop, medkit\], 14, 33\], \[\[camera, field laptop, sensor\], 12, 31\], \[\[camera, medkit\], 7, 17\], \[\[camera, medkit, sensor\], 9, 24\], \[\[camera, sensor\], 5, 15\], \[\[drone\], 6, 13\], \[\[drone, emergency radio\], 11, 24\], \[\[drone, emergency radio, medkit\], 15, 33\], \[\[drone, emergency radio, sensor\], 13, 31\], \[\[drone, field laptop\], 13, 29\], \[\[drone, field laptop, sensor\], 15, 36\], \[\[drone, medkit\], 10, 22\], \[\[drone, medkit, sensor\], 12, 29\], \[\[drone, sensor\], 8, 20\], \[\[emergency radio\], 5, 11\], \[\[emergency radio, field laptop\], 12, 27\], \[\[emergency radio, field laptop, sensor\], 14, 34\], \[\[emergency radio, medkit\], 9, 20\], \[\[emergency radio, medkit, sensor\], 11, 27\], \[\[emergency radio, sensor\], 7, 18\], \[\[field laptop\], 7, 16\], \[\[field laptop, medkit\], 11, 25\], \[\[field laptop, medkit, sensor\], 13, 32\], \[\[field laptop, sensor\], 9, 23\], \[\[medkit\], 4, 9\], \[\[medkit, sensor\], 6, 16\], \[\[sensor\], 2, 7\]\]
- 113 = count(\[\["\[\]", 0, 0\], \[\[atlas\], 2, 6\], \[\[atlas, battery\], 6, 16\], \[\[atlas, battery, camera\], 9, 24\], \[\[atlas, battery, camera, drone\], 15, 37\], \[\[atlas, battery, camera, emergency radio\], 14, 35\], \[\[atlas, battery, camera, medkit\], 13, 33\], \[\[atlas, battery, camera, medkit, sensor\], 15, 40\], \[\[atlas, battery, camera, sensor\], 11, 31\], \[\[atlas, battery, drone\], 12, 29\], \[\[atlas, battery, drone, sensor\], 14, 36\], \[\[atlas, battery, emergency radio\], 11, 27\], \[\[atlas, battery, emergency radio, medkit\], 15, 36\], \[\[atlas, battery, emergency radio, sensor\], 13, 34\], \[\[atlas, battery, field laptop\], 13, 32\], \[\[atlas, battery, field laptop, sensor\], 15, 39\], \[\[atlas, battery, medkit\], 10, 25\], \[\[atlas, battery, medkit, sensor\], 12, 32\], \[\[atlas, battery, sensor\], 8, 23\], \[\[atlas, camera\], 5, 14\], \[\[atlas, camera, drone\], 11, 27\], \[\[atlas, camera, drone, medkit\], 15, 36\], \[\[atlas, camera, drone, sensor\], 13, 34\], \[\[atlas, camera, emergency radio\], 10, 25\], \[\[atlas, camera, emergency radio, medkit\], 14, 34\], \[\[atlas, camera, emergency radio, sensor\], 12, 32\], \[\[atlas, camera, field laptop\], 12, 30\], \[\[atlas, camera, field laptop, sensor\], 14, 37\], \[\[atlas, camera, medkit\], 9, 23\], \[\[atlas, camera, medkit, sensor\], 11, 30\], \[\[atlas, camera, sensor\], 7, 21\], \[\[atlas, drone\], 8, 19\], \[\[atlas, drone, emergency radio\], 13, 30\], \[\[atlas, drone, emergency radio, sensor\], 15, 37\], \[\[atlas, drone, field laptop\], 15, 35\], \[\[atlas, drone, medkit\], 12, 28\], \[\[atlas, drone, medkit, sensor\], 14, 35\], \[\[atlas, drone, sensor\], 10, 26\], \[\[atlas, emergency radio\], 7, 17\], \[\[atlas, emergency radio, field laptop\], 14, 33\], \[\[atlas, emergency radio, medkit\], 11, 26\], \[\[atlas, emergency radio, medkit, sensor\], 13, 33\], \[\[atlas, emergency radio, sensor\], 9, 24\], \[\[atlas, field laptop\], 9, 22\], \[\[atlas, field laptop, medkit\], 13, 31\], \[\[atlas, field laptop, medkit, sensor\], 15, 38\], \[\[atlas, field laptop, sensor\], 11, 29\], \[\[atlas, medkit\], 6, 15\], \[\[atlas, medkit, sensor\], 8, 22\], \[\[atlas, sensor\], 4, 13\], \[\[battery\], 4, 10\], \[\[battery, camera\], 7, 18\], \[\[battery, camera, drone\], 13, 31\], \[\[battery, camera, drone, sensor\], 15, 38\], \[\[battery, camera, emergency radio\], 12, 29\], \[\[battery, camera, emergency radio, sensor\], 14, 36\], \[\[battery, camera, field laptop\], 14, 34\], \[\[battery, camera, medkit\], 11, 27\], \[\[battery, camera, medkit, sensor\], 13, 34\], \[\[battery, camera, sensor\], 9, 25\], \[\[battery, drone\], 10, 23\], \[\[battery, drone, emergency radio\], 15, 34\], \[\[battery, drone, medkit\], 14, 32\], \[\[battery, drone, sensor\], 12, 30\], \[\[battery, emergency radio\], 9, 21\], \[\[battery, emergency radio, medkit\], 13, 30\], \[\[battery, emergency radio, medkit, sensor\], 15, 37\], \[\[battery, emergency radio, sensor\], 11, 28\], \[\[battery, field laptop\], 11, 26\], \[\[battery, field laptop, medkit\], 15, 35\], \[\[battery, field laptop, sensor\], 13, 33\], \[\[battery, medkit\], 8, 19\], \[\[battery, medkit, sensor\], 10, 26\], \[\[battery, sensor\], 6, 17\], \[\[camera\], 3, 8\], \[\[camera, drone\], 9, 21\], \[\[camera, drone, emergency radio\], 14, 32\], \[\[camera, drone, medkit\], 13, 30\], \[\[camera, drone, medkit, sensor\], 15, 37\], \[\[camera, drone, sensor\], 11, 28\], \[\[camera, emergency radio\], 8, 19\], \[\[camera, emergency radio, field laptop\], 15, 35\], \[\[camera, emergency radio, medkit\], 12, 28\], \[\[camera, emergency radio, medkit, sensor\], 14, 35\], \[\[camera, emergency radio, sensor\], 10, 26\], \[\[camera, field laptop\], 10, 24\], \[\[camera, field laptop, medkit\], 14, 33\], \[\[camera, field laptop, sensor\], 12, 31\], \[\[camera, medkit\], 7, 17\], \[\[camera, medkit, sensor\], 9, 24\], \[\[camera, sensor\], 5, 15\], \[\[drone\], 6, 13\], \[\[drone, emergency radio\], 11, 24\], \[\[drone, emergency radio, medkit\], 15, 33\], \[\[drone, emergency radio, sensor\], 13, 31\], \[\[drone, field laptop\], 13, 29\], \[\[drone, field laptop, sensor\], 15, 36\], \[\[drone, medkit\], 10, 22\], \[\[drone, medkit, sensor\], 12, 29\], \[\[drone, sensor\], 8, 20\], \[\[emergency radio\], 5, 11\], \[\[emergency radio, field laptop\], 12, 27\], \[\[emergency radio, field laptop, sensor\], 14, 34\], \[\[emergency radio, medkit\], 9, 20\], \[\[emergency radio, medkit, sensor\], 11, 27\], \[\[emergency radio, sensor\], 7, 18\], \[\[field laptop\], 7, 16\], \[\[field laptop, medkit\], 11, 25\], \[\[field laptop, medkit, sensor\], 13, 32\], \[\[field laptop, sensor\], 9, 23\], \[\[medkit\], 4, 9\], \[\[medkit, sensor\], 6, 16\], \[\[sensor\], 2, 7\]\])

### check 1 holds(\[atlas, battery, camera, medkit, sensor\], 15, 40)

Clause 22, line 87:

?items = \[atlas, battery, camera, medkit, sensor\], ?weight = 15, ?value = 40, ?most = 15, ?item = ?D, `List0` = "\[\]", `Total0` = 0, `List1` = "\[\]", `Total1` = 0

- best(\[atlas, battery, camera, medkit, sensor\], 15, 40)
- capacity(15)
- every ?D for room(?D): \[\]
- 0 = count(\[\])
- 0 = 0
- every "\[\]" for beaten(40): \[\]
- 0 = count(\[\])
- 0 = 0
- ?weight must be a number or a date
- ?most must be a number or a date
- 15 \<= 15

## Derived facts

### question 1(?E, ?F, ?G)

- question 1(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### best(?E, ?F, ?G)

- best(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### feasible(?E, ?F, ?G)

- feasible(\[battery, drone, medkit\], 14, 32)
- feasible(\[battery, emergency radio, medkit\], 13, 30)
- feasible(\[camera, emergency radio, medkit\], 12, 28)
- feasible(\[atlas, camera, emergency radio, medkit\], 14, 34)
- feasible(\[battery, emergency radio, medkit, sensor\], 15, 37)
- feasible(\[camera, emergency radio, medkit, sensor\], 14, 35)
- feasible(\[battery, drone, sensor\], 12, 30)
- feasible(\[battery, emergency radio, sensor\], 11, 28)
- feasible(\[battery, camera, emergency radio, sensor\], 14, 36)
- feasible(\[camera, emergency radio, sensor\], 10, 26)
- feasible(\[atlas, camera, emergency radio, sensor\], 12, 32)
- feasible(\[battery, field laptop, sensor\], 13, 33)
- feasible(\[camera, field laptop, sensor\], 12, 31)
- feasible(\[atlas, camera, field laptop, sensor\], 14, 37)
- feasible(\[drone, field laptop, sensor\], 15, 36)
- feasible(\[battery, drone\], 10, 23)
- feasible(\[battery, drone, emergency radio\], 15, 34)
- feasible(\[battery, emergency radio\], 9, 21)
- feasible(\[battery, camera, emergency radio\], 12, 29)
- feasible(\[camera, emergency radio\], 8, 19)
- feasible(\[atlas, camera, emergency radio\], 10, 25)
- feasible(\[camera, emergency radio, field laptop\], 15, 35)
- feasible(\[battery, field laptop\], 11, 26)
- feasible(\[battery, camera, field laptop\], 14, 34)
- feasible(\[camera, field laptop\], 10, 24)
- feasible(\[atlas, camera, field laptop\], 12, 30)
- feasible(\[drone, field laptop\], 13, 29)
- feasible(\[atlas, drone, field laptop\], 15, 35)
- feasible(\[battery, field laptop, medkit\], 15, 35)
- feasible(\[camera, field laptop, medkit\], 14, 33)
- feasible(\[battery, medkit\], 8, 19)
- feasible(\[battery, camera, medkit\], 11, 27)
- feasible(\[camera, medkit\], 7, 17)
- feasible(\[atlas, camera, medkit\], 9, 23)
- feasible(\[camera, drone, medkit\], 13, 30)
- feasible(\[atlas, camera, drone, medkit\], 15, 36)
- feasible(\[drone, medkit\], 10, 22)
- feasible(\[atlas, drone, medkit\], 12, 28)
- feasible(\[drone, emergency radio, medkit\], 15, 33)
- feasible(\[emergency radio, medkit\], 9, 20)
- feasible(\[atlas, emergency radio, medkit\], 11, 26)
- feasible(\[atlas, battery, emergency radio, medkit\], 15, 36)
- feasible(\[battery, medkit, sensor\], 10, 26)
- feasible(\[battery, camera, medkit, sensor\], 13, 34)
- feasible(\[camera, medkit, sensor\], 9, 24)
- feasible(\[atlas, camera, medkit, sensor\], 11, 30)
- feasible(\[camera, drone, medkit, sensor\], 15, 37)
- feasible(\[drone, medkit, sensor\], 12, 29)
- feasible(\[atlas, drone, medkit, sensor\], 14, 35)
- feasible(\[emergency radio, medkit, sensor\], 11, 27)
- feasible(\[atlas, emergency radio, medkit, sensor\], 13, 33)
- feasible(\[battery, sensor\], 6, 17)
- feasible(\[battery, camera, sensor\], 9, 25)
- feasible(\[camera, sensor\], 5, 15)
- feasible(\[atlas, camera, sensor\], 7, 21)
- feasible(\[battery, camera, drone, sensor\], 15, 38)
- feasible(\[camera, drone, sensor\], 11, 28)
- feasible(\[atlas, camera, drone, sensor\], 13, 34)
- feasible(\[drone, sensor\], 8, 20)
- feasible(\[atlas, drone, sensor\], 10, 26)
- feasible(\[atlas, battery, drone, sensor\], 14, 36)
- feasible(\[drone, emergency radio, sensor\], 13, 31)
- feasible(\[atlas, drone, emergency radio, sensor\], 15, 37)
- feasible(\[emergency radio, sensor\], 7, 18)
- feasible(\[atlas, emergency radio, sensor\], 9, 24)
- feasible(\[atlas, battery, emergency radio, sensor\], 13, 34)
- feasible(\[emergency radio, field laptop, sensor\], 14, 34)
- feasible(\[field laptop, sensor\], 9, 23)
- feasible(\[atlas, field laptop, sensor\], 11, 29)
- feasible(\[atlas, battery, field laptop, sensor\], 15, 39)
- feasible(\[battery\], 4, 10)
- feasible(\[battery, camera\], 7, 18)
- feasible(\[camera\], 3, 8)
- feasible(\[atlas, camera\], 5, 14)
- feasible(\[battery, camera, drone\], 13, 31)
- feasible(\[camera, drone\], 9, 21)
- feasible(\[atlas, camera, drone\], 11, 27)
- feasible(\[drone\], 6, 13)
- feasible(\[atlas, drone\], 8, 19)
- feasible(\[atlas, battery, drone\], 12, 29)
- feasible(\[camera, drone, emergency radio\], 14, 32)
- feasible(\[drone, emergency radio\], 11, 24)
- feasible(\[atlas, drone, emergency radio\], 13, 30)
- feasible(\[emergency radio\], 5, 11)
- feasible(\[atlas, emergency radio\], 7, 17)
- feasible(\[atlas, battery, emergency radio\], 11, 27)
- feasible(\[atlas, battery, camera, emergency radio\], 14, 35)
- feasible(\[emergency radio, field laptop\], 12, 27)
- feasible(\[atlas, emergency radio, field laptop\], 14, 33)
- feasible(\[field laptop\], 7, 16)
- feasible(\[atlas, field laptop\], 9, 22)
- feasible(\[atlas, battery, field laptop\], 13, 32)
- feasible(\[field laptop, medkit\], 11, 25)
- feasible(\[atlas, field laptop, medkit\], 13, 31)
- feasible(\[medkit\], 4, 9)
- feasible(\[atlas, medkit\], 6, 15)
- feasible(\[atlas, battery, medkit\], 10, 25)
- feasible(\[atlas, battery, camera, medkit\], 13, 33)
- feasible(\[field laptop, medkit, sensor\], 13, 32)
- feasible(\[atlas, field laptop, medkit, sensor\], 15, 38)
- feasible(\[medkit, sensor\], 6, 16)
- feasible(\[atlas, medkit, sensor\], 8, 22)
- feasible(\[atlas, battery, medkit, sensor\], 12, 32)
- feasible(\[atlas, battery, camera, medkit, sensor\], 15, 40)
- feasible(\[sensor\], 2, 7)
- feasible(\[atlas, sensor\], 4, 13)
- feasible(\[atlas, battery, sensor\], 8, 23)
- feasible(\[atlas, battery, camera, sensor\], 11, 31)
- feasible("\[\]", 0, 0)
- feasible(\[atlas\], 2, 6)
- feasible(\[atlas, battery\], 6, 16)
- feasible(\[atlas, battery, camera\], 9, 24)
- feasible(\[atlas, battery, camera, drone\], 15, 37)

### beaten(?E)

- beaten(32)
- beaten(30)
- beaten(28)
- beaten(34)
- beaten(35)
- beaten(36)
- beaten(26)
- beaten(33)
- beaten(31)
- beaten(37)
- beaten(23)
- beaten(21)
- beaten(29)
- beaten(19)
- beaten(25)
- beaten(24)
- beaten(27)
- beaten(17)
- beaten(22)
- beaten(20)
- beaten(15)
- beaten(38)
- beaten(18)
- beaten(39)
- beaten(10)
- beaten(8)
- beaten(14)
- beaten(13)
- beaten(11)
- beaten(16)
- beaten(9)
- beaten(7)
- beaten(0)
- beaten(6)

### pack(?E, ?F, ?G, ?H)

- pack(0, "\[\]", 0, 0)
- pack(1, "\[\]", 0, 0)
- pack(1, \[atlas\], 2, 6)
- pack(2, \[battery\], 4, 10)
- pack(2, "\[\]", 0, 0)
- pack(2, \[atlas\], 2, 6)
- pack(3, \[battery\], 4, 10)
- pack(2, \[atlas, battery\], 6, 16)
- pack(3, \[battery, camera\], 7, 18)
- pack(3, \[camera\], 3, 8)
- pack(3, \[atlas, camera\], 5, 14)
- pack(4, \[battery, drone\], 10, 23)
- pack(3, "\[\]", 0, 0)
- pack(3, \[atlas\], 2, 6)
- pack(4, \[battery\], 4, 10)
- pack(3, \[atlas, battery\], 6, 16)
- pack(4, \[battery, camera\], 7, 18)
- pack(4, \[camera\], 3, 8)
- pack(4, \[atlas, camera\], 5, 14)
- pack(5, \[battery, drone\], 10, 23)
- pack(3, \[atlas, battery, camera\], 9, 24)
- pack(4, \[battery, camera, drone\], 13, 31)
- pack(4, \[camera, drone\], 9, 21)
- pack(4, \[atlas, camera, drone\], 11, 27)
- pack(5, \[battery, drone, emergency radio\], 15, 34)
- pack(4, \[drone\], 6, 13)
- pack(4, \[atlas, drone\], 8, 19)
- pack(5, \[battery, emergency radio\], 9, 21)
- pack(4, \[atlas, battery, drone\], 12, 29)
- pack(5, \[battery, camera, emergency radio\], 12, 29)
- pack(5, \[camera, emergency radio\], 8, 19)
- pack(5, \[atlas, camera, emergency radio\], 10, 25)
- pack(4, "\[\]", 0, 0)
- pack(4, \[atlas\], 2, 6)
- pack(5, \[battery\], 4, 10)
- pack(4, \[atlas, battery\], 6, 16)
- pack(5, \[battery, camera\], 7, 18)
- pack(5, \[camera\], 3, 8)
- pack(5, \[atlas, camera\], 5, 14)
- pack(6, \[battery, drone\], 10, 23)
- pack(4, \[atlas, battery, camera\], 9, 24)
- pack(5, \[battery, camera, drone\], 13, 31)
- pack(5, \[camera, drone\], 9, 21)
- pack(5, \[atlas, camera, drone\], 11, 27)
- pack(6, \[battery, drone, emergency radio\], 15, 34)
- pack(5, \[drone\], 6, 13)
- pack(5, \[atlas, drone\], 8, 19)
- pack(6, \[battery, emergency radio\], 9, 21)
- pack(5, \[atlas, battery, drone\], 12, 29)
- pack(6, \[battery, camera, emergency radio\], 12, 29)
- pack(6, \[camera, emergency radio\], 8, 19)
- pack(6, \[atlas, camera, emergency radio\], 10, 25)
- pack(4, \[atlas, battery, camera, drone\], 15, 37)
- pack(5, \[camera, drone, emergency radio\], 14, 32)
- pack(5, \[drone, emergency radio\], 11, 24)
- pack(5, \[atlas, drone, emergency radio\], 13, 30)
- pack(6, \[camera, emergency radio, field laptop\], 15, 35)
- pack(5, \[emergency radio\], 5, 11)
- pack(5, \[atlas, emergency radio\], 7, 17)
- pack(6, \[battery, field laptop\], 11, 26)
- pack(5, \[atlas, battery, emergency radio\], 11, 27)
- pack(6, \[battery, camera, field laptop\], 14, 34)
- pack(6, \[camera, field laptop\], 10, 24)
- pack(6, \[atlas, camera, field laptop\], 12, 30)
- pack(7, \[battery, drone, medkit\], 14, 32)
- pack(5, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(6, \[drone, field laptop\], 13, 29)
- pack(6, \[atlas, drone, field laptop\], 15, 35)
- pack(7, \[battery, emergency radio, medkit\], 13, 30)
- pack(7, \[camera, emergency radio, medkit\], 12, 28)
- pack(7, \[atlas, camera, emergency radio, medkit\], 14, 34)
- pack(5, "\[\]", 0, 0)
- pack(5, \[atlas\], 2, 6)
- pack(6, \[battery\], 4, 10)
- pack(5, \[atlas, battery\], 6, 16)
- pack(6, \[battery, camera\], 7, 18)
- pack(6, \[camera\], 3, 8)
- pack(6, \[atlas, camera\], 5, 14)
- pack(7, \[battery, drone\], 10, 23)
- pack(5, \[atlas, battery, camera\], 9, 24)
- pack(6, \[battery, camera, drone\], 13, 31)
- pack(6, \[camera, drone\], 9, 21)
- pack(6, \[atlas, camera, drone\], 11, 27)
- pack(7, \[battery, drone, emergency radio\], 15, 34)
- pack(6, \[drone\], 6, 13)
- pack(6, \[atlas, drone\], 8, 19)
- pack(7, \[battery, emergency radio\], 9, 21)
- pack(6, \[atlas, battery, drone\], 12, 29)
- pack(7, \[battery, camera, emergency radio\], 12, 29)
- pack(7, \[camera, emergency radio\], 8, 19)
- pack(7, \[atlas, camera, emergency radio\], 10, 25)
- pack(5, \[atlas, battery, camera, drone\], 15, 37)
- pack(6, \[camera, drone, emergency radio\], 14, 32)
- pack(6, \[drone, emergency radio\], 11, 24)
- pack(6, \[atlas, drone, emergency radio\], 13, 30)
- pack(7, \[camera, emergency radio, field laptop\], 15, 35)
- pack(6, \[emergency radio\], 5, 11)
- pack(6, \[atlas, emergency radio\], 7, 17)
- pack(7, \[battery, field laptop\], 11, 26)
- pack(6, \[atlas, battery, emergency radio\], 11, 27)
- pack(7, \[battery, camera, field laptop\], 14, 34)
- pack(7, \[camera, field laptop\], 10, 24)
- pack(7, \[atlas, camera, field laptop\], 12, 30)
- pack(8, \[battery, drone, medkit\], 14, 32)
- pack(6, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(7, \[drone, field laptop\], 13, 29)
- pack(7, \[atlas, drone, field laptop\], 15, 35)
- pack(8, \[battery, emergency radio, medkit\], 13, 30)
- pack(8, \[camera, emergency radio, medkit\], 12, 28)
- pack(8, \[atlas, camera, emergency radio, medkit\], 14, 34)
- pack(6, \[emergency radio, field laptop\], 12, 27)
- pack(6, \[atlas, emergency radio, field laptop\], 14, 33)
- pack(7, \[battery, field laptop, medkit\], 15, 35)
- pack(7, \[camera, field laptop, medkit\], 14, 33)
- pack(8, \[battery, emergency radio, medkit, sensor\], 15, 37)
- pack(8, \[camera, emergency radio, medkit, sensor\], 14, 35)
- pack(6, \[field laptop\], 7, 16)
- pack(6, \[atlas, field laptop\], 9, 22)
- pack(7, \[battery, medkit\], 8, 19)
- pack(6, \[atlas, battery, field laptop\], 13, 32)
- pack(7, \[battery, camera, medkit\], 11, 27)
- pack(7, \[camera, medkit\], 7, 17)
- pack(7, \[atlas, camera, medkit\], 9, 23)
- pack(8, \[battery, drone, sensor\], 12, 30)
- pack(7, \[camera, drone, medkit\], 13, 30)
- pack(7, \[atlas, camera, drone, medkit\], 15, 36)
- pack(7, \[drone, medkit\], 10, 22)
- pack(7, \[atlas, drone, medkit\], 12, 28)
- pack(8, \[battery, emergency radio, sensor\], 11, 28)
- pack(8, \[battery, camera, emergency radio, sensor\], 14, 36)
- pack(8, \[camera, emergency radio, sensor\], 10, 26)
- pack(8, \[atlas, camera, emergency radio, sensor\], 12, 32)
- pack(7, \[drone, emergency radio, medkit\], 15, 33)
- pack(7, \[emergency radio, medkit\], 9, 20)
- pack(7, \[atlas, emergency radio, medkit\], 11, 26)
- pack(8, \[battery, field laptop, sensor\], 13, 33)
- pack(7, \[atlas, battery, emergency radio, medkit\], 15, 36)
- pack(8, \[camera, field laptop, sensor\], 12, 31)
- pack(8, \[atlas, camera, field laptop, sensor\], 14, 37)
- pack(8, \[drone, field laptop, sensor\], 15, 36)
- pack(6, "\[\]", 0, 0)
- pack(6, \[atlas\], 2, 6)
- pack(7, \[battery\], 4, 10)
- pack(6, \[atlas, battery\], 6, 16)
- pack(7, \[battery, camera\], 7, 18)
- pack(7, \[camera\], 3, 8)
- pack(7, \[atlas, camera\], 5, 14)
- pack(8, \[battery, drone\], 10, 23)
- pack(6, \[atlas, battery, camera\], 9, 24)
- pack(7, \[battery, camera, drone\], 13, 31)
- pack(7, \[camera, drone\], 9, 21)
- pack(7, \[atlas, camera, drone\], 11, 27)
- pack(8, \[battery, drone, emergency radio\], 15, 34)
- pack(7, \[drone\], 6, 13)
- pack(7, \[atlas, drone\], 8, 19)
- pack(8, \[battery, emergency radio\], 9, 21)
- pack(7, \[atlas, battery, drone\], 12, 29)
- pack(8, \[battery, camera, emergency radio\], 12, 29)
- pack(8, \[camera, emergency radio\], 8, 19)
- pack(8, \[atlas, camera, emergency radio\], 10, 25)
- pack(6, \[atlas, battery, camera, drone\], 15, 37)
- pack(7, \[camera, drone, emergency radio\], 14, 32)
- pack(7, \[drone, emergency radio\], 11, 24)
- pack(7, \[atlas, drone, emergency radio\], 13, 30)
- pack(8, \[camera, emergency radio, field laptop\], 15, 35)
- pack(7, \[emergency radio\], 5, 11)
- pack(7, \[atlas, emergency radio\], 7, 17)
- pack(8, \[battery, field laptop\], 11, 26)
- pack(7, \[atlas, battery, emergency radio\], 11, 27)
- pack(8, \[battery, camera, field laptop\], 14, 34)
- pack(8, \[camera, field laptop\], 10, 24)
- pack(8, \[atlas, camera, field laptop\], 12, 30)
- pack(7, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(8, \[drone, field laptop\], 13, 29)
- pack(8, \[atlas, drone, field laptop\], 15, 35)
- pack(7, \[emergency radio, field laptop\], 12, 27)
- pack(7, \[atlas, emergency radio, field laptop\], 14, 33)
- pack(8, \[battery, field laptop, medkit\], 15, 35)
- pack(8, \[camera, field laptop, medkit\], 14, 33)
- pack(7, \[field laptop\], 7, 16)
- pack(7, \[atlas, field laptop\], 9, 22)
- pack(8, \[battery, medkit\], 8, 19)
- pack(7, \[atlas, battery, field laptop\], 13, 32)
- pack(8, \[battery, camera, medkit\], 11, 27)
- pack(8, \[camera, medkit\], 7, 17)
- pack(8, \[atlas, camera, medkit\], 9, 23)
- pack(8, \[camera, drone, medkit\], 13, 30)
- pack(8, \[atlas, camera, drone, medkit\], 15, 36)
- pack(8, \[drone, medkit\], 10, 22)
- pack(8, \[atlas, drone, medkit\], 12, 28)
- pack(8, \[drone, emergency radio, medkit\], 15, 33)
- pack(8, \[emergency radio, medkit\], 9, 20)
- pack(8, \[atlas, emergency radio, medkit\], 11, 26)
- pack(8, \[atlas, battery, emergency radio, medkit\], 15, 36)
- pack(7, \[field laptop, medkit\], 11, 25)
- pack(7, \[atlas, field laptop, medkit\], 13, 31)
- pack(8, \[battery, medkit, sensor\], 10, 26)
- pack(8, \[battery, camera, medkit, sensor\], 13, 34)
- pack(8, \[camera, medkit, sensor\], 9, 24)
- pack(8, \[atlas, camera, medkit, sensor\], 11, 30)
- pack(8, \[camera, drone, medkit, sensor\], 15, 37)
- pack(8, \[drone, medkit, sensor\], 12, 29)
- pack(8, \[atlas, drone, medkit, sensor\], 14, 35)
- pack(8, \[emergency radio, medkit, sensor\], 11, 27)
- pack(8, \[atlas, emergency radio, medkit, sensor\], 13, 33)
- pack(7, \[medkit\], 4, 9)
- pack(7, \[atlas, medkit\], 6, 15)
- pack(8, \[battery, sensor\], 6, 17)
- pack(7, \[atlas, battery, medkit\], 10, 25)
- pack(8, \[battery, camera, sensor\], 9, 25)
- pack(8, \[camera, sensor\], 5, 15)
- pack(8, \[atlas, camera, sensor\], 7, 21)
- pack(7, \[atlas, battery, camera, medkit\], 13, 33)
- pack(8, \[battery, camera, drone, sensor\], 15, 38)
- pack(8, \[camera, drone, sensor\], 11, 28)
- pack(8, \[atlas, camera, drone, sensor\], 13, 34)
- pack(8, \[drone, sensor\], 8, 20)
- pack(8, \[atlas, drone, sensor\], 10, 26)
- pack(8, \[atlas, battery, drone, sensor\], 14, 36)
- pack(8, \[drone, emergency radio, sensor\], 13, 31)
- pack(8, \[atlas, drone, emergency radio, sensor\], 15, 37)
- pack(8, \[emergency radio, sensor\], 7, 18)
- pack(8, \[atlas, emergency radio, sensor\], 9, 24)
- pack(8, \[atlas, battery, emergency radio, sensor\], 13, 34)
- pack(8, \[emergency radio, field laptop, sensor\], 14, 34)
- pack(8, \[field laptop, sensor\], 9, 23)
- pack(8, \[atlas, field laptop, sensor\], 11, 29)
- pack(8, \[atlas, battery, field laptop, sensor\], 15, 39)
- pack(7, "\[\]", 0, 0)
- pack(7, \[atlas\], 2, 6)
- pack(8, \[battery\], 4, 10)
- pack(7, \[atlas, battery\], 6, 16)
- pack(8, \[battery, camera\], 7, 18)
- pack(8, \[camera\], 3, 8)
- pack(8, \[atlas, camera\], 5, 14)
- pack(7, \[atlas, battery, camera\], 9, 24)
- pack(8, \[battery, camera, drone\], 13, 31)
- pack(8, \[camera, drone\], 9, 21)
- pack(8, \[atlas, camera, drone\], 11, 27)
- pack(8, \[drone\], 6, 13)
- pack(8, \[atlas, drone\], 8, 19)
- pack(8, \[atlas, battery, drone\], 12, 29)
- pack(7, \[atlas, battery, camera, drone\], 15, 37)
- pack(8, \[camera, drone, emergency radio\], 14, 32)
- pack(8, \[drone, emergency radio\], 11, 24)
- pack(8, \[atlas, drone, emergency radio\], 13, 30)
- pack(8, \[emergency radio\], 5, 11)
- pack(8, \[atlas, emergency radio\], 7, 17)
- pack(8, \[atlas, battery, emergency radio\], 11, 27)
- pack(8, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(8, \[emergency radio, field laptop\], 12, 27)
- pack(8, \[atlas, emergency radio, field laptop\], 14, 33)
- pack(8, \[field laptop\], 7, 16)
- pack(8, \[atlas, field laptop\], 9, 22)
- pack(8, \[atlas, battery, field laptop\], 13, 32)
- pack(8, \[field laptop, medkit\], 11, 25)
- pack(8, \[atlas, field laptop, medkit\], 13, 31)
- pack(8, \[medkit\], 4, 9)
- pack(8, \[atlas, medkit\], 6, 15)
- pack(8, \[atlas, battery, medkit\], 10, 25)
- pack(8, \[atlas, battery, camera, medkit\], 13, 33)
- pack(8, \[field laptop, medkit, sensor\], 13, 32)
- pack(8, \[atlas, field laptop, medkit, sensor\], 15, 38)
- pack(8, \[medkit, sensor\], 6, 16)
- pack(8, \[atlas, medkit, sensor\], 8, 22)
- pack(8, \[atlas, battery, medkit, sensor\], 12, 32)
- pack(8, \[atlas, battery, camera, medkit, sensor\], 15, 40)
- pack(8, \[sensor\], 2, 7)
- pack(8, \[atlas, sensor\], 4, 13)
- pack(8, \[atlas, battery, sensor\], 8, 23)
- pack(8, \[atlas, battery, camera, sensor\], 11, 31)
- pack(8, "\[\]", 0, 0)
- pack(8, \[atlas\], 2, 6)
- pack(8, \[atlas, battery\], 6, 16)
- pack(8, \[atlas, battery, camera\], 9, 24)
- pack(8, \[atlas, battery, camera, drone\], 15, 37)

### question 2(?E)

- question 2(113)

### feasible\_packs(?E)

- feasible\_packs(113)

### check 1 holds(?E, ?F, ?G)

- check 1 holds(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### room(?E)

No answers.

### check 1 fails(?E, ?F, ?G)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### best(?D, ?E, ?F)

- best(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### feasible(?G, ?H, ?I)

- feasible(\[battery, drone, medkit\], 14, 32)
- feasible(\[battery, emergency radio, medkit\], 13, 30)
- feasible(\[camera, emergency radio, medkit\], 12, 28)
- feasible(\[atlas, camera, emergency radio, medkit\], 14, 34)
- feasible(\[battery, emergency radio, medkit, sensor\], 15, 37)
- feasible(\[camera, emergency radio, medkit, sensor\], 14, 35)
- feasible(\[battery, drone, sensor\], 12, 30)
- feasible(\[battery, emergency radio, sensor\], 11, 28)
- feasible(\[battery, camera, emergency radio, sensor\], 14, 36)
- feasible(\[camera, emergency radio, sensor\], 10, 26)
- feasible(\[atlas, camera, emergency radio, sensor\], 12, 32)
- feasible(\[battery, field laptop, sensor\], 13, 33)
- feasible(\[camera, field laptop, sensor\], 12, 31)
- feasible(\[atlas, camera, field laptop, sensor\], 14, 37)
- feasible(\[drone, field laptop, sensor\], 15, 36)
- feasible(\[battery, drone\], 10, 23)
- feasible(\[battery, drone, emergency radio\], 15, 34)
- feasible(\[battery, emergency radio\], 9, 21)
- feasible(\[battery, camera, emergency radio\], 12, 29)
- feasible(\[camera, emergency radio\], 8, 19)
- feasible(\[atlas, camera, emergency radio\], 10, 25)
- feasible(\[camera, emergency radio, field laptop\], 15, 35)
- feasible(\[battery, field laptop\], 11, 26)
- feasible(\[battery, camera, field laptop\], 14, 34)
- feasible(\[camera, field laptop\], 10, 24)
- feasible(\[atlas, camera, field laptop\], 12, 30)
- feasible(\[drone, field laptop\], 13, 29)
- feasible(\[atlas, drone, field laptop\], 15, 35)
- feasible(\[battery, field laptop, medkit\], 15, 35)
- feasible(\[camera, field laptop, medkit\], 14, 33)
- feasible(\[battery, medkit\], 8, 19)
- feasible(\[battery, camera, medkit\], 11, 27)
- feasible(\[camera, medkit\], 7, 17)
- feasible(\[atlas, camera, medkit\], 9, 23)
- feasible(\[camera, drone, medkit\], 13, 30)
- feasible(\[atlas, camera, drone, medkit\], 15, 36)
- feasible(\[drone, medkit\], 10, 22)
- feasible(\[atlas, drone, medkit\], 12, 28)
- feasible(\[drone, emergency radio, medkit\], 15, 33)
- feasible(\[emergency radio, medkit\], 9, 20)
- feasible(\[atlas, emergency radio, medkit\], 11, 26)
- feasible(\[atlas, battery, emergency radio, medkit\], 15, 36)
- feasible(\[battery, medkit, sensor\], 10, 26)
- feasible(\[battery, camera, medkit, sensor\], 13, 34)
- feasible(\[camera, medkit, sensor\], 9, 24)
- feasible(\[atlas, camera, medkit, sensor\], 11, 30)
- feasible(\[camera, drone, medkit, sensor\], 15, 37)
- feasible(\[drone, medkit, sensor\], 12, 29)
- feasible(\[atlas, drone, medkit, sensor\], 14, 35)
- feasible(\[emergency radio, medkit, sensor\], 11, 27)
- feasible(\[atlas, emergency radio, medkit, sensor\], 13, 33)
- feasible(\[battery, sensor\], 6, 17)
- feasible(\[battery, camera, sensor\], 9, 25)
- feasible(\[camera, sensor\], 5, 15)
- feasible(\[atlas, camera, sensor\], 7, 21)
- feasible(\[battery, camera, drone, sensor\], 15, 38)
- feasible(\[camera, drone, sensor\], 11, 28)
- feasible(\[atlas, camera, drone, sensor\], 13, 34)
- feasible(\[drone, sensor\], 8, 20)
- feasible(\[atlas, drone, sensor\], 10, 26)
- feasible(\[atlas, battery, drone, sensor\], 14, 36)
- feasible(\[drone, emergency radio, sensor\], 13, 31)
- feasible(\[atlas, drone, emergency radio, sensor\], 15, 37)
- feasible(\[emergency radio, sensor\], 7, 18)
- feasible(\[atlas, emergency radio, sensor\], 9, 24)
- feasible(\[atlas, battery, emergency radio, sensor\], 13, 34)
- feasible(\[emergency radio, field laptop, sensor\], 14, 34)
- feasible(\[field laptop, sensor\], 9, 23)
- feasible(\[atlas, field laptop, sensor\], 11, 29)
- feasible(\[atlas, battery, field laptop, sensor\], 15, 39)
- feasible(\[battery\], 4, 10)
- feasible(\[battery, camera\], 7, 18)
- feasible(\[camera\], 3, 8)
- feasible(\[atlas, camera\], 5, 14)
- feasible(\[battery, camera, drone\], 13, 31)
- feasible(\[camera, drone\], 9, 21)
- feasible(\[atlas, camera, drone\], 11, 27)
- feasible(\[drone\], 6, 13)
- feasible(\[atlas, drone\], 8, 19)
- feasible(\[atlas, battery, drone\], 12, 29)
- feasible(\[camera, drone, emergency radio\], 14, 32)
- feasible(\[drone, emergency radio\], 11, 24)
- feasible(\[atlas, drone, emergency radio\], 13, 30)
- feasible(\[emergency radio\], 5, 11)
- feasible(\[atlas, emergency radio\], 7, 17)
- feasible(\[atlas, battery, emergency radio\], 11, 27)
- feasible(\[atlas, battery, camera, emergency radio\], 14, 35)
- feasible(\[emergency radio, field laptop\], 12, 27)
- feasible(\[atlas, emergency radio, field laptop\], 14, 33)
- feasible(\[field laptop\], 7, 16)
- feasible(\[atlas, field laptop\], 9, 22)
- feasible(\[atlas, battery, field laptop\], 13, 32)
- feasible(\[field laptop, medkit\], 11, 25)
- feasible(\[atlas, field laptop, medkit\], 13, 31)
- feasible(\[medkit\], 4, 9)
- feasible(\[atlas, medkit\], 6, 15)
- feasible(\[atlas, battery, medkit\], 10, 25)
- feasible(\[atlas, battery, camera, medkit\], 13, 33)
- feasible(\[field laptop, medkit, sensor\], 13, 32)
- feasible(\[atlas, field laptop, medkit, sensor\], 15, 38)
- feasible(\[medkit, sensor\], 6, 16)
- feasible(\[atlas, medkit, sensor\], 8, 22)
- feasible(\[atlas, battery, medkit, sensor\], 12, 32)
- feasible(\[atlas, battery, camera, medkit, sensor\], 15, 40)
- feasible(\[sensor\], 2, 7)
- feasible(\[atlas, sensor\], 4, 13)
- feasible(\[atlas, battery, sensor\], 8, 23)
- feasible(\[atlas, battery, camera, sensor\], 11, 31)
- feasible("\[\]", 0, 0)
- feasible(\[atlas\], 2, 6)
- feasible(\[atlas, battery\], 6, 16)
- feasible(\[atlas, battery, camera\], 9, 24)
- feasible(\[atlas, battery, camera, drone\], 15, 37)

### beaten(32)

Yes.

### beaten(30)

Yes.

### beaten(28)

Yes.

### beaten(34)

Yes.

### beaten(37)

Yes.

### beaten(35)

Yes.

### beaten(36)

Yes.

### beaten(26)

Yes.

### beaten(33)

Yes.

### beaten(31)

Yes.

### beaten(23)

Yes.

### beaten(21)

Yes.

### beaten(29)

Yes.

### beaten(19)

Yes.

### beaten(25)

Yes.

### beaten(24)

Yes.

### beaten(27)

Yes.

### beaten(17)

Yes.

### beaten(22)

Yes.

### beaten(20)

Yes.

### beaten(15)

Yes.

### beaten(38)

Yes.

### beaten(18)

Yes.

### beaten(39)

Yes.

### beaten(10)

Yes.

### beaten(8)

Yes.

### beaten(14)

Yes.

### beaten(13)

Yes.

### beaten(11)

Yes.

### beaten(16)

Yes.

### beaten(9)

Yes.

### beaten(40)

No.

### beaten(7)

Yes.

### beaten(0)

Yes.

### beaten(6)

Yes.

### pack(8, ?J, ?K, ?L)

- pack(8, \[battery, drone, medkit\], 14, 32)
- pack(8, \[battery, emergency radio, medkit\], 13, 30)
- pack(8, \[camera, emergency radio, medkit\], 12, 28)
- pack(8, \[atlas, camera, emergency radio, medkit\], 14, 34)
- pack(8, \[battery, emergency radio, medkit, sensor\], 15, 37)
- pack(8, \[camera, emergency radio, medkit, sensor\], 14, 35)
- pack(8, \[battery, drone, sensor\], 12, 30)
- pack(8, \[battery, emergency radio, sensor\], 11, 28)
- pack(8, \[battery, camera, emergency radio, sensor\], 14, 36)
- pack(8, \[camera, emergency radio, sensor\], 10, 26)
- pack(8, \[atlas, camera, emergency radio, sensor\], 12, 32)
- pack(8, \[battery, field laptop, sensor\], 13, 33)
- pack(8, \[camera, field laptop, sensor\], 12, 31)
- pack(8, \[atlas, camera, field laptop, sensor\], 14, 37)
- pack(8, \[drone, field laptop, sensor\], 15, 36)
- pack(8, \[battery, drone\], 10, 23)
- pack(8, \[battery, drone, emergency radio\], 15, 34)
- pack(8, \[battery, emergency radio\], 9, 21)
- pack(8, \[battery, camera, emergency radio\], 12, 29)
- pack(8, \[camera, emergency radio\], 8, 19)
- pack(8, \[atlas, camera, emergency radio\], 10, 25)
- pack(8, \[camera, emergency radio, field laptop\], 15, 35)
- pack(8, \[battery, field laptop\], 11, 26)
- pack(8, \[battery, camera, field laptop\], 14, 34)
- pack(8, \[camera, field laptop\], 10, 24)
- pack(8, \[atlas, camera, field laptop\], 12, 30)
- pack(8, \[drone, field laptop\], 13, 29)
- pack(8, \[atlas, drone, field laptop\], 15, 35)
- pack(8, \[battery, field laptop, medkit\], 15, 35)
- pack(8, \[camera, field laptop, medkit\], 14, 33)
- pack(8, \[battery, medkit\], 8, 19)
- pack(8, \[battery, camera, medkit\], 11, 27)
- pack(8, \[camera, medkit\], 7, 17)
- pack(8, \[atlas, camera, medkit\], 9, 23)
- pack(8, \[camera, drone, medkit\], 13, 30)
- pack(8, \[atlas, camera, drone, medkit\], 15, 36)
- pack(8, \[drone, medkit\], 10, 22)
- pack(8, \[atlas, drone, medkit\], 12, 28)
- pack(8, \[drone, emergency radio, medkit\], 15, 33)
- pack(8, \[emergency radio, medkit\], 9, 20)
- pack(8, \[atlas, emergency radio, medkit\], 11, 26)
- pack(8, \[atlas, battery, emergency radio, medkit\], 15, 36)
- pack(8, \[battery, medkit, sensor\], 10, 26)
- pack(8, \[battery, camera, medkit, sensor\], 13, 34)
- pack(8, \[camera, medkit, sensor\], 9, 24)
- pack(8, \[atlas, camera, medkit, sensor\], 11, 30)
- pack(8, \[camera, drone, medkit, sensor\], 15, 37)
- pack(8, \[drone, medkit, sensor\], 12, 29)
- pack(8, \[atlas, drone, medkit, sensor\], 14, 35)
- pack(8, \[emergency radio, medkit, sensor\], 11, 27)
- pack(8, \[atlas, emergency radio, medkit, sensor\], 13, 33)
- pack(8, \[battery, sensor\], 6, 17)
- pack(8, \[battery, camera, sensor\], 9, 25)
- pack(8, \[camera, sensor\], 5, 15)
- pack(8, \[atlas, camera, sensor\], 7, 21)
- pack(8, \[battery, camera, drone, sensor\], 15, 38)
- pack(8, \[camera, drone, sensor\], 11, 28)
- pack(8, \[atlas, camera, drone, sensor\], 13, 34)
- pack(8, \[drone, sensor\], 8, 20)
- pack(8, \[atlas, drone, sensor\], 10, 26)
- pack(8, \[atlas, battery, drone, sensor\], 14, 36)
- pack(8, \[drone, emergency radio, sensor\], 13, 31)
- pack(8, \[atlas, drone, emergency radio, sensor\], 15, 37)
- pack(8, \[emergency radio, sensor\], 7, 18)
- pack(8, \[atlas, emergency radio, sensor\], 9, 24)
- pack(8, \[atlas, battery, emergency radio, sensor\], 13, 34)
- pack(8, \[emergency radio, field laptop, sensor\], 14, 34)
- pack(8, \[field laptop, sensor\], 9, 23)
- pack(8, \[atlas, field laptop, sensor\], 11, 29)
- pack(8, \[atlas, battery, field laptop, sensor\], 15, 39)
- pack(8, \[battery\], 4, 10)
- pack(8, \[battery, camera\], 7, 18)
- pack(8, \[camera\], 3, 8)
- pack(8, \[atlas, camera\], 5, 14)
- pack(8, \[battery, camera, drone\], 13, 31)
- pack(8, \[camera, drone\], 9, 21)
- pack(8, \[atlas, camera, drone\], 11, 27)
- pack(8, \[drone\], 6, 13)
- pack(8, \[atlas, drone\], 8, 19)
- pack(8, \[atlas, battery, drone\], 12, 29)
- pack(8, \[camera, drone, emergency radio\], 14, 32)
- pack(8, \[drone, emergency radio\], 11, 24)
- pack(8, \[atlas, drone, emergency radio\], 13, 30)
- pack(8, \[emergency radio\], 5, 11)
- pack(8, \[atlas, emergency radio\], 7, 17)
- pack(8, \[atlas, battery, emergency radio\], 11, 27)
- pack(8, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(8, \[emergency radio, field laptop\], 12, 27)
- pack(8, \[atlas, emergency radio, field laptop\], 14, 33)
- pack(8, \[field laptop\], 7, 16)
- pack(8, \[atlas, field laptop\], 9, 22)
- pack(8, \[atlas, battery, field laptop\], 13, 32)
- pack(8, \[field laptop, medkit\], 11, 25)
- pack(8, \[atlas, field laptop, medkit\], 13, 31)
- pack(8, \[medkit\], 4, 9)
- pack(8, \[atlas, medkit\], 6, 15)
- pack(8, \[atlas, battery, medkit\], 10, 25)
- pack(8, \[atlas, battery, camera, medkit\], 13, 33)
- pack(8, \[field laptop, medkit, sensor\], 13, 32)
- pack(8, \[atlas, field laptop, medkit, sensor\], 15, 38)
- pack(8, \[medkit, sensor\], 6, 16)
- pack(8, \[atlas, medkit, sensor\], 8, 22)
- pack(8, \[atlas, battery, medkit, sensor\], 12, 32)
- pack(8, \[atlas, battery, camera, medkit, sensor\], 15, 40)
- pack(8, \[sensor\], 2, 7)
- pack(8, \[atlas, sensor\], 4, 13)
- pack(8, \[atlas, battery, sensor\], 8, 23)
- pack(8, \[atlas, battery, camera, sensor\], 11, 31)
- pack(8, "\[\]", 0, 0)
- pack(8, \[atlas\], 2, 6)
- pack(8, \[atlas, battery\], 6, 16)
- pack(8, \[atlas, battery, camera\], 9, 24)
- pack(8, \[atlas, battery, camera, drone\], 15, 37)

### pack(?M, ?N, ?O, ?P)

- pack(0, "\[\]", 0, 0)
- pack(1, "\[\]", 0, 0)
- pack(1, \[atlas\], 2, 6)
- pack(2, \[battery\], 4, 10)
- pack(2, "\[\]", 0, 0)
- pack(2, \[atlas\], 2, 6)
- pack(3, \[battery\], 4, 10)
- pack(2, \[atlas, battery\], 6, 16)
- pack(3, \[battery, camera\], 7, 18)
- pack(3, \[camera\], 3, 8)
- pack(3, \[atlas, camera\], 5, 14)
- pack(4, \[battery, drone\], 10, 23)
- pack(3, "\[\]", 0, 0)
- pack(3, \[atlas\], 2, 6)
- pack(4, \[battery\], 4, 10)
- pack(3, \[atlas, battery\], 6, 16)
- pack(4, \[battery, camera\], 7, 18)
- pack(4, \[camera\], 3, 8)
- pack(4, \[atlas, camera\], 5, 14)
- pack(5, \[battery, drone\], 10, 23)
- pack(3, \[atlas, battery, camera\], 9, 24)
- pack(4, \[battery, camera, drone\], 13, 31)
- pack(4, \[camera, drone\], 9, 21)
- pack(4, \[atlas, camera, drone\], 11, 27)
- pack(5, \[battery, drone, emergency radio\], 15, 34)
- pack(4, \[drone\], 6, 13)
- pack(4, \[atlas, drone\], 8, 19)
- pack(5, \[battery, emergency radio\], 9, 21)
- pack(4, \[atlas, battery, drone\], 12, 29)
- pack(5, \[battery, camera, emergency radio\], 12, 29)
- pack(5, \[camera, emergency radio\], 8, 19)
- pack(5, \[atlas, camera, emergency radio\], 10, 25)
- pack(4, "\[\]", 0, 0)
- pack(4, \[atlas\], 2, 6)
- pack(5, \[battery\], 4, 10)
- pack(4, \[atlas, battery\], 6, 16)
- pack(5, \[battery, camera\], 7, 18)
- pack(5, \[camera\], 3, 8)
- pack(5, \[atlas, camera\], 5, 14)
- pack(6, \[battery, drone\], 10, 23)
- pack(4, \[atlas, battery, camera\], 9, 24)
- pack(5, \[battery, camera, drone\], 13, 31)
- pack(5, \[camera, drone\], 9, 21)
- pack(5, \[atlas, camera, drone\], 11, 27)
- pack(6, \[battery, drone, emergency radio\], 15, 34)
- pack(5, \[drone\], 6, 13)
- pack(5, \[atlas, drone\], 8, 19)
- pack(6, \[battery, emergency radio\], 9, 21)
- pack(5, \[atlas, battery, drone\], 12, 29)
- pack(6, \[battery, camera, emergency radio\], 12, 29)
- pack(6, \[camera, emergency radio\], 8, 19)
- pack(6, \[atlas, camera, emergency radio\], 10, 25)
- pack(4, \[atlas, battery, camera, drone\], 15, 37)
- pack(5, \[camera, drone, emergency radio\], 14, 32)
- pack(5, \[drone, emergency radio\], 11, 24)
- pack(5, \[atlas, drone, emergency radio\], 13, 30)
- pack(6, \[camera, emergency radio, field laptop\], 15, 35)
- pack(5, \[emergency radio\], 5, 11)
- pack(5, \[atlas, emergency radio\], 7, 17)
- pack(6, \[battery, field laptop\], 11, 26)
- pack(5, \[atlas, battery, emergency radio\], 11, 27)
- pack(6, \[battery, camera, field laptop\], 14, 34)
- pack(6, \[camera, field laptop\], 10, 24)
- pack(6, \[atlas, camera, field laptop\], 12, 30)
- pack(7, \[battery, drone, medkit\], 14, 32)
- pack(5, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(6, \[drone, field laptop\], 13, 29)
- pack(6, \[atlas, drone, field laptop\], 15, 35)
- pack(7, \[battery, emergency radio, medkit\], 13, 30)
- pack(7, \[camera, emergency radio, medkit\], 12, 28)
- pack(7, \[atlas, camera, emergency radio, medkit\], 14, 34)
- pack(5, "\[\]", 0, 0)
- pack(5, \[atlas\], 2, 6)
- pack(6, \[battery\], 4, 10)
- pack(5, \[atlas, battery\], 6, 16)
- pack(6, \[battery, camera\], 7, 18)
- pack(6, \[camera\], 3, 8)
- pack(6, \[atlas, camera\], 5, 14)
- pack(7, \[battery, drone\], 10, 23)
- pack(5, \[atlas, battery, camera\], 9, 24)
- pack(6, \[battery, camera, drone\], 13, 31)
- pack(6, \[camera, drone\], 9, 21)
- pack(6, \[atlas, camera, drone\], 11, 27)
- pack(7, \[battery, drone, emergency radio\], 15, 34)
- pack(6, \[drone\], 6, 13)
- pack(6, \[atlas, drone\], 8, 19)
- pack(7, \[battery, emergency radio\], 9, 21)
- pack(6, \[atlas, battery, drone\], 12, 29)
- pack(7, \[battery, camera, emergency radio\], 12, 29)
- pack(7, \[camera, emergency radio\], 8, 19)
- pack(7, \[atlas, camera, emergency radio\], 10, 25)
- pack(5, \[atlas, battery, camera, drone\], 15, 37)
- pack(6, \[camera, drone, emergency radio\], 14, 32)
- pack(6, \[drone, emergency radio\], 11, 24)
- pack(6, \[atlas, drone, emergency radio\], 13, 30)
- pack(7, \[camera, emergency radio, field laptop\], 15, 35)
- pack(6, \[emergency radio\], 5, 11)
- pack(6, \[atlas, emergency radio\], 7, 17)
- pack(7, \[battery, field laptop\], 11, 26)
- pack(6, \[atlas, battery, emergency radio\], 11, 27)
- pack(7, \[battery, camera, field laptop\], 14, 34)
- pack(7, \[camera, field laptop\], 10, 24)
- pack(7, \[atlas, camera, field laptop\], 12, 30)
- pack(8, \[battery, drone, medkit\], 14, 32)
- pack(6, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(7, \[drone, field laptop\], 13, 29)
- pack(7, \[atlas, drone, field laptop\], 15, 35)
- pack(8, \[battery, emergency radio, medkit\], 13, 30)
- pack(8, \[camera, emergency radio, medkit\], 12, 28)
- pack(8, \[atlas, camera, emergency radio, medkit\], 14, 34)
- pack(6, \[emergency radio, field laptop\], 12, 27)
- pack(6, \[atlas, emergency radio, field laptop\], 14, 33)
- pack(7, \[battery, field laptop, medkit\], 15, 35)
- pack(7, \[camera, field laptop, medkit\], 14, 33)
- pack(8, \[battery, emergency radio, medkit, sensor\], 15, 37)
- pack(8, \[camera, emergency radio, medkit, sensor\], 14, 35)
- pack(6, \[field laptop\], 7, 16)
- pack(6, \[atlas, field laptop\], 9, 22)
- pack(7, \[battery, medkit\], 8, 19)
- pack(6, \[atlas, battery, field laptop\], 13, 32)
- pack(7, \[battery, camera, medkit\], 11, 27)
- pack(7, \[camera, medkit\], 7, 17)
- pack(7, \[atlas, camera, medkit\], 9, 23)
- pack(8, \[battery, drone, sensor\], 12, 30)
- pack(7, \[camera, drone, medkit\], 13, 30)
- pack(7, \[atlas, camera, drone, medkit\], 15, 36)
- pack(7, \[drone, medkit\], 10, 22)
- pack(7, \[atlas, drone, medkit\], 12, 28)
- pack(8, \[battery, emergency radio, sensor\], 11, 28)
- pack(8, \[battery, camera, emergency radio, sensor\], 14, 36)
- pack(8, \[camera, emergency radio, sensor\], 10, 26)
- pack(8, \[atlas, camera, emergency radio, sensor\], 12, 32)
- pack(7, \[drone, emergency radio, medkit\], 15, 33)
- pack(7, \[emergency radio, medkit\], 9, 20)
- pack(7, \[atlas, emergency radio, medkit\], 11, 26)
- pack(8, \[battery, field laptop, sensor\], 13, 33)
- pack(7, \[atlas, battery, emergency radio, medkit\], 15, 36)
- pack(8, \[camera, field laptop, sensor\], 12, 31)
- pack(8, \[atlas, camera, field laptop, sensor\], 14, 37)
- pack(8, \[drone, field laptop, sensor\], 15, 36)
- pack(6, "\[\]", 0, 0)
- pack(6, \[atlas\], 2, 6)
- pack(7, \[battery\], 4, 10)
- pack(6, \[atlas, battery\], 6, 16)
- pack(7, \[battery, camera\], 7, 18)
- pack(7, \[camera\], 3, 8)
- pack(7, \[atlas, camera\], 5, 14)
- pack(8, \[battery, drone\], 10, 23)
- pack(6, \[atlas, battery, camera\], 9, 24)
- pack(7, \[battery, camera, drone\], 13, 31)
- pack(7, \[camera, drone\], 9, 21)
- pack(7, \[atlas, camera, drone\], 11, 27)
- pack(8, \[battery, drone, emergency radio\], 15, 34)
- pack(7, \[drone\], 6, 13)
- pack(7, \[atlas, drone\], 8, 19)
- pack(8, \[battery, emergency radio\], 9, 21)
- pack(7, \[atlas, battery, drone\], 12, 29)
- pack(8, \[battery, camera, emergency radio\], 12, 29)
- pack(8, \[camera, emergency radio\], 8, 19)
- pack(8, \[atlas, camera, emergency radio\], 10, 25)
- pack(6, \[atlas, battery, camera, drone\], 15, 37)
- pack(7, \[camera, drone, emergency radio\], 14, 32)
- pack(7, \[drone, emergency radio\], 11, 24)
- pack(7, \[atlas, drone, emergency radio\], 13, 30)
- pack(8, \[camera, emergency radio, field laptop\], 15, 35)
- pack(7, \[emergency radio\], 5, 11)
- pack(7, \[atlas, emergency radio\], 7, 17)
- pack(8, \[battery, field laptop\], 11, 26)
- pack(7, \[atlas, battery, emergency radio\], 11, 27)
- pack(8, \[battery, camera, field laptop\], 14, 34)
- pack(8, \[camera, field laptop\], 10, 24)
- pack(8, \[atlas, camera, field laptop\], 12, 30)
- pack(7, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(8, \[drone, field laptop\], 13, 29)
- pack(8, \[atlas, drone, field laptop\], 15, 35)
- pack(7, \[emergency radio, field laptop\], 12, 27)
- pack(7, \[atlas, emergency radio, field laptop\], 14, 33)
- pack(8, \[battery, field laptop, medkit\], 15, 35)
- pack(8, \[camera, field laptop, medkit\], 14, 33)
- pack(7, \[field laptop\], 7, 16)
- pack(7, \[atlas, field laptop\], 9, 22)
- pack(8, \[battery, medkit\], 8, 19)
- pack(7, \[atlas, battery, field laptop\], 13, 32)
- pack(8, \[battery, camera, medkit\], 11, 27)
- pack(8, \[camera, medkit\], 7, 17)
- pack(8, \[atlas, camera, medkit\], 9, 23)
- pack(8, \[camera, drone, medkit\], 13, 30)
- pack(8, \[atlas, camera, drone, medkit\], 15, 36)
- pack(8, \[drone, medkit\], 10, 22)
- pack(8, \[atlas, drone, medkit\], 12, 28)
- pack(8, \[drone, emergency radio, medkit\], 15, 33)
- pack(8, \[emergency radio, medkit\], 9, 20)
- pack(8, \[atlas, emergency radio, medkit\], 11, 26)
- pack(8, \[atlas, battery, emergency radio, medkit\], 15, 36)
- pack(7, \[field laptop, medkit\], 11, 25)
- pack(7, \[atlas, field laptop, medkit\], 13, 31)
- pack(8, \[battery, medkit, sensor\], 10, 26)
- pack(8, \[battery, camera, medkit, sensor\], 13, 34)
- pack(8, \[camera, medkit, sensor\], 9, 24)
- pack(8, \[atlas, camera, medkit, sensor\], 11, 30)
- pack(8, \[camera, drone, medkit, sensor\], 15, 37)
- pack(8, \[drone, medkit, sensor\], 12, 29)
- pack(8, \[atlas, drone, medkit, sensor\], 14, 35)
- pack(8, \[emergency radio, medkit, sensor\], 11, 27)
- pack(8, \[atlas, emergency radio, medkit, sensor\], 13, 33)
- pack(7, \[medkit\], 4, 9)
- pack(7, \[atlas, medkit\], 6, 15)
- pack(8, \[battery, sensor\], 6, 17)
- pack(7, \[atlas, battery, medkit\], 10, 25)
- pack(8, \[battery, camera, sensor\], 9, 25)
- pack(8, \[camera, sensor\], 5, 15)
- pack(8, \[atlas, camera, sensor\], 7, 21)
- pack(7, \[atlas, battery, camera, medkit\], 13, 33)
- pack(8, \[battery, camera, drone, sensor\], 15, 38)
- pack(8, \[camera, drone, sensor\], 11, 28)
- pack(8, \[atlas, camera, drone, sensor\], 13, 34)
- pack(8, \[drone, sensor\], 8, 20)
- pack(8, \[atlas, drone, sensor\], 10, 26)
- pack(8, \[atlas, battery, drone, sensor\], 14, 36)
- pack(8, \[drone, emergency radio, sensor\], 13, 31)
- pack(8, \[atlas, drone, emergency radio, sensor\], 15, 37)
- pack(8, \[emergency radio, sensor\], 7, 18)
- pack(8, \[atlas, emergency radio, sensor\], 9, 24)
- pack(8, \[atlas, battery, emergency radio, sensor\], 13, 34)
- pack(8, \[emergency radio, field laptop, sensor\], 14, 34)
- pack(8, \[field laptop, sensor\], 9, 23)
- pack(8, \[atlas, field laptop, sensor\], 11, 29)
- pack(8, \[atlas, battery, field laptop, sensor\], 15, 39)
- pack(7, "\[\]", 0, 0)
- pack(7, \[atlas\], 2, 6)
- pack(8, \[battery\], 4, 10)
- pack(7, \[atlas, battery\], 6, 16)
- pack(8, \[battery, camera\], 7, 18)
- pack(8, \[camera\], 3, 8)
- pack(8, \[atlas, camera\], 5, 14)
- pack(7, \[atlas, battery, camera\], 9, 24)
- pack(8, \[battery, camera, drone\], 13, 31)
- pack(8, \[camera, drone\], 9, 21)
- pack(8, \[atlas, camera, drone\], 11, 27)
- pack(8, \[drone\], 6, 13)
- pack(8, \[atlas, drone\], 8, 19)
- pack(8, \[atlas, battery, drone\], 12, 29)
- pack(7, \[atlas, battery, camera, drone\], 15, 37)
- pack(8, \[camera, drone, emergency radio\], 14, 32)
- pack(8, \[drone, emergency radio\], 11, 24)
- pack(8, \[atlas, drone, emergency radio\], 13, 30)
- pack(8, \[emergency radio\], 5, 11)
- pack(8, \[atlas, emergency radio\], 7, 17)
- pack(8, \[atlas, battery, emergency radio\], 11, 27)
- pack(8, \[atlas, battery, camera, emergency radio\], 14, 35)
- pack(8, \[emergency radio, field laptop\], 12, 27)
- pack(8, \[atlas, emergency radio, field laptop\], 14, 33)
- pack(8, \[field laptop\], 7, 16)
- pack(8, \[atlas, field laptop\], 9, 22)
- pack(8, \[atlas, battery, field laptop\], 13, 32)
- pack(8, \[field laptop, medkit\], 11, 25)
- pack(8, \[atlas, field laptop, medkit\], 13, 31)
- pack(8, \[medkit\], 4, 9)
- pack(8, \[atlas, medkit\], 6, 15)
- pack(8, \[atlas, battery, medkit\], 10, 25)
- pack(8, \[atlas, battery, camera, medkit\], 13, 33)
- pack(8, \[field laptop, medkit, sensor\], 13, 32)
- pack(8, \[atlas, field laptop, medkit, sensor\], 15, 38)
- pack(8, \[medkit, sensor\], 6, 16)
- pack(8, \[atlas, medkit, sensor\], 8, 22)
- pack(8, \[atlas, battery, medkit, sensor\], 12, 32)
- pack(8, \[atlas, battery, camera, medkit, sensor\], 15, 40)
- pack(8, \[sensor\], 2, 7)
- pack(8, \[atlas, sensor\], 4, 13)
- pack(8, \[atlas, battery, sensor\], 8, 23)
- pack(8, \[atlas, battery, camera, sensor\], 11, 31)
- pack(8, "\[\]", 0, 0)
- pack(8, \[atlas\], 2, 6)
- pack(8, \[atlas, battery\], 6, 16)
- pack(8, \[atlas, battery, camera\], 9, 24)
- pack(8, \[atlas, battery, camera, drone\], 15, 37)

### md:join(\[`all([])`, `one('atlas')`\], ?Q)

- md:join(\[`all([])`, `one('atlas')`\], \[atlas\])

### md:list("\[\]")

Yes.

### md:join(\[`one('atlas')`\], ?R)

- md:join(\[`one('atlas')`\], \[atlas\])

### md:join("\[\]", ?S)

- md:join("\[\]", "\[\]")

### md:append("\[\]", \[atlas\], ?T)

- md:append("\[\]", \[atlas\], \[atlas\])

### md:join(\[`all([])`, `one('battery')`\], ?Q)

- md:join(\[`all([])`, `one('battery')`\], \[battery\])

### md:join(\[`one('battery')`\], ?U)

- md:join(\[`one('battery')`\], \[battery\])

### md:append("\[\]", \[battery\], ?V)

- md:append("\[\]", \[battery\], \[battery\])

### md:join(\[`all(['atlas'])`, `one('battery')`\], ?Q)

- md:join(\[`all(['atlas'])`, `one('battery')`\], \[atlas, battery\])

### md:list(\[atlas\])

Yes.

### md:append(\[atlas\], \[battery\], ?W)

- md:append(\[atlas\], \[battery\], \[atlas, battery\])

### md:join(\[`all(['battery'])`, `one('camera')`\], ?Q)

- md:join(\[`all(['battery'])`, `one('camera')`\], \[battery, camera\])

### md:list(\[battery\])

Yes.

### md:join(\[`one('camera')`\], ?X)

- md:join(\[`one('camera')`\], \[camera\])

### md:append(\[battery\], \[camera\], ?Y)

- md:append(\[battery\], \[camera\], \[battery, camera\])

### md:append("\[\]", \[camera\], ?Z)

- md:append("\[\]", \[camera\], \[camera\])

### md:join(\[`all([])`, `one('camera')`\], ?Q)

- md:join(\[`all([])`, `one('camera')`\], \[camera\])

### md:join(\[`all(['atlas'])`, `one('camera')`\], ?Q)

- md:join(\[`all(['atlas'])`, `one('camera')`\], \[atlas, camera\])

### md:append(\[atlas\], \[camera\], ?A1)

- md:append(\[atlas\], \[camera\], \[atlas, camera\])

### md:join(\[`all(['battery'])`, `one('drone')`\], ?Q)

- md:join(\[`all(['battery'])`, `one('drone')`\], \[battery, drone\])

### md:join(\[`one('drone')`\], ?B1)

- md:join(\[`one('drone')`\], \[drone\])

### md:append(\[battery\], \[drone\], ?C1)

- md:append(\[battery\], \[drone\], \[battery, drone\])

### md:append("\[\]", \[drone\], ?D1)

- md:append("\[\]", \[drone\], \[drone\])

### md:join(\[`all(['atlas', 'battery'])`, `one('camera')`\], ?Q)

- md:join(\[`all(['atlas', 'battery'])`, `one('camera')`\], \[atlas, battery, camera\])

### md:list(\[atlas, battery\])

Yes.

### md:append(\[atlas, battery\], \[camera\], ?E1)

- md:append(\[atlas, battery\], \[camera\], \[atlas, battery, camera\])

### md:join(\[`all(['battery', 'camera'])`, `one('drone')`\], ?Q)

- md:join(\[`all(['battery', 'camera'])`, `one('drone')`\], \[battery, camera, drone\])

### md:list(\[battery, camera\])

Yes.

### md:append(\[battery, camera\], \[drone\], ?F1)

- md:append(\[battery, camera\], \[drone\], \[battery, camera, drone\])

### md:append(\[camera\], \[drone\], ?G1)

- md:append(\[camera\], \[drone\], \[camera, drone\])

### md:join(\[`all(['camera'])`, `one('drone')`\], ?Q)

- md:join(\[`all(['camera'])`, `one('drone')`\], \[camera, drone\])

### md:list(\[camera\])

Yes.

### md:join(\[`all(['atlas', 'camera'])`, `one('drone')`\], ?Q)

- md:join(\[`all(['atlas', 'camera'])`, `one('drone')`\], \[atlas, camera, drone\])

### md:list(\[atlas, camera\])

Yes.

### md:append(\[atlas, camera\], \[drone\], ?H1)

- md:append(\[atlas, camera\], \[drone\], \[atlas, camera, drone\])

### md:join(\[`all(['battery', 'drone'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['battery', 'drone'])`, `one('emergency radio')`\], \[battery, drone, emergency radio\])

### md:list(\[battery, drone\])

Yes.

### md:join(\[`one('emergency radio')`\], ?I1)

- md:join(\[`one('emergency radio')`\], \[emergency radio\])

### md:append(\[battery, drone\], \[emergency radio\], ?J1)

- md:append(\[battery, drone\], \[emergency radio\], \[battery, drone, emergency radio\])

### md:append(\[drone\], \[emergency radio\], ?K1)

- md:append(\[drone\], \[emergency radio\], \[drone, emergency radio\])

### md:append("\[\]", \[emergency radio\], ?L1)

- md:append("\[\]", \[emergency radio\], \[emergency radio\])

### md:join(\[`all([])`, `one('drone')`\], ?Q)

- md:join(\[`all([])`, `one('drone')`\], \[drone\])

### md:join(\[`all(['atlas'])`, `one('drone')`\], ?Q)

- md:join(\[`all(['atlas'])`, `one('drone')`\], \[atlas, drone\])

### md:append(\[atlas\], \[drone\], ?M1)

- md:append(\[atlas\], \[drone\], \[atlas, drone\])

### md:join(\[`all(['battery'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['battery'])`, `one('emergency radio')`\], \[battery, emergency radio\])

### md:append(\[battery\], \[emergency radio\], ?N1)

- md:append(\[battery\], \[emergency radio\], \[battery, emergency radio\])

### md:join(\[`all(['atlas', 'battery'])`, `one('drone')`\], ?Q)

- md:join(\[`all(['atlas', 'battery'])`, `one('drone')`\], \[atlas, battery, drone\])

### md:append(\[atlas, battery\], \[drone\], ?O1)

- md:append(\[atlas, battery\], \[drone\], \[atlas, battery, drone\])

### md:join(\[`all(['battery', 'camera'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['battery', 'camera'])`, `one('emergency radio')`\], \[battery, camera, emergency radio\])

### md:append(\[battery, camera\], \[emergency radio\], ?P1)

- md:append(\[battery, camera\], \[emergency radio\], \[battery, camera, emergency radio\])

### md:append(\[camera\], \[emergency radio\], ?Q1)

- md:append(\[camera\], \[emergency radio\], \[camera, emergency radio\])

### md:join(\[`all(['camera'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['camera'])`, `one('emergency radio')`\], \[camera, emergency radio\])

### md:join(\[`all(['atlas', 'camera'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['atlas', 'camera'])`, `one('emergency radio')`\], \[atlas, camera, emergency radio\])

### md:append(\[atlas, camera\], \[emergency radio\], ?R1)

- md:append(\[atlas, camera\], \[emergency radio\], \[atlas, camera, emergency radio\])

### md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('drone')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('drone')`\], \[atlas, battery, camera, drone\])

### md:list(\[atlas, battery, camera\])

Yes.

### md:append(\[atlas, battery, camera\], \[drone\], ?S1)

- md:append(\[atlas, battery, camera\], \[drone\], \[atlas, battery, camera, drone\])

### md:join(\[`all(['camera', 'drone'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['camera', 'drone'])`, `one('emergency radio')`\], \[camera, drone, emergency radio\])

### md:list(\[camera, drone\])

Yes.

### md:append(\[camera, drone\], \[emergency radio\], ?T1)

- md:append(\[camera, drone\], \[emergency radio\], \[camera, drone, emergency radio\])

### md:join(\[`all(['drone'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['drone'])`, `one('emergency radio')`\], \[drone, emergency radio\])

### md:list(\[drone\])

Yes.

### md:join(\[`all(['atlas', 'drone'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['atlas', 'drone'])`, `one('emergency radio')`\], \[atlas, drone, emergency radio\])

### md:list(\[atlas, drone\])

Yes.

### md:append(\[atlas, drone\], \[emergency radio\], ?U1)

- md:append(\[atlas, drone\], \[emergency radio\], \[atlas, drone, emergency radio\])

### md:join(\[`all(['camera', 'emergency radio'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['camera', 'emergency radio'])`, `one('field laptop')`\], \[camera, emergency radio, field laptop\])

### md:list(\[camera, emergency radio\])

Yes.

### md:join(\[`one('field laptop')`\], ?V1)

- md:join(\[`one('field laptop')`\], \[field laptop\])

### md:append(\[camera, emergency radio\], \[field laptop\], ?W1)

- md:append(\[camera, emergency radio\], \[field laptop\], \[camera, emergency radio, field laptop\])

### md:append(\[emergency radio\], \[field laptop\], ?X1)

- md:append(\[emergency radio\], \[field laptop\], \[emergency radio, field laptop\])

### md:append("\[\]", \[field laptop\], ?Y1)

- md:append("\[\]", \[field laptop\], \[field laptop\])

### md:join(\[`all([])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all([])`, `one('emergency radio')`\], \[emergency radio\])

### md:join(\[`all(['atlas'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['atlas'])`, `one('emergency radio')`\], \[atlas, emergency radio\])

### md:append(\[atlas\], \[emergency radio\], ?Z1)

- md:append(\[atlas\], \[emergency radio\], \[atlas, emergency radio\])

### md:join(\[`all(['battery'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['battery'])`, `one('field laptop')`\], \[battery, field laptop\])

### md:append(\[battery\], \[field laptop\], ?A2)

- md:append(\[battery\], \[field laptop\], \[battery, field laptop\])

### md:join(\[`all(['atlas', 'battery'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['atlas', 'battery'])`, `one('emergency radio')`\], \[atlas, battery, emergency radio\])

### md:append(\[atlas, battery\], \[emergency radio\], ?B2)

- md:append(\[atlas, battery\], \[emergency radio\], \[atlas, battery, emergency radio\])

### md:join(\[`all(['battery', 'camera'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['battery', 'camera'])`, `one('field laptop')`\], \[battery, camera, field laptop\])

### md:append(\[battery, camera\], \[field laptop\], ?C2)

- md:append(\[battery, camera\], \[field laptop\], \[battery, camera, field laptop\])

### md:append(\[camera\], \[field laptop\], ?D2)

- md:append(\[camera\], \[field laptop\], \[camera, field laptop\])

### md:join(\[`all(['camera'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['camera'])`, `one('field laptop')`\], \[camera, field laptop\])

### md:join(\[`all(['atlas', 'camera'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['atlas', 'camera'])`, `one('field laptop')`\], \[atlas, camera, field laptop\])

### md:append(\[atlas, camera\], \[field laptop\], ?E2)

- md:append(\[atlas, camera\], \[field laptop\], \[atlas, camera, field laptop\])

### md:join(\[`all(['battery', 'drone'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['battery', 'drone'])`, `one('medkit')`\], \[battery, drone, medkit\])

### md:join(\[`one('medkit')`\], ?F2)

- md:join(\[`one('medkit')`\], \[medkit\])

### md:append(\[battery, drone\], \[medkit\], ?G2)

- md:append(\[battery, drone\], \[medkit\], \[battery, drone, medkit\])

### md:append(\[drone\], \[medkit\], ?H2)

- md:append(\[drone\], \[medkit\], \[drone, medkit\])

### md:append("\[\]", \[medkit\], ?I2)

- md:append("\[\]", \[medkit\], \[medkit\])

### md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('emergency radio')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('emergency radio')`\], \[atlas, battery, camera, emergency radio\])

### md:append(\[atlas, battery, camera\], \[emergency radio\], ?J2)

- md:append(\[atlas, battery, camera\], \[emergency radio\], \[atlas, battery, camera, emergency radio\])

### md:join(\[`all(['drone'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['drone'])`, `one('field laptop')`\], \[drone, field laptop\])

### md:append(\[drone\], \[field laptop\], ?K2)

- md:append(\[drone\], \[field laptop\], \[drone, field laptop\])

### md:join(\[`all(['atlas', 'drone'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['atlas', 'drone'])`, `one('field laptop')`\], \[atlas, drone, field laptop\])

### md:append(\[atlas, drone\], \[field laptop\], ?L2)

- md:append(\[atlas, drone\], \[field laptop\], \[atlas, drone, field laptop\])

### md:join(\[`all(['battery', 'emergency radio'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['battery', 'emergency radio'])`, `one('medkit')`\], \[battery, emergency radio, medkit\])

### md:list(\[battery, emergency radio\])

Yes.

### md:append(\[battery, emergency radio\], \[medkit\], ?M2)

- md:append(\[battery, emergency radio\], \[medkit\], \[battery, emergency radio, medkit\])

### md:append(\[emergency radio\], \[medkit\], ?N2)

- md:append(\[emergency radio\], \[medkit\], \[emergency radio, medkit\])

### md:join(\[`all(['camera', 'emergency radio'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['camera', 'emergency radio'])`, `one('medkit')`\], \[camera, emergency radio, medkit\])

### md:append(\[camera, emergency radio\], \[medkit\], ?O2)

- md:append(\[camera, emergency radio\], \[medkit\], \[camera, emergency radio, medkit\])

### md:join(\[`all(['atlas', 'camera', 'emergency radio'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'camera', 'emergency radio'])`, `one('medkit')`\], \[atlas, camera, emergency radio, medkit\])

### md:list(\[atlas, camera, emergency radio\])

Yes.

### md:append(\[atlas, camera, emergency radio\], \[medkit\], ?P2)

- md:append(\[atlas, camera, emergency radio\], \[medkit\], \[atlas, camera, emergency radio, medkit\])

### md:join(\[`all(['emergency radio'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['emergency radio'])`, `one('field laptop')`\], \[emergency radio, field laptop\])

### md:list(\[emergency radio\])

Yes.

### md:join(\[`all(['atlas', 'emergency radio'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['atlas', 'emergency radio'])`, `one('field laptop')`\], \[atlas, emergency radio, field laptop\])

### md:list(\[atlas, emergency radio\])

Yes.

### md:append(\[atlas, emergency radio\], \[field laptop\], ?Q2)

- md:append(\[atlas, emergency radio\], \[field laptop\], \[atlas, emergency radio, field laptop\])

### md:join(\[`all(['battery', 'field laptop'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['battery', 'field laptop'])`, `one('medkit')`\], \[battery, field laptop, medkit\])

### md:list(\[battery, field laptop\])

Yes.

### md:append(\[battery, field laptop\], \[medkit\], ?R2)

- md:append(\[battery, field laptop\], \[medkit\], \[battery, field laptop, medkit\])

### md:append(\[field laptop\], \[medkit\], ?S2)

- md:append(\[field laptop\], \[medkit\], \[field laptop, medkit\])

### md:join(\[`all(['camera', 'field laptop'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['camera', 'field laptop'])`, `one('medkit')`\], \[camera, field laptop, medkit\])

### md:list(\[camera, field laptop\])

Yes.

### md:append(\[camera, field laptop\], \[medkit\], ?T2)

- md:append(\[camera, field laptop\], \[medkit\], \[camera, field laptop, medkit\])

### md:join(\[`all(['battery', 'emergency radio', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'emergency radio', 'medkit'])`, `one('sensor')`\], \[battery, emergency radio, medkit, sensor\])

### md:list(\[battery, emergency radio, medkit\])

Yes.

### md:join(\[`one('sensor')`\], ?U2)

- md:join(\[`one('sensor')`\], \[sensor\])

### md:append(\[battery, emergency radio, medkit\], \[sensor\], ?V2)

- md:append(\[battery, emergency radio, medkit\], \[sensor\], \[battery, emergency radio, medkit, sensor\])

### md:append(\[emergency radio, medkit\], \[sensor\], ?W2)

- md:append(\[emergency radio, medkit\], \[sensor\], \[emergency radio, medkit, sensor\])

### md:append(\[medkit\], \[sensor\], ?X2)

- md:append(\[medkit\], \[sensor\], \[medkit, sensor\])

### md:append("\[\]", \[sensor\], ?Y2)

- md:append("\[\]", \[sensor\], \[sensor\])

### md:join(\[`all(['camera', 'emergency radio', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['camera', 'emergency radio', 'medkit'])`, `one('sensor')`\], \[camera, emergency radio, medkit, sensor\])

### md:list(\[camera, emergency radio, medkit\])

Yes.

### md:append(\[camera, emergency radio, medkit\], \[sensor\], ?Z2)

- md:append(\[camera, emergency radio, medkit\], \[sensor\], \[camera, emergency radio, medkit, sensor\])

### md:join(\[`all([])`, `one('field laptop')`\], ?Q)

- md:join(\[`all([])`, `one('field laptop')`\], \[field laptop\])

### md:join(\[`all(['atlas'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['atlas'])`, `one('field laptop')`\], \[atlas, field laptop\])

### md:append(\[atlas\], \[field laptop\], ?A3)

- md:append(\[atlas\], \[field laptop\], \[atlas, field laptop\])

### md:join(\[`all(['battery'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['battery'])`, `one('medkit')`\], \[battery, medkit\])

### md:append(\[battery\], \[medkit\], ?B3)

- md:append(\[battery\], \[medkit\], \[battery, medkit\])

### md:join(\[`all(['atlas', 'battery'])`, `one('field laptop')`\], ?Q)

- md:join(\[`all(['atlas', 'battery'])`, `one('field laptop')`\], \[atlas, battery, field laptop\])

### md:append(\[atlas, battery\], \[field laptop\], ?C3)

- md:append(\[atlas, battery\], \[field laptop\], \[atlas, battery, field laptop\])

### md:join(\[`all(['battery', 'camera'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['battery', 'camera'])`, `one('medkit')`\], \[battery, camera, medkit\])

### md:append(\[battery, camera\], \[medkit\], ?D3)

- md:append(\[battery, camera\], \[medkit\], \[battery, camera, medkit\])

### md:append(\[camera\], \[medkit\], ?E3)

- md:append(\[camera\], \[medkit\], \[camera, medkit\])

### md:join(\[`all(['camera'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['camera'])`, `one('medkit')`\], \[camera, medkit\])

### md:join(\[`all(['atlas', 'camera'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'camera'])`, `one('medkit')`\], \[atlas, camera, medkit\])

### md:append(\[atlas, camera\], \[medkit\], ?F3)

- md:append(\[atlas, camera\], \[medkit\], \[atlas, camera, medkit\])

### md:join(\[`all(['battery', 'drone'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'drone'])`, `one('sensor')`\], \[battery, drone, sensor\])

### md:append(\[battery, drone\], \[sensor\], ?G3)

- md:append(\[battery, drone\], \[sensor\], \[battery, drone, sensor\])

### md:append(\[drone\], \[sensor\], ?H3)

- md:append(\[drone\], \[sensor\], \[drone, sensor\])

### md:join(\[`all(['camera', 'drone'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['camera', 'drone'])`, `one('medkit')`\], \[camera, drone, medkit\])

### md:append(\[camera, drone\], \[medkit\], ?I3)

- md:append(\[camera, drone\], \[medkit\], \[camera, drone, medkit\])

### md:join(\[`all(['atlas', 'camera', 'drone'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'camera', 'drone'])`, `one('medkit')`\], \[atlas, camera, drone, medkit\])

### md:list(\[atlas, camera, drone\])

Yes.

### md:append(\[atlas, camera, drone\], \[medkit\], ?J3)

- md:append(\[atlas, camera, drone\], \[medkit\], \[atlas, camera, drone, medkit\])

### md:join(\[`all(['drone'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['drone'])`, `one('medkit')`\], \[drone, medkit\])

### md:join(\[`all(['atlas', 'drone'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'drone'])`, `one('medkit')`\], \[atlas, drone, medkit\])

### md:append(\[atlas, drone\], \[medkit\], ?K3)

- md:append(\[atlas, drone\], \[medkit\], \[atlas, drone, medkit\])

### md:join(\[`all(['battery', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'emergency radio'])`, `one('sensor')`\], \[battery, emergency radio, sensor\])

### md:append(\[battery, emergency radio\], \[sensor\], ?L3)

- md:append(\[battery, emergency radio\], \[sensor\], \[battery, emergency radio, sensor\])

### md:append(\[emergency radio\], \[sensor\], ?M3)

- md:append(\[emergency radio\], \[sensor\], \[emergency radio, sensor\])

### md:join(\[`all(['battery', 'camera', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'camera', 'emergency radio'])`, `one('sensor')`\], \[battery, camera, emergency radio, sensor\])

### md:list(\[battery, camera, emergency radio\])

Yes.

### md:append(\[battery, camera, emergency radio\], \[sensor\], ?N3)

- md:append(\[battery, camera, emergency radio\], \[sensor\], \[battery, camera, emergency radio, sensor\])

### md:append(\[camera, emergency radio\], \[sensor\], ?O3)

- md:append(\[camera, emergency radio\], \[sensor\], \[camera, emergency radio, sensor\])

### md:join(\[`all(['camera', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['camera', 'emergency radio'])`, `one('sensor')`\], \[camera, emergency radio, sensor\])

### md:join(\[`all(['atlas', 'camera', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'camera', 'emergency radio'])`, `one('sensor')`\], \[atlas, camera, emergency radio, sensor\])

### md:append(\[atlas, camera, emergency radio\], \[sensor\], ?P3)

- md:append(\[atlas, camera, emergency radio\], \[sensor\], \[atlas, camera, emergency radio, sensor\])

### md:join(\[`all(['drone', 'emergency radio'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['drone', 'emergency radio'])`, `one('medkit')`\], \[drone, emergency radio, medkit\])

### md:list(\[drone, emergency radio\])

Yes.

### md:append(\[drone, emergency radio\], \[medkit\], ?Q3)

- md:append(\[drone, emergency radio\], \[medkit\], \[drone, emergency radio, medkit\])

### md:join(\[`all(['emergency radio'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['emergency radio'])`, `one('medkit')`\], \[emergency radio, medkit\])

### md:join(\[`all(['atlas', 'emergency radio'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'emergency radio'])`, `one('medkit')`\], \[atlas, emergency radio, medkit\])

### md:append(\[atlas, emergency radio\], \[medkit\], ?R3)

- md:append(\[atlas, emergency radio\], \[medkit\], \[atlas, emergency radio, medkit\])

### md:join(\[`all(['battery', 'field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'field laptop'])`, `one('sensor')`\], \[battery, field laptop, sensor\])

### md:append(\[battery, field laptop\], \[sensor\], ?S3)

- md:append(\[battery, field laptop\], \[sensor\], \[battery, field laptop, sensor\])

### md:append(\[field laptop\], \[sensor\], ?T3)

- md:append(\[field laptop\], \[sensor\], \[field laptop, sensor\])

### md:join(\[`all(['atlas', 'battery', 'emergency radio'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'emergency radio'])`, `one('medkit')`\], \[atlas, battery, emergency radio, medkit\])

### md:list(\[atlas, battery, emergency radio\])

Yes.

### md:append(\[atlas, battery, emergency radio\], \[medkit\], ?U3)

- md:append(\[atlas, battery, emergency radio\], \[medkit\], \[atlas, battery, emergency radio, medkit\])

### md:join(\[`all(['camera', 'field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['camera', 'field laptop'])`, `one('sensor')`\], \[camera, field laptop, sensor\])

### md:append(\[camera, field laptop\], \[sensor\], ?V3)

- md:append(\[camera, field laptop\], \[sensor\], \[camera, field laptop, sensor\])

### md:join(\[`all(['atlas', 'camera', 'field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'camera', 'field laptop'])`, `one('sensor')`\], \[atlas, camera, field laptop, sensor\])

### md:list(\[atlas, camera, field laptop\])

Yes.

### md:append(\[atlas, camera, field laptop\], \[sensor\], ?W3)

- md:append(\[atlas, camera, field laptop\], \[sensor\], \[atlas, camera, field laptop, sensor\])

### md:join(\[`all(['drone', 'field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['drone', 'field laptop'])`, `one('sensor')`\], \[drone, field laptop, sensor\])

### md:list(\[drone, field laptop\])

Yes.

### md:append(\[drone, field laptop\], \[sensor\], ?X3)

- md:append(\[drone, field laptop\], \[sensor\], \[drone, field laptop, sensor\])

### md:join(\[`all(['field laptop'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['field laptop'])`, `one('medkit')`\], \[field laptop, medkit\])

### md:list(\[field laptop\])

Yes.

### md:join(\[`all(['atlas', 'field laptop'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'field laptop'])`, `one('medkit')`\], \[atlas, field laptop, medkit\])

### md:list(\[atlas, field laptop\])

Yes.

### md:append(\[atlas, field laptop\], \[medkit\], ?Y3)

- md:append(\[atlas, field laptop\], \[medkit\], \[atlas, field laptop, medkit\])

### md:join(\[`all(['battery', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'medkit'])`, `one('sensor')`\], \[battery, medkit, sensor\])

### md:list(\[battery, medkit\])

Yes.

### md:append(\[battery, medkit\], \[sensor\], ?Z3)

- md:append(\[battery, medkit\], \[sensor\], \[battery, medkit, sensor\])

### md:join(\[`all(['battery', 'camera', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'camera', 'medkit'])`, `one('sensor')`\], \[battery, camera, medkit, sensor\])

### md:list(\[battery, camera, medkit\])

Yes.

### md:append(\[battery, camera, medkit\], \[sensor\], ?A4)

- md:append(\[battery, camera, medkit\], \[sensor\], \[battery, camera, medkit, sensor\])

### md:append(\[camera, medkit\], \[sensor\], ?B4)

- md:append(\[camera, medkit\], \[sensor\], \[camera, medkit, sensor\])

### md:join(\[`all(['camera', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['camera', 'medkit'])`, `one('sensor')`\], \[camera, medkit, sensor\])

### md:list(\[camera, medkit\])

Yes.

### md:join(\[`all(['atlas', 'camera', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'camera', 'medkit'])`, `one('sensor')`\], \[atlas, camera, medkit, sensor\])

### md:list(\[atlas, camera, medkit\])

Yes.

### md:append(\[atlas, camera, medkit\], \[sensor\], ?C4)

- md:append(\[atlas, camera, medkit\], \[sensor\], \[atlas, camera, medkit, sensor\])

### md:join(\[`all(['camera', 'drone', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['camera', 'drone', 'medkit'])`, `one('sensor')`\], \[camera, drone, medkit, sensor\])

### md:list(\[camera, drone, medkit\])

Yes.

### md:append(\[camera, drone, medkit\], \[sensor\], ?D4)

- md:append(\[camera, drone, medkit\], \[sensor\], \[camera, drone, medkit, sensor\])

### md:append(\[drone, medkit\], \[sensor\], ?E4)

- md:append(\[drone, medkit\], \[sensor\], \[drone, medkit, sensor\])

### md:join(\[`all(['drone', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['drone', 'medkit'])`, `one('sensor')`\], \[drone, medkit, sensor\])

### md:list(\[drone, medkit\])

Yes.

### md:join(\[`all(['atlas', 'drone', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'drone', 'medkit'])`, `one('sensor')`\], \[atlas, drone, medkit, sensor\])

### md:list(\[atlas, drone, medkit\])

Yes.

### md:append(\[atlas, drone, medkit\], \[sensor\], ?F4)

- md:append(\[atlas, drone, medkit\], \[sensor\], \[atlas, drone, medkit, sensor\])

### md:join(\[`all(['emergency radio', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['emergency radio', 'medkit'])`, `one('sensor')`\], \[emergency radio, medkit, sensor\])

### md:list(\[emergency radio, medkit\])

Yes.

### md:join(\[`all(['atlas', 'emergency radio', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'emergency radio', 'medkit'])`, `one('sensor')`\], \[atlas, emergency radio, medkit, sensor\])

### md:list(\[atlas, emergency radio, medkit\])

Yes.

### md:append(\[atlas, emergency radio, medkit\], \[sensor\], ?G4)

- md:append(\[atlas, emergency radio, medkit\], \[sensor\], \[atlas, emergency radio, medkit, sensor\])

### md:join(\[`all([])`, `one('medkit')`\], ?Q)

- md:join(\[`all([])`, `one('medkit')`\], \[medkit\])

### md:join(\[`all(['atlas'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas'])`, `one('medkit')`\], \[atlas, medkit\])

### md:append(\[atlas\], \[medkit\], ?H4)

- md:append(\[atlas\], \[medkit\], \[atlas, medkit\])

### md:join(\[`all(['battery'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery'])`, `one('sensor')`\], \[battery, sensor\])

### md:append(\[battery\], \[sensor\], ?I4)

- md:append(\[battery\], \[sensor\], \[battery, sensor\])

### md:join(\[`all(['atlas', 'battery'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'battery'])`, `one('medkit')`\], \[atlas, battery, medkit\])

### md:append(\[atlas, battery\], \[medkit\], ?J4)

- md:append(\[atlas, battery\], \[medkit\], \[atlas, battery, medkit\])

### md:join(\[`all(['battery', 'camera'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'camera'])`, `one('sensor')`\], \[battery, camera, sensor\])

### md:append(\[battery, camera\], \[sensor\], ?K4)

- md:append(\[battery, camera\], \[sensor\], \[battery, camera, sensor\])

### md:append(\[camera\], \[sensor\], ?L4)

- md:append(\[camera\], \[sensor\], \[camera, sensor\])

### md:join(\[`all(['camera'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['camera'])`, `one('sensor')`\], \[camera, sensor\])

### md:join(\[`all(['atlas', 'camera'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'camera'])`, `one('sensor')`\], \[atlas, camera, sensor\])

### md:append(\[atlas, camera\], \[sensor\], ?M4)

- md:append(\[atlas, camera\], \[sensor\], \[atlas, camera, sensor\])

### md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('medkit')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('medkit')`\], \[atlas, battery, camera, medkit\])

### md:append(\[atlas, battery, camera\], \[medkit\], ?N4)

- md:append(\[atlas, battery, camera\], \[medkit\], \[atlas, battery, camera, medkit\])

### md:join(\[`all(['battery', 'camera', 'drone'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['battery', 'camera', 'drone'])`, `one('sensor')`\], \[battery, camera, drone, sensor\])

### md:list(\[battery, camera, drone\])

Yes.

### md:append(\[battery, camera, drone\], \[sensor\], ?O4)

- md:append(\[battery, camera, drone\], \[sensor\], \[battery, camera, drone, sensor\])

### md:append(\[camera, drone\], \[sensor\], ?P4)

- md:append(\[camera, drone\], \[sensor\], \[camera, drone, sensor\])

### md:join(\[`all(['camera', 'drone'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['camera', 'drone'])`, `one('sensor')`\], \[camera, drone, sensor\])

### md:join(\[`all(['atlas', 'camera', 'drone'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'camera', 'drone'])`, `one('sensor')`\], \[atlas, camera, drone, sensor\])

### md:append(\[atlas, camera, drone\], \[sensor\], ?Q4)

- md:append(\[atlas, camera, drone\], \[sensor\], \[atlas, camera, drone, sensor\])

### md:join(\[`all(['drone'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['drone'])`, `one('sensor')`\], \[drone, sensor\])

### md:join(\[`all(['atlas', 'drone'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'drone'])`, `one('sensor')`\], \[atlas, drone, sensor\])

### md:append(\[atlas, drone\], \[sensor\], ?R4)

- md:append(\[atlas, drone\], \[sensor\], \[atlas, drone, sensor\])

### md:join(\[`all(['atlas', 'battery', 'drone'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'drone'])`, `one('sensor')`\], \[atlas, battery, drone, sensor\])

### md:list(\[atlas, battery, drone\])

Yes.

### md:append(\[atlas, battery, drone\], \[sensor\], ?S4)

- md:append(\[atlas, battery, drone\], \[sensor\], \[atlas, battery, drone, sensor\])

### md:join(\[`all(['drone', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['drone', 'emergency radio'])`, `one('sensor')`\], \[drone, emergency radio, sensor\])

### md:append(\[drone, emergency radio\], \[sensor\], ?T4)

- md:append(\[drone, emergency radio\], \[sensor\], \[drone, emergency radio, sensor\])

### md:join(\[`all(['atlas', 'drone', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'drone', 'emergency radio'])`, `one('sensor')`\], \[atlas, drone, emergency radio, sensor\])

### md:list(\[atlas, drone, emergency radio\])

Yes.

### md:append(\[atlas, drone, emergency radio\], \[sensor\], ?U4)

- md:append(\[atlas, drone, emergency radio\], \[sensor\], \[atlas, drone, emergency radio, sensor\])

### md:join(\[`all(['emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['emergency radio'])`, `one('sensor')`\], \[emergency radio, sensor\])

### md:join(\[`all(['atlas', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'emergency radio'])`, `one('sensor')`\], \[atlas, emergency radio, sensor\])

### md:append(\[atlas, emergency radio\], \[sensor\], ?V4)

- md:append(\[atlas, emergency radio\], \[sensor\], \[atlas, emergency radio, sensor\])

### md:join(\[`all(['atlas', 'battery', 'emergency radio'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'emergency radio'])`, `one('sensor')`\], \[atlas, battery, emergency radio, sensor\])

### md:append(\[atlas, battery, emergency radio\], \[sensor\], ?W4)

- md:append(\[atlas, battery, emergency radio\], \[sensor\], \[atlas, battery, emergency radio, sensor\])

### md:join(\[`all(['emergency radio', 'field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['emergency radio', 'field laptop'])`, `one('sensor')`\], \[emergency radio, field laptop, sensor\])

### md:list(\[emergency radio, field laptop\])

Yes.

### md:append(\[emergency radio, field laptop\], \[sensor\], ?X4)

- md:append(\[emergency radio, field laptop\], \[sensor\], \[emergency radio, field laptop, sensor\])

### md:join(\[`all(['field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['field laptop'])`, `one('sensor')`\], \[field laptop, sensor\])

### md:join(\[`all(['atlas', 'field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'field laptop'])`, `one('sensor')`\], \[atlas, field laptop, sensor\])

### md:append(\[atlas, field laptop\], \[sensor\], ?Y4)

- md:append(\[atlas, field laptop\], \[sensor\], \[atlas, field laptop, sensor\])

### md:join(\[`all(['atlas', 'battery', 'field laptop'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'field laptop'])`, `one('sensor')`\], \[atlas, battery, field laptop, sensor\])

### md:list(\[atlas, battery, field laptop\])

Yes.

### md:append(\[atlas, battery, field laptop\], \[sensor\], ?Z4)

- md:append(\[atlas, battery, field laptop\], \[sensor\], \[atlas, battery, field laptop, sensor\])

### md:join(\[`all(['field laptop', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['field laptop', 'medkit'])`, `one('sensor')`\], \[field laptop, medkit, sensor\])

### md:list(\[field laptop, medkit\])

Yes.

### md:append(\[field laptop, medkit\], \[sensor\], ?A5)

- md:append(\[field laptop, medkit\], \[sensor\], \[field laptop, medkit, sensor\])

### md:join(\[`all(['atlas', 'field laptop', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'field laptop', 'medkit'])`, `one('sensor')`\], \[atlas, field laptop, medkit, sensor\])

### md:list(\[atlas, field laptop, medkit\])

Yes.

### md:append(\[atlas, field laptop, medkit\], \[sensor\], ?B5)

- md:append(\[atlas, field laptop, medkit\], \[sensor\], \[atlas, field laptop, medkit, sensor\])

### md:join(\[`all(['medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['medkit'])`, `one('sensor')`\], \[medkit, sensor\])

### md:list(\[medkit\])

Yes.

### md:join(\[`all(['atlas', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'medkit'])`, `one('sensor')`\], \[atlas, medkit, sensor\])

### md:list(\[atlas, medkit\])

Yes.

### md:append(\[atlas, medkit\], \[sensor\], ?C5)

- md:append(\[atlas, medkit\], \[sensor\], \[atlas, medkit, sensor\])

### md:join(\[`all(['atlas', 'battery', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'medkit'])`, `one('sensor')`\], \[atlas, battery, medkit, sensor\])

### md:list(\[atlas, battery, medkit\])

Yes.

### md:append(\[atlas, battery, medkit\], \[sensor\], ?D5)

- md:append(\[atlas, battery, medkit\], \[sensor\], \[atlas, battery, medkit, sensor\])

### md:join(\[`all(['atlas', 'battery', 'camera', 'medkit'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'camera', 'medkit'])`, `one('sensor')`\], \[atlas, battery, camera, medkit, sensor\])

### md:list(\[atlas, battery, camera, medkit\])

Yes.

### md:append(\[atlas, battery, camera, medkit\], \[sensor\], ?E5)

- md:append(\[atlas, battery, camera, medkit\], \[sensor\], \[atlas, battery, camera, medkit, sensor\])

### md:join(\[`all([])`, `one('sensor')`\], ?Q)

- md:join(\[`all([])`, `one('sensor')`\], \[sensor\])

### md:join(\[`all(['atlas'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas'])`, `one('sensor')`\], \[atlas, sensor\])

### md:append(\[atlas\], \[sensor\], ?F5)

- md:append(\[atlas\], \[sensor\], \[atlas, sensor\])

### md:join(\[`all(['atlas', 'battery'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'battery'])`, `one('sensor')`\], \[atlas, battery, sensor\])

### md:append(\[atlas, battery\], \[sensor\], ?G5)

- md:append(\[atlas, battery\], \[sensor\], \[atlas, battery, sensor\])

### md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('sensor')`\], ?Q)

- md:join(\[`all(['atlas', 'battery', 'camera'])`, `one('sensor')`\], \[atlas, battery, camera, sensor\])

### md:append(\[atlas, battery, camera\], \[sensor\], ?H5)

- md:append(\[atlas, battery, camera\], \[sensor\], \[atlas, battery, camera, sensor\])

### question 2(?I5)

- question 2(113)

### feasible\_packs(?J5)

- feasible\_packs(113)

### md:count(\[\["\[\]", 0, 0\], \[\[atlas\], 2, 6\], \[\[atlas, battery\], 6, 16\], \[\[atlas, battery, camera\], 9, 24\], \[\[atlas, battery, camera, drone\], 15, 37\], \[\[atlas, battery, camera, emergency radio\], 14, 35\], \[\[atlas, battery, camera, medkit\], 13, 33\], \[\[atlas, battery, camera, medkit, sensor\], 15, 40\], \[\[atlas, battery, camera, sensor\], 11, 31\], \[\[atlas, battery, drone\], 12, 29\], \[\[atlas, battery, drone, sensor\], 14, 36\], \[\[atlas, battery, emergency radio\], 11, 27\], \[\[atlas, battery, emergency radio, medkit\], 15, 36\], \[\[atlas, battery, emergency radio, sensor\], 13, 34\], \[\[atlas, battery, field laptop\], 13, 32\], \[\[atlas, battery, field laptop, sensor\], 15, 39\], \[\[atlas, battery, medkit\], 10, 25\], \[\[atlas, battery, medkit, sensor\], 12, 32\], \[\[atlas, battery, sensor\], 8, 23\], \[\[atlas, camera\], 5, 14\], \[\[atlas, camera, drone\], 11, 27\], \[\[atlas, camera, drone, medkit\], 15, 36\], \[\[atlas, camera, drone, sensor\], 13, 34\], \[\[atlas, camera, emergency radio\], 10, 25\], \[\[atlas, camera, emergency radio, medkit\], 14, 34\], \[\[atlas, camera, emergency radio, sensor\], 12, 32\], \[\[atlas, camera, field laptop\], 12, 30\], \[\[atlas, camera, field laptop, sensor\], 14, 37\], \[\[atlas, camera, medkit\], 9, 23\], \[\[atlas, camera, medkit, sensor\], 11, 30\], \[\[atlas, camera, sensor\], 7, 21\], \[\[atlas, drone\], 8, 19\], \[\[atlas, drone, emergency radio\], 13, 30\], \[\[atlas, drone, emergency radio, sensor\], 15, 37\], \[\[atlas, drone, field laptop\], 15, 35\], \[\[atlas, drone, medkit\], 12, 28\], \[\[atlas, drone, medkit, sensor\], 14, 35\], \[\[atlas, drone, sensor\], 10, 26\], \[\[atlas, emergency radio\], 7, 17\], \[\[atlas, emergency radio, field laptop\], 14, 33\], \[\[atlas, emergency radio, medkit\], 11, 26\], \[\[atlas, emergency radio, medkit, sensor\], 13, 33\], \[\[atlas, emergency radio, sensor\], 9, 24\], \[\[atlas, field laptop\], 9, 22\], \[\[atlas, field laptop, medkit\], 13, 31\], \[\[atlas, field laptop, medkit, sensor\], 15, 38\], \[\[atlas, field laptop, sensor\], 11, 29\], \[\[atlas, medkit\], 6, 15\], \[\[atlas, medkit, sensor\], 8, 22\], \[\[atlas, sensor\], 4, 13\], \[\[battery\], 4, 10\], \[\[battery, camera\], 7, 18\], \[\[battery, camera, drone\], 13, 31\], \[\[battery, camera, drone, sensor\], 15, 38\], \[\[battery, camera, emergency radio\], 12, 29\], \[\[battery, camera, emergency radio, sensor\], 14, 36\], \[\[battery, camera, field laptop\], 14, 34\], \[\[battery, camera, medkit\], 11, 27\], \[\[battery, camera, medkit, sensor\], 13, 34\], \[\[battery, camera, sensor\], 9, 25\], \[\[battery, drone\], 10, 23\], \[\[battery, drone, emergency radio\], 15, 34\], \[\[battery, drone, medkit\], 14, 32\], \[\[battery, drone, sensor\], 12, 30\], \[\[battery, emergency radio\], 9, 21\], \[\[battery, emergency radio, medkit\], 13, 30\], \[\[battery, emergency radio, medkit, sensor\], 15, 37\], \[\[battery, emergency radio, sensor\], 11, 28\], \[\[battery, field laptop\], 11, 26\], \[\[battery, field laptop, medkit\], 15, 35\], \[\[battery, field laptop, sensor\], 13, 33\], \[\[battery, medkit\], 8, 19\], \[\[battery, medkit, sensor\], 10, 26\], \[\[battery, sensor\], 6, 17\], \[\[camera\], 3, 8\], \[\[camera, drone\], 9, 21\], \[\[camera, drone, emergency radio\], 14, 32\], \[\[camera, drone, medkit\], 13, 30\], \[\[camera, drone, medkit, sensor\], 15, 37\], \[\[camera, drone, sensor\], 11, 28\], \[\[camera, emergency radio\], 8, 19\], \[\[camera, emergency radio, field laptop\], 15, 35\], \[\[camera, emergency radio, medkit\], 12, 28\], \[\[camera, emergency radio, medkit, sensor\], 14, 35\], \[\[camera, emergency radio, sensor\], 10, 26\], \[\[camera, field laptop\], 10, 24\], \[\[camera, field laptop, medkit\], 14, 33\], \[\[camera, field laptop, sensor\], 12, 31\], \[\[camera, medkit\], 7, 17\], \[\[camera, medkit, sensor\], 9, 24\], \[\[camera, sensor\], 5, 15\], \[\[drone\], 6, 13\], \[\[drone, emergency radio\], 11, 24\], \[\[drone, emergency radio, medkit\], 15, 33\], \[\[drone, emergency radio, sensor\], 13, 31\], \[\[drone, field laptop\], 13, 29\], \[\[drone, field laptop, sensor\], 15, 36\], \[\[drone, medkit\], 10, 22\], \[\[drone, medkit, sensor\], 12, 29\], \[\[drone, sensor\], 8, 20\], \[\[emergency radio\], 5, 11\], \[\[emergency radio, field laptop\], 12, 27\], \[\[emergency radio, field laptop, sensor\], 14, 34\], \[\[emergency radio, medkit\], 9, 20\], \[\[emergency radio, medkit, sensor\], 11, 27\], \[\[emergency radio, sensor\], 7, 18\], \[\[field laptop\], 7, 16\], \[\[field laptop, medkit\], 11, 25\], \[\[field laptop, medkit, sensor\], 13, 32\], \[\[field laptop, sensor\], 9, 23\], \[\[medkit\], 4, 9\], \[\[medkit, sensor\], 6, 16\], \[\[sensor\], 2, 7\]\], ?K5)

- md:count(\[\["\[\]", 0, 0\], \[\[atlas\], 2, 6\], \[\[atlas, battery\], 6, 16\], \[\[atlas, battery, camera\], 9, 24\], \[\[atlas, battery, camera, drone\], 15, 37\], \[\[atlas, battery, camera, emergency radio\], 14, 35\], \[\[atlas, battery, camera, medkit\], 13, 33\], \[\[atlas, battery, camera, medkit, sensor\], 15, 40\], \[\[atlas, battery, camera, sensor\], 11, 31\], \[\[atlas, battery, drone\], 12, 29\], \[\[atlas, battery, drone, sensor\], 14, 36\], \[\[atlas, battery, emergency radio\], 11, 27\], \[\[atlas, battery, emergency radio, medkit\], 15, 36\], \[\[atlas, battery, emergency radio, sensor\], 13, 34\], \[\[atlas, battery, field laptop\], 13, 32\], \[\[atlas, battery, field laptop, sensor\], 15, 39\], \[\[atlas, battery, medkit\], 10, 25\], \[\[atlas, battery, medkit, sensor\], 12, 32\], \[\[atlas, battery, sensor\], 8, 23\], \[\[atlas, camera\], 5, 14\], \[\[atlas, camera, drone\], 11, 27\], \[\[atlas, camera, drone, medkit\], 15, 36\], \[\[atlas, camera, drone, sensor\], 13, 34\], \[\[atlas, camera, emergency radio\], 10, 25\], \[\[atlas, camera, emergency radio, medkit\], 14, 34\], \[\[atlas, camera, emergency radio, sensor\], 12, 32\], \[\[atlas, camera, field laptop\], 12, 30\], \[\[atlas, camera, field laptop, sensor\], 14, 37\], \[\[atlas, camera, medkit\], 9, 23\], \[\[atlas, camera, medkit, sensor\], 11, 30\], \[\[atlas, camera, sensor\], 7, 21\], \[\[atlas, drone\], 8, 19\], \[\[atlas, drone, emergency radio\], 13, 30\], \[\[atlas, drone, emergency radio, sensor\], 15, 37\], \[\[atlas, drone, field laptop\], 15, 35\], \[\[atlas, drone, medkit\], 12, 28\], \[\[atlas, drone, medkit, sensor\], 14, 35\], \[\[atlas, drone, sensor\], 10, 26\], \[\[atlas, emergency radio\], 7, 17\], \[\[atlas, emergency radio, field laptop\], 14, 33\], \[\[atlas, emergency radio, medkit\], 11, 26\], \[\[atlas, emergency radio, medkit, sensor\], 13, 33\], \[\[atlas, emergency radio, sensor\], 9, 24\], \[\[atlas, field laptop\], 9, 22\], \[\[atlas, field laptop, medkit\], 13, 31\], \[\[atlas, field laptop, medkit, sensor\], 15, 38\], \[\[atlas, field laptop, sensor\], 11, 29\], \[\[atlas, medkit\], 6, 15\], \[\[atlas, medkit, sensor\], 8, 22\], \[\[atlas, sensor\], 4, 13\], \[\[battery\], 4, 10\], \[\[battery, camera\], 7, 18\], \[\[battery, camera, drone\], 13, 31\], \[\[battery, camera, drone, sensor\], 15, 38\], \[\[battery, camera, emergency radio\], 12, 29\], \[\[battery, camera, emergency radio, sensor\], 14, 36\], \[\[battery, camera, field laptop\], 14, 34\], \[\[battery, camera, medkit\], 11, 27\], \[\[battery, camera, medkit, sensor\], 13, 34\], \[\[battery, camera, sensor\], 9, 25\], \[\[battery, drone\], 10, 23\], \[\[battery, drone, emergency radio\], 15, 34\], \[\[battery, drone, medkit\], 14, 32\], \[\[battery, drone, sensor\], 12, 30\], \[\[battery, emergency radio\], 9, 21\], \[\[battery, emergency radio, medkit\], 13, 30\], \[\[battery, emergency radio, medkit, sensor\], 15, 37\], \[\[battery, emergency radio, sensor\], 11, 28\], \[\[battery, field laptop\], 11, 26\], \[\[battery, field laptop, medkit\], 15, 35\], \[\[battery, field laptop, sensor\], 13, 33\], \[\[battery, medkit\], 8, 19\], \[\[battery, medkit, sensor\], 10, 26\], \[\[battery, sensor\], 6, 17\], \[\[camera\], 3, 8\], \[\[camera, drone\], 9, 21\], \[\[camera, drone, emergency radio\], 14, 32\], \[\[camera, drone, medkit\], 13, 30\], \[\[camera, drone, medkit, sensor\], 15, 37\], \[\[camera, drone, sensor\], 11, 28\], \[\[camera, emergency radio\], 8, 19\], \[\[camera, emergency radio, field laptop\], 15, 35\], \[\[camera, emergency radio, medkit\], 12, 28\], \[\[camera, emergency radio, medkit, sensor\], 14, 35\], \[\[camera, emergency radio, sensor\], 10, 26\], \[\[camera, field laptop\], 10, 24\], \[\[camera, field laptop, medkit\], 14, 33\], \[\[camera, field laptop, sensor\], 12, 31\], \[\[camera, medkit\], 7, 17\], \[\[camera, medkit, sensor\], 9, 24\], \[\[camera, sensor\], 5, 15\], \[\[drone\], 6, 13\], \[\[drone, emergency radio\], 11, 24\], \[\[drone, emergency radio, medkit\], 15, 33\], \[\[drone, emergency radio, sensor\], 13, 31\], \[\[drone, field laptop\], 13, 29\], \[\[drone, field laptop, sensor\], 15, 36\], \[\[drone, medkit\], 10, 22\], \[\[drone, medkit, sensor\], 12, 29\], \[\[drone, sensor\], 8, 20\], \[\[emergency radio\], 5, 11\], \[\[emergency radio, field laptop\], 12, 27\], \[\[emergency radio, field laptop, sensor\], 14, 34\], \[\[emergency radio, medkit\], 9, 20\], \[\[emergency radio, medkit, sensor\], 11, 27\], \[\[emergency radio, sensor\], 7, 18\], \[\[field laptop\], 7, 16\], \[\[field laptop, medkit\], 11, 25\], \[\[field laptop, medkit, sensor\], 13, 32\], \[\[field laptop, sensor\], 9, 23\], \[\[medkit\], 4, 9\], \[\[medkit, sensor\], 6, 16\], \[\[sensor\], 2, 7\]\], 113)

### check 1 holds(?L5, ?M5, ?N5)

- check 1 holds(\[atlas, battery, camera, medkit, sensor\], 15, 40)

### room(?O5)

No answers.

### md:count("\[\]", ?P5)

- md:count("\[\]", 0)

### md:in(atlas, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:list(\[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(atlas, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(atlas, \[battery, camera, medkit, sensor\])

No.

### md:member(atlas, \[camera, medkit, sensor\])

No.

### md:member(atlas, \[medkit, sensor\])

No.

### md:member(atlas, \[sensor\])

No.

### md:member(atlas, "\[\]")

No.

### md:in(battery, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(battery, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(battery, \[battery, camera, medkit, sensor\])

Yes.

### md:member(battery, \[camera, medkit, sensor\])

No.

### md:member(battery, \[medkit, sensor\])

No.

### md:member(battery, \[sensor\])

No.

### md:member(battery, "\[\]")

No.

### md:in(camera, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(camera, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(camera, \[battery, camera, medkit, sensor\])

Yes.

### md:member(camera, \[camera, medkit, sensor\])

Yes.

### md:member(camera, \[medkit, sensor\])

No.

### md:member(camera, \[sensor\])

No.

### md:member(camera, "\[\]")

No.

### md:in(drone, \[atlas, battery, camera, medkit, sensor\])

No.

### md:member(drone, \[atlas, battery, camera, medkit, sensor\])

No.

### md:member(drone, \[battery, camera, medkit, sensor\])

No.

### md:member(drone, \[camera, medkit, sensor\])

No.

### md:member(drone, \[medkit, sensor\])

No.

### md:member(drone, \[sensor\])

No.

### md:member(drone, "\[\]")

No.

### md:in(emergency radio, \[atlas, battery, camera, medkit, sensor\])

No.

### md:member(emergency radio, \[atlas, battery, camera, medkit, sensor\])

No.

### md:member(emergency radio, \[battery, camera, medkit, sensor\])

No.

### md:member(emergency radio, \[camera, medkit, sensor\])

No.

### md:member(emergency radio, \[medkit, sensor\])

No.

### md:member(emergency radio, \[sensor\])

No.

### md:member(emergency radio, "\[\]")

No.

### md:in(field laptop, \[atlas, battery, camera, medkit, sensor\])

No.

### md:member(field laptop, \[atlas, battery, camera, medkit, sensor\])

No.

### md:member(field laptop, \[battery, camera, medkit, sensor\])

No.

### md:member(field laptop, \[camera, medkit, sensor\])

No.

### md:member(field laptop, \[medkit, sensor\])

No.

### md:member(field laptop, \[sensor\])

No.

### md:member(field laptop, "\[\]")

No.

### md:in(medkit, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(medkit, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(medkit, \[battery, camera, medkit, sensor\])

Yes.

### md:member(medkit, \[camera, medkit, sensor\])

Yes.

### md:member(medkit, \[medkit, sensor\])

Yes.

### md:member(medkit, \[sensor\])

No.

### md:member(medkit, "\[\]")

No.

### md:in(sensor, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(sensor, \[atlas, battery, camera, medkit, sensor\])

Yes.

### md:member(sensor, \[battery, camera, medkit, sensor\])

Yes.

### md:member(sensor, \[camera, medkit, sensor\])

Yes.

### md:member(sensor, \[medkit, sensor\])

Yes.

### md:member(sensor, \[sensor\])

Yes.

### md:member(sensor, "\[\]")

No.

### check 1 fails(?Q5, ?R5, ?S5)

No answers.

### check 1 holds(\[atlas, battery, camera, medkit, sensor\], 15, 40)

Yes.

### best(\[atlas, battery, camera, medkit, sensor\], 15, 40)

Yes.

### feasible\_packs(113)

Yes.

### feasible(\[drone, emergency radio, field laptop\], 18, 40)

No.
