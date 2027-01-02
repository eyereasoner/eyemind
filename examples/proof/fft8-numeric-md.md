# Proof in Logic Markdown

## Answers

### spectrum(?wave, ?k, ?real, ?imaginary)

- spectrum(ramp, 2, -4, 4)
- spectrum(alternating, 2, 0, 0)
- spectrum(ramp, 6, -4, -4)
- spectrum(alternating, 6, 0, 0)
- spectrum(ramp, 4, -4, 0)
- spectrum(alternating, 4, 8, 0)
- spectrum(ramp, 5, -4, -1.65685425)
- spectrum(alternating, 5, 0, 0)
- spectrum(ramp, 0, 28, 0)
- spectrum(alternating, 0, 0, 0)
- spectrum(ramp, 1, -4, 9.65685425)
- spectrum(alternating, 1, 0, 0)
- spectrum(ramp, 3, -4, 1.65685425)
- spectrum(alternating, 3, 0, 0)
- spectrum(ramp, 7, -4, -9.65685425)
- spectrum(alternating, 7, 0, 0)

## Check results

### spectrum(?wave, ?k, ?real, ?imaginary)

- [x] spectrum(ramp, 2, -4, 4)
- [x] spectrum(alternating, 2, 0, 0)
- [x] spectrum(ramp, 6, -4, -4)
- [x] spectrum(alternating, 6, 0, 0)
- [x] spectrum(ramp, 4, -4, 0)
- [x] spectrum(alternating, 4, 8, 0)
- [x] spectrum(ramp, 5, -4, -1.65685425)
- [x] spectrum(alternating, 5, 0, 0)
- [x] spectrum(ramp, 0, 28, 0)
- [x] spectrum(alternating, 0, 0, 0)
- [x] spectrum(ramp, 1, -4, 9.65685425)
- [x] spectrum(alternating, 1, 0, 0)
- [x] spectrum(ramp, 3, -4, 1.65685425)
- [x] spectrum(alternating, 3, 0, 0)
- [x] spectrum(ramp, 7, -4, -9.65685425)
- [x] spectrum(alternating, 7, 0, 0)

## Steps

### question 1(ramp, 2, -4, 4)

Clause 22, line 77:

?wave = ramp, ?k = 2, ?real = -4, ?imaginary = 4

- spectrum(ramp, 2, -4, 4)

### spectrum(ramp, 2, -4, 4)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 2, ?a = -4.0e0, ?b = 4.0e0, ?real = -4, ?imaginary = 4

- rounds(3)
- bins(ramp, 3, 0, 2, -4.0e0, 4.0e0)
- ?a must be a number
- -4 = round(100000000 \* -4.0e0) / 100000000
- ?b must be a number
- 4 = round(100000000 \* 4.0e0) / 100000000

### bins(ramp, 3, 0, 2, -4.0e0, 4.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 2, ?place = 0, ?k = 2, ?a = -4.0e0, ?b = 0.0e0, ?other = 1, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?angle = 1.5707963267948966e0, ?real = -4.0e0, ?imaginary = 4.0e0

- bins(ramp, 2, 0, 2, -4.0e0, 0.0e0)
- bins(ramp, 2, 1, 2, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 1.5707963267948966e0 = pi \* 2 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = -4.0e0 + -4.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 4.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) - -4.0e0 \* sin(1.5707963267948966e0)

### bins(ramp, 2, 0, 2, -4.0e0, 0.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 1, ?place = 0, ?k = 0, ?a = 4.0e0, ?b = 0.0e0, ?other = 2, ?c = 8.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 2, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(ramp, 1, 0, 0, 4.0e0, 0.0e0)
- bins(ramp, 1, 2, 0, 8.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 2 = 0 + 2 ^ 1
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = 4.0e0 - 8.0e0 \* cos(0.0e0) - 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.0e0) + 8.0e0 \* sin(0.0e0)

### bins(ramp, 1, 0, 0, 4.0e0, 0.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 0, ?place = 0, ?k = 0, ?a = 0, ?b = 0, ?other = 4, ?c = 4, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = 4.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 0, 0, 0, 0)
- bins(ramp, 0, 4, 0, 4, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 4 = 0 + 2 ^ (2 - 0)
- 0 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 4.0e0 = 0 + 4 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - 4 \* sin(0.0e0)

### bins(ramp, 0, 0, 0, 0, 0)

Clause 18, line 35:

?wave = ramp, ?place = 0, ?value = 0

- sample(ramp, 0, 0)

### bins(ramp, 0, 4, 0, 4, 0)

Clause 18, line 35:

?wave = ramp, ?place = 4, ?value = 4

- sample(ramp, 4, 4)

### bins(ramp, 1, 2, 0, 8.0e0, 0.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 0, ?place = 2, ?k = 0, ?a = 2, ?b = 0, ?other = 6, ?c = 6, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = 8.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 2, 0, 2, 0)
- bins(ramp, 0, 6, 0, 6, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 6 = 2 + 2 ^ (2 - 0)
- 2 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 8.0e0 = 2 + 6 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - 6 \* sin(0.0e0)

### bins(ramp, 0, 2, 0, 2, 0)

Clause 18, line 35:

?wave = ramp, ?place = 2, ?value = 2

- sample(ramp, 2, 2)

### bins(ramp, 0, 6, 0, 6, 0)

Clause 18, line 35:

?wave = ramp, ?place = 6, ?value = 6

- sample(ramp, 6, 6)

### bins(ramp, 2, 1, 2, -4.0e0, 0.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 1, ?place = 1, ?k = 0, ?a = 6.0e0, ?b = 0.0e0, ?other = 3, ?c = 10.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 2, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(ramp, 1, 1, 0, 6.0e0, 0.0e0)
- bins(ramp, 1, 3, 0, 10.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 2 = 0 + 2 ^ 1
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = 6.0e0 - 10.0e0 \* cos(0.0e0) - 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.0e0) + 10.0e0 \* sin(0.0e0)

### bins(ramp, 1, 1, 0, 6.0e0, 0.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 0, ?place = 1, ?k = 0, ?a = 1, ?b = 0, ?other = 5, ?c = 5, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = 6.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 1, 0, 1, 0)
- bins(ramp, 0, 5, 0, 5, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 5 = 1 + 2 ^ (2 - 0)
- 1 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 6.0e0 = 1 + 5 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - 5 \* sin(0.0e0)

### bins(ramp, 0, 1, 0, 1, 0)

Clause 18, line 35:

?wave = ramp, ?place = 1, ?value = 1

- sample(ramp, 1, 1)

### bins(ramp, 0, 5, 0, 5, 0)

Clause 18, line 35:

?wave = ramp, ?place = 5, ?value = 5

- sample(ramp, 5, 5)

### bins(ramp, 1, 3, 0, 10.0e0, 0.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 0, ?place = 3, ?k = 0, ?a = 3, ?b = 0, ?other = 7, ?c = 7, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = 10.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 3, 0, 3, 0)
- bins(ramp, 0, 7, 0, 7, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 7 = 3 + 2 ^ (2 - 0)
- 3 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 10.0e0 = 3 + 7 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - 7 \* sin(0.0e0)

### bins(ramp, 0, 3, 0, 3, 0)

Clause 18, line 35:

?wave = ramp, ?place = 3, ?value = 3

- sample(ramp, 3, 3)

### bins(ramp, 0, 7, 0, 7, 0)

Clause 18, line 35:

?wave = ramp, ?place = 7, ?value = 7

- sample(ramp, 7, 7)

### question 1(alternating, 2, 0, 0)

Clause 22, line 77:

?wave = alternating, ?k = 2, ?real = 0, ?imaginary = 0

- spectrum(alternating, 2, 0, 0)

### spectrum(alternating, 2, 0, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 2, ?a = 0.0e0, ?b = 0.0e0, ?real = 0, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 2, 0.0e0, 0.0e0)
- ?a must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 2, 0.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 2, ?place = 0, ?k = 2, ?a = 0.0e0, ?b = 0.0e0, ?other = 1, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?angle = 1.5707963267948966e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 2, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 2, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 1.5707963267948966e0 = pi \* 2 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)

### bins(alternating, 2, 0, 2, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 1, ?place = 0, ?k = 0, ?a = 2.0e0, ?b = 0.0e0, ?other = 2, ?c = 2.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 2, ?angle = 0.0e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 0, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 2, 0, 2.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 2 = 0 + 2 ^ 1
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 2.0e0 - 2.0e0 \* cos(0.0e0) - 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.0e0) + 2.0e0 \* sin(0.0e0)

### bins(alternating, 1, 0, 0, 2.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 0, ?place = 0, ?k = 0, ?a = 1, ?b = 0, ?other = 4, ?c = 1, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = 2.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 0, 0, 1, 0)
- bins(alternating, 0, 4, 0, 1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 4 = 0 + 2 ^ (2 - 0)
- 0 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 2.0e0 = 1 + 1 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - 1 \* sin(0.0e0)

### bins(alternating, 0, 0, 0, 1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 0, ?value = 1

- sample(alternating, 0, 1)

### bins(alternating, 0, 4, 0, 1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 4, ?value = 1

- sample(alternating, 4, 1)

### bins(alternating, 1, 2, 0, 2.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 0, ?place = 2, ?k = 0, ?a = 1, ?b = 0, ?other = 6, ?c = 1, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = 2.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 2, 0, 1, 0)
- bins(alternating, 0, 6, 0, 1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 6 = 2 + 2 ^ (2 - 0)
- 2 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 2.0e0 = 1 + 1 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - 1 \* sin(0.0e0)

### bins(alternating, 0, 2, 0, 1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 2, ?value = 1

- sample(alternating, 2, 1)

### bins(alternating, 0, 6, 0, 1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 6, ?value = 1

- sample(alternating, 6, 1)

### bins(alternating, 2, 1, 2, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 1, ?place = 1, ?k = 0, ?a = -2.0e0, ?b = 0.0e0, ?other = 3, ?c = -2.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 2, ?angle = 0.0e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 1, 0, -2.0e0, 0.0e0)
- bins(alternating, 1, 3, 0, -2.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 2 = 0 + 2 ^ 1
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = -2.0e0 - -2.0e0 \* cos(0.0e0) - 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.0e0) + -2.0e0 \* sin(0.0e0)

### bins(alternating, 1, 1, 0, -2.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 0, ?place = 1, ?k = 0, ?a = -1, ?b = 0, ?other = 5, ?c = -1, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = -2.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 1, 0, -1, 0)
- bins(alternating, 0, 5, 0, -1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 5 = 1 + 2 ^ (2 - 0)
- 1 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -2.0e0 = -1 + -1 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - -1 \* sin(0.0e0)

### bins(alternating, 0, 1, 0, -1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 1, ?value = -1

- sample(alternating, 1, -1)

### bins(alternating, 0, 5, 0, -1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 5, ?value = -1

- sample(alternating, 5, -1)

### bins(alternating, 1, 3, 0, -2.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 0, ?place = 3, ?k = 0, ?a = -1, ?b = 0, ?other = 7, ?c = -1, ?d = 0, ?most = 3, ?next = 1, ?angle = 0.0e0, ?real = -2.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 3, 0, -1, 0)
- bins(alternating, 0, 7, 0, -1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 7 = 3 + 2 ^ (2 - 0)
- 3 \< 2 ^ (2 - 0)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -2.0e0 = -1 + -1 \* cos(0.0e0) + 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 + 0 \* cos(0.0e0) - -1 \* sin(0.0e0)

### bins(alternating, 0, 3, 0, -1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 3, ?value = -1

- sample(alternating, 3, -1)

### bins(alternating, 0, 7, 0, -1, 0)

Clause 18, line 35:

?wave = alternating, ?place = 7, ?value = -1

- sample(alternating, 7, -1)

### question 1(ramp, 6, -4, -4)

Clause 22, line 77:

?wave = ramp, ?k = 6, ?real = -4, ?imaginary = -4

- spectrum(ramp, 6, -4, -4)

### spectrum(ramp, 6, -4, -4)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 6, ?a = -3.9999999999999996e0, ?b = -4.0e0, ?real = -4, ?imaginary = -4

- rounds(3)
- bins(ramp, 3, 0, 6, -3.9999999999999996e0, -4.0e0)
- ?a must be a number
- -4 = round(100000000 \* -3.9999999999999996e0) / 100000000
- ?b must be a number
- -4 = round(100000000 \* -4.0e0) / 100000000

### bins(ramp, 3, 0, 6, -3.9999999999999996e0, -4.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 2, ?place = 0, ?k = 2, ?a = -4.0e0, ?b = 0.0e0, ?other = 1, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?bin = 6, ?angle = 1.5707963267948966e0, ?real = -3.9999999999999996e0, ?imaginary = -4.0e0

- bins(ramp, 2, 0, 2, -4.0e0, 0.0e0)
- bins(ramp, 2, 1, 2, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 6 = 2 + 2 ^ 2
- 1.5707963267948966e0 = pi \* 2 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -3.9999999999999996e0 = -4.0e0 - -4.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- -4.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) + -4.0e0 \* sin(1.5707963267948966e0)

### question 1(alternating, 6, 0, 0)

Clause 22, line 77:

?wave = alternating, ?k = 6, ?real = 0, ?imaginary = 0

- spectrum(alternating, 6, 0, 0)

### spectrum(alternating, 6, 0, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 6, ?a = 0.0e0, ?b = 0.0e0, ?real = 0, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 6, 0.0e0, 0.0e0)
- ?a must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 6, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 2, ?place = 0, ?k = 2, ?a = 0.0e0, ?b = 0.0e0, ?other = 1, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?bin = 6, ?angle = 1.5707963267948966e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 2, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 2, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 6 = 2 + 2 ^ 2
- 1.5707963267948966e0 = pi \* 2 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)

### question 1(ramp, 4, -4, 0)

Clause 22, line 77:

?wave = ramp, ?k = 4, ?real = -4, ?imaginary = 0

- spectrum(ramp, 4, -4, 0)

### spectrum(ramp, 4, -4, 0)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 4, ?a = -4.0e0, ?b = 0.0e0, ?real = -4, ?imaginary = 0

- rounds(3)
- bins(ramp, 3, 0, 4, -4.0e0, 0.0e0)
- ?a must be a number
- -4 = round(100000000 \* -4.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(ramp, 3, 0, 4, -4.0e0, 0.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 2, ?place = 0, ?k = 0, ?a = 12.0e0, ?b = 0.0e0, ?other = 1, ?c = 16.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?bin = 4, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(ramp, 2, 0, 0, 12.0e0, 0.0e0)
- bins(ramp, 2, 1, 0, 16.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 4 = 0 + 2 ^ 2
- 0.0e0 = pi \* 0 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = 12.0e0 - 16.0e0 \* cos(0.0e0) - 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.0e0) + 16.0e0 \* sin(0.0e0)

### bins(ramp, 2, 0, 0, 12.0e0, 0.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 1, ?place = 0, ?k = 0, ?a = 4.0e0, ?b = 0.0e0, ?other = 2, ?c = 8.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 0.0e0, ?real = 12.0e0, ?imaginary = 0.0e0

- bins(ramp, 1, 0, 0, 4.0e0, 0.0e0)
- bins(ramp, 1, 2, 0, 8.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 12.0e0 = 4.0e0 + 8.0e0 \* cos(0.0e0) + 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.0e0) - 8.0e0 \* sin(0.0e0)

### bins(ramp, 2, 1, 0, 16.0e0, 0.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 1, ?place = 1, ?k = 0, ?a = 6.0e0, ?b = 0.0e0, ?other = 3, ?c = 10.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 0.0e0, ?real = 16.0e0, ?imaginary = 0.0e0

- bins(ramp, 1, 1, 0, 6.0e0, 0.0e0)
- bins(ramp, 1, 3, 0, 10.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 16.0e0 = 6.0e0 + 10.0e0 \* cos(0.0e0) + 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.0e0) - 10.0e0 \* sin(0.0e0)

### question 1(alternating, 4, 8, 0)

Clause 22, line 77:

?wave = alternating, ?k = 4, ?real = 8, ?imaginary = 0

- spectrum(alternating, 4, 8, 0)

### spectrum(alternating, 4, 8, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 4, ?a = 8.0e0, ?b = 0.0e0, ?real = 8, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 4, 8.0e0, 0.0e0)
- ?a must be a number
- 8 = round(100000000 \* 8.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 4, 8.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 2, ?place = 0, ?k = 0, ?a = 4.0e0, ?b = 0.0e0, ?other = 1, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?bin = 4, ?angle = 0.0e0, ?real = 8.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 0, 4.0e0, 0.0e0)
- bins(alternating, 2, 1, 0, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 4 = 0 + 2 ^ 2
- 0.0e0 = pi \* 0 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 8.0e0 = 4.0e0 - -4.0e0 \* cos(0.0e0) - 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.0e0) + -4.0e0 \* sin(0.0e0)

### bins(alternating, 2, 0, 0, 4.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 1, ?place = 0, ?k = 0, ?a = 2.0e0, ?b = 0.0e0, ?other = 2, ?c = 2.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 0.0e0, ?real = 4.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 0, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 2, 0, 2.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 4.0e0 = 2.0e0 + 2.0e0 \* cos(0.0e0) + 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.0e0) - 2.0e0 \* sin(0.0e0)

### bins(alternating, 2, 1, 0, -4.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 1, ?place = 1, ?k = 0, ?a = -2.0e0, ?b = 0.0e0, ?other = 3, ?c = -2.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 1, 0, -2.0e0, 0.0e0)
- bins(alternating, 1, 3, 0, -2.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = -2.0e0 + -2.0e0 \* cos(0.0e0) + 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.0e0) - -2.0e0 \* sin(0.0e0)

### question 1(ramp, 5, -4, -1.65685425)

Clause 22, line 77:

?wave = ramp, ?k = 5, ?real = -4, ?imaginary = -1.65685425

- spectrum(ramp, 5, -4, -1.65685425)

### spectrum(ramp, 5, -4, -1.65685425)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 5, ?a = -3.9999999999999996e0, ?b = -1.6568542494923801e0, ?real = -4, ?imaginary = -1.65685425

- rounds(3)
- bins(ramp, 3, 0, 5, -3.9999999999999996e0, -1.6568542494923801e0)
- ?a must be a number
- -4 = round(100000000 \* -3.9999999999999996e0) / 100000000
- ?b must be a number
- -1.65685425 = round(100000000 \* -1.6568542494923801e0) / 100000000

### bins(ramp, 3, 0, 5, -3.9999999999999996e0, -1.6568542494923801e0)

Clause 20, line 54:

?wave = ramp, ?n = 2, ?place = 0, ?k = 1, ?a = -4.0e0, ?b = 4.0e0, ?other = 1, ?c = -4.0e0, ?d = 4.0e0, ?most = 3, ?next = 3, ?bin = 5, ?angle = 0.7853981633974483e0, ?real = -3.9999999999999996e0, ?imaginary = -1.6568542494923801e0

- bins(ramp, 2, 0, 1, -4.0e0, 4.0e0)
- bins(ramp, 2, 1, 1, -4.0e0, 4.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 5 = 1 + 2 ^ 2
- 0.7853981633974483e0 = pi \* 1 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -3.9999999999999996e0 = -4.0e0 - -4.0e0 \* cos(0.7853981633974483e0) - 4.0e0 \* sin(0.7853981633974483e0)
- ?b must be a number
- -1.6568542494923801e0 = 4.0e0 - 4.0e0 \* cos(0.7853981633974483e0) + -4.0e0 \* sin(0.7853981633974483e0)

### bins(ramp, 2, 0, 1, -4.0e0, 4.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 1, ?place = 0, ?k = 1, ?a = -4.0e0, ?b = 0.0e0, ?other = 2, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 1.5707963267948966e0, ?real = -4.0e0, ?imaginary = 4.0e0

- bins(ramp, 1, 0, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 2, 1, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = -4.0e0 + -4.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 4.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) - -4.0e0 \* sin(1.5707963267948966e0)

### bins(ramp, 1, 0, 1, -4.0e0, 0.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 0, ?place = 0, ?k = 0, ?a = 0, ?b = 0, ?other = 4, ?c = 4, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 0, 0, 0, 0)
- bins(ramp, 0, 4, 0, 4, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 4 = 0 + 2 ^ (2 - 0)
- 0 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = 0 - 4 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + 4 \* sin(0.0e0)

### bins(ramp, 1, 2, 1, -4.0e0, 0.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 0, ?place = 2, ?k = 0, ?a = 2, ?b = 0, ?other = 6, ?c = 6, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 2, 0, 2, 0)
- bins(ramp, 0, 6, 0, 6, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 6 = 2 + 2 ^ (2 - 0)
- 2 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = 2 - 6 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + 6 \* sin(0.0e0)

### bins(ramp, 2, 1, 1, -4.0e0, 4.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 1, ?place = 1, ?k = 1, ?a = -4.0e0, ?b = 0.0e0, ?other = 3, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 1.5707963267948966e0, ?real = -4.0e0, ?imaginary = 4.0e0

- bins(ramp, 1, 1, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 3, 1, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = -4.0e0 + -4.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 4.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) - -4.0e0 \* sin(1.5707963267948966e0)

### bins(ramp, 1, 1, 1, -4.0e0, 0.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 0, ?place = 1, ?k = 0, ?a = 1, ?b = 0, ?other = 5, ?c = 5, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 1, 0, 1, 0)
- bins(ramp, 0, 5, 0, 5, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 5 = 1 + 2 ^ (2 - 0)
- 1 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = 1 - 5 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + 5 \* sin(0.0e0)

### bins(ramp, 1, 3, 1, -4.0e0, 0.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 0, ?place = 3, ?k = 0, ?a = 3, ?b = 0, ?other = 7, ?c = 7, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = -4.0e0, ?imaginary = 0.0e0

- bins(ramp, 0, 3, 0, 3, 0)
- bins(ramp, 0, 7, 0, 7, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 7 = 3 + 2 ^ (2 - 0)
- 3 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = 3 - 7 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + 7 \* sin(0.0e0)

### question 1(alternating, 5, 0, 0)

Clause 22, line 77:

?wave = alternating, ?k = 5, ?real = 0, ?imaginary = 0

- spectrum(alternating, 5, 0, 0)

### spectrum(alternating, 5, 0, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 5, ?a = 0.0e0, ?b = 0.0e0, ?real = 0, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 5, 0.0e0, 0.0e0)
- ?a must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 5, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 2, ?place = 0, ?k = 1, ?a = 0.0e0, ?b = 0.0e0, ?other = 1, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?bin = 5, ?angle = 0.7853981633974483e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 1, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 5 = 1 + 2 ^ 2
- 0.7853981633974483e0 = pi \* 1 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.7853981633974483e0) - 0.0e0 \* sin(0.7853981633974483e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(0.7853981633974483e0) + 0.0e0 \* sin(0.7853981633974483e0)

### bins(alternating, 2, 0, 1, 0.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 1, ?place = 0, ?k = 1, ?a = 0.0e0, ?b = 0.0e0, ?other = 2, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 1.5707963267948966e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 2, 1, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)

### bins(alternating, 1, 0, 1, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 0, ?place = 0, ?k = 0, ?a = 1, ?b = 0, ?other = 4, ?c = 1, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 0, 0, 1, 0)
- bins(alternating, 0, 4, 0, 1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 4 = 0 + 2 ^ (2 - 0)
- 0 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 1 - 1 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + 1 \* sin(0.0e0)

### bins(alternating, 1, 2, 1, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 0, ?place = 2, ?k = 0, ?a = 1, ?b = 0, ?other = 6, ?c = 1, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 2, 0, 1, 0)
- bins(alternating, 0, 6, 0, 1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 6 = 2 + 2 ^ (2 - 0)
- 2 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 1 - 1 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + 1 \* sin(0.0e0)

### bins(alternating, 2, 1, 1, 0.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 1, ?place = 1, ?k = 1, ?a = 0.0e0, ?b = 0.0e0, ?other = 3, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?angle = 1.5707963267948966e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 1, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 3, 1, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)

### bins(alternating, 1, 1, 1, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 0, ?place = 1, ?k = 0, ?a = -1, ?b = 0, ?other = 5, ?c = -1, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 1, 0, -1, 0)
- bins(alternating, 0, 5, 0, -1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 5 = 1 + 2 ^ (2 - 0)
- 1 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = -1 - -1 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + -1 \* sin(0.0e0)

### bins(alternating, 1, 3, 1, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 0, ?place = 3, ?k = 0, ?a = -1, ?b = 0, ?other = 7, ?c = -1, ?d = 0, ?most = 3, ?next = 1, ?bin = 1, ?angle = 0.0e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 0, 3, 0, -1, 0)
- bins(alternating, 0, 7, 0, -1, 0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 3
- ?other must be a number
- ?place must be a number
- 7 = 3 + 2 ^ (2 - 0)
- 3 \< 2 ^ (2 - 0)
- ?k must be a number
- 1 = 0 + 2 ^ 0
- 0.0e0 = pi \* 0 / 2 ^ 0
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = -1 - -1 \* cos(0.0e0) - 0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0 - 0 \* cos(0.0e0) + -1 \* sin(0.0e0)

### question 1(ramp, 0, 28, 0)

Clause 22, line 77:

?wave = ramp, ?k = 0, ?real = 28, ?imaginary = 0

- spectrum(ramp, 0, 28, 0)

### spectrum(ramp, 0, 28, 0)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 0, ?a = 28.0e0, ?b = 0.0e0, ?real = 28, ?imaginary = 0

- rounds(3)
- bins(ramp, 3, 0, 0, 28.0e0, 0.0e0)
- ?a must be a number
- 28 = round(100000000 \* 28.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(ramp, 3, 0, 0, 28.0e0, 0.0e0)

Clause 19, line 41:

?wave = ramp, ?n = 2, ?place = 0, ?k = 0, ?a = 12.0e0, ?b = 0.0e0, ?other = 1, ?c = 16.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?angle = 0.0e0, ?real = 28.0e0, ?imaginary = 0.0e0

- bins(ramp, 2, 0, 0, 12.0e0, 0.0e0)
- bins(ramp, 2, 1, 0, 16.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 28.0e0 = 12.0e0 + 16.0e0 \* cos(0.0e0) + 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.0e0) - 16.0e0 \* sin(0.0e0)

### question 1(alternating, 0, 0, 0)

Clause 22, line 77:

?wave = alternating, ?k = 0, ?real = 0, ?imaginary = 0

- spectrum(alternating, 0, 0, 0)

### spectrum(alternating, 0, 0, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 0, ?a = 0.0e0, ?b = 0.0e0, ?real = 0, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 0, 0.0e0, 0.0e0)
- ?a must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 0, 0.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 2, ?place = 0, ?k = 0, ?a = 4.0e0, ?b = 0.0e0, ?other = 1, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?angle = 0.0e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 0, 4.0e0, 0.0e0)
- bins(alternating, 2, 1, 0, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 0.0e0 = pi \* 0 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 4.0e0 + -4.0e0 \* cos(0.0e0) + 0.0e0 \* sin(0.0e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.0e0) - -4.0e0 \* sin(0.0e0)

### question 1(ramp, 1, -4, 9.65685425)

Clause 22, line 77:

?wave = ramp, ?k = 1, ?real = -4, ?imaginary = 9.65685425

- spectrum(ramp, 1, -4, 9.65685425)

### spectrum(ramp, 1, -4, 9.65685425)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 1, ?a = -4.0e0, ?b = 9.65685424949238e0, ?real = -4, ?imaginary = 9.65685425

- rounds(3)
- bins(ramp, 3, 0, 1, -4.0e0, 9.65685424949238e0)
- ?a must be a number
- -4 = round(100000000 \* -4.0e0) / 100000000
- ?b must be a number
- 9.65685425 = round(100000000 \* 9.65685424949238e0) / 100000000

### bins(ramp, 3, 0, 1, -4.0e0, 9.65685424949238e0)

Clause 19, line 41:

?wave = ramp, ?n = 2, ?place = 0, ?k = 1, ?a = -4.0e0, ?b = 4.0e0, ?other = 1, ?c = -4.0e0, ?d = 4.0e0, ?most = 3, ?next = 3, ?angle = 0.7853981633974483e0, ?real = -4.0e0, ?imaginary = 9.65685424949238e0

- bins(ramp, 2, 0, 1, -4.0e0, 4.0e0)
- bins(ramp, 2, 1, 1, -4.0e0, 4.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 0.7853981633974483e0 = pi \* 1 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = -4.0e0 + -4.0e0 \* cos(0.7853981633974483e0) + 4.0e0 \* sin(0.7853981633974483e0)
- ?b must be a number
- 9.65685424949238e0 = 4.0e0 + 4.0e0 \* cos(0.7853981633974483e0) - -4.0e0 \* sin(0.7853981633974483e0)

### question 1(alternating, 1, 0, 0)

Clause 22, line 77:

?wave = alternating, ?k = 1, ?real = 0, ?imaginary = 0

- spectrum(alternating, 1, 0, 0)

### spectrum(alternating, 1, 0, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 1, ?a = 0.0e0, ?b = 0.0e0, ?real = 0, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 1, 0.0e0, 0.0e0)
- ?a must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 1, 0.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 2, ?place = 0, ?k = 1, ?a = 0.0e0, ?b = 0.0e0, ?other = 1, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?angle = 0.7853981633974483e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 1, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 0.7853981633974483e0 = pi \* 1 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.7853981633974483e0) + 0.0e0 \* sin(0.7853981633974483e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(0.7853981633974483e0) - 0.0e0 \* sin(0.7853981633974483e0)

### question 1(ramp, 3, -4, 1.65685425)

Clause 22, line 77:

?wave = ramp, ?k = 3, ?real = -4, ?imaginary = 1.65685425

- spectrum(ramp, 3, -4, 1.65685425)

### spectrum(ramp, 3, -4, 1.65685425)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 3, ?a = -4.0e0, ?b = 1.6568542494923797e0, ?real = -4, ?imaginary = 1.65685425

- rounds(3)
- bins(ramp, 3, 0, 3, -4.0e0, 1.6568542494923797e0)
- ?a must be a number
- -4 = round(100000000 \* -4.0e0) / 100000000
- ?b must be a number
- 1.65685425 = round(100000000 \* 1.6568542494923797e0) / 100000000

### bins(ramp, 3, 0, 3, -4.0e0, 1.6568542494923797e0)

Clause 19, line 41:

?wave = ramp, ?n = 2, ?place = 0, ?k = 3, ?a = -3.9999999999999996e0, ?b = -4.0e0, ?other = 1, ?c = -3.9999999999999996e0, ?d = -4.0e0, ?most = 3, ?next = 3, ?angle = 2.356194490192345e0, ?real = -4.0e0, ?imaginary = 1.6568542494923797e0

- bins(ramp, 2, 0, 3, -3.9999999999999996e0, -4.0e0)
- bins(ramp, 2, 1, 3, -3.9999999999999996e0, -4.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 2.356194490192345e0 = pi \* 3 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -4.0e0 = -3.9999999999999996e0 + -3.9999999999999996e0 \* cos(2.356194490192345e0) + -4.0e0 \* sin(2.356194490192345e0)
- ?b must be a number
- 1.6568542494923797e0 = -4.0e0 + -4.0e0 \* cos(2.356194490192345e0) - -3.9999999999999996e0 \* sin(2.356194490192345e0)

### bins(ramp, 2, 0, 3, -3.9999999999999996e0, -4.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 1, ?place = 0, ?k = 1, ?a = -4.0e0, ?b = 0.0e0, ?other = 2, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 3, ?angle = 1.5707963267948966e0, ?real = -3.9999999999999996e0, ?imaginary = -4.0e0

- bins(ramp, 1, 0, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 2, 1, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 3 = 1 + 2 ^ 1
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -3.9999999999999996e0 = -4.0e0 - -4.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- -4.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) + -4.0e0 \* sin(1.5707963267948966e0)

### bins(ramp, 2, 1, 3, -3.9999999999999996e0, -4.0e0)

Clause 20, line 54:

?wave = ramp, ?n = 1, ?place = 1, ?k = 1, ?a = -4.0e0, ?b = 0.0e0, ?other = 3, ?c = -4.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 3, ?angle = 1.5707963267948966e0, ?real = -3.9999999999999996e0, ?imaginary = -4.0e0

- bins(ramp, 1, 1, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 3, 1, -4.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 3 = 1 + 2 ^ 1
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -3.9999999999999996e0 = -4.0e0 - -4.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- -4.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) + -4.0e0 \* sin(1.5707963267948966e0)

### question 1(alternating, 3, 0, 0)

Clause 22, line 77:

?wave = alternating, ?k = 3, ?real = 0, ?imaginary = 0

- spectrum(alternating, 3, 0, 0)

### spectrum(alternating, 3, 0, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 3, ?a = 0.0e0, ?b = 0.0e0, ?real = 0, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 3, 0.0e0, 0.0e0)
- ?a must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 3, 0.0e0, 0.0e0)

Clause 19, line 41:

?wave = alternating, ?n = 2, ?place = 0, ?k = 3, ?a = 0.0e0, ?b = 0.0e0, ?other = 1, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?angle = 2.356194490192345e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 3, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 3, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 2.356194490192345e0 = pi \* 3 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(2.356194490192345e0) + 0.0e0 \* sin(2.356194490192345e0)
- ?b must be a number
- 0.0e0 = 0.0e0 + 0.0e0 \* cos(2.356194490192345e0) - 0.0e0 \* sin(2.356194490192345e0)

### bins(alternating, 2, 0, 3, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 1, ?place = 0, ?k = 1, ?a = 0.0e0, ?b = 0.0e0, ?other = 2, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 3, ?angle = 1.5707963267948966e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 2, 1, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 2 = 0 + 2 ^ (2 - 1)
- 0 \< 2 ^ (2 - 1)
- ?k must be a number
- 3 = 1 + 2 ^ 1
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)

### bins(alternating, 2, 1, 3, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 1, ?place = 1, ?k = 1, ?a = 0.0e0, ?b = 0.0e0, ?other = 3, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 2, ?bin = 3, ?angle = 1.5707963267948966e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 1, 1, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 3, 1, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 3
- ?other must be a number
- ?place must be a number
- 3 = 1 + 2 ^ (2 - 1)
- 1 \< 2 ^ (2 - 1)
- ?k must be a number
- 3 = 1 + 2 ^ 1
- 1.5707963267948966e0 = pi \* 1 / 2 ^ 1
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) - 0.0e0 \* sin(1.5707963267948966e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(1.5707963267948966e0) + 0.0e0 \* sin(1.5707963267948966e0)

### question 1(ramp, 7, -4, -9.65685425)

Clause 22, line 77:

?wave = ramp, ?k = 7, ?real = -4, ?imaginary = -9.65685425

- spectrum(ramp, 7, -4, -9.65685425)

### spectrum(ramp, 7, -4, -9.65685425)

Clause 21, line 68:

?most = 3, ?wave = ramp, ?k = 7, ?a = -3.9999999999999987e0, ?b = -9.65685424949238e0, ?real = -4, ?imaginary = -9.65685425

- rounds(3)
- bins(ramp, 3, 0, 7, -3.9999999999999987e0, -9.65685424949238e0)
- ?a must be a number
- -4 = round(100000000 \* -3.9999999999999987e0) / 100000000
- ?b must be a number
- -9.65685425 = round(100000000 \* -9.65685424949238e0) / 100000000

### bins(ramp, 3, 0, 7, -3.9999999999999987e0, -9.65685424949238e0)

Clause 20, line 54:

?wave = ramp, ?n = 2, ?place = 0, ?k = 3, ?a = -3.9999999999999996e0, ?b = -4.0e0, ?other = 1, ?c = -3.9999999999999996e0, ?d = -4.0e0, ?most = 3, ?next = 3, ?bin = 7, ?angle = 2.356194490192345e0, ?real = -3.9999999999999987e0, ?imaginary = -9.65685424949238e0

- bins(ramp, 2, 0, 3, -3.9999999999999996e0, -4.0e0)
- bins(ramp, 2, 1, 3, -3.9999999999999996e0, -4.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 7 = 3 + 2 ^ 2
- 2.356194490192345e0 = pi \* 3 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- -3.9999999999999987e0 = -3.9999999999999996e0 - -3.9999999999999996e0 \* cos(2.356194490192345e0) - -4.0e0 \* sin(2.356194490192345e0)
- ?b must be a number
- -9.65685424949238e0 = -4.0e0 - -4.0e0 \* cos(2.356194490192345e0) + -3.9999999999999996e0 \* sin(2.356194490192345e0)

### question 1(alternating, 7, 0, 0)

Clause 22, line 77:

?wave = alternating, ?k = 7, ?real = 0, ?imaginary = 0

- spectrum(alternating, 7, 0, 0)

### spectrum(alternating, 7, 0, 0)

Clause 21, line 68:

?most = 3, ?wave = alternating, ?k = 7, ?a = 0.0e0, ?b = 0.0e0, ?real = 0, ?imaginary = 0

- rounds(3)
- bins(alternating, 3, 0, 7, 0.0e0, 0.0e0)
- ?a must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000
- ?b must be a number
- 0 = round(100000000 \* 0.0e0) / 100000000

### bins(alternating, 3, 0, 7, 0.0e0, 0.0e0)

Clause 20, line 54:

?wave = alternating, ?n = 2, ?place = 0, ?k = 3, ?a = 0.0e0, ?b = 0.0e0, ?other = 1, ?c = 0.0e0, ?d = 0.0e0, ?most = 3, ?next = 3, ?bin = 7, ?angle = 2.356194490192345e0, ?real = 0.0e0, ?imaginary = 0.0e0

- bins(alternating, 2, 0, 3, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 3, 0.0e0, 0.0e0)
- rounds(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 3
- ?other must be a number
- ?place must be a number
- 1 = 0 + 2 ^ (2 - 2)
- 0 \< 2 ^ (2 - 2)
- ?k must be a number
- 7 = 3 + 2 ^ 2
- 2.356194490192345e0 = pi \* 3 / 2 ^ 2
- ?a must be a number
- ?c must be a number
- ?d must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(2.356194490192345e0) - 0.0e0 \* sin(2.356194490192345e0)
- ?b must be a number
- 0.0e0 = 0.0e0 - 0.0e0 \* cos(2.356194490192345e0) + 0.0e0 \* sin(2.356194490192345e0)

### check 1 holds(ramp, 2, -4, 4)

Clause 24, line 83:

?wave = ramp, ?k = 2, ?real = -4, ?imaginary = 4, ?any = 2, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], `Total0` = -4.000000000000002e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], `Total1` = -4.0e0

- spectrum(ramp, 2, -4, 4)
- sample(ramp, 2, 2)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 2 \* ?B / 4): \[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\]
- -4.000000000000002e0 = sum(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\])
- ?real must be a number
- abs(-4.000000000000002e0 - -4) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 2 \* ?E / 4): \[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\]
- -4.0e0 = sum(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\])
- ?imaginary must be a number
- abs(-4.0e0 + 4) \< 0.0000001

### -4.000000000000002e0 = sum(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\])

Clause 210:

`L` = \[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], `N` = -4.000000000000002e0

- md:added(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, none, -4.000000000000002e0)

### -4.0e0 = sum(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\])

Clause 210:

`L` = \[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], `N` = -4.0e0

- md:added(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, none, -4.0e0)

### check 1 holds(alternating, 2, 0, 0)

Clause 24, line 83:

?wave = alternating, ?k = 2, ?real = 0, ?imaginary = 0, ?any = 1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], `Total0` = 0.0e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], `Total1` = 0.0e0

- spectrum(alternating, 2, 0, 0)
- sample(alternating, 2, 1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 2 \* ?B / 4): \[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\]
- 0.0e0 = sum(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\])
- ?real must be a number
- abs(0.0e0 - 0) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 2 \* ?E / 4): \[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\]
- 0.0e0 = sum(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\])
- ?imaginary must be a number
- abs(0.0e0 + 0) \< 0.0000001

### 0.0e0 = sum(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], `N` = 0.0e0

- md:added(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, none, 0.0e0)

### 0.0e0 = sum(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], `N` = 0.0e0

- md:added(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, none, 0.0e0)

### check 1 holds(ramp, 6, -4, -4)

Clause 24, line 83:

?wave = ramp, ?k = 6, ?real = -4, ?imaginary = -4, ?any = 6, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], `Total0` = -4.000000000000016e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], `Total1` = 4.000000000000004e0

- spectrum(ramp, 6, -4, -4)
- sample(ramp, 6, 6)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 6 \* ?B / 4): \[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\]
- -4.000000000000016e0 = sum(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\])
- ?real must be a number
- abs(-4.000000000000016e0 - -4) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 6 \* ?E / 4): \[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\]
- 4.000000000000004e0 = sum(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\])
- ?imaginary must be a number
- abs(4.000000000000004e0 + -4) \< 0.0000001

### -4.000000000000016e0 = sum(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\])

Clause 210:

`L` = \[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], `N` = -4.000000000000016e0

- md:added(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, none, -4.000000000000016e0)

### 4.000000000000004e0 = sum(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\])

Clause 210:

`L` = \[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], `N` = 4.000000000000004e0

- md:added(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, none, 4.000000000000004e0)

### check 1 holds(alternating, 6, 0, 0)

Clause 24, line 83:

?wave = alternating, ?k = 6, ?real = 0, ?imaginary = 0, ?any = 1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], `Total0` = 2.6645352591003757e-15, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], `Total1` = 6.661338147750939e-16

- spectrum(alternating, 6, 0, 0)
- sample(alternating, 6, 1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 6 \* ?B / 4): \[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\]
- 2.6645352591003757e-15 = sum(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\])
- ?real must be a number
- abs(2.6645352591003757e-15 - 0) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 6 \* ?E / 4): \[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\]
- 6.661338147750939e-16 = sum(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\])
- ?imaginary must be a number
- abs(6.661338147750939e-16 + 0) \< 0.0000001

### 2.6645352591003757e-15 = sum(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], `N` = 2.6645352591003757e-15

- md:added(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, none, 2.6645352591003757e-15)

### 6.661338147750939e-16 = sum(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], `N` = 6.661338147750939e-16

- md:added(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, none, 6.661338147750939e-16)

### check 1 holds(ramp, 4, -4, 0)

Clause 24, line 83:

?wave = ramp, ?k = 4, ?real = -4, ?imaginary = 0, ?any = 4, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], `Total0` = -4.0e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], `Total1` = 3.4290110376125877e-15

- spectrum(ramp, 4, -4, 0)
- sample(ramp, 4, 4)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 4 \* ?B / 4): \[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\]
- -4.0e0 = sum(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\])
- ?real must be a number
- abs(-4.0e0 - -4) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 4 \* ?E / 4): \[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\]
- 3.4290110376125877e-15 = sum(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\])
- ?imaginary must be a number
- abs(3.4290110376125877e-15 + 0) \< 0.0000001

### -4.0e0 = sum(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\])

Clause 210:

`L` = \[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], `N` = -4.0e0

- md:added(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, none, -4.0e0)

### 3.4290110376125877e-15 = sum(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\])

Clause 210:

`L` = \[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], `N` = 3.4290110376125877e-15

- md:added(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, none, 3.4290110376125877e-15)

### check 1 holds(alternating, 4, 8, 0)

Clause 24, line 83:

?wave = alternating, ?k = 4, ?real = 8, ?imaginary = 0, ?any = 1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], `Total0` = 8.0e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], `Total1` = -3.429011037612589e-15

- spectrum(alternating, 4, 8, 0)
- sample(alternating, 4, 1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 4 \* ?B / 4): \[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\]
- 8.0e0 = sum(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\])
- ?real must be a number
- abs(8.0e0 - 8) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 4 \* ?E / 4): \[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\]
- -3.429011037612589e-15 = sum(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\])
- ?imaginary must be a number
- abs(-3.429011037612589e-15 + 0) \< 0.0000001

### 8.0e0 = sum(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\])

Clause 210:

`L` = \[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], `N` = 8.0e0

- md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, 8.0e0)

### -3.429011037612589e-15 = sum(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\])

Clause 210:

`L` = \[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], `N` = -3.429011037612589e-15

- md:added(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, none, -3.429011037612589e-15)

### check 1 holds(ramp, 5, -4, -1.65685425)

Clause 24, line 83:

?wave = ramp, ?k = 5, ?real = -4, ?imaginary = -1.65685425, ?any = 5, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], `Total0` = -4.000000000000009e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], `Total1` = 1.6568542494923886e0

- spectrum(ramp, 5, -4, -1.65685425)
- sample(ramp, 5, 5)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 5 \* ?B / 4): \[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\]
- -4.000000000000009e0 = sum(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\])
- ?real must be a number
- abs(-4.000000000000009e0 - -4) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 5 \* ?E / 4): \[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\]
- 1.6568542494923886e0 = sum(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\])
- ?imaginary must be a number
- abs(1.6568542494923886e0 + -1.65685425) \< 0.0000001

### -4.000000000000009e0 = sum(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\])

Clause 210:

`L` = \[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], `N` = -4.000000000000009e0

- md:added(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, none, -4.000000000000009e0)

### 1.6568542494923886e0 = sum(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\])

Clause 210:

`L` = \[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], `N` = 1.6568542494923886e0

- md:added(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, none, 1.6568542494923886e0)

### check 1 holds(alternating, 5, 0, 0)

Clause 24, line 83:

?wave = alternating, ?k = 5, ?real = 0, ?imaginary = 0, ?any = -1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], `Total0` = -2.4424906541753444e-15, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], `Total1` = 1.1102230246251565e-16

- spectrum(alternating, 5, 0, 0)
- sample(alternating, 5, -1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 5 \* ?B / 4): \[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\]
- -2.4424906541753444e-15 = sum(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\])
- ?real must be a number
- abs(-2.4424906541753444e-15 - 0) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 5 \* ?E / 4): \[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\]
- 1.1102230246251565e-16 = sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\])
- ?imaginary must be a number
- abs(1.1102230246251565e-16 + 0) \< 0.0000001

### -2.4424906541753444e-15 = sum(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], `N` = -2.4424906541753444e-15

- md:added(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, none, -2.4424906541753444e-15)

### 1.1102230246251565e-16 = sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], `N` = 1.1102230246251565e-16

- md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, none, 1.1102230246251565e-16)

### check 1 holds(ramp, 0, 28, 0)

Clause 24, line 83:

?wave = ramp, ?k = 0, ?real = 28, ?imaginary = 0, ?any = 0, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], `Total0` = 28.0e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], `Total1` = 0.0e0

- spectrum(ramp, 0, 28, 0)
- sample(ramp, 0, 0)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 0 \* ?B / 4): \[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\]
- 28.0e0 = sum(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\])
- ?real must be a number
- abs(28.0e0 - 28) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 0 \* ?E / 4): \[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\]
- 0.0e0 = sum(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\])
- ?imaginary must be a number
- abs(0.0e0 + 0) \< 0.0000001

### 28.0e0 = sum(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\])

Clause 210:

`L` = \[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], `N` = 28.0e0

- md:added(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, none, 28.0e0)

### 0.0e0 = sum(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\])

Clause 210:

`L` = \[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], `N` = 0.0e0

- md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, none, 0.0e0)

### check 1 holds(alternating, 0, 0, 0)

Clause 24, line 83:

?wave = alternating, ?k = 0, ?real = 0, ?imaginary = 0, ?any = 1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], `Total0` = 0.0e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], `Total1` = 0.0e0

- spectrum(alternating, 0, 0, 0)
- sample(alternating, 0, 1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 0 \* ?B / 4): \[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\]
- 0.0e0 = sum(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\])
- ?real must be a number
- abs(0.0e0 - 0) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 0 \* ?E / 4): \[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\]
- 0.0e0 = sum(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\])
- ?imaginary must be a number
- abs(0.0e0 + 0) \< 0.0000001

### 0.0e0 = sum(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], `N` = 0.0e0

- md:added(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, 0.0e0)

### 0.0e0 = sum(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\])

Clause 210:

`L` = \[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], `N` = 0.0e0

- md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, none, 0.0e0)

### check 1 holds(ramp, 1, -4, 9.65685425)

Clause 24, line 83:

?wave = ramp, ?k = 1, ?real = -4, ?imaginary = 9.65685425, ?any = 1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], `Total0` = -4.0000000000000036e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], `Total1` = -9.65685424949238e0

- spectrum(ramp, 1, -4, 9.65685425)
- sample(ramp, 1, 1)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 1 \* ?B / 4): \[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\]
- -4.0000000000000036e0 = sum(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\])
- ?real must be a number
- abs(-4.0000000000000036e0 - -4) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 1 \* ?E / 4): \[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\]
- -9.65685424949238e0 = sum(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\])
- ?imaginary must be a number
- abs(-9.65685424949238e0 + 9.65685425) \< 0.0000001

### -4.0000000000000036e0 = sum(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\])

Clause 210:

`L` = \[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], `N` = -4.0000000000000036e0

- md:added(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, none, -4.0000000000000036e0)

### -9.65685424949238e0 = sum(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\])

Clause 210:

`L` = \[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], `N` = -9.65685424949238e0

- md:added(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, none, -9.65685424949238e0)

### check 1 holds(alternating, 1, 0, 0)

Clause 24, line 83:

?wave = alternating, ?k = 1, ?real = 0, ?imaginary = 0, ?any = -1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], `Total0` = 2.220446049250313e-16, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], `Total1` = 2.220446049250313e-16

- spectrum(alternating, 1, 0, 0)
- sample(alternating, 1, -1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 1 \* ?B / 4): \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\]
- 2.220446049250313e-16 = sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\])
- ?real must be a number
- abs(2.220446049250313e-16 - 0) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 1 \* ?E / 4): \[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\]
- 2.220446049250313e-16 = sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\])
- ?imaginary must be a number
- abs(2.220446049250313e-16 + 0) \< 0.0000001

### 2.220446049250313e-16 = sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], `N` = 2.220446049250313e-16

- md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, 2.220446049250313e-16)

### 2.220446049250313e-16 = sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], `N` = 2.220446049250313e-16

- md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, 2.220446049250313e-16)

### check 1 holds(ramp, 3, -4, 1.65685425)

Clause 24, line 83:

?wave = ramp, ?k = 3, ?real = -4, ?imaginary = 1.65685425, ?any = 3, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], `Total0` = -4.0e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], `Total1` = -1.6568542494923832e0

- spectrum(ramp, 3, -4, 1.65685425)
- sample(ramp, 3, 3)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 3 \* ?B / 4): \[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\]
- -4.0e0 = sum(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\])
- ?real must be a number
- abs(-4.0e0 - -4) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 3 \* ?E / 4): \[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\]
- -1.6568542494923832e0 = sum(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\])
- ?imaginary must be a number
- abs(-1.6568542494923832e0 + 1.65685425) \< 0.0000001

### -4.0e0 = sum(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\])

Clause 210:

`L` = \[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], `N` = -4.0e0

- md:added(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, none, -4.0e0)

### -1.6568542494923832e0 = sum(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\])

Clause 210:

`L` = \[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], `N` = -1.6568542494923832e0

- md:added(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, none, -1.6568542494923832e0)

### check 1 holds(alternating, 3, 0, 0)

Clause 24, line 83:

?wave = alternating, ?k = 3, ?real = 0, ?imaginary = 0, ?any = -1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], `Total0` = 1.3322676295501878e-15, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], `Total1` = 1.6653345369377348e-15

- spectrum(alternating, 3, 0, 0)
- sample(alternating, 3, -1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 3 \* ?B / 4): \[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\]
- 1.3322676295501878e-15 = sum(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\])
- ?real must be a number
- abs(1.3322676295501878e-15 - 0) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 3 \* ?E / 4): \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\]
- 1.6653345369377348e-15 = sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\])
- ?imaginary must be a number
- abs(1.6653345369377348e-15 + 0) \< 0.0000001

### 1.3322676295501878e-15 = sum(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], `N` = 1.3322676295501878e-15

- md:added(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, none, 1.3322676295501878e-15)

### 1.6653345369377348e-15 = sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], `N` = 1.6653345369377348e-15

- md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, none, 1.6653345369377348e-15)

### check 1 holds(ramp, 7, -4, -9.65685425)

Clause 24, line 83:

?wave = ramp, ?k = 7, ?real = -4, ?imaginary = -9.65685425, ?any = 7, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], `Total0` = -3.999999999999975e0, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], `Total1` = 9.656854249492369e0

- spectrum(ramp, 7, -4, -9.65685425)
- sample(ramp, 7, 7)
- every ?A for sample(ramp, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 7 \* ?B / 4): \[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\]
- -3.999999999999975e0 = sum(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\])
- ?real must be a number
- abs(-3.999999999999975e0 - -4) \< 0.0000001
- every ?D for sample(ramp, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 7 \* ?E / 4): \[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\]
- 9.656854249492369e0 = sum(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\])
- ?imaginary must be a number
- abs(9.656854249492369e0 + -9.65685425) \< 0.0000001

### -3.999999999999975e0 = sum(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\])

Clause 210:

`L` = \[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], `N` = -3.999999999999975e0

- md:added(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, none, -3.999999999999975e0)

### 9.656854249492369e0 = sum(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\])

Clause 210:

`L` = \[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], `N` = 9.656854249492369e0

- md:added(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, none, 9.656854249492369e0)

### check 1 holds(alternating, 7, 0, 0)

Clause 24, line 83:

?wave = alternating, ?k = 7, ?real = 0, ?imaginary = 0, ?any = -1, `Value0` = ?A, ?n = ?B, ?x = ?C, `List0` = \[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], `Total0` = -5.329070518200751e-15, `Value1` = ?D, ?n_1 = ?E, ?x_1 = ?F, `List1` = \[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], `Total1` = 3.1086244689504383e-15

- spectrum(alternating, 7, 0, 0)
- sample(alternating, 7, -1)
- every ?A for sample(alternating, ?B, ?C), ?x must be a number, ?k must be a number, ?n must be a number, ?A = ?C \* cos(pi \* 7 \* ?B / 4): \[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\]
- -5.329070518200751e-15 = sum(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\])
- ?real must be a number
- abs(-5.329070518200751e-15 - 0) \< 0.0000001
- every ?D for sample(alternating, ?E, ?F), ?x must be a number, ?k must be a number, ?n must be a number, ?D = ?F \* sin(pi \* 7 \* ?E / 4): \[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\]
- 3.1086244689504383e-15 = sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\])
- ?imaginary must be a number
- abs(3.1086244689504383e-15 + 0) \< 0.0000001

### -5.329070518200751e-15 = sum(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], `N` = -5.329070518200751e-15

- md:added(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, none, -5.329070518200751e-15)

### 3.1086244689504383e-15 = sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\])

Clause 210:

`L` = \[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], `N` = 3.1086244689504383e-15

- md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, none, 3.1086244689504383e-15)

## Derived facts

### question 1(?G, ?H, ?I, ?J)

- question 1(ramp, 2, -4, 4)
- question 1(alternating, 2, 0, 0)
- question 1(ramp, 6, -4, -4)
- question 1(alternating, 6, 0, 0)
- question 1(ramp, 4, -4, 0)
- question 1(alternating, 4, 8, 0)
- question 1(ramp, 5, -4, -1.65685425)
- question 1(alternating, 5, 0, 0)
- question 1(ramp, 0, 28, 0)
- question 1(alternating, 0, 0, 0)
- question 1(ramp, 1, -4, 9.65685425)
- question 1(alternating, 1, 0, 0)
- question 1(ramp, 3, -4, 1.65685425)
- question 1(alternating, 3, 0, 0)
- question 1(ramp, 7, -4, -9.65685425)
- question 1(alternating, 7, 0, 0)

### spectrum(?G, ?H, ?I, ?J)

- spectrum(ramp, 2, -4, 4)
- spectrum(alternating, 2, 0, 0)
- spectrum(ramp, 6, -4, -4)
- spectrum(alternating, 6, 0, 0)
- spectrum(ramp, 4, -4, 0)
- spectrum(alternating, 4, 8, 0)
- spectrum(ramp, 5, -4, -1.65685425)
- spectrum(alternating, 5, 0, 0)
- spectrum(ramp, 0, 28, 0)
- spectrum(alternating, 0, 0, 0)
- spectrum(ramp, 1, -4, 9.65685425)
- spectrum(alternating, 1, 0, 0)
- spectrum(ramp, 3, -4, 1.65685425)
- spectrum(alternating, 3, 0, 0)
- spectrum(ramp, 7, -4, -9.65685425)
- spectrum(alternating, 7, 0, 0)

### bins(?G, ?H, ?I, ?J, ?K, ?L)

- bins(ramp, 0, 0, 0, 0, 0)
- bins(ramp, 0, 1, 0, 1, 0)
- bins(ramp, 0, 2, 0, 2, 0)
- bins(ramp, 0, 3, 0, 3, 0)
- bins(ramp, 0, 4, 0, 4, 0)
- bins(ramp, 0, 5, 0, 5, 0)
- bins(ramp, 0, 6, 0, 6, 0)
- bins(ramp, 0, 7, 0, 7, 0)
- bins(alternating, 0, 0, 0, 1, 0)
- bins(alternating, 0, 1, 0, -1, 0)
- bins(alternating, 0, 2, 0, 1, 0)
- bins(alternating, 0, 3, 0, -1, 0)
- bins(alternating, 0, 4, 0, 1, 0)
- bins(alternating, 0, 5, 0, -1, 0)
- bins(alternating, 0, 6, 0, 1, 0)
- bins(alternating, 0, 7, 0, -1, 0)
- bins(ramp, 1, 0, 0, 4.0e0, 0.0e0)
- bins(ramp, 1, 1, 0, 6.0e0, 0.0e0)
- bins(ramp, 1, 2, 0, 8.0e0, 0.0e0)
- bins(ramp, 1, 3, 0, 10.0e0, 0.0e0)
- bins(alternating, 1, 0, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 1, 0, -2.0e0, 0.0e0)
- bins(alternating, 1, 2, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 3, 0, -2.0e0, 0.0e0)
- bins(ramp, 1, 0, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 1, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 2, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 3, 1, -4.0e0, 0.0e0)
- bins(alternating, 1, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 1, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 2, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 3, 1, 0.0e0, 0.0e0)
- bins(ramp, 2, 0, 2, -4.0e0, 0.0e0)
- bins(ramp, 2, 1, 2, -4.0e0, 0.0e0)
- bins(alternating, 2, 0, 2, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 2, 0.0e0, 0.0e0)
- bins(ramp, 2, 0, 0, 12.0e0, 0.0e0)
- bins(ramp, 2, 1, 0, 16.0e0, 0.0e0)
- bins(alternating, 2, 0, 0, 4.0e0, 0.0e0)
- bins(alternating, 2, 1, 0, -4.0e0, 0.0e0)
- bins(ramp, 2, 0, 1, -4.0e0, 4.0e0)
- bins(ramp, 2, 1, 1, -4.0e0, 4.0e0)
- bins(alternating, 2, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 1, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 2, -4.0e0, 4.0e0)
- bins(alternating, 3, 0, 2, 0.0e0, 0.0e0)
- bins(ramp, 2, 0, 3, -3.9999999999999996e0, -4.0e0)
- bins(ramp, 2, 1, 3, -3.9999999999999996e0, -4.0e0)
- bins(alternating, 2, 0, 3, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 3, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 6, -3.9999999999999996e0, -4.0e0)
- bins(alternating, 3, 0, 6, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 4, -4.0e0, 0.0e0)
- bins(alternating, 3, 0, 4, 8.0e0, 0.0e0)
- bins(ramp, 3, 0, 5, -3.9999999999999996e0, -1.6568542494923801e0)
- bins(alternating, 3, 0, 5, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 0, 28.0e0, 0.0e0)
- bins(alternating, 3, 0, 0, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 1, -4.0e0, 9.65685424949238e0)
- bins(alternating, 3, 0, 1, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 3, -4.0e0, 1.6568542494923797e0)
- bins(alternating, 3, 0, 3, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 7, -3.9999999999999987e0, -9.65685424949238e0)
- bins(alternating, 3, 0, 7, 0.0e0, 0.0e0)

### check 1 holds(?G, ?H, ?I, ?J)

- check 1 holds(ramp, 2, -4, 4)
- check 1 holds(alternating, 2, 0, 0)
- check 1 holds(ramp, 6, -4, -4)
- check 1 holds(alternating, 6, 0, 0)
- check 1 holds(ramp, 4, -4, 0)
- check 1 holds(alternating, 4, 8, 0)
- check 1 holds(ramp, 5, -4, -1.65685425)
- check 1 holds(alternating, 5, 0, 0)
- check 1 holds(ramp, 0, 28, 0)
- check 1 holds(alternating, 0, 0, 0)
- check 1 holds(ramp, 1, -4, 9.65685425)
- check 1 holds(alternating, 1, 0, 0)
- check 1 holds(ramp, 3, -4, 1.65685425)
- check 1 holds(alternating, 3, 0, 0)
- check 1 holds(ramp, 7, -4, -9.65685425)
- check 1 holds(alternating, 7, 0, 0)

### check 1 fails(?G, ?H, ?I, ?J)

No answers.

## Calls

### question 1(?A, ?B, ?C, ?D)

- question 1(ramp, 2, -4, 4)
- question 1(alternating, 2, 0, 0)
- question 1(ramp, 6, -4, -4)
- question 1(alternating, 6, 0, 0)
- question 1(ramp, 4, -4, 0)
- question 1(alternating, 4, 8, 0)
- question 1(ramp, 5, -4, -1.65685425)
- question 1(alternating, 5, 0, 0)
- question 1(ramp, 0, 28, 0)
- question 1(alternating, 0, 0, 0)
- question 1(ramp, 1, -4, 9.65685425)
- question 1(alternating, 1, 0, 0)
- question 1(ramp, 3, -4, 1.65685425)
- question 1(alternating, 3, 0, 0)
- question 1(ramp, 7, -4, -9.65685425)
- question 1(alternating, 7, 0, 0)

### spectrum(?E, ?F, ?G, ?H)

- spectrum(ramp, 2, -4, 4)
- spectrum(alternating, 2, 0, 0)
- spectrum(ramp, 6, -4, -4)
- spectrum(alternating, 6, 0, 0)
- spectrum(ramp, 4, -4, 0)
- spectrum(alternating, 4, 8, 0)
- spectrum(ramp, 5, -4, -1.65685425)
- spectrum(alternating, 5, 0, 0)
- spectrum(ramp, 0, 28, 0)
- spectrum(alternating, 0, 0, 0)
- spectrum(ramp, 1, -4, 9.65685425)
- spectrum(alternating, 1, 0, 0)
- spectrum(ramp, 3, -4, 1.65685425)
- spectrum(alternating, 3, 0, 0)
- spectrum(ramp, 7, -4, -9.65685425)
- spectrum(alternating, 7, 0, 0)

### bins(?I, 3, 0, ?J, ?K, ?L)

- bins(ramp, 3, 0, 2, -4.0e0, 4.0e0)
- bins(alternating, 3, 0, 2, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 6, -3.9999999999999996e0, -4.0e0)
- bins(alternating, 3, 0, 6, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 4, -4.0e0, 0.0e0)
- bins(alternating, 3, 0, 4, 8.0e0, 0.0e0)
- bins(ramp, 3, 0, 5, -3.9999999999999996e0, -1.6568542494923801e0)
- bins(alternating, 3, 0, 5, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 0, 28.0e0, 0.0e0)
- bins(alternating, 3, 0, 0, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 1, -4.0e0, 9.65685424949238e0)
- bins(alternating, 3, 0, 1, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 3, -4.0e0, 1.6568542494923797e0)
- bins(alternating, 3, 0, 3, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 7, -3.9999999999999987e0, -9.65685424949238e0)
- bins(alternating, 3, 0, 7, 0.0e0, 0.0e0)

### md:number(-4.0e0)

Yes.

### md:is(?M, `div(struct('md:native', round(mul(100000000, -4.0)), [-4.0]), 100000000)`)

- md:is(-4, `div(struct('md:native', round(mul(100000000, -4.0)), [-4.0]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, -4.0)), [-4.0]), 100000000)`, ?N)

- md:eval(`div(struct('md:native', round(mul(100000000, -4.0)), [-4.0]), 100000000)`, -4)

### md:eval\_args(\[md:native(`round(mul(100000000, -4.0))`, \[-4.0e0\]), 100000000\], ?O)

- md:eval\_args(\[md:native(`round(mul(100000000, -4.0))`, \[-4.0e0\]), 100000000\], \[-400000000, 100000000\])

### md:eval(md:native(`round(mul(100000000, -4.0))`, \[-4.0e0\]), ?P)

- md:eval(md:native(`round(mul(100000000, -4.0))`, \[-4.0e0\]), -400000000)

### md:all\_native(\[-4.0e0\])

Yes.

### md:apply(div, \[-400000000, 100000000\], ?Q)

- md:apply(div, \[-400000000, 100000000\], -4)

### md:calculate(div, \[-400000000, 100000000\], ?R)

- md:calculate(div, \[-400000000, 100000000\], -4)

### md:srl\_calculate(div, `decimal(-400000000, 0)`, `decimal(100000000, 0)`, `decimal(S, T)`)

- md:srl\_calculate(div, `decimal(-400000000, 0)`, `decimal(100000000, 0)`, `decimal(-4, 0)`)

### md:srl\_decimal\_places(1, 4, ?U)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?V, ?W)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?X, ?Y)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?Z, ?A1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?B1, ?C1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?D1)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?E1)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?F1)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(-400000000, 100000000, 4, ?G1)

- md:srl\_decimal\_quotient\_sign(-400000000, 100000000, 4, -4)

### md:srl\_float\_operand(`decimal(-400000000, 0)`)

No.

### md:shortest(-4, 0, ?H1)

- md:shortest(-4, 0, -4)

### md:number(4.0e0)

Yes.

### md:is(?I1, `div(struct('md:native', round(mul(100000000, 4.0)), [4.0]), 100000000)`)

- md:is(4, `div(struct('md:native', round(mul(100000000, 4.0)), [4.0]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, 4.0)), [4.0]), 100000000)`, ?J1)

- md:eval(`div(struct('md:native', round(mul(100000000, 4.0)), [4.0]), 100000000)`, 4)

### md:eval\_args(\[md:native(`round(mul(100000000, 4.0))`, \[4.0e0\]), 100000000\], ?K1)

- md:eval\_args(\[md:native(`round(mul(100000000, 4.0))`, \[4.0e0\]), 100000000\], \[400000000, 100000000\])

### md:eval(md:native(`round(mul(100000000, 4.0))`, \[4.0e0\]), ?L1)

- md:eval(md:native(`round(mul(100000000, 4.0))`, \[4.0e0\]), 400000000)

### md:all\_native(\[4.0e0\])

Yes.

### md:apply(div, \[400000000, 100000000\], ?M1)

- md:apply(div, \[400000000, 100000000\], 4)

### md:calculate(div, \[400000000, 100000000\], ?N1)

- md:calculate(div, \[400000000, 100000000\], 4)

### md:srl\_calculate(div, `decimal(400000000, 0)`, `decimal(100000000, 0)`, `decimal(O1, P1)`)

- md:srl\_calculate(div, `decimal(400000000, 0)`, `decimal(100000000, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_quotient\_sign(400000000, 100000000, 4, ?Q1)

- md:srl\_decimal\_quotient\_sign(400000000, 100000000, 4, 4)

### md:srl\_float\_operand(`decimal(400000000, 0)`)

No.

### md:shortest(4, 0, ?R1)

- md:shortest(4, 0, 4)

### md:number(0.0e0)

Yes.

### md:is(?M, `div(struct('md:native', round(mul(100000000, 0.0)), [0.0]), 100000000)`)

- md:is(0, `div(struct('md:native', round(mul(100000000, 0.0)), [0.0]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, 0.0)), [0.0]), 100000000)`, ?S1)

- md:eval(`div(struct('md:native', round(mul(100000000, 0.0)), [0.0]), 100000000)`, 0)

### md:eval\_args(\[md:native(`round(mul(100000000, 0.0))`, \[0.0e0\]), 100000000\], ?T1)

- md:eval\_args(\[md:native(`round(mul(100000000, 0.0))`, \[0.0e0\]), 100000000\], \[0, 100000000\])

### md:eval(md:native(`round(mul(100000000, 0.0))`, \[0.0e0\]), ?U1)

- md:eval(md:native(`round(mul(100000000, 0.0))`, \[0.0e0\]), 0)

### md:all\_native(\[0.0e0\])

Yes.

### md:apply(div, \[0, 100000000\], ?V1)

- md:apply(div, \[0, 100000000\], 0)

### md:calculate(div, \[0, 100000000\], ?W1)

- md:calculate(div, \[0, 100000000\], 0)

### md:srl\_calculate(div, `decimal(0, 0)`, `decimal(100000000, 0)`, `decimal(X1, Y1)`)

- md:srl\_calculate(div, `decimal(0, 0)`, `decimal(100000000, 0)`, `decimal(0, 0)`)

### md:srl\_decimal\_places(1, 0, ?Z1)

- md:srl\_decimal\_places(1, 0, 0)

### md:srl\_decimal\_precision(1, 0, 1, 0, 0, ?A2)

- md:srl\_decimal\_precision(1, 0, 1, 0, 0, 0)

### md:srl\_decimal\_round(0, 0, 1, ?B2)

- md:srl\_decimal\_round(0, 0, 1, 0)

### md:srl\_decimal\_round\_(-1, 0, ?C2)

- md:srl\_decimal\_round\_(-1, 0, 0)

### md:srl\_decimal\_quotient\_sign(0, 100000000, 0, ?D2)

- md:srl\_decimal\_quotient\_sign(0, 100000000, 0, 0)

### md:srl\_float\_operand(`decimal(0, 0)`)

No.

### md:shortest(0, 0, ?E2)

- md:shortest(0, 0, 0)

### md:number(-3.9999999999999996e0)

Yes.

### md:is(?M, `div(struct('md:native', round(mul(100000000, -3.9999999999999996)), [-3.9999999999999996]), 100000000)`)

- md:is(-4, `div(struct('md:native', round(mul(100000000, -3.9999999999999996)), [-3.9999999999999996]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, -3.9999999999999996)), [-3.9999999999999996]), 100000000)`, ?F2)

- md:eval(`div(struct('md:native', round(mul(100000000, -3.9999999999999996)), [-3.9999999999999996]), 100000000)`, -4)

### md:eval\_args(\[md:native(`round(mul(100000000, -3.9999999999999996))`, \[-3.9999999999999996e0\]), 100000000\], ?G2)

- md:eval\_args(\[md:native(`round(mul(100000000, -3.9999999999999996))`, \[-3.9999999999999996e0\]), 100000000\], \[-400000000, 100000000\])

### md:eval(md:native(`round(mul(100000000, -3.9999999999999996))`, \[-3.9999999999999996e0\]), ?H2)

- md:eval(md:native(`round(mul(100000000, -3.9999999999999996))`, \[-3.9999999999999996e0\]), -400000000)

### md:all\_native(\[-3.9999999999999996e0\])

Yes.

### md:number(8.0e0)

Yes.

### md:is(?M, `div(struct('md:native', round(mul(100000000, 8.0)), [8.0]), 100000000)`)

- md:is(8, `div(struct('md:native', round(mul(100000000, 8.0)), [8.0]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, 8.0)), [8.0]), 100000000)`, ?I2)

- md:eval(`div(struct('md:native', round(mul(100000000, 8.0)), [8.0]), 100000000)`, 8)

### md:eval\_args(\[md:native(`round(mul(100000000, 8.0))`, \[8.0e0\]), 100000000\], ?J2)

- md:eval\_args(\[md:native(`round(mul(100000000, 8.0))`, \[8.0e0\]), 100000000\], \[800000000, 100000000\])

### md:eval(md:native(`round(mul(100000000, 8.0))`, \[8.0e0\]), ?K2)

- md:eval(md:native(`round(mul(100000000, 8.0))`, \[8.0e0\]), 800000000)

### md:all\_native(\[8.0e0\])

Yes.

### md:apply(div, \[800000000, 100000000\], ?L2)

- md:apply(div, \[800000000, 100000000\], 8)

### md:calculate(div, \[800000000, 100000000\], ?M2)

- md:calculate(div, \[800000000, 100000000\], 8)

### md:srl\_calculate(div, `decimal(800000000, 0)`, `decimal(100000000, 0)`, `decimal(N2, O2)`)

- md:srl\_calculate(div, `decimal(800000000, 0)`, `decimal(100000000, 0)`, `decimal(8, 0)`)

### md:srl\_decimal\_places(1, 8, ?P2)

- md:srl\_decimal\_places(1, 8, 0)

### md:srl\_decimal\_precision(1, 8, 1, 0, 0, ?Q2)

- md:srl\_decimal\_precision(1, 8, 1, 0, 0, 0)

### md:srl\_decimal\_round(8, 0, 1, ?R2)

- md:srl\_decimal\_round(8, 0, 1, 8)

### md:srl\_decimal\_round\_(-1, 8, ?S2)

- md:srl\_decimal\_round\_(-1, 8, 8)

### md:srl\_decimal\_quotient\_sign(800000000, 100000000, 8, ?T2)

- md:srl\_decimal\_quotient\_sign(800000000, 100000000, 8, 8)

### md:srl\_float\_operand(`decimal(800000000, 0)`)

No.

### md:shortest(8, 0, ?U2)

- md:shortest(8, 0, 8)

### md:number(-1.6568542494923801e0)

Yes.

### md:is(?I1, `div(struct('md:native', round(mul(100000000, -1.6568542494923801)), [-1.6568542494923801]), 100000000)`)

- md:is(-1.65685425, `div(struct('md:native', round(mul(100000000, -1.6568542494923801)), [-1.6568542494923801]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, -1.6568542494923801)), [-1.6568542494923801]), 100000000)`, ?V2)

- md:eval(`div(struct('md:native', round(mul(100000000, -1.6568542494923801)), [-1.6568542494923801]), 100000000)`, -1.65685425)

### md:eval\_args(\[md:native(`round(mul(100000000, -1.6568542494923801))`, \[-1.6568542494923801e0\]), 100000000\], ?W2)

- md:eval\_args(\[md:native(`round(mul(100000000, -1.6568542494923801))`, \[-1.6568542494923801e0\]), 100000000\], \[-165685425, 100000000\])

### md:eval(md:native(`round(mul(100000000, -1.6568542494923801))`, \[-1.6568542494923801e0\]), ?X2)

- md:eval(md:native(`round(mul(100000000, -1.6568542494923801))`, \[-1.6568542494923801e0\]), -165685425)

### md:all\_native(\[-1.6568542494923801e0\])

Yes.

### md:apply(div, \[-165685425, 100000000\], ?Y2)

- md:apply(div, \[-165685425, 100000000\], -1.65685425)

### md:calculate(div, \[-165685425, 100000000\], ?Z2)

- md:calculate(div, \[-165685425, 100000000\], -1.65685425)

### md:srl\_calculate(div, `decimal(-165685425, 0)`, `decimal(100000000, 0)`, `decimal(A3, B3)`)

- md:srl\_calculate(div, `decimal(-165685425, 0)`, `decimal(100000000, 0)`, -1.65685425)

### md:srl\_decimal\_places(4000000, 6627417, ?C3)

- md:srl\_decimal\_places(4000000, 6627417, 8)

### md:srl\_decimal\_factors(4000000, 2, 0, ?D3, ?E3)

- md:srl\_decimal\_factors(4000000, 2, 0, 15625, 8)

### md:srl\_decimal\_factors\_(4000000, 2, 0, ?F3, ?G3)

- md:srl\_decimal\_factors\_(4000000, 2, 0, 15625, 8)

### md:srl\_decimal\_factors\_(2000000, 2, 1, ?H3, ?I3)

- md:srl\_decimal\_factors\_(2000000, 2, 1, 15625, 8)

### md:srl\_decimal\_factors\_(1000000, 2, 2, ?J3, ?K3)

- md:srl\_decimal\_factors\_(1000000, 2, 2, 15625, 8)

### md:srl\_decimal\_factors\_(500000, 2, 3, ?L3, ?M3)

- md:srl\_decimal\_factors\_(500000, 2, 3, 15625, 8)

### md:srl\_decimal\_factors\_(250000, 2, 4, ?N3, ?O3)

- md:srl\_decimal\_factors\_(250000, 2, 4, 15625, 8)

### md:srl\_decimal\_factors\_(125000, 2, 5, ?P3, ?Q3)

- md:srl\_decimal\_factors\_(125000, 2, 5, 15625, 8)

### md:srl\_decimal\_factors\_(62500, 2, 6, ?R3, ?S3)

- md:srl\_decimal\_factors\_(62500, 2, 6, 15625, 8)

### md:srl\_decimal\_factors\_(31250, 2, 7, ?T3, ?U3)

- md:srl\_decimal\_factors\_(31250, 2, 7, 15625, 8)

### md:srl\_decimal\_factors\_(15625, 2, 8, ?V3, ?W3)

- md:srl\_decimal\_factors\_(15625, 2, 8, 15625, 8)

### md:srl\_decimal\_factors(15625, 5, 0, ?X3, ?Y3)

- md:srl\_decimal\_factors(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(15625, 5, 0, ?Z3, ?A4)

- md:srl\_decimal\_factors\_(15625, 5, 0, 1, 6)

### md:srl\_decimal\_factors\_(3125, 5, 1, ?B4, ?C4)

- md:srl\_decimal\_factors\_(3125, 5, 1, 1, 6)

### md:srl\_decimal\_factors\_(625, 5, 2, ?D4, ?E4)

- md:srl\_decimal\_factors\_(625, 5, 2, 1, 6)

### md:srl\_decimal\_factors\_(125, 5, 3, ?F4, ?G4)

- md:srl\_decimal\_factors\_(125, 5, 3, 1, 6)

### md:srl\_decimal\_factors\_(25, 5, 4, ?H4, ?I4)

- md:srl\_decimal\_factors\_(25, 5, 4, 1, 6)

### md:srl\_decimal\_factors\_(5, 5, 5, ?J4, ?K4)

- md:srl\_decimal\_factors\_(5, 5, 5, 1, 6)

### md:srl\_decimal\_factors\_(1, 5, 6, ?L4, ?M4)

- md:srl\_decimal\_factors\_(1, 5, 6, 1, 6)

### md:srl\_decimal\_precision(1, 6627417, 4000000, 8, 6, ?N4)

- md:srl\_decimal\_precision(1, 6627417, 4000000, 8, 6, 8)

### md:srl\_decimal\_round(165685425, 0, 4000000, ?O4)

- md:srl\_decimal\_round(165685425, 0, 4000000, 165685425)

### md:srl\_decimal\_round\_(-4000000, 165685425, ?P4)

- md:srl\_decimal\_round\_(-4000000, 165685425, 165685425)

### md:srl\_decimal\_quotient\_sign(-165685425, 100000000, 165685425, ?Q4)

- md:srl\_decimal\_quotient\_sign(-165685425, 100000000, 165685425, -165685425)

### md:srl\_float\_operand(`decimal(-165685425, 0)`)

No.

### md:shortest(-165685425, 8, ?R4)

- md:shortest(-165685425, 8, -1.65685425)

### md:number(28.0e0)

Yes.

### md:is(?M, `div(struct('md:native', round(mul(100000000, 28.0)), [28.0]), 100000000)`)

- md:is(28, `div(struct('md:native', round(mul(100000000, 28.0)), [28.0]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, 28.0)), [28.0]), 100000000)`, ?S4)

- md:eval(`div(struct('md:native', round(mul(100000000, 28.0)), [28.0]), 100000000)`, 28)

### md:eval\_args(\[md:native(`round(mul(100000000, 28.0))`, \[28.0e0\]), 100000000\], ?T4)

- md:eval\_args(\[md:native(`round(mul(100000000, 28.0))`, \[28.0e0\]), 100000000\], \[2800000000, 100000000\])

### md:eval(md:native(`round(mul(100000000, 28.0))`, \[28.0e0\]), ?U4)

- md:eval(md:native(`round(mul(100000000, 28.0))`, \[28.0e0\]), 2800000000)

### md:all\_native(\[28.0e0\])

Yes.

### md:apply(div, \[2800000000, 100000000\], ?V4)

- md:apply(div, \[2800000000, 100000000\], 28)

### md:calculate(div, \[2800000000, 100000000\], ?W4)

- md:calculate(div, \[2800000000, 100000000\], 28)

### md:srl\_calculate(div, `decimal(2800000000, 0)`, `decimal(100000000, 0)`, `decimal(X4, Y4)`)

- md:srl\_calculate(div, `decimal(2800000000, 0)`, `decimal(100000000, 0)`, `decimal(28, 0)`)

### md:srl\_decimal\_places(1, 28, ?Z4)

- md:srl\_decimal\_places(1, 28, 0)

### md:srl\_decimal\_precision(1, 28, 1, 0, 0, ?A5)

- md:srl\_decimal\_precision(1, 28, 1, 0, 0, 0)

### md:srl\_decimal\_round(28, 0, 1, ?B5)

- md:srl\_decimal\_round(28, 0, 1, 28)

### md:srl\_decimal\_round\_(-1, 28, ?C5)

- md:srl\_decimal\_round\_(-1, 28, 28)

### md:srl\_decimal\_quotient\_sign(2800000000, 100000000, 28, ?D5)

- md:srl\_decimal\_quotient\_sign(2800000000, 100000000, 28, 28)

### md:srl\_float\_operand(`decimal(2800000000, 0)`)

No.

### md:shortest(28, 0, ?E5)

- md:shortest(28, 0, 28)

### md:number(9.65685424949238e0)

Yes.

### md:is(?I1, `div(struct('md:native', round(mul(100000000, 9.65685424949238)), [9.65685424949238]), 100000000)`)

- md:is(9.65685425, `div(struct('md:native', round(mul(100000000, 9.65685424949238)), [9.65685424949238]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, 9.65685424949238)), [9.65685424949238]), 100000000)`, ?F5)

- md:eval(`div(struct('md:native', round(mul(100000000, 9.65685424949238)), [9.65685424949238]), 100000000)`, 9.65685425)

### md:eval\_args(\[md:native(`round(mul(100000000, 9.65685424949238))`, \[9.65685424949238e0\]), 100000000\], ?G5)

- md:eval\_args(\[md:native(`round(mul(100000000, 9.65685424949238))`, \[9.65685424949238e0\]), 100000000\], \[965685425, 100000000\])

### md:eval(md:native(`round(mul(100000000, 9.65685424949238))`, \[9.65685424949238e0\]), ?H5)

- md:eval(md:native(`round(mul(100000000, 9.65685424949238))`, \[9.65685424949238e0\]), 965685425)

### md:all\_native(\[9.65685424949238e0\])

Yes.

### md:apply(div, \[965685425, 100000000\], ?I5)

- md:apply(div, \[965685425, 100000000\], 9.65685425)

### md:calculate(div, \[965685425, 100000000\], ?J5)

- md:calculate(div, \[965685425, 100000000\], 9.65685425)

### md:srl\_calculate(div, `decimal(965685425, 0)`, `decimal(100000000, 0)`, `decimal(K5, L5)`)

- md:srl\_calculate(div, `decimal(965685425, 0)`, `decimal(100000000, 0)`, 9.65685425)

### md:srl\_decimal\_places(4000000, 38627417, ?M5)

- md:srl\_decimal\_places(4000000, 38627417, 8)

### md:srl\_decimal\_precision(1, 38627417, 4000000, 8, 6, ?N5)

- md:srl\_decimal\_precision(1, 38627417, 4000000, 8, 6, 8)

### md:srl\_decimal\_round(965685425, 0, 4000000, ?O5)

- md:srl\_decimal\_round(965685425, 0, 4000000, 965685425)

### md:srl\_decimal\_round\_(-4000000, 965685425, ?P5)

- md:srl\_decimal\_round\_(-4000000, 965685425, 965685425)

### md:srl\_decimal\_quotient\_sign(965685425, 100000000, 965685425, ?Q5)

- md:srl\_decimal\_quotient\_sign(965685425, 100000000, 965685425, 965685425)

### md:srl\_float\_operand(`decimal(965685425, 0)`)

No.

### md:shortest(965685425, 8, ?R5)

- md:shortest(965685425, 8, 9.65685425)

### md:number(1.6568542494923797e0)

Yes.

### md:is(?I1, `div(struct('md:native', round(mul(100000000, 1.6568542494923797)), [1.6568542494923797]), 100000000)`)

- md:is(1.65685425, `div(struct('md:native', round(mul(100000000, 1.6568542494923797)), [1.6568542494923797]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, 1.6568542494923797)), [1.6568542494923797]), 100000000)`, ?S5)

- md:eval(`div(struct('md:native', round(mul(100000000, 1.6568542494923797)), [1.6568542494923797]), 100000000)`, 1.65685425)

### md:eval\_args(\[md:native(`round(mul(100000000, 1.6568542494923797))`, \[1.6568542494923797e0\]), 100000000\], ?T5)

- md:eval\_args(\[md:native(`round(mul(100000000, 1.6568542494923797))`, \[1.6568542494923797e0\]), 100000000\], \[165685425, 100000000\])

### md:eval(md:native(`round(mul(100000000, 1.6568542494923797))`, \[1.6568542494923797e0\]), ?U5)

- md:eval(md:native(`round(mul(100000000, 1.6568542494923797))`, \[1.6568542494923797e0\]), 165685425)

### md:all\_native(\[1.6568542494923797e0\])

Yes.

### md:apply(div, \[165685425, 100000000\], ?V5)

- md:apply(div, \[165685425, 100000000\], 1.65685425)

### md:calculate(div, \[165685425, 100000000\], ?W5)

- md:calculate(div, \[165685425, 100000000\], 1.65685425)

### md:srl\_calculate(div, `decimal(165685425, 0)`, `decimal(100000000, 0)`, `decimal(X5, Y5)`)

- md:srl\_calculate(div, `decimal(165685425, 0)`, `decimal(100000000, 0)`, 1.65685425)

### md:srl\_decimal\_quotient\_sign(165685425, 100000000, 165685425, ?Z5)

- md:srl\_decimal\_quotient\_sign(165685425, 100000000, 165685425, 165685425)

### md:srl\_float\_operand(`decimal(165685425, 0)`)

No.

### md:shortest(165685425, 8, ?A6)

- md:shortest(165685425, 8, 1.65685425)

### md:number(-3.9999999999999987e0)

Yes.

### md:is(?M, `div(struct('md:native', round(mul(100000000, -3.9999999999999987)), [-3.9999999999999987]), 100000000)`)

- md:is(-4, `div(struct('md:native', round(mul(100000000, -3.9999999999999987)), [-3.9999999999999987]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, -3.9999999999999987)), [-3.9999999999999987]), 100000000)`, ?B6)

- md:eval(`div(struct('md:native', round(mul(100000000, -3.9999999999999987)), [-3.9999999999999987]), 100000000)`, -4)

### md:eval\_args(\[md:native(`round(mul(100000000, -3.9999999999999987))`, \[-3.9999999999999987e0\]), 100000000\], ?C6)

- md:eval\_args(\[md:native(`round(mul(100000000, -3.9999999999999987))`, \[-3.9999999999999987e0\]), 100000000\], \[-400000000, 100000000\])

### md:eval(md:native(`round(mul(100000000, -3.9999999999999987))`, \[-3.9999999999999987e0\]), ?D6)

- md:eval(md:native(`round(mul(100000000, -3.9999999999999987))`, \[-3.9999999999999987e0\]), -400000000)

### md:all\_native(\[-3.9999999999999987e0\])

Yes.

### md:number(-9.65685424949238e0)

Yes.

### md:is(?I1, `div(struct('md:native', round(mul(100000000, -9.65685424949238)), [-9.65685424949238]), 100000000)`)

- md:is(-9.65685425, `div(struct('md:native', round(mul(100000000, -9.65685424949238)), [-9.65685424949238]), 100000000)`)

### md:eval(`div(struct('md:native', round(mul(100000000, -9.65685424949238)), [-9.65685424949238]), 100000000)`, ?E6)

- md:eval(`div(struct('md:native', round(mul(100000000, -9.65685424949238)), [-9.65685424949238]), 100000000)`, -9.65685425)

### md:eval\_args(\[md:native(`round(mul(100000000, -9.65685424949238))`, \[-9.65685424949238e0\]), 100000000\], ?F6)

- md:eval\_args(\[md:native(`round(mul(100000000, -9.65685424949238))`, \[-9.65685424949238e0\]), 100000000\], \[-965685425, 100000000\])

### md:eval(md:native(`round(mul(100000000, -9.65685424949238))`, \[-9.65685424949238e0\]), ?G6)

- md:eval(md:native(`round(mul(100000000, -9.65685424949238))`, \[-9.65685424949238e0\]), -965685425)

### md:all\_native(\[-9.65685424949238e0\])

Yes.

### md:apply(div, \[-965685425, 100000000\], ?H6)

- md:apply(div, \[-965685425, 100000000\], -9.65685425)

### md:calculate(div, \[-965685425, 100000000\], ?I6)

- md:calculate(div, \[-965685425, 100000000\], -9.65685425)

### md:srl\_calculate(div, `decimal(-965685425, 0)`, `decimal(100000000, 0)`, `decimal(J6, K6)`)

- md:srl\_calculate(div, `decimal(-965685425, 0)`, `decimal(100000000, 0)`, -9.65685425)

### md:srl\_decimal\_quotient\_sign(-965685425, 100000000, 965685425, ?L6)

- md:srl\_decimal\_quotient\_sign(-965685425, 100000000, 965685425, -965685425)

### md:srl\_float\_operand(`decimal(-965685425, 0)`)

No.

### md:shortest(-965685425, 8, ?M6)

- md:shortest(-965685425, 8, -9.65685425)

### bins(?N6, ?O6, ?P6, ?Q6, ?R6, ?S6)

- bins(ramp, 0, 0, 0, 0, 0)
- bins(ramp, 0, 1, 0, 1, 0)
- bins(ramp, 0, 2, 0, 2, 0)
- bins(ramp, 0, 3, 0, 3, 0)
- bins(ramp, 0, 4, 0, 4, 0)
- bins(ramp, 0, 5, 0, 5, 0)
- bins(ramp, 0, 6, 0, 6, 0)
- bins(ramp, 0, 7, 0, 7, 0)
- bins(alternating, 0, 0, 0, 1, 0)
- bins(alternating, 0, 1, 0, -1, 0)
- bins(alternating, 0, 2, 0, 1, 0)
- bins(alternating, 0, 3, 0, -1, 0)
- bins(alternating, 0, 4, 0, 1, 0)
- bins(alternating, 0, 5, 0, -1, 0)
- bins(alternating, 0, 6, 0, 1, 0)
- bins(alternating, 0, 7, 0, -1, 0)
- bins(ramp, 1, 0, 0, 4.0e0, 0.0e0)
- bins(ramp, 1, 1, 0, 6.0e0, 0.0e0)
- bins(ramp, 1, 2, 0, 8.0e0, 0.0e0)
- bins(ramp, 1, 3, 0, 10.0e0, 0.0e0)
- bins(alternating, 1, 0, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 1, 0, -2.0e0, 0.0e0)
- bins(alternating, 1, 2, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 3, 0, -2.0e0, 0.0e0)
- bins(ramp, 1, 0, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 1, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 2, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 3, 1, -4.0e0, 0.0e0)
- bins(alternating, 1, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 1, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 2, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 3, 1, 0.0e0, 0.0e0)
- bins(ramp, 2, 0, 2, -4.0e0, 0.0e0)
- bins(ramp, 2, 1, 2, -4.0e0, 0.0e0)
- bins(alternating, 2, 0, 2, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 2, 0.0e0, 0.0e0)
- bins(ramp, 2, 0, 0, 12.0e0, 0.0e0)
- bins(ramp, 2, 1, 0, 16.0e0, 0.0e0)
- bins(alternating, 2, 0, 0, 4.0e0, 0.0e0)
- bins(alternating, 2, 1, 0, -4.0e0, 0.0e0)
- bins(ramp, 2, 0, 1, -4.0e0, 4.0e0)
- bins(ramp, 2, 1, 1, -4.0e0, 4.0e0)
- bins(alternating, 2, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 1, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 2, -4.0e0, 4.0e0)
- bins(alternating, 3, 0, 2, 0.0e0, 0.0e0)
- bins(ramp, 2, 0, 3, -3.9999999999999996e0, -4.0e0)
- bins(ramp, 2, 1, 3, -3.9999999999999996e0, -4.0e0)
- bins(alternating, 2, 0, 3, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 3, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 6, -3.9999999999999996e0, -4.0e0)
- bins(alternating, 3, 0, 6, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 4, -4.0e0, 0.0e0)
- bins(alternating, 3, 0, 4, 8.0e0, 0.0e0)
- bins(ramp, 3, 0, 5, -3.9999999999999996e0, -1.6568542494923801e0)
- bins(alternating, 3, 0, 5, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 0, 28.0e0, 0.0e0)
- bins(alternating, 3, 0, 0, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 1, -4.0e0, 9.65685424949238e0)
- bins(alternating, 3, 0, 1, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 3, -4.0e0, 1.6568542494923797e0)
- bins(alternating, 3, 0, 3, 0.0e0, 0.0e0)
- bins(ramp, 3, 0, 7, -3.9999999999999987e0, -9.65685424949238e0)
- bins(alternating, 3, 0, 7, 0.0e0, 0.0e0)

### bins(ramp, 0, ?T6, 0, ?U6, ?V6)

- bins(ramp, 0, 0, 0, 0, 0)
- bins(ramp, 0, 1, 0, 1, 0)
- bins(ramp, 0, 2, 0, 2, 0)
- bins(ramp, 0, 3, 0, 3, 0)
- bins(ramp, 0, 4, 0, 4, 0)
- bins(ramp, 0, 5, 0, 5, 0)
- bins(ramp, 0, 6, 0, 6, 0)
- bins(ramp, 0, 7, 0, 7, 0)

### md:number(0)

Yes.

### md:is(?W6, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?X6)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(le, 1, 3)

Yes.

### md:order(1, 3, ?Y6)

- md:order(1, 3, "\<")

### md:srl\_compare(1, 3, ?Z6)

- md:srl\_compare(1, 3, "\<")

### md:compare(eq, 0, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(0, pow(2, struct('md:native', sub(2, 0), [0])))`, ?A7)

- md:eval(`add(0, pow(2, struct('md:native', sub(2, 0), [0])))`, 4)

### md:eval\_args(\[0, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?B7)

- md:eval\_args(\[0, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[0, 4\])

### md:eval(`pow(2, struct('md:native', sub(2, 0), [0]))`, ?C7)

- md:eval(`pow(2, struct('md:native', sub(2, 0), [0]))`, 4)

### md:eval\_args(\[2, md:native(`sub(2, 0)`, \[0\])\], ?D7)

- md:eval\_args(\[2, md:native(`sub(2, 0)`, \[0\])\], \[2, 2\])

### md:eval(md:native(`sub(2, 0)`, \[0\]), ?E7)

- md:eval(md:native(`sub(2, 0)`, \[0\]), 2)

### md:apply(pow, \[2, 2\], ?F7)

- md:apply(pow, \[2, 2\], 4)

### md:calculate(pow, \[2, 2\], ?G7)

- md:calculate(pow, \[2, 2\], 4)

### md:apply(add, \[0, 4\], ?H7)

- md:apply(add, \[0, 4\], 4)

### md:calculate(add, \[0, 4\], ?I7)

- md:calculate(add, \[0, 4\], 4)

### md:order(0, 4, ?J7)

- md:order(0, 4, "\<")

### md:srl\_compare(0, 4, ?K7)

- md:srl\_compare(0, 4, "\<")

### md:number(1)

Yes.

### md:compare(eq, 1, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 4, ?L7)

- md:order(1, 4, "\<")

### md:srl\_compare(1, 4, ?M7)

- md:srl\_compare(1, 4, "\<")

### md:number(2)

Yes.

### md:compare(eq, 2, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 4, ?N7)

- md:order(2, 4, "\<")

### md:srl\_compare(2, 4, ?O7)

- md:srl\_compare(2, 4, "\<")

### md:compare(eq, 3, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 4, ?P7)

- md:order(3, 4, "\<")

### md:srl\_compare(3, 4, ?Q7)

- md:srl\_compare(3, 4, "\<")

### md:number(4)

Yes.

### md:compare(eq, 4, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

Yes.

### md:order(4, 4, ?R7)

- md:order(4, 4, "=")

### md:srl\_compare(4, 4, ?S7)

- md:srl\_compare(4, 4, "=")

### md:compare(lt, 0, `pow(2, struct('md:native', sub(2, 0), [0]))`)

Yes.

### md:is(?T7, `div(struct('md:native', mul('pi', 0), [0]), pow(2, 0))`)

- md:is(0.0e0, `div(struct('md:native', mul('pi', 0), [0]), pow(2, 0))`)

### md:eval(`div(struct('md:native', mul('pi', 0), [0]), pow(2, 0))`, ?U7)

- md:eval(`div(struct('md:native', mul('pi', 0), [0]), pow(2, 0))`, 0.0e0)

### md:eval\_args(\[md:native(`mul('pi', 0)`, \[0\]), `pow(2, 0)`\], ?V7)

- md:eval\_args(\[md:native(`mul('pi', 0)`, \[0\]), `pow(2, 0)`\], \[0.0e0, 1\])

### md:eval(md:native(`mul('pi', 0)`, \[0\]), ?W7)

- md:eval(md:native(`mul('pi', 0)`, \[0\]), 0.0e0)

### md:eval(`pow(2, 0)`, ?X7)

- md:eval(`pow(2, 0)`, 1)

### md:eval\_args(\[2, 0\], ?Y7)

- md:eval\_args(\[2, 0\], \[2, 0\])

### md:apply(pow, \[2, 0\], ?Z7)

- md:apply(pow, \[2, 0\], 1)

### md:calculate(pow, \[2, 0\], ?A8)

- md:calculate(pow, \[2, 0\], 1)

### md:shortest(1, 0, ?B8)

- md:shortest(1, 0, 1)

### md:apply(div, \[0.0e0, 1\], ?C8)

- md:apply(div, \[0.0e0, 1\], 0.0e0)

### md:floats(\[0.0e0, 1\], \[?D8, ?E8\])

- md:floats(\[0.0e0, 1\], \[0.0e0, 1.0e0\])

### md:floats(\[1\], \[?F8\])

- md:floats(\[1\], \[1.0e0\])

### md:float(1, ?G8)

- md:float(1, 1.0e0)

### md:floats("\[\]", "\[\]")

Yes.

### md:is(?H8, md:native(`add(add(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]))

- md:is(4.0e0, md:native(`add(add(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]))

### md:eval(md:native(`add(add(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]), ?I8)

- md:eval(md:native(`add(add(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]), 4.0e0)

### md:all\_native(\[0, 4, 0.0e0, 0\])

Yes.

### md:all\_native(\[0.0e0, 0\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:is(?J8, md:native(`sub(add(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]))

- md:is(0.0e0, md:native(`sub(add(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]))

### md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]), ?K8)

- md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]), 0.0e0)

### md:all\_native(\[0, 0, 0.0e0, 4\])

Yes.

### md:all\_native(\[0.0e0, 4\])

Yes.

### md:number(5)

Yes.

### md:compare(eq, 5, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(5, 4, ?L8)

- md:order(5, 4, "\>")

### md:srl\_compare(5, 4, ?M8)

- md:srl\_compare(5, 4, "\>")

### md:number(6)

Yes.

### md:compare(eq, 6, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(6, 4, ?N8)

- md:order(6, 4, "\>")

### md:srl\_compare(6, 4, ?O8)

- md:srl\_compare(6, 4, "\>")

### md:number(7)

Yes.

### md:compare(eq, 7, `add(0, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(7, 4, ?P8)

- md:order(7, 4, "\>")

### md:srl\_compare(7, 4, ?Q8)

- md:srl\_compare(7, 4, "\>")

### md:compare(eq, 0, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(1, pow(2, struct('md:native', sub(2, 0), [0])))`, ?R8)

- md:eval(`add(1, pow(2, struct('md:native', sub(2, 0), [0])))`, 5)

### md:eval\_args(\[1, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?S8)

- md:eval\_args(\[1, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[1, 4\])

### md:apply(add, \[1, 4\], ?T8)

- md:apply(add, \[1, 4\], 5)

### md:calculate(add, \[1, 4\], ?U8)

- md:calculate(add, \[1, 4\], 5)

### md:shortest(5, 0, ?V8)

- md:shortest(5, 0, 5)

### md:order(0, 5, ?W8)

- md:order(0, 5, "\<")

### md:srl\_compare(0, 5, ?X8)

- md:srl\_compare(0, 5, "\<")

### md:compare(eq, 1, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 5, ?Y8)

- md:order(1, 5, "\<")

### md:srl\_compare(1, 5, ?Z8)

- md:srl\_compare(1, 5, "\<")

### md:compare(eq, 2, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 5, ?A9)

- md:order(2, 5, "\<")

### md:srl\_compare(2, 5, ?B9)

- md:srl\_compare(2, 5, "\<")

### md:compare(eq, 3, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 5, ?C9)

- md:order(3, 5, "\<")

### md:srl\_compare(3, 5, ?D9)

- md:srl\_compare(3, 5, "\<")

### md:compare(eq, 4, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(4, 5, ?E9)

- md:order(4, 5, "\<")

### md:srl\_compare(4, 5, ?F9)

- md:srl\_compare(4, 5, "\<")

### md:compare(eq, 5, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

Yes.

### md:order(5, 5, ?G9)

- md:order(5, 5, "=")

### md:srl\_compare(5, 5, ?H9)

- md:srl\_compare(5, 5, "=")

### md:compare(lt, 1, `pow(2, struct('md:native', sub(2, 0), [0]))`)

Yes.

### md:is(?H8, md:native(`add(add(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]))

- md:is(6.0e0, md:native(`add(add(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]))

### md:eval(md:native(`add(add(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]), ?I9)

- md:eval(md:native(`add(add(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]), 6.0e0)

### md:all\_native(\[1, 5, 0.0e0, 0\])

Yes.

### md:is(?J8, md:native(`sub(add(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]))

- md:is(0.0e0, md:native(`sub(add(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]))

### md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]), ?J9)

- md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]), 0.0e0)

### md:all\_native(\[0, 0, 0.0e0, 5\])

Yes.

### md:all\_native(\[0.0e0, 5\])

Yes.

### md:compare(eq, 6, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(6, 5, ?K9)

- md:order(6, 5, "\>")

### md:srl\_compare(6, 5, ?L9)

- md:srl\_compare(6, 5, "\>")

### md:compare(eq, 7, `add(1, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(7, 5, ?M9)

- md:order(7, 5, "\>")

### md:srl\_compare(7, 5, ?N9)

- md:srl\_compare(7, 5, "\>")

### md:compare(eq, 0, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(2, pow(2, struct('md:native', sub(2, 0), [0])))`, ?O9)

- md:eval(`add(2, pow(2, struct('md:native', sub(2, 0), [0])))`, 6)

### md:eval\_args(\[2, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?P9)

- md:eval\_args(\[2, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[2, 4\])

### md:apply(add, \[2, 4\], ?Q9)

- md:apply(add, \[2, 4\], 6)

### md:calculate(add, \[2, 4\], ?R9)

- md:calculate(add, \[2, 4\], 6)

### md:shortest(6, 0, ?S9)

- md:shortest(6, 0, 6)

### md:order(0, 6, ?T9)

- md:order(0, 6, "\<")

### md:srl\_compare(0, 6, ?U9)

- md:srl\_compare(0, 6, "\<")

### md:compare(eq, 1, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 6, ?V9)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?W9)

- md:srl\_compare(1, 6, "\<")

### md:compare(eq, 2, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 6, ?X9)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?Y9)

- md:srl\_compare(2, 6, "\<")

### md:compare(eq, 3, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 6, ?Z9)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?A10)

- md:srl\_compare(3, 6, "\<")

### md:compare(eq, 4, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(4, 6, ?B10)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?C10)

- md:srl\_compare(4, 6, "\<")

### md:compare(eq, 5, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(5, 6, ?D10)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?E10)

- md:srl\_compare(5, 6, "\<")

### md:compare(eq, 6, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

Yes.

### md:order(6, 6, ?F10)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?G10)

- md:srl\_compare(6, 6, "=")

### md:compare(lt, 2, `pow(2, struct('md:native', sub(2, 0), [0]))`)

Yes.

### md:is(?H8, md:native(`add(add(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]))

- md:is(8.0e0, md:native(`add(add(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]))

### md:eval(md:native(`add(add(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]), ?H10)

- md:eval(md:native(`add(add(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]), 8.0e0)

### md:all\_native(\[2, 6, 0.0e0, 0\])

Yes.

### md:is(?J8, md:native(`sub(add(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]))

- md:is(0.0e0, md:native(`sub(add(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]))

### md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]), ?I10)

- md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]), 0.0e0)

### md:all\_native(\[0, 0, 0.0e0, 6\])

Yes.

### md:all\_native(\[0.0e0, 6\])

Yes.

### md:compare(eq, 7, `add(2, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(7, 6, ?J10)

- md:order(7, 6, "\>")

### md:srl\_compare(7, 6, ?K10)

- md:srl\_compare(7, 6, "\>")

### md:compare(eq, 0, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(3, pow(2, struct('md:native', sub(2, 0), [0])))`, ?L10)

- md:eval(`add(3, pow(2, struct('md:native', sub(2, 0), [0])))`, 7)

### md:eval\_args(\[3, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?M10)

- md:eval\_args(\[3, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[3, 4\])

### md:apply(add, \[3, 4\], ?N10)

- md:apply(add, \[3, 4\], 7)

### md:calculate(add, \[3, 4\], ?O10)

- md:calculate(add, \[3, 4\], 7)

### md:shortest(7, 0, ?P10)

- md:shortest(7, 0, 7)

### md:order(0, 7, ?Q10)

- md:order(0, 7, "\<")

### md:srl\_compare(0, 7, ?R10)

- md:srl\_compare(0, 7, "\<")

### md:compare(eq, 1, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 7, ?S10)

- md:order(1, 7, "\<")

### md:srl\_compare(1, 7, ?T10)

- md:srl\_compare(1, 7, "\<")

### md:compare(eq, 2, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 7, ?U10)

- md:order(2, 7, "\<")

### md:srl\_compare(2, 7, ?V10)

- md:srl\_compare(2, 7, "\<")

### md:compare(eq, 3, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 7, ?W10)

- md:order(3, 7, "\<")

### md:srl\_compare(3, 7, ?X10)

- md:srl\_compare(3, 7, "\<")

### md:compare(eq, 4, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(4, 7, ?Y10)

- md:order(4, 7, "\<")

### md:srl\_compare(4, 7, ?Z10)

- md:srl\_compare(4, 7, "\<")

### md:compare(eq, 5, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(5, 7, ?A11)

- md:order(5, 7, "\<")

### md:srl\_compare(5, 7, ?B11)

- md:srl\_compare(5, 7, "\<")

### md:compare(eq, 6, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(6, 7, ?C11)

- md:order(6, 7, "\<")

### md:srl\_compare(6, 7, ?D11)

- md:srl\_compare(6, 7, "\<")

### md:compare(eq, 7, `add(3, pow(2, struct('md:native', sub(2, 0), [0])))`)

Yes.

### md:order(7, 7, ?E11)

- md:order(7, 7, "=")

### md:srl\_compare(7, 7, ?F11)

- md:srl\_compare(7, 7, "=")

### md:compare(lt, 3, `pow(2, struct('md:native', sub(2, 0), [0]))`)

Yes.

### md:is(?H8, md:native(`add(add(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]))

- md:is(10.0e0, md:native(`add(add(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]))

### md:eval(md:native(`add(add(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]), ?G11)

- md:eval(md:native(`add(add(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]), 10.0e0)

### md:all\_native(\[3, 7, 0.0e0, 0\])

Yes.

### md:is(?J8, md:native(`sub(add(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]))

- md:is(0.0e0, md:native(`sub(add(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]))

### md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]), ?H11)

- md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]), 0.0e0)

### md:all\_native(\[0, 0, 0.0e0, 7\])

Yes.

### md:all\_native(\[0.0e0, 7\])

Yes.

### md:compare(eq, 0, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(4, pow(2, struct('md:native', sub(2, 0), [0])))`, ?I11)

- md:eval(`add(4, pow(2, struct('md:native', sub(2, 0), [0])))`, 8)

### md:eval\_args(\[4, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?J11)

- md:eval\_args(\[4, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[4, 4\])

### md:apply(add, \[4, 4\], ?K11)

- md:apply(add, \[4, 4\], 8)

### md:calculate(add, \[4, 4\], ?L11)

- md:calculate(add, \[4, 4\], 8)

### md:order(0, 8, ?M11)

- md:order(0, 8, "\<")

### md:srl\_compare(0, 8, ?N11)

- md:srl\_compare(0, 8, "\<")

### md:compare(eq, 1, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 8, ?O11)

- md:order(1, 8, "\<")

### md:srl\_compare(1, 8, ?P11)

- md:srl\_compare(1, 8, "\<")

### md:compare(eq, 2, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 8, ?Q11)

- md:order(2, 8, "\<")

### md:srl\_compare(2, 8, ?R11)

- md:srl\_compare(2, 8, "\<")

### md:compare(eq, 3, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 8, ?S11)

- md:order(3, 8, "\<")

### md:srl\_compare(3, 8, ?T11)

- md:srl\_compare(3, 8, "\<")

### md:compare(eq, 4, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(4, 8, ?U11)

- md:order(4, 8, "\<")

### md:srl\_compare(4, 8, ?V11)

- md:srl\_compare(4, 8, "\<")

### md:compare(eq, 5, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(5, 8, ?W11)

- md:order(5, 8, "\<")

### md:srl\_compare(5, 8, ?X11)

- md:srl\_compare(5, 8, "\<")

### md:compare(eq, 6, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(6, 8, ?Y11)

- md:order(6, 8, "\<")

### md:srl\_compare(6, 8, ?Z11)

- md:srl\_compare(6, 8, "\<")

### md:compare(eq, 7, `add(4, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(7, 8, ?A12)

- md:order(7, 8, "\<")

### md:srl\_compare(7, 8, ?B12)

- md:srl\_compare(7, 8, "\<")

### md:compare(eq, 0, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(5, pow(2, struct('md:native', sub(2, 0), [0])))`, ?C12)

- md:eval(`add(5, pow(2, struct('md:native', sub(2, 0), [0])))`, 9)

### md:eval\_args(\[5, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?D12)

- md:eval\_args(\[5, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[5, 4\])

### md:apply(add, \[5, 4\], ?E12)

- md:apply(add, \[5, 4\], 9)

### md:calculate(add, \[5, 4\], ?F12)

- md:calculate(add, \[5, 4\], 9)

### md:shortest(9, 0, ?G12)

- md:shortest(9, 0, 9)

### md:order(0, 9, ?H12)

- md:order(0, 9, "\<")

### md:srl\_compare(0, 9, ?I12)

- md:srl\_compare(0, 9, "\<")

### md:compare(eq, 1, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 9, ?J12)

- md:order(1, 9, "\<")

### md:srl\_compare(1, 9, ?K12)

- md:srl\_compare(1, 9, "\<")

### md:compare(eq, 2, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 9, ?L12)

- md:order(2, 9, "\<")

### md:srl\_compare(2, 9, ?M12)

- md:srl\_compare(2, 9, "\<")

### md:compare(eq, 3, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 9, ?N12)

- md:order(3, 9, "\<")

### md:srl\_compare(3, 9, ?O12)

- md:srl\_compare(3, 9, "\<")

### md:compare(eq, 4, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(4, 9, ?P12)

- md:order(4, 9, "\<")

### md:srl\_compare(4, 9, ?Q12)

- md:srl\_compare(4, 9, "\<")

### md:compare(eq, 5, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(5, 9, ?R12)

- md:order(5, 9, "\<")

### md:srl\_compare(5, 9, ?S12)

- md:srl\_compare(5, 9, "\<")

### md:compare(eq, 6, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(6, 9, ?T12)

- md:order(6, 9, "\<")

### md:srl\_compare(6, 9, ?U12)

- md:srl\_compare(6, 9, "\<")

### md:compare(eq, 7, `add(5, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(7, 9, ?V12)

- md:order(7, 9, "\<")

### md:srl\_compare(7, 9, ?W12)

- md:srl\_compare(7, 9, "\<")

### md:compare(eq, 0, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(6, pow(2, struct('md:native', sub(2, 0), [0])))`, ?X12)

- md:eval(`add(6, pow(2, struct('md:native', sub(2, 0), [0])))`, 10)

### md:eval\_args(\[6, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?Y12)

- md:eval\_args(\[6, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[6, 4\])

### md:apply(add, \[6, 4\], ?Z12)

- md:apply(add, \[6, 4\], 10)

### md:calculate(add, \[6, 4\], ?A13)

- md:calculate(add, \[6, 4\], 10)

### md:shortest(10, 0, ?B13)

- md:shortest(10, 0, 10)

### md:order(0, 10, ?C13)

- md:order(0, 10, "\<")

### md:srl\_compare(0, 10, ?D13)

- md:srl\_compare(0, 10, "\<")

### md:compare(eq, 1, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 10, ?E13)

- md:order(1, 10, "\<")

### md:srl\_compare(1, 10, ?F13)

- md:srl\_compare(1, 10, "\<")

### md:compare(eq, 2, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 10, ?G13)

- md:order(2, 10, "\<")

### md:srl\_compare(2, 10, ?H13)

- md:srl\_compare(2, 10, "\<")

### md:compare(eq, 3, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 10, ?I13)

- md:order(3, 10, "\<")

### md:srl\_compare(3, 10, ?J13)

- md:srl\_compare(3, 10, "\<")

### md:compare(eq, 4, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(4, 10, ?K13)

- md:order(4, 10, "\<")

### md:srl\_compare(4, 10, ?L13)

- md:srl\_compare(4, 10, "\<")

### md:compare(eq, 5, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(5, 10, ?M13)

- md:order(5, 10, "\<")

### md:srl\_compare(5, 10, ?N13)

- md:srl\_compare(5, 10, "\<")

### md:compare(eq, 6, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(6, 10, ?O13)

- md:order(6, 10, "\<")

### md:srl\_compare(6, 10, ?P13)

- md:srl\_compare(6, 10, "\<")

### md:compare(eq, 7, `add(6, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(7, 10, ?Q13)

- md:order(7, 10, "\<")

### md:srl\_compare(7, 10, ?R13)

- md:srl\_compare(7, 10, "\<")

### md:compare(eq, 0, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:eval(`add(7, pow(2, struct('md:native', sub(2, 0), [0])))`, ?S13)

- md:eval(`add(7, pow(2, struct('md:native', sub(2, 0), [0])))`, 11)

### md:eval\_args(\[7, `pow(2, struct('md:native', sub(2, 0), [0]))`\], ?T13)

- md:eval\_args(\[7, `pow(2, struct('md:native', sub(2, 0), [0]))`\], \[7, 4\])

### md:apply(add, \[7, 4\], ?U13)

- md:apply(add, \[7, 4\], 11)

### md:calculate(add, \[7, 4\], ?V13)

- md:calculate(add, \[7, 4\], 11)

### md:shortest(11, 0, ?W13)

- md:shortest(11, 0, 11)

### md:order(0, 11, ?X13)

- md:order(0, 11, "\<")

### md:srl\_compare(0, 11, ?Y13)

- md:srl\_compare(0, 11, "\<")

### md:compare(eq, 1, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(1, 11, ?Z13)

- md:order(1, 11, "\<")

### md:srl\_compare(1, 11, ?A14)

- md:srl\_compare(1, 11, "\<")

### md:compare(eq, 2, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(2, 11, ?B14)

- md:order(2, 11, "\<")

### md:srl\_compare(2, 11, ?C14)

- md:srl\_compare(2, 11, "\<")

### md:compare(eq, 3, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(3, 11, ?D14)

- md:order(3, 11, "\<")

### md:srl\_compare(3, 11, ?E14)

- md:srl\_compare(3, 11, "\<")

### md:compare(eq, 4, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(4, 11, ?F14)

- md:order(4, 11, "\<")

### md:srl\_compare(4, 11, ?G14)

- md:srl\_compare(4, 11, "\<")

### md:compare(eq, 5, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(5, 11, ?H14)

- md:order(5, 11, "\<")

### md:srl\_compare(5, 11, ?I14)

- md:srl\_compare(5, 11, "\<")

### md:compare(eq, 6, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(6, 11, ?J14)

- md:order(6, 11, "\<")

### md:srl\_compare(6, 11, ?K14)

- md:srl\_compare(6, 11, "\<")

### md:compare(eq, 7, `add(7, pow(2, struct('md:native', sub(2, 0), [0])))`)

No.

### md:order(7, 11, ?L14)

- md:order(7, 11, "\<")

### md:srl\_compare(7, 11, ?M14)

- md:srl\_compare(7, 11, "\<")

### bins(alternating, 0, ?T6, 0, ?U6, ?V6)

- bins(alternating, 0, 0, 0, 1, 0)
- bins(alternating, 0, 1, 0, -1, 0)
- bins(alternating, 0, 2, 0, 1, 0)
- bins(alternating, 0, 3, 0, -1, 0)
- bins(alternating, 0, 4, 0, 1, 0)
- bins(alternating, 0, 5, 0, -1, 0)
- bins(alternating, 0, 6, 0, 1, 0)
- bins(alternating, 0, 7, 0, -1, 0)

### md:is(?H8, md:native(`add(add(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]))

- md:is(2.0e0, md:native(`add(add(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]))

### md:eval(md:native(`add(add(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]), ?N14)

- md:eval(md:native(`add(add(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]), 2.0e0)

### md:all\_native(\[1, 1, 0.0e0, 0\])

Yes.

### md:is(?J8, md:native(`sub(add(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]))

- md:is(0.0e0, md:native(`sub(add(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]))

### md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]), ?O14)

- md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]), 0.0e0)

### md:all\_native(\[0, 0, 0.0e0, 1\])

Yes.

### md:all\_native(\[0.0e0, 1\])

Yes.

### md:number(-1)

Yes.

### md:is(?H8, md:native(`add(add(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]))

- md:is(-2.0e0, md:native(`add(add(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]))

### md:eval(md:native(`add(add(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]), ?P14)

- md:eval(md:native(`add(add(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]), -2.0e0)

### md:all\_native(\[-1, -1, 0.0e0, 0\])

Yes.

### md:is(?J8, md:native(`sub(add(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]))

- md:is(0.0e0, md:native(`sub(add(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]))

### md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]), ?Q14)

- md:eval(md:native(`sub(add(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]), 0.0e0)

### md:all\_native(\[0, 0, 0.0e0, -1\])

Yes.

### md:all\_native(\[0.0e0, -1\])

Yes.

### bins(ramp, 1, ?T6, 0, ?U6, ?V6)

- bins(ramp, 1, 0, 0, 4.0e0, 0.0e0)
- bins(ramp, 1, 1, 0, 6.0e0, 0.0e0)
- bins(ramp, 1, 2, 0, 8.0e0, 0.0e0)
- bins(ramp, 1, 3, 0, 10.0e0, 0.0e0)

### md:is(?W6, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?R14)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 3)

Yes.

### md:order(2, 3, ?S14)

- md:order(2, 3, "\<")

### md:srl\_compare(2, 3, ?T14)

- md:srl\_compare(2, 3, "\<")

### md:compare(eq, 0, `add(0, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:eval(`add(0, pow(2, struct('md:native', sub(2, 1), [1])))`, ?U14)

- md:eval(`add(0, pow(2, struct('md:native', sub(2, 1), [1])))`, 2)

### md:eval\_args(\[0, `pow(2, struct('md:native', sub(2, 1), [1]))`\], ?V14)

- md:eval\_args(\[0, `pow(2, struct('md:native', sub(2, 1), [1]))`\], \[0, 2\])

### md:eval(`pow(2, struct('md:native', sub(2, 1), [1]))`, ?W14)

- md:eval(`pow(2, struct('md:native', sub(2, 1), [1]))`, 2)

### md:eval\_args(\[2, md:native(`sub(2, 1)`, \[1\])\], ?X14)

- md:eval\_args(\[2, md:native(`sub(2, 1)`, \[1\])\], \[2, 1\])

### md:eval(md:native(`sub(2, 1)`, \[1\]), ?Y14)

- md:eval(md:native(`sub(2, 1)`, \[1\]), 1)

### md:apply(pow, \[2, 1\], ?Z14)

- md:apply(pow, \[2, 1\], 2)

### md:calculate(pow, \[2, 1\], ?A15)

- md:calculate(pow, \[2, 1\], 2)

### md:shortest(2, 0, ?B15)

- md:shortest(2, 0, 2)

### md:apply(add, \[0, 2\], ?C15)

- md:apply(add, \[0, 2\], 2)

### md:calculate(add, \[0, 2\], ?D15)

- md:calculate(add, \[0, 2\], 2)

### md:order(0, 2, ?E15)

- md:order(0, 2, "\<")

### md:srl\_compare(0, 2, ?F15)

- md:srl\_compare(0, 2, "\<")

### md:compare(eq, 1, `add(0, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:order(1, 2, ?G15)

- md:order(1, 2, "\<")

### md:srl\_compare(1, 2, ?H15)

- md:srl\_compare(1, 2, "\<")

### md:compare(eq, 2, `add(0, pow(2, struct('md:native', sub(2, 1), [1])))`)

Yes.

### md:order(2, 2, ?I15)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?J15)

- md:srl\_compare(2, 2, "=")

### md:compare(lt, 0, `pow(2, struct('md:native', sub(2, 1), [1]))`)

Yes.

### md:is(?T7, `div(struct('md:native', mul('pi', 0), [0]), pow(2, 1))`)

- md:is(0.0e0, `div(struct('md:native', mul('pi', 0), [0]), pow(2, 1))`)

### md:eval(`div(struct('md:native', mul('pi', 0), [0]), pow(2, 1))`, ?K15)

- md:eval(`div(struct('md:native', mul('pi', 0), [0]), pow(2, 1))`, 0.0e0)

### md:eval\_args(\[md:native(`mul('pi', 0)`, \[0\]), `pow(2, 1)`\], ?L15)

- md:eval\_args(\[md:native(`mul('pi', 0)`, \[0\]), `pow(2, 1)`\], \[0.0e0, 2\])

### md:eval(`pow(2, 1)`, ?M15)

- md:eval(`pow(2, 1)`, 2)

### md:eval\_args(\[2, 1\], ?N15)

- md:eval\_args(\[2, 1\], \[2, 1\])

### md:apply(div, \[0.0e0, 2\], ?O15)

- md:apply(div, \[0.0e0, 2\], 0.0e0)

### md:floats(\[0.0e0, 2\], \[?P15, ?Q15\])

- md:floats(\[0.0e0, 2\], \[0.0e0, 2.0e0\])

### md:floats(\[2\], \[?R15\])

- md:floats(\[2\], \[2.0e0\])

### md:float(2, ?S15)

- md:float(2, 2.0e0)

### md:is(?H8, md:native(`add(add(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]))

- md:is(12.0e0, md:native(`add(add(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`add(add(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]), ?T15)

- md:eval(md:native(`add(add(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]), 12.0e0)

### md:all\_native(\[4.0e0, 8.0e0, 0.0e0, 0.0e0\])

Yes.

### md:all\_native(\[0.0e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]), ?U15)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 0.0e0, 8.0e0\])

Yes.

### md:all\_native(\[0.0e0, 8.0e0\])

Yes.

### md:compare(eq, 3, `add(0, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:order(3, 2, ?V15)

- md:order(3, 2, "\>")

### md:srl\_compare(3, 2, ?W15)

- md:srl\_compare(3, 2, "\>")

### md:compare(eq, 0, `add(1, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:eval(`add(1, pow(2, struct('md:native', sub(2, 1), [1])))`, ?X15)

- md:eval(`add(1, pow(2, struct('md:native', sub(2, 1), [1])))`, 3)

### md:eval\_args(\[1, `pow(2, struct('md:native', sub(2, 1), [1]))`\], ?Y15)

- md:eval\_args(\[1, `pow(2, struct('md:native', sub(2, 1), [1]))`\], \[1, 2\])

### md:apply(add, \[1, 2\], ?Z15)

- md:apply(add, \[1, 2\], 3)

### md:calculate(add, \[1, 2\], ?A16)

- md:calculate(add, \[1, 2\], 3)

### md:shortest(3, 0, ?B16)

- md:shortest(3, 0, 3)

### md:order(0, 3, ?C16)

- md:order(0, 3, "\<")

### md:srl\_compare(0, 3, ?D16)

- md:srl\_compare(0, 3, "\<")

### md:compare(eq, 1, `add(1, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:compare(eq, 2, `add(1, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:compare(eq, 3, `add(1, pow(2, struct('md:native', sub(2, 1), [1])))`)

Yes.

### md:order(3, 3, ?E16)

- md:order(3, 3, "=")

### md:srl\_compare(3, 3, ?F16)

- md:srl\_compare(3, 3, "=")

### md:compare(lt, 1, `pow(2, struct('md:native', sub(2, 1), [1]))`)

Yes.

### md:number(6.0e0)

Yes.

### md:number(10.0e0)

Yes.

### md:is(?H8, md:native(`add(add(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]))

- md:is(16.0e0, md:native(`add(add(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`add(add(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]), ?G16)

- md:eval(md:native(`add(add(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]), 16.0e0)

### md:all\_native(\[6.0e0, 10.0e0, 0.0e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]), ?H16)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 0.0e0, 10.0e0\])

Yes.

### md:all\_native(\[0.0e0, 10.0e0\])

Yes.

### md:compare(eq, 0, `add(2, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:eval(`add(2, pow(2, struct('md:native', sub(2, 1), [1])))`, ?I16)

- md:eval(`add(2, pow(2, struct('md:native', sub(2, 1), [1])))`, 4)

### md:eval\_args(\[2, `pow(2, struct('md:native', sub(2, 1), [1]))`\], ?J16)

- md:eval\_args(\[2, `pow(2, struct('md:native', sub(2, 1), [1]))`\], \[2, 2\])

### md:apply(add, \[2, 2\], ?K16)

- md:apply(add, \[2, 2\], 4)

### md:calculate(add, \[2, 2\], ?L16)

- md:calculate(add, \[2, 2\], 4)

### md:compare(eq, 1, `add(2, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:compare(eq, 2, `add(2, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:compare(eq, 3, `add(2, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:compare(eq, 0, `add(3, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:eval(`add(3, pow(2, struct('md:native', sub(2, 1), [1])))`, ?M16)

- md:eval(`add(3, pow(2, struct('md:native', sub(2, 1), [1])))`, 5)

### md:eval\_args(\[3, `pow(2, struct('md:native', sub(2, 1), [1]))`\], ?N16)

- md:eval\_args(\[3, `pow(2, struct('md:native', sub(2, 1), [1]))`\], \[3, 2\])

### md:apply(add, \[3, 2\], ?O16)

- md:apply(add, \[3, 2\], 5)

### md:calculate(add, \[3, 2\], ?P16)

- md:calculate(add, \[3, 2\], 5)

### md:compare(eq, 1, `add(3, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:compare(eq, 2, `add(3, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### md:compare(eq, 3, `add(3, pow(2, struct('md:native', sub(2, 1), [1])))`)

No.

### bins(alternating, 1, ?T6, 0, ?U6, ?V6)

- bins(alternating, 1, 0, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 1, 0, -2.0e0, 0.0e0)
- bins(alternating, 1, 2, 0, 2.0e0, 0.0e0)
- bins(alternating, 1, 3, 0, -2.0e0, 0.0e0)

### md:number(2.0e0)

Yes.

### md:is(?H8, md:native(`add(add(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]))

- md:is(4.0e0, md:native(`add(add(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`add(add(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]), ?Q16)

- md:eval(md:native(`add(add(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]), 4.0e0)

### md:all\_native(\[2.0e0, 2.0e0, 0.0e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]), ?R16)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 0.0e0, 2.0e0\])

Yes.

### md:all\_native(\[0.0e0, 2.0e0\])

Yes.

### md:number(-2.0e0)

Yes.

### md:is(?H8, md:native(`add(add(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]))

- md:is(-4.0e0, md:native(`add(add(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`add(add(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]), ?S16)

- md:eval(md:native(`add(add(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]), -4.0e0)

### md:all\_native(\[-2.0e0, -2.0e0, 0.0e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]), ?T16)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 0.0e0, -2.0e0\])

Yes.

### md:all\_native(\[0.0e0, -2.0e0\])

Yes.

### bins(ramp, 1, ?T6, 1, ?U6, ?V6)

- bins(ramp, 1, 0, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 1, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 2, 1, -4.0e0, 0.0e0)
- bins(ramp, 1, 3, 1, -4.0e0, 0.0e0)

### md:is(?T7, `div(struct('md:native', mul('pi', 1), [1]), pow(2, 1))`)

- md:is(1.5707963267948966e0, `div(struct('md:native', mul('pi', 1), [1]), pow(2, 1))`)

### md:eval(`div(struct('md:native', mul('pi', 1), [1]), pow(2, 1))`, ?U16)

- md:eval(`div(struct('md:native', mul('pi', 1), [1]), pow(2, 1))`, 1.5707963267948966e0)

### md:eval\_args(\[md:native(`mul('pi', 1)`, \[1\]), `pow(2, 1)`\], ?V16)

- md:eval\_args(\[md:native(`mul('pi', 1)`, \[1\]), `pow(2, 1)`\], \[3.141592653589793e0, 2\])

### md:eval(md:native(`mul('pi', 1)`, \[1\]), ?W16)

- md:eval(md:native(`mul('pi', 1)`, \[1\]), 3.141592653589793e0)

### md:apply(div, \[3.141592653589793e0, 2\], ?X16)

- md:apply(div, \[3.141592653589793e0, 2\], 1.5707963267948966e0)

### md:floats(\[3.141592653589793e0, 2\], \[?Y16, ?Z16\])

- md:floats(\[3.141592653589793e0, 2\], \[3.141592653589793e0, 2.0e0\])

### md:is(?H8, md:native(`add(add(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]))

- md:is(-4.0e0, md:native(`add(add(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]))

### md:eval(md:native(`add(add(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]), ?A17)

- md:eval(md:native(`add(add(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]), -4.0e0)

### md:all\_native(\[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\])

Yes.

### md:all\_native(\[1.5707963267948966e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]))

- md:is(4.0e0, md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]), ?B17)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]), 4.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\])

Yes.

### md:all\_native(\[1.5707963267948966e0, -4.0e0\])

Yes.

### bins(alternating, 1, ?T6, 1, ?U6, ?V6)

- bins(alternating, 1, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 1, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 2, 1, 0.0e0, 0.0e0)
- bins(alternating, 1, 3, 1, 0.0e0, 0.0e0)

### md:is(?H8, md:native(`add(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

- md:is(0.0e0, md:native(`add(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

### md:eval(md:native(`add(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), ?C17)

- md:eval(md:native(`add(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), ?D17)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), 0.0e0)

### bins(ramp, 2, ?T6, 2, ?U6, ?V6)

- bins(ramp, 2, 0, 2, -4.0e0, 0.0e0)
- bins(ramp, 2, 1, 2, -4.0e0, 0.0e0)

### md:is(?W6, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?E17)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 3)

Yes.

### md:compare(eq, 0, `add(0, pow(2, struct('md:native', sub(2, 2), [2])))`)

No.

### md:eval(`add(0, pow(2, struct('md:native', sub(2, 2), [2])))`, ?F17)

- md:eval(`add(0, pow(2, struct('md:native', sub(2, 2), [2])))`, 1)

### md:eval\_args(\[0, `pow(2, struct('md:native', sub(2, 2), [2]))`\], ?G17)

- md:eval\_args(\[0, `pow(2, struct('md:native', sub(2, 2), [2]))`\], \[0, 1\])

### md:eval(`pow(2, struct('md:native', sub(2, 2), [2]))`, ?H17)

- md:eval(`pow(2, struct('md:native', sub(2, 2), [2]))`, 1)

### md:eval\_args(\[2, md:native(`sub(2, 2)`, \[2\])\], ?I17)

- md:eval\_args(\[2, md:native(`sub(2, 2)`, \[2\])\], \[2, 0\])

### md:eval(md:native(`sub(2, 2)`, \[2\]), ?J17)

- md:eval(md:native(`sub(2, 2)`, \[2\]), 0)

### md:apply(add, \[0, 1\], ?K17)

- md:apply(add, \[0, 1\], 1)

### md:calculate(add, \[0, 1\], ?L17)

- md:calculate(add, \[0, 1\], 1)

### md:order(0, 1, ?M17)

- md:order(0, 1, "\<")

### md:srl\_compare(0, 1, ?N17)

- md:srl\_compare(0, 1, "\<")

### md:compare(eq, 1, `add(0, pow(2, struct('md:native', sub(2, 2), [2])))`)

Yes.

### md:order(1, 1, ?O17)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?P17)

- md:srl\_compare(1, 1, "=")

### md:compare(lt, 0, `pow(2, struct('md:native', sub(2, 2), [2]))`)

Yes.

### md:is(?T7, `div(struct('md:native', mul('pi', 2), [2]), pow(2, 2))`)

- md:is(1.5707963267948966e0, `div(struct('md:native', mul('pi', 2), [2]), pow(2, 2))`)

### md:eval(`div(struct('md:native', mul('pi', 2), [2]), pow(2, 2))`, ?Q17)

- md:eval(`div(struct('md:native', mul('pi', 2), [2]), pow(2, 2))`, 1.5707963267948966e0)

### md:eval\_args(\[md:native(`mul('pi', 2)`, \[2\]), `pow(2, 2)`\], ?R17)

- md:eval\_args(\[md:native(`mul('pi', 2)`, \[2\]), `pow(2, 2)`\], \[6.283185307179586e0, 4\])

### md:eval(md:native(`mul('pi', 2)`, \[2\]), ?S17)

- md:eval(md:native(`mul('pi', 2)`, \[2\]), 6.283185307179586e0)

### md:eval(`pow(2, 2)`, ?T17)

- md:eval(`pow(2, 2)`, 4)

### md:eval\_args(\[2, 2\], ?U17)

- md:eval\_args(\[2, 2\], \[2, 2\])

### md:apply(div, \[6.283185307179586e0, 4\], ?V17)

- md:apply(div, \[6.283185307179586e0, 4\], 1.5707963267948966e0)

### md:floats(\[6.283185307179586e0, 4\], \[?W17, ?X17\])

- md:floats(\[6.283185307179586e0, 4\], \[6.283185307179586e0, 4.0e0\])

### md:floats(\[4\], \[?Y17\])

- md:floats(\[4\], \[4.0e0\])

### md:float(4, ?Z17)

- md:float(4, 4.0e0)

### md:compare(eq, 0, `add(1, pow(2, struct('md:native', sub(2, 2), [2])))`)

No.

### md:eval(`add(1, pow(2, struct('md:native', sub(2, 2), [2])))`, ?A18)

- md:eval(`add(1, pow(2, struct('md:native', sub(2, 2), [2])))`, 2)

### md:eval\_args(\[1, `pow(2, struct('md:native', sub(2, 2), [2]))`\], ?B18)

- md:eval\_args(\[1, `pow(2, struct('md:native', sub(2, 2), [2]))`\], \[1, 1\])

### md:apply(add, \[1, 1\], ?C18)

- md:apply(add, \[1, 1\], 2)

### md:calculate(add, \[1, 1\], ?D18)

- md:calculate(add, \[1, 1\], 2)

### md:compare(eq, 1, `add(1, pow(2, struct('md:native', sub(2, 2), [2])))`)

No.

### bins(alternating, 2, ?T6, 2, ?U6, ?V6)

- bins(alternating, 2, 0, 2, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 2, 0.0e0, 0.0e0)

### bins(ramp, 2, ?T6, 0, ?U6, ?V6)

- bins(ramp, 2, 0, 0, 12.0e0, 0.0e0)
- bins(ramp, 2, 1, 0, 16.0e0, 0.0e0)

### md:is(?T7, `div(struct('md:native', mul('pi', 0), [0]), pow(2, 2))`)

- md:is(0.0e0, `div(struct('md:native', mul('pi', 0), [0]), pow(2, 2))`)

### md:eval(`div(struct('md:native', mul('pi', 0), [0]), pow(2, 2))`, ?E18)

- md:eval(`div(struct('md:native', mul('pi', 0), [0]), pow(2, 2))`, 0.0e0)

### md:eval\_args(\[md:native(`mul('pi', 0)`, \[0\]), `pow(2, 2)`\], ?F18)

- md:eval\_args(\[md:native(`mul('pi', 0)`, \[0\]), `pow(2, 2)`\], \[0.0e0, 4\])

### md:apply(div, \[0.0e0, 4\], ?G18)

- md:apply(div, \[0.0e0, 4\], 0.0e0)

### md:floats(\[0.0e0, 4\], \[?H18, ?I18\])

- md:floats(\[0.0e0, 4\], \[0.0e0, 4.0e0\])

### md:number(12.0e0)

Yes.

### md:number(16.0e0)

Yes.

### md:is(?H8, md:native(`add(add(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]))

- md:is(28.0e0, md:native(`add(add(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`add(add(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]), ?J18)

- md:eval(md:native(`add(add(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]), 28.0e0)

### md:all\_native(\[12.0e0, 16.0e0, 0.0e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]), ?K18)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 0.0e0, 16.0e0\])

Yes.

### md:all\_native(\[0.0e0, 16.0e0\])

Yes.

### bins(alternating, 2, ?T6, 0, ?U6, ?V6)

- bins(alternating, 2, 0, 0, 4.0e0, 0.0e0)
- bins(alternating, 2, 1, 0, -4.0e0, 0.0e0)

### md:is(?H8, md:native(`add(add(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]))

- md:is(0.0e0, md:native(`add(add(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`add(add(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]), ?L18)

- md:eval(md:native(`add(add(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]), 0.0e0)

### md:all\_native(\[4.0e0, -4.0e0, 0.0e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]), ?M18)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 0.0e0, -4.0e0\])

Yes.

### md:all\_native(\[0.0e0, -4.0e0\])

Yes.

### bins(ramp, 2, ?T6, 1, ?U6, ?V6)

- bins(ramp, 2, 0, 1, -4.0e0, 4.0e0)
- bins(ramp, 2, 1, 1, -4.0e0, 4.0e0)

### md:is(?T7, `div(struct('md:native', mul('pi', 1), [1]), pow(2, 2))`)

- md:is(0.7853981633974483e0, `div(struct('md:native', mul('pi', 1), [1]), pow(2, 2))`)

### md:eval(`div(struct('md:native', mul('pi', 1), [1]), pow(2, 2))`, ?N18)

- md:eval(`div(struct('md:native', mul('pi', 1), [1]), pow(2, 2))`, 0.7853981633974483e0)

### md:eval\_args(\[md:native(`mul('pi', 1)`, \[1\]), `pow(2, 2)`\], ?O18)

- md:eval\_args(\[md:native(`mul('pi', 1)`, \[1\]), `pow(2, 2)`\], \[3.141592653589793e0, 4\])

### md:apply(div, \[3.141592653589793e0, 4\], ?P18)

- md:apply(div, \[3.141592653589793e0, 4\], 0.7853981633974483e0)

### md:floats(\[3.141592653589793e0, 4\], \[?Q18, ?R18\])

- md:floats(\[3.141592653589793e0, 4\], \[3.141592653589793e0, 4.0e0\])

### md:is(?H8, md:native(`add(add(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]))

- md:is(-4.0e0, md:native(`add(add(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]))

### md:eval(md:native(`add(add(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]), ?S18)

- md:eval(md:native(`add(add(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]), -4.0e0)

### md:all\_native(\[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\])

Yes.

### md:all\_native(\[0.7853981633974483e0, 4.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]))

- md:is(9.65685424949238e0, md:native(`sub(add(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]))

### md:eval(md:native(`sub(add(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]), ?T18)

- md:eval(md:native(`sub(add(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]), 9.65685424949238e0)

### md:all\_native(\[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\])

Yes.

### md:all\_native(\[0.7853981633974483e0, -4.0e0\])

Yes.

### bins(alternating, 2, ?T6, 1, ?U6, ?V6)

- bins(alternating, 2, 0, 1, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 1, 0.0e0, 0.0e0)

### md:is(?H8, md:native(`add(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

- md:is(0.0e0, md:native(`add(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

### md:eval(md:native(`add(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), ?U18)

- md:eval(md:native(`add(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\])

Yes.

### md:all\_native(\[0.7853981633974483e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), ?V18)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), 0.0e0)

### bins(ramp, 3, ?T6, 2, ?U6, ?V6)

- bins(ramp, 3, 0, 2, -4.0e0, 4.0e0)

### md:is(?W6, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?W18)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:all\_native(\[3\])

Yes.

### md:compare(le, 4, 3)

No.

### md:order(4, 3, ?X18)

- md:order(4, 3, "\>")

### md:srl\_compare(4, 3, ?Y18)

- md:srl\_compare(4, 3, "\>")

### bins(alternating, 3, ?T6, 2, ?U6, ?V6)

- bins(alternating, 3, 0, 2, 0.0e0, 0.0e0)

### bins(ramp, 2, ?T6, 3, ?U6, ?V6)

- bins(ramp, 2, 0, 3, -3.9999999999999996e0, -4.0e0)
- bins(ramp, 2, 1, 3, -3.9999999999999996e0, -4.0e0)

### md:is(?T7, `div(struct('md:native', mul('pi', 3), [3]), pow(2, 2))`)

- md:is(2.356194490192345e0, `div(struct('md:native', mul('pi', 3), [3]), pow(2, 2))`)

### md:eval(`div(struct('md:native', mul('pi', 3), [3]), pow(2, 2))`, ?Z18)

- md:eval(`div(struct('md:native', mul('pi', 3), [3]), pow(2, 2))`, 2.356194490192345e0)

### md:eval\_args(\[md:native(`mul('pi', 3)`, \[3\]), `pow(2, 2)`\], ?A19)

- md:eval\_args(\[md:native(`mul('pi', 3)`, \[3\]), `pow(2, 2)`\], \[9.42477796076938e0, 4\])

### md:eval(md:native(`mul('pi', 3)`, \[3\]), ?B19)

- md:eval(md:native(`mul('pi', 3)`, \[3\]), 9.42477796076938e0)

### md:apply(div, \[9.42477796076938e0, 4\], ?C19)

- md:apply(div, \[9.42477796076938e0, 4\], 2.356194490192345e0)

### md:floats(\[9.42477796076938e0, 4\], \[?D19, ?E19\])

- md:floats(\[9.42477796076938e0, 4\], \[9.42477796076938e0, 4.0e0\])

### md:is(?H8, md:native(`add(add(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]))

- md:is(-4.0e0, md:native(`add(add(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]))

### md:eval(md:native(`add(add(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]), ?F19)

- md:eval(md:native(`add(add(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]), -4.0e0)

### md:all\_native(\[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\])

Yes.

### md:all\_native(\[2.356194490192345e0, -4.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]))

- md:is(1.6568542494923797e0, md:native(`sub(add(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]))

### md:eval(md:native(`sub(add(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]), ?G19)

- md:eval(md:native(`sub(add(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]), 1.6568542494923797e0)

### md:all\_native(\[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\])

Yes.

### md:all\_native(\[2.356194490192345e0, -3.9999999999999996e0\])

Yes.

### bins(alternating, 2, ?T6, 3, ?U6, ?V6)

- bins(alternating, 2, 0, 3, 0.0e0, 0.0e0)
- bins(alternating, 2, 1, 3, 0.0e0, 0.0e0)

### md:is(?H8, md:native(`add(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

- md:is(0.0e0, md:native(`add(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

### md:eval(md:native(`add(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), ?H19)

- md:eval(md:native(`add(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), 0.0e0)

### md:all\_native(\[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\])

Yes.

### md:all\_native(\[2.356194490192345e0, 0.0e0\])

Yes.

### md:is(?J8, md:native(`sub(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

### md:eval(md:native(`sub(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), ?I19)

- md:eval(md:native(`sub(add(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), 0.0e0)

### bins(ramp, 3, ?T6, 6, ?U6, ?V6)

- bins(ramp, 3, 0, 6, -3.9999999999999996e0, -4.0e0)

### bins(alternating, 3, ?T6, 6, ?U6, ?V6)

- bins(alternating, 3, 0, 6, 0.0e0, 0.0e0)

### bins(ramp, 3, ?T6, 4, ?U6, ?V6)

- bins(ramp, 3, 0, 4, -4.0e0, 0.0e0)

### bins(alternating, 3, ?T6, 4, ?U6, ?V6)

- bins(alternating, 3, 0, 4, 8.0e0, 0.0e0)

### bins(ramp, 3, ?T6, 5, ?U6, ?V6)

- bins(ramp, 3, 0, 5, -3.9999999999999996e0, -1.6568542494923801e0)

### bins(alternating, 3, ?T6, 5, ?U6, ?V6)

- bins(alternating, 3, 0, 5, 0.0e0, 0.0e0)

### bins(ramp, 3, ?T6, 0, ?U6, ?V6)

- bins(ramp, 3, 0, 0, 28.0e0, 0.0e0)

### bins(alternating, 3, ?T6, 0, ?U6, ?V6)

- bins(alternating, 3, 0, 0, 0.0e0, 0.0e0)

### bins(ramp, 3, ?T6, 1, ?U6, ?V6)

- bins(ramp, 3, 0, 1, -4.0e0, 9.65685424949238e0)

### bins(alternating, 3, ?T6, 1, ?U6, ?V6)

- bins(alternating, 3, 0, 1, 0.0e0, 0.0e0)

### bins(ramp, 3, ?T6, 3, ?U6, ?V6)

- bins(ramp, 3, 0, 3, -4.0e0, 1.6568542494923797e0)

### bins(alternating, 3, ?T6, 3, ?U6, ?V6)

- bins(alternating, 3, 0, 3, 0.0e0, 0.0e0)

### bins(ramp, 3, ?T6, 7, ?U6, ?V6)

- bins(ramp, 3, 0, 7, -3.9999999999999987e0, -9.65685424949238e0)

### bins(alternating, 3, ?T6, 7, ?U6, ?V6)

- bins(alternating, 3, 0, 7, 0.0e0, 0.0e0)

### md:is(?J19, `add(0, pow(2, 0))`)

- md:is(1, `add(0, pow(2, 0))`)

### md:eval(`add(0, pow(2, 0))`, ?K19)

- md:eval(`add(0, pow(2, 0))`, 1)

### md:eval\_args(\[0, `pow(2, 0)`\], ?L19)

- md:eval\_args(\[0, `pow(2, 0)`\], \[0, 1\])

### md:is(?M19, md:native(`sub(sub(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]))

- md:is(-4.0e0, md:native(`sub(sub(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]))

### md:eval(md:native(`sub(sub(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]), ?N19)

- md:eval(md:native(`sub(sub(0, mul(4, cos(0.0))), mul(0, sin(0.0)))`, \[0, 4, 0.0e0, 0\]), -4.0e0)

### md:is(?O19, md:native(`add(sub(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]))

- md:is(0.0e0, md:native(`add(sub(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]))

### md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]), ?P19)

- md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(4, sin(0.0)))`, \[0, 0, 0.0e0, 4\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]))

- md:is(-4.0e0, md:native(`sub(sub(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]))

### md:eval(md:native(`sub(sub(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]), ?Q19)

- md:eval(md:native(`sub(sub(1, mul(5, cos(0.0))), mul(0, sin(0.0)))`, \[1, 5, 0.0e0, 0\]), -4.0e0)

### md:is(?O19, md:native(`add(sub(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]))

- md:is(0.0e0, md:native(`add(sub(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]))

### md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]), ?R19)

- md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(5, sin(0.0)))`, \[0, 0, 0.0e0, 5\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]))

- md:is(-4.0e0, md:native(`sub(sub(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]))

### md:eval(md:native(`sub(sub(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]), ?S19)

- md:eval(md:native(`sub(sub(2, mul(6, cos(0.0))), mul(0, sin(0.0)))`, \[2, 6, 0.0e0, 0\]), -4.0e0)

### md:is(?O19, md:native(`add(sub(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]))

- md:is(0.0e0, md:native(`add(sub(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]))

### md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]), ?T19)

- md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(6, sin(0.0)))`, \[0, 0, 0.0e0, 6\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]))

- md:is(-4.0e0, md:native(`sub(sub(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]))

### md:eval(md:native(`sub(sub(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]), ?U19)

- md:eval(md:native(`sub(sub(3, mul(7, cos(0.0))), mul(0, sin(0.0)))`, \[3, 7, 0.0e0, 0\]), -4.0e0)

### md:is(?O19, md:native(`add(sub(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]))

- md:is(0.0e0, md:native(`add(sub(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]))

### md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]), ?V19)

- md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(7, sin(0.0)))`, \[0, 0, 0.0e0, 7\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]))

- md:is(0.0e0, md:native(`sub(sub(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]))

### md:eval(md:native(`sub(sub(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]), ?W19)

- md:eval(md:native(`sub(sub(1, mul(1, cos(0.0))), mul(0, sin(0.0)))`, \[1, 1, 0.0e0, 0\]), 0.0e0)

### md:is(?O19, md:native(`add(sub(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]))

- md:is(0.0e0, md:native(`add(sub(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]))

### md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]), ?X19)

- md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(1, sin(0.0)))`, \[0, 0, 0.0e0, 1\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]))

- md:is(0.0e0, md:native(`sub(sub(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]))

### md:eval(md:native(`sub(sub(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]), ?Y19)

- md:eval(md:native(`sub(sub(-1, mul(-1, cos(0.0))), mul(0, sin(0.0)))`, \[-1, -1, 0.0e0, 0\]), 0.0e0)

### md:is(?O19, md:native(`add(sub(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]))

- md:is(0.0e0, md:native(`add(sub(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]))

### md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]), ?Z19)

- md:eval(md:native(`add(sub(0, mul(0, cos(0.0))), mul(-1, sin(0.0)))`, \[0, 0, 0.0e0, -1\]), 0.0e0)

### md:is(?J19, `add(0, pow(2, 1))`)

- md:is(2, `add(0, pow(2, 1))`)

### md:eval(`add(0, pow(2, 1))`, ?A20)

- md:eval(`add(0, pow(2, 1))`, 2)

### md:eval\_args(\[0, `pow(2, 1)`\], ?B20)

- md:eval\_args(\[0, `pow(2, 1)`\], \[0, 2\])

### md:is(?M19, md:native(`sub(sub(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]))

- md:is(-4.0e0, md:native(`sub(sub(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]), ?C20)

- md:eval(md:native(`sub(sub(4.0, mul(8.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, 8.0e0, 0.0e0, 0.0e0\]), -4.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]), ?D20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(8.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 8.0e0\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]))

- md:is(-4.0e0, md:native(`sub(sub(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]), ?E20)

- md:eval(md:native(`sub(sub(6.0, mul(10.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[6.0e0, 10.0e0, 0.0e0, 0.0e0\]), -4.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]), ?F20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(10.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 10.0e0\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(sub(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]), ?G20)

- md:eval(md:native(`sub(sub(2.0, mul(2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[2.0e0, 2.0e0, 0.0e0, 0.0e0\]), 0.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]), ?H20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 2.0e0\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(sub(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]), ?I20)

- md:eval(md:native(`sub(sub(-2.0, mul(-2.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[-2.0e0, -2.0e0, 0.0e0, 0.0e0\]), 0.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]), ?J20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-2.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -2.0e0\]), 0.0e0)

### md:is(?J19, `add(1, pow(2, 1))`)

- md:is(3, `add(1, pow(2, 1))`)

### md:eval(`add(1, pow(2, 1))`, ?K20)

- md:eval(`add(1, pow(2, 1))`, 3)

### md:eval\_args(\[1, `pow(2, 1)`\], ?L20)

- md:eval\_args(\[1, `pow(2, 1)`\], \[1, 2\])

### md:is(?M19, md:native(`sub(sub(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]))

- md:is(-3.9999999999999996e0, md:native(`sub(sub(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]), ?M20)

- md:eval(md:native(`sub(sub(-4.0, mul(-4.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[-4.0e0, -4.0e0, 1.5707963267948966e0, 0.0e0\]), -3.9999999999999996e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]))

- md:is(-4.0e0, md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]), ?N20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(-4.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, -4.0e0\]), -4.0e0)

### md:is(?M19, md:native(`sub(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), ?O20)

- md:eval(md:native(`sub(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), 0.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), ?P20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(1.5707963267948966))), mul(0.0, sin(1.5707963267948966)))`, \[0.0e0, 0.0e0, 1.5707963267948966e0, 0.0e0\]), 0.0e0)

### md:is(?J19, `add(2, pow(2, 2))`)

- md:is(6, `add(2, pow(2, 2))`)

### md:eval(`add(2, pow(2, 2))`, ?Q20)

- md:eval(`add(2, pow(2, 2))`, 6)

### md:eval\_args(\[2, `pow(2, 2)`\], ?R20)

- md:eval\_args(\[2, `pow(2, 2)`\], \[2, 4\])

### md:is(?J19, `add(0, pow(2, 2))`)

- md:is(4, `add(0, pow(2, 2))`)

### md:eval(`add(0, pow(2, 2))`, ?S20)

- md:eval(`add(0, pow(2, 2))`, 4)

### md:eval\_args(\[0, `pow(2, 2)`\], ?T20)

- md:eval\_args(\[0, `pow(2, 2)`\], \[0, 4\])

### md:is(?M19, md:native(`sub(sub(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]))

- md:is(-4.0e0, md:native(`sub(sub(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]), ?U20)

- md:eval(md:native(`sub(sub(12.0, mul(16.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[12.0e0, 16.0e0, 0.0e0, 0.0e0\]), -4.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]), ?V20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(16.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, 16.0e0\]), 0.0e0)

### md:is(?M19, md:native(`sub(sub(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]))

- md:is(8.0e0, md:native(`sub(sub(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]), ?W20)

- md:eval(md:native(`sub(sub(4.0, mul(-4.0, cos(0.0))), mul(0.0, sin(0.0)))`, \[4.0e0, -4.0e0, 0.0e0, 0.0e0\]), 8.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]), ?X20)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.0))), mul(-4.0, sin(0.0)))`, \[0.0e0, 0.0e0, 0.0e0, -4.0e0\]), 0.0e0)

### md:is(?J19, `add(1, pow(2, 2))`)

- md:is(5, `add(1, pow(2, 2))`)

### md:eval(`add(1, pow(2, 2))`, ?Y20)

- md:eval(`add(1, pow(2, 2))`, 5)

### md:eval\_args(\[1, `pow(2, 2)`\], ?Z20)

- md:eval\_args(\[1, `pow(2, 2)`\], \[1, 4\])

### md:is(?M19, md:native(`sub(sub(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]))

- md:is(-3.9999999999999996e0, md:native(`sub(sub(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]))

### md:eval(md:native(`sub(sub(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]), ?A21)

- md:eval(md:native(`sub(sub(-4.0, mul(-4.0, cos(0.7853981633974483))), mul(4.0, sin(0.7853981633974483)))`, \[-4.0e0, -4.0e0, 0.7853981633974483e0, 4.0e0\]), -3.9999999999999996e0)

### md:is(?O19, md:native(`add(sub(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]))

- md:is(-1.6568542494923801e0, md:native(`add(sub(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]))

### md:eval(md:native(`add(sub(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]), ?B21)

- md:eval(md:native(`add(sub(4.0, mul(4.0, cos(0.7853981633974483))), mul(-4.0, sin(0.7853981633974483)))`, \[4.0e0, 4.0e0, 0.7853981633974483e0, -4.0e0\]), -1.6568542494923801e0)

### md:is(?M19, md:native(`sub(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), ?C21)

- md:eval(md:native(`sub(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), 0.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), ?D21)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(0.7853981633974483))), mul(0.0, sin(0.7853981633974483)))`, \[0.0e0, 0.0e0, 0.7853981633974483e0, 0.0e0\]), 0.0e0)

### md:is(?J19, `add(3, pow(2, 2))`)

- md:is(7, `add(3, pow(2, 2))`)

### md:eval(`add(3, pow(2, 2))`, ?E21)

- md:eval(`add(3, pow(2, 2))`, 7)

### md:eval\_args(\[3, `pow(2, 2)`\], ?F21)

- md:eval\_args(\[3, `pow(2, 2)`\], \[3, 4\])

### md:is(?M19, md:native(`sub(sub(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]))

- md:is(-3.9999999999999987e0, md:native(`sub(sub(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]))

### md:eval(md:native(`sub(sub(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]), ?G21)

- md:eval(md:native(`sub(sub(-3.9999999999999996, mul(-3.9999999999999996, cos(2.356194490192345))), mul(-4.0, sin(2.356194490192345)))`, \[-3.9999999999999996e0, -3.9999999999999996e0, 2.356194490192345e0, -4.0e0\]), -3.9999999999999987e0)

### md:is(?O19, md:native(`add(sub(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]))

- md:is(-9.65685424949238e0, md:native(`add(sub(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]))

### md:eval(md:native(`add(sub(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]), ?H21)

- md:eval(md:native(`add(sub(-4.0, mul(-4.0, cos(2.356194490192345))), mul(-3.9999999999999996, sin(2.356194490192345)))`, \[-4.0e0, -4.0e0, 2.356194490192345e0, -3.9999999999999996e0\]), -9.65685424949238e0)

### md:is(?M19, md:native(`sub(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

- md:is(0.0e0, md:native(`sub(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

### md:eval(md:native(`sub(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), ?I21)

- md:eval(md:native(`sub(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), 0.0e0)

### md:is(?O19, md:native(`add(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

- md:is(0.0e0, md:native(`add(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]))

### md:eval(md:native(`add(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), ?J21)

- md:eval(md:native(`add(sub(0.0, mul(0.0, cos(2.356194490192345))), mul(0.0, sin(2.356194490192345)))`, \[0.0e0, 0.0e0, 2.356194490192345e0, 0.0e0\]), 0.0e0)

### check 1 holds(?K21, ?L21, ?M21, ?N21)

- check 1 holds(ramp, 2, -4, 4)
- check 1 holds(alternating, 2, 0, 0)
- check 1 holds(ramp, 6, -4, -4)
- check 1 holds(alternating, 6, 0, 0)
- check 1 holds(ramp, 4, -4, 0)
- check 1 holds(alternating, 4, 8, 0)
- check 1 holds(ramp, 5, -4, -1.65685425)
- check 1 holds(alternating, 5, 0, 0)
- check 1 holds(ramp, 0, 28, 0)
- check 1 holds(alternating, 0, 0, 0)
- check 1 holds(ramp, 1, -4, 9.65685425)
- check 1 holds(alternating, 1, 0, 0)
- check 1 holds(ramp, 3, -4, 1.65685425)
- check 1 holds(alternating, 3, 0, 0)
- check 1 holds(ramp, 7, -4, -9.65685425)
- check 1 holds(alternating, 7, 0, 0)

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, ?P21)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], ?Q21)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`, ?R21)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)`\], ?S21)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)`, ?T21)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 0)`, \[2, 0\]), 4\], ?U21)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 0)`, \[2, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 0)`, \[2, 0\]), ?V21)

- md:eval(md:native(`mul(mul('pi', 2), 0)`, \[2, 0\]), 0.0e0)

### md:all\_native(\[2, 0\])

Yes.

### md:apply(cos, \[0.0e0\], ?W21)

- md:apply(cos, \[0.0e0\], 1.0e0)

### md:floats(\[0.0e0\], \[?X21\])

- md:floats(\[0.0e0\], \[0.0e0\])

### md:apply(mul, \[0, 1.0e0\], ?Y21)

- md:apply(mul, \[0, 1.0e0\], 0.0e0)

### md:floats(\[0, 1.0e0\], \[?Z21, ?A22\])

- md:floats(\[0, 1.0e0\], \[0.0e0, 1.0e0\])

### md:float(0, ?B22)

- md:float(0, 0.0e0)

### md:floats(\[1.0e0\], \[?C22\])

- md:floats(\[1.0e0\], \[1.0e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

- md:is(6.123233995736766e-17, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, ?D22)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, 6.123233995736766e-17)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], ?E22)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], \[1, 6.123233995736766e-17\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`, ?F22)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`, 6.123233995736766e-17)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)`\], ?G22)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)`\], \[1.5707963267948966e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)`, ?H22)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)`, 1.5707963267948966e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 1)`, \[2, 1\]), 4\], ?I22)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 1)`, \[2, 1\]), 4\], \[6.283185307179586e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 1)`, \[2, 1\]), ?J22)

- md:eval(md:native(`mul(mul('pi', 2), 1)`, \[2, 1\]), 6.283185307179586e0)

### md:all\_native(\[2, 1\])

Yes.

### md:apply(cos, \[1.5707963267948966e0\], ?K22)

- md:apply(cos, \[1.5707963267948966e0\], 6.123233995736766e-17)

### md:floats(\[1.5707963267948966e0\], \[?L22\])

- md:floats(\[1.5707963267948966e0\], \[1.5707963267948966e0\])

### md:apply(mul, \[1, 6.123233995736766e-17\], ?M22)

- md:apply(mul, \[1, 6.123233995736766e-17\], 6.123233995736766e-17)

### md:floats(\[1, 6.123233995736766e-17\], \[?N22, ?O22\])

- md:floats(\[1, 6.123233995736766e-17\], \[1.0e0, 6.123233995736766e-17\])

### md:floats(\[6.123233995736766e-17\], \[?P22\])

- md:floats(\[6.123233995736766e-17\], \[6.123233995736766e-17\])

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

- md:is(-2.0e0, `mul(2, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, ?Q22)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, -2.0e0)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], ?R22)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], \[2, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`, ?S22)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)`\], ?T22)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)`\], \[3.141592653589793e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)`, ?U22)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)`, 3.141592653589793e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 2)`, \[2, 2\]), 4\], ?V22)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 2)`, \[2, 2\]), 4\], \[12.566370614359172e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 2)`, \[2, 2\]), ?W22)

- md:eval(md:native(`mul(mul('pi', 2), 2)`, \[2, 2\]), 12.566370614359172e0)

### md:all\_native(\[2, 2\])

Yes.

### md:apply(div, \[12.566370614359172e0, 4\], ?X22)

- md:apply(div, \[12.566370614359172e0, 4\], 3.141592653589793e0)

### md:floats(\[12.566370614359172e0, 4\], \[?Y22, ?Z22\])

- md:floats(\[12.566370614359172e0, 4\], \[12.566370614359172e0, 4.0e0\])

### md:apply(cos, \[3.141592653589793e0\], ?A23)

- md:apply(cos, \[3.141592653589793e0\], -1.0e0)

### md:floats(\[3.141592653589793e0\], \[?B23\])

- md:floats(\[3.141592653589793e0\], \[3.141592653589793e0\])

### md:apply(mul, \[2, -1.0e0\], ?C23)

- md:apply(mul, \[2, -1.0e0\], -2.0e0)

### md:floats(\[2, -1.0e0\], \[?D23, ?E23\])

- md:floats(\[2, -1.0e0\], \[2.0e0, -1.0e0\])

### md:floats(\[-1.0e0\], \[?F23\])

- md:floats(\[-1.0e0\], \[-1.0e0\])

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

- md:is(-5.51091059616309e-16, `mul(3, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, ?G23)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, -5.51091059616309e-16)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], ?H23)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], \[3, -1.8369701987210297e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`, ?I23)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`, -1.8369701987210297e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)`\], ?J23)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)`\], \[4.71238898038469e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)`, ?K23)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)`, 4.71238898038469e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 3)`, \[2, 3\]), 4\], ?L23)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 3)`, \[2, 3\]), 4\], \[18.84955592153876e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 3)`, \[2, 3\]), ?M23)

- md:eval(md:native(`mul(mul('pi', 2), 3)`, \[2, 3\]), 18.84955592153876e0)

### md:all\_native(\[2, 3\])

Yes.

### md:apply(div, \[18.84955592153876e0, 4\], ?N23)

- md:apply(div, \[18.84955592153876e0, 4\], 4.71238898038469e0)

### md:floats(\[18.84955592153876e0, 4\], \[?O23, ?P23\])

- md:floats(\[18.84955592153876e0, 4\], \[18.84955592153876e0, 4.0e0\])

### md:apply(cos, \[4.71238898038469e0\], ?Q23)

- md:apply(cos, \[4.71238898038469e0\], -1.8369701987210297e-16)

### md:floats(\[4.71238898038469e0\], \[?R23\])

- md:floats(\[4.71238898038469e0\], \[4.71238898038469e0\])

### md:apply(mul, \[3, -1.8369701987210297e-16\], ?S23)

- md:apply(mul, \[3, -1.8369701987210297e-16\], -5.51091059616309e-16)

### md:floats(\[3, -1.8369701987210297e-16\], \[?T23, ?U23\])

- md:floats(\[3, -1.8369701987210297e-16\], \[3.0e0, -1.8369701987210297e-16\])

### md:float(3, ?V23)

- md:float(3, 3.0e0)

### md:floats(\[-1.8369701987210297e-16\], \[?W23\])

- md:floats(\[-1.8369701987210297e-16\], \[-1.8369701987210297e-16\])

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

- md:is(4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, ?X23)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, 4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], ?Y23)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], \[4, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`, ?Z23)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)`\], ?A24)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)`\], \[6.283185307179586e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)`, ?B24)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)`, 6.283185307179586e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 4)`, \[2, 4\]), 4\], ?C24)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 4)`, \[2, 4\]), 4\], \[25.132741228718345e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 4)`, \[2, 4\]), ?D24)

- md:eval(md:native(`mul(mul('pi', 2), 4)`, \[2, 4\]), 25.132741228718345e0)

### md:all\_native(\[2, 4\])

Yes.

### md:apply(div, \[25.132741228718345e0, 4\], ?E24)

- md:apply(div, \[25.132741228718345e0, 4\], 6.283185307179586e0)

### md:floats(\[25.132741228718345e0, 4\], \[?F24, ?G24\])

- md:floats(\[25.132741228718345e0, 4\], \[25.132741228718345e0, 4.0e0\])

### md:apply(cos, \[6.283185307179586e0\], ?H24)

- md:apply(cos, \[6.283185307179586e0\], 1.0e0)

### md:floats(\[6.283185307179586e0\], \[?I24\])

- md:floats(\[6.283185307179586e0\], \[6.283185307179586e0\])

### md:apply(mul, \[4, 1.0e0\], ?J24)

- md:apply(mul, \[4, 1.0e0\], 4.0e0)

### md:floats(\[4, 1.0e0\], \[?K24, ?L24\])

- md:floats(\[4, 1.0e0\], \[4.0e0, 1.0e0\])

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

- md:is(1.5308084989341915e-15, `mul(5, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, ?M24)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, 1.5308084989341915e-15)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], ?N24)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], \[5, 3.061616997868383e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`, ?O24)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`, 3.061616997868383e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)`\], ?P24)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)`\], \[7.853981633974483e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)`, ?Q24)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)`, 7.853981633974483e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 5)`, \[2, 5\]), 4\], ?R24)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 5)`, \[2, 5\]), 4\], \[31.41592653589793e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 5)`, \[2, 5\]), ?S24)

- md:eval(md:native(`mul(mul('pi', 2), 5)`, \[2, 5\]), 31.41592653589793e0)

### md:all\_native(\[2, 5\])

Yes.

### md:apply(div, \[31.41592653589793e0, 4\], ?T24)

- md:apply(div, \[31.41592653589793e0, 4\], 7.853981633974483e0)

### md:floats(\[31.41592653589793e0, 4\], \[?U24, ?V24\])

- md:floats(\[31.41592653589793e0, 4\], \[31.41592653589793e0, 4.0e0\])

### md:apply(cos, \[7.853981633974483e0\], ?W24)

- md:apply(cos, \[7.853981633974483e0\], 3.061616997868383e-16)

### md:floats(\[7.853981633974483e0\], \[?X24\])

- md:floats(\[7.853981633974483e0\], \[7.853981633974483e0\])

### md:apply(mul, \[5, 3.061616997868383e-16\], ?Y24)

- md:apply(mul, \[5, 3.061616997868383e-16\], 1.5308084989341915e-15)

### md:floats(\[5, 3.061616997868383e-16\], \[?Z24, ?A25\])

- md:floats(\[5, 3.061616997868383e-16\], \[5.0e0, 3.061616997868383e-16\])

### md:float(5, ?B25)

- md:float(5, 5.0e0)

### md:floats(\[3.061616997868383e-16\], \[?C25\])

- md:floats(\[3.061616997868383e-16\], \[3.061616997868383e-16\])

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

- md:is(-6.0e0, `mul(6, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, ?D25)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, -6.0e0)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], ?E25)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], \[6, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`, ?F25)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)`\], ?G25)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)`\], \[9.42477796076938e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)`, ?H25)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)`, 9.42477796076938e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 6)`, \[2, 6\]), 4\], ?I25)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 6)`, \[2, 6\]), 4\], \[37.69911184307752e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 6)`, \[2, 6\]), ?J25)

- md:eval(md:native(`mul(mul('pi', 2), 6)`, \[2, 6\]), 37.69911184307752e0)

### md:all\_native(\[2, 6\])

Yes.

### md:apply(div, \[37.69911184307752e0, 4\], ?K25)

- md:apply(div, \[37.69911184307752e0, 4\], 9.42477796076938e0)

### md:floats(\[37.69911184307752e0, 4\], \[?L25, ?M25\])

- md:floats(\[37.69911184307752e0, 4\], \[37.69911184307752e0, 4.0e0\])

### md:apply(cos, \[9.42477796076938e0\], ?N25)

- md:apply(cos, \[9.42477796076938e0\], -1.0e0)

### md:floats(\[9.42477796076938e0\], \[?O25\])

- md:floats(\[9.42477796076938e0\], \[9.42477796076938e0\])

### md:apply(mul, \[6, -1.0e0\], ?P25)

- md:apply(mul, \[6, -1.0e0\], -6.0e0)

### md:floats(\[6, -1.0e0\], \[?Q25, ?R25\])

- md:floats(\[6, -1.0e0\], \[6.0e0, -1.0e0\])

### md:float(6, ?S25)

- md:float(6, 6.0e0)

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

- md:is(-3.000384657911015e-15, `mul(7, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, ?T25)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, -3.000384657911015e-15)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], ?U25)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], \[7, -4.286263797015736e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`, ?V25)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`, -4.286263797015736e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)`\], ?W25)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)`\], \[10.995574287564276e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)`, ?X25)

- md:eval(`div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)`, 10.995574287564276e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 2), 7)`, \[2, 7\]), 4\], ?Y25)

- md:eval\_args(\[md:native(`mul(mul('pi', 2), 7)`, \[2, 7\]), 4\], \[43.982297150257104e0, 4\])

### md:eval(md:native(`mul(mul('pi', 2), 7)`, \[2, 7\]), ?Z25)

- md:eval(md:native(`mul(mul('pi', 2), 7)`, \[2, 7\]), 43.982297150257104e0)

### md:all\_native(\[2, 7\])

Yes.

### md:apply(div, \[43.982297150257104e0, 4\], ?A26)

- md:apply(div, \[43.982297150257104e0, 4\], 10.995574287564276e0)

### md:floats(\[43.982297150257104e0, 4\], \[?B26, ?C26\])

- md:floats(\[43.982297150257104e0, 4\], \[43.982297150257104e0, 4.0e0\])

### md:apply(cos, \[10.995574287564276e0\], ?D26)

- md:apply(cos, \[10.995574287564276e0\], -4.286263797015736e-16)

### md:floats(\[10.995574287564276e0\], \[?E26\])

- md:floats(\[10.995574287564276e0\], \[10.995574287564276e0\])

### md:apply(mul, \[7, -4.286263797015736e-16\], ?F26)

- md:apply(mul, \[7, -4.286263797015736e-16\], -3.000384657911015e-15)

### md:floats(\[7, -4.286263797015736e-16\], \[?G26, ?H26\])

- md:floats(\[7, -4.286263797015736e-16\], \[7.0e0, -4.286263797015736e-16\])

### md:float(7, ?I26)

- md:float(7, 7.0e0)

### md:floats(\[-4.286263797015736e-16\], \[?J26\])

- md:floats(\[-4.286263797015736e-16\], \[-4.286263797015736e-16\])

### md:sum(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], ?K26)

- md:sum(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], -4.000000000000002e0)

### md:number(-4)

Yes.

### md:compare(lt, md:native(`abs(sub(-4.000000000000002, -4))`, \[-4.000000000000002e0, -4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-4.000000000000002, -4))`, \[-4.000000000000002e0, -4\]), ?L26)

- md:eval(md:native(`abs(sub(-4.000000000000002, -4))`, \[-4.000000000000002e0, -4\]), 1.7763568394002505e-15)

### md:all\_native(\[-4.000000000000002e0, -4\])

Yes.

### md:order(1.7763568394002505e-15, 0.0000001, ?M26)

- md:order(1.7763568394002505e-15, 0.0000001, "\<")

### md:floats(\[1.7763568394002505e-15, 0.0000001\], \[?N26, ?O26\])

- md:floats(\[1.7763568394002505e-15, 0.0000001\], \[1.7763568394002505e-15, 1e-07\])

### md:floats(\[0.0000001\], \[?P26\])

- md:floats(\[0.0000001\], \[1e-07\])

### md:float(0.0000001, ?Q26)

- md:float(0.0000001, 1e-07)

### md:srl\_float\_value(0.0000001, ?R26)

- md:srl\_float\_value(0.0000001, 1e-07)

### md:srl\_float\_operand(0.0000001)

No.

### md:srl\_decimal\_lexical(0.0000001, ?S26)

- md:srl\_decimal\_lexical(0.0000001, "0.0000001")

### md:srl\_decimal\_normal(0.0000001, `decimal(T26, U26)`)

- md:srl\_decimal\_normal(0.0000001, 0.0000001)

### md:srl\_decimal\_normal\_(1, 7, ?V26, ?W26)

- md:srl\_decimal\_normal\_(1, 7, 1, 7)

### md:srl\_point("1", 1, -6, ?X26)

- md:srl\_point("1", 1, -6, "0.0000001")

### md:srl\_zeros(6, ?Y26)

- md:srl\_zeros(6, "000000")

### md:srl\_zeros(5, ?Z26)

- md:srl\_zeros(5, "00000")

### md:srl\_zeros(4, ?A27)

- md:srl\_zeros(4, "0000")

### md:srl\_zeros(3, ?B27)

- md:srl\_zeros(3, "000")

### md:srl\_zeros(2, ?C27)

- md:srl\_zeros(2, "00")

### md:srl\_zeros(1, ?D27)

- md:srl\_zeros(1, "0")

### md:srl\_zeros(0, ?E27)

- md:srl\_zeros(0, "")

### md:srl\_decimal\_prefix(1, ?F27)

- md:srl\_decimal\_prefix(1, "")

### md:srl\_compare(1.7763568394002505e-15, 1e-07, ?G27)

- md:srl\_compare(1.7763568394002505e-15, 1e-07, "\<")

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, ?I27)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], ?J27)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`, ?K27)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`, 0.0e0)

### md:apply(sin, \[0.0e0\], ?L27)

- md:apply(sin, \[0.0e0\], 0.0e0)

### md:apply(mul, \[0, 0.0e0\], ?M27)

- md:apply(mul, \[0, 0.0e0\], 0.0e0)

### md:floats(\[0, 0.0e0\], \[?N27, ?O27\])

- md:floats(\[0, 0.0e0\], \[0.0e0, 0.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

- md:is(1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, ?P27)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], ?Q27)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], \[1, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`, ?R27)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`, 1.0e0)

### md:apply(sin, \[1.5707963267948966e0\], ?S27)

- md:apply(sin, \[1.5707963267948966e0\], 1.0e0)

### md:apply(mul, \[1, 1.0e0\], ?T27)

- md:apply(mul, \[1, 1.0e0\], 1.0e0)

### md:floats(\[1, 1.0e0\], \[?U27, ?V27\])

- md:floats(\[1, 1.0e0\], \[1.0e0, 1.0e0\])

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

- md:is(2.4492935982947064e-16, `mul(2, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, ?W27)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, 2.4492935982947064e-16)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], ?X27)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], \[2, 1.2246467991473532e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`, ?Y27)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`, 1.2246467991473532e-16)

### md:apply(sin, \[3.141592653589793e0\], ?Z27)

- md:apply(sin, \[3.141592653589793e0\], 1.2246467991473532e-16)

### md:apply(mul, \[2, 1.2246467991473532e-16\], ?A28)

- md:apply(mul, \[2, 1.2246467991473532e-16\], 2.4492935982947064e-16)

### md:floats(\[2, 1.2246467991473532e-16\], \[?B28, ?C28\])

- md:floats(\[2, 1.2246467991473532e-16\], \[2.0e0, 1.2246467991473532e-16\])

### md:floats(\[1.2246467991473532e-16\], \[?D28\])

- md:floats(\[1.2246467991473532e-16\], \[1.2246467991473532e-16\])

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

- md:is(-3.0e0, `mul(3, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, ?E28)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, -3.0e0)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], ?F28)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], \[3, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`, ?G28)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`, -1.0e0)

### md:apply(sin, \[4.71238898038469e0\], ?H28)

- md:apply(sin, \[4.71238898038469e0\], -1.0e0)

### md:apply(mul, \[3, -1.0e0\], ?I28)

- md:apply(mul, \[3, -1.0e0\], -3.0e0)

### md:floats(\[3, -1.0e0\], \[?J28, ?K28\])

- md:floats(\[3, -1.0e0\], \[3.0e0, -1.0e0\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

- md:is(-9.797174393178826e-16, `mul(4, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, ?L28)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, -9.797174393178826e-16)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], ?M28)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], \[4, -2.4492935982947064e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`, ?N28)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`, -2.4492935982947064e-16)

### md:apply(sin, \[6.283185307179586e0\], ?O28)

- md:apply(sin, \[6.283185307179586e0\], -2.4492935982947064e-16)

### md:apply(mul, \[4, -2.4492935982947064e-16\], ?P28)

- md:apply(mul, \[4, -2.4492935982947064e-16\], -9.797174393178826e-16)

### md:floats(\[4, -2.4492935982947064e-16\], \[?Q28, ?R28\])

- md:floats(\[4, -2.4492935982947064e-16\], \[4.0e0, -2.4492935982947064e-16\])

### md:floats(\[-2.4492935982947064e-16\], \[?S28\])

- md:floats(\[-2.4492935982947064e-16\], \[-2.4492935982947064e-16\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

- md:is(5.0e0, `mul(5, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, ?T28)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, 5.0e0)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], ?U28)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], \[5, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`, ?V28)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`, 1.0e0)

### md:apply(sin, \[7.853981633974483e0\], ?W28)

- md:apply(sin, \[7.853981633974483e0\], 1.0e0)

### md:apply(mul, \[5, 1.0e0\], ?X28)

- md:apply(mul, \[5, 1.0e0\], 5.0e0)

### md:floats(\[5, 1.0e0\], \[?Y28, ?Z28\])

- md:floats(\[5, 1.0e0\], \[5.0e0, 1.0e0\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

- md:is(2.204364238465236e-15, `mul(6, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, ?A29)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, 2.204364238465236e-15)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], ?B29)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], \[6, 3.6739403974420594e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`, ?C29)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`, 3.6739403974420594e-16)

### md:apply(sin, \[9.42477796076938e0\], ?D29)

- md:apply(sin, \[9.42477796076938e0\], 3.6739403974420594e-16)

### md:apply(mul, \[6, 3.6739403974420594e-16\], ?E29)

- md:apply(mul, \[6, 3.6739403974420594e-16\], 2.204364238465236e-15)

### md:floats(\[6, 3.6739403974420594e-16\], \[?F29, ?G29\])

- md:floats(\[6, 3.6739403974420594e-16\], \[6.0e0, 3.6739403974420594e-16\])

### md:floats(\[3.6739403974420594e-16\], \[?H29\])

- md:floats(\[3.6739403974420594e-16\], \[3.6739403974420594e-16\])

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

- md:is(-7.0e0, `mul(7, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, ?I29)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, -7.0e0)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], ?J29)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], \[7, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`, ?K29)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`, -1.0e0)

### md:apply(sin, \[10.995574287564276e0\], ?L29)

- md:apply(sin, \[10.995574287564276e0\], -1.0e0)

### md:apply(mul, \[7, -1.0e0\], ?M29)

- md:apply(mul, \[7, -1.0e0\], -7.0e0)

### md:floats(\[7, -1.0e0\], \[?N29, ?O29\])

- md:floats(\[7, -1.0e0\], \[7.0e0, -1.0e0\])

### md:sum(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], ?P29)

- md:sum(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], -4.0e0)

### md:compare(lt, md:native(`abs(add(-4.0, 4))`, \[-4.0e0, 4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(-4.0, 4))`, \[-4.0e0, 4\]), ?Q29)

- md:eval(md:native(`abs(add(-4.0, 4))`, \[-4.0e0, 4\]), 0.0e0)

### md:all\_native(\[-4.0e0, 4\])

Yes.

### md:order(0.0e0, 0.0000001, ?R29)

- md:order(0.0e0, 0.0000001, "\<")

### md:floats(\[0.0e0, 0.0000001\], \[?S29, ?T29\])

- md:floats(\[0.0e0, 0.0000001\], \[0.0e0, 1e-07\])

### md:srl\_compare(0.0e0, 1e-07, ?U29)

- md:srl\_compare(0.0e0, 1e-07, "\<")

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, ?V29)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], ?W29)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

- md:is(-6.123233995736766e-17, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, ?X29)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, -6.123233995736766e-17)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], ?Y29)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], \[-1, 6.123233995736766e-17\])

### md:apply(mul, \[-1, 6.123233995736766e-17\], ?Z29)

- md:apply(mul, \[-1, 6.123233995736766e-17\], -6.123233995736766e-17)

### md:floats(\[-1, 6.123233995736766e-17\], \[?A30, ?B30\])

- md:floats(\[-1, 6.123233995736766e-17\], \[-1.0e0, 6.123233995736766e-17\])

### md:float(-1, ?C30)

- md:float(-1, -1.0e0)

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, ?D30)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], ?E30)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], \[1, -1.0e0\])

### md:apply(mul, \[1, -1.0e0\], ?F30)

- md:apply(mul, \[1, -1.0e0\], -1.0e0)

### md:floats(\[1, -1.0e0\], \[?G30, ?H30\])

- md:floats(\[1, -1.0e0\], \[1.0e0, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

- md:is(1.8369701987210297e-16, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, ?I30)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, 1.8369701987210297e-16)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], ?J30)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], \[-1, -1.8369701987210297e-16\])

### md:apply(mul, \[-1, -1.8369701987210297e-16\], ?K30)

- md:apply(mul, \[-1, -1.8369701987210297e-16\], 1.8369701987210297e-16)

### md:floats(\[-1, -1.8369701987210297e-16\], \[?L30, ?M30\])

- md:floats(\[-1, -1.8369701987210297e-16\], \[-1.0e0, -1.8369701987210297e-16\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, ?N30)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], ?O30)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

- md:is(-3.061616997868383e-16, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, ?P30)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, -3.061616997868383e-16)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], ?Q30)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], \[-1, 3.061616997868383e-16\])

### md:apply(mul, \[-1, 3.061616997868383e-16\], ?R30)

- md:apply(mul, \[-1, 3.061616997868383e-16\], -3.061616997868383e-16)

### md:floats(\[-1, 3.061616997868383e-16\], \[?S30, ?T30\])

- md:floats(\[-1, 3.061616997868383e-16\], \[-1.0e0, 3.061616997868383e-16\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, ?U30)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], ?V30)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], \[1, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

- md:is(4.286263797015736e-16, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, ?W30)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, 4.286263797015736e-16)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], ?X30)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], \[-1, -4.286263797015736e-16\])

### md:apply(mul, \[-1, -4.286263797015736e-16\], ?Y30)

- md:apply(mul, \[-1, -4.286263797015736e-16\], 4.286263797015736e-16)

### md:floats(\[-1, -4.286263797015736e-16\], \[?Z30, ?A31\])

- md:floats(\[-1, -4.286263797015736e-16\], \[-1.0e0, -4.286263797015736e-16\])

### md:sum(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], ?K26)

- md:sum(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0.0e0)

### md:compare(lt, md:native(`abs(sub(0.0, 0))`, \[0.0e0, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(0.0, 0))`, \[0.0e0, 0\]), ?B31)

- md:eval(md:native(`abs(sub(0.0, 0))`, \[0.0e0, 0\]), 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, ?C31)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], ?D31)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 0), [2, 0]), 4))`\], \[1, 0.0e0\])

### md:apply(mul, \[1, 0.0e0\], ?E31)

- md:apply(mul, \[1, 0.0e0\], 0.0e0)

### md:floats(\[1, 0.0e0\], \[?F31, ?G31\])

- md:floats(\[1, 0.0e0\], \[1.0e0, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

- md:is(-1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, ?H31)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], ?I31)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 1), [2, 1]), 4))`\], \[-1, 1.0e0\])

### md:apply(mul, \[-1, 1.0e0\], ?J31)

- md:apply(mul, \[-1, 1.0e0\], -1.0e0)

### md:floats(\[-1, 1.0e0\], \[?K31, ?L31\])

- md:floats(\[-1, 1.0e0\], \[-1.0e0, 1.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

- md:is(1.2246467991473532e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, ?M31)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4)))`, 1.2246467991473532e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], ?N31)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 2), [2, 2]), 4))`\], \[1, 1.2246467991473532e-16\])

### md:apply(mul, \[1, 1.2246467991473532e-16\], ?O31)

- md:apply(mul, \[1, 1.2246467991473532e-16\], 1.2246467991473532e-16)

### md:floats(\[1, 1.2246467991473532e-16\], \[?P31, ?Q31\])

- md:floats(\[1, 1.2246467991473532e-16\], \[1.0e0, 1.2246467991473532e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

- md:is(1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, ?R31)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], ?S31)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 3), [2, 3]), 4))`\], \[-1, -1.0e0\])

### md:apply(mul, \[-1, -1.0e0\], ?T31)

- md:apply(mul, \[-1, -1.0e0\], 1.0e0)

### md:floats(\[-1, -1.0e0\], \[?U31, ?V31\])

- md:floats(\[-1, -1.0e0\], \[-1.0e0, -1.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

- md:is(-2.4492935982947064e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, ?W31)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4)))`, -2.4492935982947064e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], ?X31)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 4), [2, 4]), 4))`\], \[1, -2.4492935982947064e-16\])

### md:apply(mul, \[1, -2.4492935982947064e-16\], ?Y31)

- md:apply(mul, \[1, -2.4492935982947064e-16\], -2.4492935982947064e-16)

### md:floats(\[1, -2.4492935982947064e-16\], \[?Z31, ?A32\])

- md:floats(\[1, -2.4492935982947064e-16\], \[1.0e0, -2.4492935982947064e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

- md:is(-1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, ?B32)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], ?C32)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 5), [2, 5]), 4))`\], \[-1, 1.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

- md:is(3.6739403974420594e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, ?D32)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4)))`, 3.6739403974420594e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], ?E32)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 2), 6), [2, 6]), 4))`\], \[1, 3.6739403974420594e-16\])

### md:apply(mul, \[1, 3.6739403974420594e-16\], ?F32)

- md:apply(mul, \[1, 3.6739403974420594e-16\], 3.6739403974420594e-16)

### md:floats(\[1, 3.6739403974420594e-16\], \[?G32, ?H32\])

- md:floats(\[1, 3.6739403974420594e-16\], \[1.0e0, 3.6739403974420594e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

- md:is(1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, ?I32)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], ?J32)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 2), 7), [2, 7]), 4))`\], \[-1, -1.0e0\])

### md:sum(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], ?P29)

- md:sum(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0.0e0)

### md:compare(lt, md:native(`abs(add(0.0, 0))`, \[0.0e0, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(0.0, 0))`, \[0.0e0, 0\]), ?K32)

- md:eval(md:native(`abs(add(0.0, 0))`, \[0.0e0, 0\]), 0.0e0)

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, ?L32)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], ?M32)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`, ?N32)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)`\], ?O32)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)`, ?P32)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 0)`, \[6, 0\]), 4\], ?Q32)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 0)`, \[6, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 0)`, \[6, 0\]), ?R32)

- md:eval(md:native(`mul(mul('pi', 6), 0)`, \[6, 0\]), 0.0e0)

### md:all\_native(\[6, 0\])

Yes.

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

- md:is(-1.8369701987210297e-16, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, ?S32)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, -1.8369701987210297e-16)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], ?T32)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], \[1, -1.8369701987210297e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`, ?U32)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`, -1.8369701987210297e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)`\], ?V32)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)`\], \[4.71238898038469e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)`, ?W32)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)`, 4.71238898038469e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 1)`, \[6, 1\]), 4\], ?X32)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 1)`, \[6, 1\]), 4\], \[18.84955592153876e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 1)`, \[6, 1\]), ?Y32)

- md:eval(md:native(`mul(mul('pi', 6), 1)`, \[6, 1\]), 18.84955592153876e0)

### md:all\_native(\[6, 1\])

Yes.

### md:apply(mul, \[1, -1.8369701987210297e-16\], ?Z32)

- md:apply(mul, \[1, -1.8369701987210297e-16\], -1.8369701987210297e-16)

### md:floats(\[1, -1.8369701987210297e-16\], \[?A33, ?B33\])

- md:floats(\[1, -1.8369701987210297e-16\], \[1.0e0, -1.8369701987210297e-16\])

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

- md:is(-2.0e0, `mul(2, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, ?C33)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, -2.0e0)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], ?D33)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], \[2, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`, ?E33)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)`\], ?F33)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)`\], \[9.42477796076938e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)`, ?G33)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)`, 9.42477796076938e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 2)`, \[6, 2\]), 4\], ?H33)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 2)`, \[6, 2\]), 4\], \[37.69911184307752e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 2)`, \[6, 2\]), ?I33)

- md:eval(md:native(`mul(mul('pi', 6), 2)`, \[6, 2\]), 37.69911184307752e0)

### md:all\_native(\[6, 2\])

Yes.

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

- md:is(1.6532731788489269e-15, `mul(3, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, ?J33)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, 1.6532731788489269e-15)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], ?K33)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], \[3, 5.51091059616309e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`, ?L33)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`, 5.51091059616309e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)`\], ?M33)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)`\], \[14.137166941154069e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)`, ?N33)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)`, 14.137166941154069e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 3)`, \[6, 3\]), 4\], ?O33)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 3)`, \[6, 3\]), 4\], \[56.548667764616276e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 3)`, \[6, 3\]), ?P33)

- md:eval(md:native(`mul(mul('pi', 6), 3)`, \[6, 3\]), 56.548667764616276e0)

### md:all\_native(\[6, 3\])

Yes.

### md:apply(div, \[56.548667764616276e0, 4\], ?Q33)

- md:apply(div, \[56.548667764616276e0, 4\], 14.137166941154069e0)

### md:floats(\[56.548667764616276e0, 4\], \[?R33, ?S33\])

- md:floats(\[56.548667764616276e0, 4\], \[56.548667764616276e0, 4.0e0\])

### md:apply(cos, \[14.137166941154069e0\], ?T33)

- md:apply(cos, \[14.137166941154069e0\], 5.51091059616309e-16)

### md:floats(\[14.137166941154069e0\], \[?U33\])

- md:floats(\[14.137166941154069e0\], \[14.137166941154069e0\])

### md:apply(mul, \[3, 5.51091059616309e-16\], ?V33)

- md:apply(mul, \[3, 5.51091059616309e-16\], 1.6532731788489269e-15)

### md:floats(\[3, 5.51091059616309e-16\], \[?W33, ?X33\])

- md:floats(\[3, 5.51091059616309e-16\], \[3.0e0, 5.51091059616309e-16\])

### md:floats(\[5.51091059616309e-16\], \[?Y33\])

- md:floats(\[5.51091059616309e-16\], \[5.51091059616309e-16\])

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

- md:is(4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, ?Z33)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, 4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], ?A34)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], \[4, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`, ?B34)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)`\], ?C34)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)`\], \[18.84955592153876e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)`, ?D34)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)`, 18.84955592153876e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 4)`, \[6, 4\]), 4\], ?E34)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 4)`, \[6, 4\]), 4\], \[75.39822368615503e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 4)`, \[6, 4\]), ?F34)

- md:eval(md:native(`mul(mul('pi', 6), 4)`, \[6, 4\]), 75.39822368615503e0)

### md:all\_native(\[6, 4\])

Yes.

### md:apply(div, \[75.39822368615503e0, 4\], ?G34)

- md:apply(div, \[75.39822368615503e0, 4\], 18.84955592153876e0)

### md:floats(\[75.39822368615503e0, 4\], \[?H34, ?I34\])

- md:floats(\[75.39822368615503e0, 4\], \[75.39822368615503e0, 4.0e0\])

### md:apply(cos, \[18.84955592153876e0\], ?J34)

- md:apply(cos, \[18.84955592153876e0\], 1.0e0)

### md:floats(\[18.84955592153876e0\], \[?K34\])

- md:floats(\[18.84955592153876e0\], \[18.84955592153876e0\])

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

- md:is(-1.3474209693803827e-14, `mul(5, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, ?L34)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, -1.3474209693803827e-14)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], ?M34)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], \[5, -2.6948419387607653e-15\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`, ?N34)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`, -2.6948419387607653e-15)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)`\], ?O34)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)`\], \[23.561944901923447e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)`, ?P34)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)`, 23.561944901923447e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 5)`, \[6, 5\]), 4\], ?Q34)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 5)`, \[6, 5\]), 4\], \[94.24777960769379e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 5)`, \[6, 5\]), ?R34)

- md:eval(md:native(`mul(mul('pi', 6), 5)`, \[6, 5\]), 94.24777960769379e0)

### md:all\_native(\[6, 5\])

Yes.

### md:apply(div, \[94.24777960769379e0, 4\], ?S34)

- md:apply(div, \[94.24777960769379e0, 4\], 23.561944901923447e0)

### md:floats(\[94.24777960769379e0, 4\], \[?T34, ?U34\])

- md:floats(\[94.24777960769379e0, 4\], \[94.24777960769379e0, 4.0e0\])

### md:apply(cos, \[23.561944901923447e0\], ?V34)

- md:apply(cos, \[23.561944901923447e0\], -2.6948419387607653e-15)

### md:floats(\[23.561944901923447e0\], \[?W34\])

- md:floats(\[23.561944901923447e0\], \[23.561944901923447e0\])

### md:apply(mul, \[5, -2.6948419387607653e-15\], ?X34)

- md:apply(mul, \[5, -2.6948419387607653e-15\], -1.3474209693803827e-14)

### md:floats(\[5, -2.6948419387607653e-15\], \[?Y34, ?Z34\])

- md:floats(\[5, -2.6948419387607653e-15\], \[5.0e0, -2.6948419387607653e-15\])

### md:floats(\[-2.6948419387607653e-15\], \[?A35\])

- md:floats(\[-2.6948419387607653e-15\], \[-2.6948419387607653e-15\])

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

- md:is(-6.0e0, `mul(6, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, ?B35)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, -6.0e0)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], ?C35)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], \[6, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`, ?D35)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)`\], ?E35)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)`\], \[28.274333882308138e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)`, ?F35)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)`, 28.274333882308138e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 6)`, \[6, 6\]), 4\], ?G35)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 6)`, \[6, 6\]), 4\], \[113.09733552923255e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 6)`, \[6, 6\]), ?H35)

- md:eval(md:native(`mul(mul('pi', 6), 6)`, \[6, 6\]), 113.09733552923255e0)

### md:all\_native(\[6, 6\])

Yes.

### md:apply(div, \[113.09733552923255e0, 4\], ?I35)

- md:apply(div, \[113.09733552923255e0, 4\], 28.274333882308138e0)

### md:floats(\[113.09733552923255e0, 4\], \[?J35, ?K35\])

- md:floats(\[113.09733552923255e0, 4\], \[113.09733552923255e0, 4.0e0\])

### md:apply(cos, \[28.274333882308138e0\], ?L35)

- md:apply(cos, \[28.274333882308138e0\], -1.0e0)

### md:floats(\[28.274333882308138e0\], \[?M35\])

- md:floats(\[28.274333882308138e0\], \[28.274333882308138e0\])

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

- md:is(-3.4333439020687072e-15, `mul(7, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, ?N35)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, -3.4333439020687072e-15)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], ?O35)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], \[7, -4.904777002955296e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`, ?P35)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`, -4.904777002955296e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)`\], ?Q35)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)`\], \[32.98672286269283e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)`, ?R35)

- md:eval(`div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)`, 32.98672286269283e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 6), 7)`, \[6, 7\]), 4\], ?S35)

- md:eval\_args(\[md:native(`mul(mul('pi', 6), 7)`, \[6, 7\]), 4\], \[131.94689145077132e0, 4\])

### md:eval(md:native(`mul(mul('pi', 6), 7)`, \[6, 7\]), ?T35)

- md:eval(md:native(`mul(mul('pi', 6), 7)`, \[6, 7\]), 131.94689145077132e0)

### md:all\_native(\[6, 7\])

Yes.

### md:apply(div, \[131.94689145077132e0, 4\], ?U35)

- md:apply(div, \[131.94689145077132e0, 4\], 32.98672286269283e0)

### md:floats(\[131.94689145077132e0, 4\], \[?V35, ?W35\])

- md:floats(\[131.94689145077132e0, 4\], \[131.94689145077132e0, 4.0e0\])

### md:apply(cos, \[32.98672286269283e0\], ?X35)

- md:apply(cos, \[32.98672286269283e0\], -4.904777002955296e-16)

### md:floats(\[32.98672286269283e0\], \[?Y35\])

- md:floats(\[32.98672286269283e0\], \[32.98672286269283e0\])

### md:apply(mul, \[7, -4.904777002955296e-16\], ?Z35)

- md:apply(mul, \[7, -4.904777002955296e-16\], -3.4333439020687072e-15)

### md:floats(\[7, -4.904777002955296e-16\], \[?A36, ?B36\])

- md:floats(\[7, -4.904777002955296e-16\], \[7.0e0, -4.904777002955296e-16\])

### md:floats(\[-4.904777002955296e-16\], \[?C36\])

- md:floats(\[-4.904777002955296e-16\], \[-4.904777002955296e-16\])

### md:sum(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], ?K26)

- md:sum(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], -4.000000000000016e0)

### md:compare(lt, md:native(`abs(sub(-4.000000000000016, -4))`, \[-4.000000000000016e0, -4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-4.000000000000016, -4))`, \[-4.000000000000016e0, -4\]), ?D36)

- md:eval(md:native(`abs(sub(-4.000000000000016, -4))`, \[-4.000000000000016e0, -4\]), 1.5987211554602254e-14)

### md:all\_native(\[-4.000000000000016e0, -4\])

Yes.

### md:order(1.5987211554602254e-14, 0.0000001, ?E36)

- md:order(1.5987211554602254e-14, 0.0000001, "\<")

### md:floats(\[1.5987211554602254e-14, 0.0000001\], \[?F36, ?G36\])

- md:floats(\[1.5987211554602254e-14, 0.0000001\], \[1.5987211554602254e-14, 1e-07\])

### md:srl\_compare(1.5987211554602254e-14, 1e-07, ?H36)

- md:srl\_compare(1.5987211554602254e-14, 1e-07, "\<")

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, ?I36)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], ?J36)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`, ?K36)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`, 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

- md:is(-1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, ?L36)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], ?M36)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], \[1, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`, ?N36)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`, -1.0e0)

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

- md:is(7.347880794884119e-16, `mul(2, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, ?O36)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, 7.347880794884119e-16)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], ?P36)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], \[2, 3.6739403974420594e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`, ?Q36)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`, 3.6739403974420594e-16)

### md:apply(mul, \[2, 3.6739403974420594e-16\], ?R36)

- md:apply(mul, \[2, 3.6739403974420594e-16\], 7.347880794884119e-16)

### md:floats(\[2, 3.6739403974420594e-16\], \[?S36, ?T36\])

- md:floats(\[2, 3.6739403974420594e-16\], \[2.0e0, 3.6739403974420594e-16\])

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

- md:is(3.0e0, `mul(3, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, ?U36)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, 3.0e0)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], ?V36)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], \[3, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`, ?W36)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`, 1.0e0)

### md:apply(sin, \[14.137166941154069e0\], ?X36)

- md:apply(sin, \[14.137166941154069e0\], 1.0e0)

### md:apply(mul, \[3, 1.0e0\], ?Y36)

- md:apply(mul, \[3, 1.0e0\], 3.0e0)

### md:floats(\[3, 1.0e0\], \[?Z36, ?A37\])

- md:floats(\[3, 1.0e0\], \[3.0e0, 1.0e0\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

- md:is(-2.9391523179536475e-15, `mul(4, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, ?B37)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, -2.9391523179536475e-15)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], ?C37)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], \[4, -7.347880794884119e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`, ?D37)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`, -7.347880794884119e-16)

### md:apply(sin, \[18.84955592153876e0\], ?E37)

- md:apply(sin, \[18.84955592153876e0\], -7.347880794884119e-16)

### md:apply(mul, \[4, -7.347880794884119e-16\], ?F37)

- md:apply(mul, \[4, -7.347880794884119e-16\], -2.9391523179536475e-15)

### md:floats(\[4, -7.347880794884119e-16\], \[?G37, ?H37\])

- md:floats(\[4, -7.347880794884119e-16\], \[4.0e0, -7.347880794884119e-16\])

### md:floats(\[-7.347880794884119e-16\], \[?I37\])

- md:floats(\[-7.347880794884119e-16\], \[-7.347880794884119e-16\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

- md:is(-5.0e0, `mul(5, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, ?J37)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, -5.0e0)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], ?K37)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], \[5, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`, ?L37)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`, -1.0e0)

### md:apply(sin, \[23.561944901923447e0\], ?M37)

- md:apply(sin, \[23.561944901923447e0\], -1.0e0)

### md:apply(mul, \[5, -1.0e0\], ?N37)

- md:apply(mul, \[5, -1.0e0\], -5.0e0)

### md:floats(\[5, -1.0e0\], \[?O37, ?P37\])

- md:floats(\[5, -1.0e0\], \[5.0e0, -1.0e0\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

- md:is(6.6130927153957075e-15, `mul(6, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, ?Q37)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, 6.6130927153957075e-15)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], ?R37)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], \[6, 1.102182119232618e-15\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`, ?S37)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`, 1.102182119232618e-15)

### md:apply(sin, \[28.274333882308138e0\], ?T37)

- md:apply(sin, \[28.274333882308138e0\], 1.102182119232618e-15)

### md:apply(mul, \[6, 1.102182119232618e-15\], ?U37)

- md:apply(mul, \[6, 1.102182119232618e-15\], 6.6130927153957075e-15)

### md:floats(\[6, 1.102182119232618e-15\], \[?V37, ?W37\])

- md:floats(\[6, 1.102182119232618e-15\], \[6.0e0, 1.102182119232618e-15\])

### md:floats(\[1.102182119232618e-15\], \[?X37\])

- md:floats(\[1.102182119232618e-15\], \[1.102182119232618e-15\])

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

- md:is(7.0e0, `mul(7, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, ?Y37)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, 7.0e0)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], ?Z37)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], \[7, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`, ?A38)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`, 1.0e0)

### md:apply(sin, \[32.98672286269283e0\], ?B38)

- md:apply(sin, \[32.98672286269283e0\], 1.0e0)

### md:apply(mul, \[7, 1.0e0\], ?C38)

- md:apply(mul, \[7, 1.0e0\], 7.0e0)

### md:floats(\[7, 1.0e0\], \[?D38, ?E38\])

- md:floats(\[7, 1.0e0\], \[7.0e0, 1.0e0\])

### md:sum(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], ?P29)

- md:sum(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 4.000000000000004e0)

### md:compare(lt, md:native(`abs(add(4.000000000000004, -4))`, \[4.000000000000004e0, -4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(4.000000000000004, -4))`, \[4.000000000000004e0, -4\]), ?F38)

- md:eval(md:native(`abs(add(4.000000000000004, -4))`, \[4.000000000000004e0, -4\]), 4.440892098500626e-15)

### md:all\_native(\[4.000000000000004e0, -4\])

Yes.

### md:order(4.440892098500626e-15, 0.0000001, ?G38)

- md:order(4.440892098500626e-15, 0.0000001, "\<")

### md:floats(\[4.440892098500626e-15, 0.0000001\], \[?H38, ?I38\])

- md:floats(\[4.440892098500626e-15, 0.0000001\], \[4.440892098500626e-15, 1e-07\])

### md:srl\_compare(4.440892098500626e-15, 1e-07, ?J38)

- md:srl\_compare(4.440892098500626e-15, 1e-07, "\<")

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, ?K38)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], ?L38)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

- md:is(1.8369701987210297e-16, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, ?M38)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, 1.8369701987210297e-16)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], ?N38)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], \[-1, -1.8369701987210297e-16\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, ?O38)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], ?P38)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], \[1, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

- md:is(-5.51091059616309e-16, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, ?Q38)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, -5.51091059616309e-16)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], ?R38)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], \[-1, 5.51091059616309e-16\])

### md:apply(mul, \[-1, 5.51091059616309e-16\], ?S38)

- md:apply(mul, \[-1, 5.51091059616309e-16\], -5.51091059616309e-16)

### md:floats(\[-1, 5.51091059616309e-16\], \[?T38, ?U38\])

- md:floats(\[-1, 5.51091059616309e-16\], \[-1.0e0, 5.51091059616309e-16\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, ?V38)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], ?W38)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

- md:is(2.6948419387607653e-15, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, ?X38)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, 2.6948419387607653e-15)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], ?Y38)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], \[-1, -2.6948419387607653e-15\])

### md:apply(mul, \[-1, -2.6948419387607653e-15\], ?Z38)

- md:apply(mul, \[-1, -2.6948419387607653e-15\], 2.6948419387607653e-15)

### md:floats(\[-1, -2.6948419387607653e-15\], \[?A39, ?B39\])

- md:floats(\[-1, -2.6948419387607653e-15\], \[-1.0e0, -2.6948419387607653e-15\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, ?C39)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], ?D39)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], \[1, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

- md:is(4.904777002955296e-16, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, ?E39)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, 4.904777002955296e-16)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], ?F39)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], \[-1, -4.904777002955296e-16\])

### md:apply(mul, \[-1, -4.904777002955296e-16\], ?G39)

- md:apply(mul, \[-1, -4.904777002955296e-16\], 4.904777002955296e-16)

### md:floats(\[-1, -4.904777002955296e-16\], \[?H39, ?I39\])

- md:floats(\[-1, -4.904777002955296e-16\], \[-1.0e0, -4.904777002955296e-16\])

### md:sum(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], ?K26)

- md:sum(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 2.6645352591003757e-15)

### md:compare(lt, md:native(`abs(sub(2.6645352591003757e-15, 0))`, \[2.6645352591003757e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(2.6645352591003757e-15, 0))`, \[2.6645352591003757e-15, 0\]), ?J39)

- md:eval(md:native(`abs(sub(2.6645352591003757e-15, 0))`, \[2.6645352591003757e-15, 0\]), 2.6645352591003757e-15)

### md:all\_native(\[2.6645352591003757e-15, 0\])

Yes.

### md:order(2.6645352591003757e-15, 0.0000001, ?K39)

- md:order(2.6645352591003757e-15, 0.0000001, "\<")

### md:floats(\[2.6645352591003757e-15, 0.0000001\], \[?L39, ?M39\])

- md:floats(\[2.6645352591003757e-15, 0.0000001\], \[2.6645352591003757e-15, 1e-07\])

### md:srl\_compare(2.6645352591003757e-15, 1e-07, ?N39)

- md:srl\_compare(2.6645352591003757e-15, 1e-07, "\<")

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, ?O39)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], ?P39)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 0), [6, 0]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

- md:is(1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, ?Q39)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], ?R39)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 1), [6, 1]), 4))`\], \[-1, -1.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

- md:is(3.6739403974420594e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, ?S39)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4)))`, 3.6739403974420594e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], ?T39)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 2), [6, 2]), 4))`\], \[1, 3.6739403974420594e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

- md:is(-1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, ?U39)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], ?V39)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 3), [6, 3]), 4))`\], \[-1, 1.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

- md:is(-7.347880794884119e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, ?W39)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4)))`, -7.347880794884119e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], ?X39)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 4), [6, 4]), 4))`\], \[1, -7.347880794884119e-16\])

### md:apply(mul, \[1, -7.347880794884119e-16\], ?Y39)

- md:apply(mul, \[1, -7.347880794884119e-16\], -7.347880794884119e-16)

### md:floats(\[1, -7.347880794884119e-16\], \[?Z39, ?A40\])

- md:floats(\[1, -7.347880794884119e-16\], \[1.0e0, -7.347880794884119e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

- md:is(1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, ?B40)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], ?C40)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 5), [6, 5]), 4))`\], \[-1, -1.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

- md:is(1.102182119232618e-15, `mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, ?D40)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4)))`, 1.102182119232618e-15)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], ?E40)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 6), 6), [6, 6]), 4))`\], \[1, 1.102182119232618e-15\])

### md:apply(mul, \[1, 1.102182119232618e-15\], ?F40)

- md:apply(mul, \[1, 1.102182119232618e-15\], 1.102182119232618e-15)

### md:floats(\[1, 1.102182119232618e-15\], \[?G40, ?H40\])

- md:floats(\[1, 1.102182119232618e-15\], \[1.0e0, 1.102182119232618e-15\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

- md:is(-1.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, ?I40)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], ?J40)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 6), 7), [6, 7]), 4))`\], \[-1, 1.0e0\])

### md:sum(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], ?P29)

- md:sum(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 6.661338147750939e-16)

### md:compare(lt, md:native(`abs(add(6.661338147750939e-16, 0))`, \[6.661338147750939e-16, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(6.661338147750939e-16, 0))`, \[6.661338147750939e-16, 0\]), ?K40)

- md:eval(md:native(`abs(add(6.661338147750939e-16, 0))`, \[6.661338147750939e-16, 0\]), 6.661338147750939e-16)

### md:all\_native(\[6.661338147750939e-16, 0\])

Yes.

### md:order(6.661338147750939e-16, 0.0000001, ?L40)

- md:order(6.661338147750939e-16, 0.0000001, "\<")

### md:floats(\[6.661338147750939e-16, 0.0000001\], \[?M40, ?N40\])

- md:floats(\[6.661338147750939e-16, 0.0000001\], \[6.661338147750939e-16, 1e-07\])

### md:srl\_compare(6.661338147750939e-16, 1e-07, ?O40)

- md:srl\_compare(6.661338147750939e-16, 1e-07, "\<")

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, ?P40)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], ?Q40)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`, ?R40)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)`\], ?S40)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)`, ?T40)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 0)`, \[4, 0\]), 4\], ?U40)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 0)`, \[4, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 0)`, \[4, 0\]), ?V40)

- md:eval(md:native(`mul(mul('pi', 4), 0)`, \[4, 0\]), 0.0e0)

### md:all\_native(\[4, 0\])

Yes.

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, ?W40)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], ?X40)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], \[1, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`, ?Y40)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)`\], ?Z40)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)`\], \[3.141592653589793e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)`, ?A41)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)`, 3.141592653589793e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 1)`, \[4, 1\]), 4\], ?B41)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 1)`, \[4, 1\]), 4\], \[12.566370614359172e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 1)`, \[4, 1\]), ?C41)

- md:eval(md:native(`mul(mul('pi', 4), 1)`, \[4, 1\]), 12.566370614359172e0)

### md:all\_native(\[4, 1\])

Yes.

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

- md:is(2.0e0, `mul(2, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, ?D41)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, 2.0e0)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], ?E41)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], \[2, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`, ?F41)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)`\], ?G41)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)`\], \[6.283185307179586e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)`, ?H41)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)`, 6.283185307179586e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 2)`, \[4, 2\]), 4\], ?I41)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 2)`, \[4, 2\]), 4\], \[25.132741228718345e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 2)`, \[4, 2\]), ?J41)

- md:eval(md:native(`mul(mul('pi', 4), 2)`, \[4, 2\]), 25.132741228718345e0)

### md:all\_native(\[4, 2\])

Yes.

### md:apply(mul, \[2, 1.0e0\], ?K41)

- md:apply(mul, \[2, 1.0e0\], 2.0e0)

### md:floats(\[2, 1.0e0\], \[?L41, ?M41\])

- md:floats(\[2, 1.0e0\], \[2.0e0, 1.0e0\])

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

- md:is(-3.0e0, `mul(3, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, ?N41)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, -3.0e0)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], ?O41)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], \[3, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`, ?P41)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)`\], ?Q41)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)`\], \[9.42477796076938e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)`, ?R41)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)`, 9.42477796076938e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 3)`, \[4, 3\]), 4\], ?S41)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 3)`, \[4, 3\]), 4\], \[37.69911184307752e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 3)`, \[4, 3\]), ?T41)

- md:eval(md:native(`mul(mul('pi', 4), 3)`, \[4, 3\]), 37.69911184307752e0)

### md:all\_native(\[4, 3\])

Yes.

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

- md:is(4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, ?U41)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, 4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], ?V41)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], \[4, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`, ?W41)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)`\], ?X41)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)`\], \[12.566370614359172e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)`, ?Y41)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)`, 12.566370614359172e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 4)`, \[4, 4\]), 4\], ?Z41)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 4)`, \[4, 4\]), 4\], \[50.26548245743669e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 4)`, \[4, 4\]), ?A42)

- md:eval(md:native(`mul(mul('pi', 4), 4)`, \[4, 4\]), 50.26548245743669e0)

### md:all\_native(\[4, 4\])

Yes.

### md:apply(div, \[50.26548245743669e0, 4\], ?B42)

- md:apply(div, \[50.26548245743669e0, 4\], 12.566370614359172e0)

### md:floats(\[50.26548245743669e0, 4\], \[?C42, ?D42\])

- md:floats(\[50.26548245743669e0, 4\], \[50.26548245743669e0, 4.0e0\])

### md:apply(cos, \[12.566370614359172e0\], ?E42)

- md:apply(cos, \[12.566370614359172e0\], 1.0e0)

### md:floats(\[12.566370614359172e0\], \[?F42\])

- md:floats(\[12.566370614359172e0\], \[12.566370614359172e0\])

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

- md:is(-5.0e0, `mul(5, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, ?G42)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, -5.0e0)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], ?H42)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], \[5, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`, ?I42)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)`\], ?J42)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)`\], \[15.707963267948966e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)`, ?K42)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)`, 15.707963267948966e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 5)`, \[4, 5\]), 4\], ?L42)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 5)`, \[4, 5\]), 4\], \[62.83185307179586e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 5)`, \[4, 5\]), ?M42)

- md:eval(md:native(`mul(mul('pi', 4), 5)`, \[4, 5\]), 62.83185307179586e0)

### md:all\_native(\[4, 5\])

Yes.

### md:apply(div, \[62.83185307179586e0, 4\], ?N42)

- md:apply(div, \[62.83185307179586e0, 4\], 15.707963267948966e0)

### md:floats(\[62.83185307179586e0, 4\], \[?O42, ?P42\])

- md:floats(\[62.83185307179586e0, 4\], \[62.83185307179586e0, 4.0e0\])

### md:apply(cos, \[15.707963267948966e0\], ?Q42)

- md:apply(cos, \[15.707963267948966e0\], -1.0e0)

### md:floats(\[15.707963267948966e0\], \[?R42\])

- md:floats(\[15.707963267948966e0\], \[15.707963267948966e0\])

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

- md:is(6.0e0, `mul(6, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, ?S42)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, 6.0e0)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], ?T42)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], \[6, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`, ?U42)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)`\], ?V42)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)`\], \[18.84955592153876e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)`, ?W42)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)`, 18.84955592153876e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 6)`, \[4, 6\]), 4\], ?X42)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 6)`, \[4, 6\]), 4\], \[75.39822368615503e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 6)`, \[4, 6\]), ?Y42)

- md:eval(md:native(`mul(mul('pi', 4), 6)`, \[4, 6\]), 75.39822368615503e0)

### md:all\_native(\[4, 6\])

Yes.

### md:apply(mul, \[6, 1.0e0\], ?Z42)

- md:apply(mul, \[6, 1.0e0\], 6.0e0)

### md:floats(\[6, 1.0e0\], \[?A43, ?B43\])

- md:floats(\[6, 1.0e0\], \[6.0e0, 1.0e0\])

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

- md:is(-7.0e0, `mul(7, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, ?C43)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, -7.0e0)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], ?D43)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], \[7, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`, ?E43)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)`\], ?F43)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)`\], \[21.991148575128552e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)`, ?G43)

- md:eval(`div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)`, 21.991148575128552e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 4), 7)`, \[4, 7\]), 4\], ?H43)

- md:eval\_args(\[md:native(`mul(mul('pi', 4), 7)`, \[4, 7\]), 4\], \[87.96459430051421e0, 4\])

### md:eval(md:native(`mul(mul('pi', 4), 7)`, \[4, 7\]), ?I43)

- md:eval(md:native(`mul(mul('pi', 4), 7)`, \[4, 7\]), 87.96459430051421e0)

### md:all\_native(\[4, 7\])

Yes.

### md:apply(div, \[87.96459430051421e0, 4\], ?J43)

- md:apply(div, \[87.96459430051421e0, 4\], 21.991148575128552e0)

### md:floats(\[87.96459430051421e0, 4\], \[?K43, ?L43\])

- md:floats(\[87.96459430051421e0, 4\], \[87.96459430051421e0, 4.0e0\])

### md:apply(cos, \[21.991148575128552e0\], ?M43)

- md:apply(cos, \[21.991148575128552e0\], -1.0e0)

### md:floats(\[21.991148575128552e0\], \[?N43\])

- md:floats(\[21.991148575128552e0\], \[21.991148575128552e0\])

### md:sum(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], ?K26)

- md:sum(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], -4.0e0)

### md:compare(lt, md:native(`abs(sub(-4.0, -4))`, \[-4.0e0, -4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-4.0, -4))`, \[-4.0e0, -4\]), ?O43)

- md:eval(md:native(`abs(sub(-4.0, -4))`, \[-4.0e0, -4\]), 0.0e0)

### md:all\_native(\[-4.0e0, -4\])

Yes.

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, ?P43)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], ?Q43)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`, ?R43)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`, 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

- md:is(1.2246467991473532e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, ?S43)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, 1.2246467991473532e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], ?T43)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], \[1, 1.2246467991473532e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`, ?U43)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`, 1.2246467991473532e-16)

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

- md:is(-4.898587196589413e-16, `mul(2, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, ?V43)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, -4.898587196589413e-16)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], ?W43)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], \[2, -2.4492935982947064e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`, ?X43)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`, -2.4492935982947064e-16)

### md:apply(mul, \[2, -2.4492935982947064e-16\], ?Y43)

- md:apply(mul, \[2, -2.4492935982947064e-16\], -4.898587196589413e-16)

### md:floats(\[2, -2.4492935982947064e-16\], \[?Z43, ?A44\])

- md:floats(\[2, -2.4492935982947064e-16\], \[2.0e0, -2.4492935982947064e-16\])

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

- md:is(1.102182119232618e-15, `mul(3, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, ?B44)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, 1.102182119232618e-15)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], ?C44)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], \[3, 3.6739403974420594e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`, ?D44)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`, 3.6739403974420594e-16)

### md:apply(mul, \[3, 3.6739403974420594e-16\], ?E44)

- md:apply(mul, \[3, 3.6739403974420594e-16\], 1.102182119232618e-15)

### md:floats(\[3, 3.6739403974420594e-16\], \[?F44, ?G44\])

- md:floats(\[3, 3.6739403974420594e-16\], \[3.0e0, 3.6739403974420594e-16\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

- md:is(-1.959434878635765e-15, `mul(4, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, ?H44)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, -1.959434878635765e-15)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], ?I44)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], \[4, -4.898587196589413e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`, ?J44)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`, -4.898587196589413e-16)

### md:apply(sin, \[12.566370614359172e0\], ?K44)

- md:apply(sin, \[12.566370614359172e0\], -4.898587196589413e-16)

### md:apply(mul, \[4, -4.898587196589413e-16\], ?L44)

- md:apply(mul, \[4, -4.898587196589413e-16\], -1.959434878635765e-15)

### md:floats(\[4, -4.898587196589413e-16\], \[?M44, ?N44\])

- md:floats(\[4, -4.898587196589413e-16\], \[4.0e0, -4.898587196589413e-16\])

### md:floats(\[-4.898587196589413e-16\], \[?O44\])

- md:floats(\[-4.898587196589413e-16\], \[-4.898587196589413e-16\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

- md:is(3.061616997868383e-15, `mul(5, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, ?P44)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, 3.061616997868383e-15)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], ?Q44)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], \[5, 6.123233995736766e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`, ?R44)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`, 6.123233995736766e-16)

### md:apply(sin, \[15.707963267948966e0\], ?S44)

- md:apply(sin, \[15.707963267948966e0\], 6.123233995736766e-16)

### md:apply(mul, \[5, 6.123233995736766e-16\], ?T44)

- md:apply(mul, \[5, 6.123233995736766e-16\], 3.061616997868383e-15)

### md:floats(\[5, 6.123233995736766e-16\], \[?U44, ?V44\])

- md:floats(\[5, 6.123233995736766e-16\], \[5.0e0, 6.123233995736766e-16\])

### md:floats(\[6.123233995736766e-16\], \[?W44\])

- md:floats(\[6.123233995736766e-16\], \[6.123233995736766e-16\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

- md:is(-4.408728476930472e-15, `mul(6, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, ?X44)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, -4.408728476930472e-15)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], ?Y44)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], \[6, -7.347880794884119e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`, ?Z44)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`, -7.347880794884119e-16)

### md:apply(mul, \[6, -7.347880794884119e-16\], ?A45)

- md:apply(mul, \[6, -7.347880794884119e-16\], -4.408728476930472e-15)

### md:floats(\[6, -7.347880794884119e-16\], \[?B45, ?C45\])

- md:floats(\[6, -7.347880794884119e-16\], \[6.0e0, -7.347880794884119e-16\])

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

- md:is(6.00076931582203e-15, `mul(7, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, ?D45)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, 6.00076931582203e-15)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], ?E45)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], \[7, 8.572527594031472e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`, ?F45)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`, 8.572527594031472e-16)

### md:apply(sin, \[21.991148575128552e0\], ?G45)

- md:apply(sin, \[21.991148575128552e0\], 8.572527594031472e-16)

### md:apply(mul, \[7, 8.572527594031472e-16\], ?H45)

- md:apply(mul, \[7, 8.572527594031472e-16\], 6.00076931582203e-15)

### md:floats(\[7, 8.572527594031472e-16\], \[?I45, ?J45\])

- md:floats(\[7, 8.572527594031472e-16\], \[7.0e0, 8.572527594031472e-16\])

### md:floats(\[8.572527594031472e-16\], \[?K45\])

- md:floats(\[8.572527594031472e-16\], \[8.572527594031472e-16\])

### md:sum(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], ?P29)

- md:sum(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 3.4290110376125877e-15)

### md:compare(lt, md:native(`abs(add(3.4290110376125877e-15, 0))`, \[3.4290110376125877e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(3.4290110376125877e-15, 0))`, \[3.4290110376125877e-15, 0\]), ?L45)

- md:eval(md:native(`abs(add(3.4290110376125877e-15, 0))`, \[3.4290110376125877e-15, 0\]), 3.4290110376125877e-15)

### md:all\_native(\[3.4290110376125877e-15, 0\])

Yes.

### md:order(3.4290110376125877e-15, 0.0000001, ?M45)

- md:order(3.4290110376125877e-15, 0.0000001, "\<")

### md:floats(\[3.4290110376125877e-15, 0.0000001\], \[?N45, ?O45\])

- md:floats(\[3.4290110376125877e-15, 0.0000001\], \[3.4290110376125877e-15, 1e-07\])

### md:srl\_compare(3.4290110376125877e-15, 1e-07, ?P45)

- md:srl\_compare(3.4290110376125877e-15, 1e-07, "\<")

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, ?Q45)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], ?R45)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

- md:is(1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, ?S45)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], ?T45)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], \[-1, -1.0e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, ?U45)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], ?V45)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

- md:is(1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, ?W45)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], ?X45)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], \[-1, -1.0e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, ?Y45)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], ?Z45)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

- md:is(1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, ?A46)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], ?B46)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], \[-1, -1.0e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, ?C46)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], ?D46)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

- md:is(1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, ?E46)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, 1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], ?F46)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], \[-1, -1.0e0\])

### md:sum(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?K26)

- md:sum(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 8.0e0)

### md:number(8)

Yes.

### md:compare(lt, md:native(`abs(sub(8.0, 8))`, \[8.0e0, 8\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(8.0, 8))`, \[8.0e0, 8\]), ?G46)

- md:eval(md:native(`abs(sub(8.0, 8))`, \[8.0e0, 8\]), 0.0e0)

### md:all\_native(\[8.0e0, 8\])

Yes.

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, ?H46)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], ?I46)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 0), [4, 0]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

- md:is(-1.2246467991473532e-16, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, ?J46)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4)))`, -1.2246467991473532e-16)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], ?K46)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 1), [4, 1]), 4))`\], \[-1, 1.2246467991473532e-16\])

### md:apply(mul, \[-1, 1.2246467991473532e-16\], ?L46)

- md:apply(mul, \[-1, 1.2246467991473532e-16\], -1.2246467991473532e-16)

### md:floats(\[-1, 1.2246467991473532e-16\], \[?M46, ?N46\])

- md:floats(\[-1, 1.2246467991473532e-16\], \[-1.0e0, 1.2246467991473532e-16\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

- md:is(-2.4492935982947064e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, ?O46)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4)))`, -2.4492935982947064e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], ?P46)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 2), [4, 2]), 4))`\], \[1, -2.4492935982947064e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

- md:is(-3.6739403974420594e-16, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, ?Q46)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4)))`, -3.6739403974420594e-16)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], ?R46)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 3), [4, 3]), 4))`\], \[-1, 3.6739403974420594e-16\])

### md:apply(mul, \[-1, 3.6739403974420594e-16\], ?S46)

- md:apply(mul, \[-1, 3.6739403974420594e-16\], -3.6739403974420594e-16)

### md:floats(\[-1, 3.6739403974420594e-16\], \[?T46, ?U46\])

- md:floats(\[-1, 3.6739403974420594e-16\], \[-1.0e0, 3.6739403974420594e-16\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

- md:is(-4.898587196589413e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, ?V46)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4)))`, -4.898587196589413e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], ?W46)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 4), [4, 4]), 4))`\], \[1, -4.898587196589413e-16\])

### md:apply(mul, \[1, -4.898587196589413e-16\], ?X46)

- md:apply(mul, \[1, -4.898587196589413e-16\], -4.898587196589413e-16)

### md:floats(\[1, -4.898587196589413e-16\], \[?Y46, ?Z46\])

- md:floats(\[1, -4.898587196589413e-16\], \[1.0e0, -4.898587196589413e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

- md:is(-6.123233995736766e-16, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, ?A47)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4)))`, -6.123233995736766e-16)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], ?B47)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 5), [4, 5]), 4))`\], \[-1, 6.123233995736766e-16\])

### md:apply(mul, \[-1, 6.123233995736766e-16\], ?C47)

- md:apply(mul, \[-1, 6.123233995736766e-16\], -6.123233995736766e-16)

### md:floats(\[-1, 6.123233995736766e-16\], \[?D47, ?E47\])

- md:floats(\[-1, 6.123233995736766e-16\], \[-1.0e0, 6.123233995736766e-16\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

- md:is(-7.347880794884119e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, ?F47)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4)))`, -7.347880794884119e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], ?G47)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 4), 6), [4, 6]), 4))`\], \[1, -7.347880794884119e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

- md:is(-8.572527594031472e-16, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, ?H47)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4)))`, -8.572527594031472e-16)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], ?I47)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 4), 7), [4, 7]), 4))`\], \[-1, 8.572527594031472e-16\])

### md:apply(mul, \[-1, 8.572527594031472e-16\], ?J47)

- md:apply(mul, \[-1, 8.572527594031472e-16\], -8.572527594031472e-16)

### md:floats(\[-1, 8.572527594031472e-16\], \[?K47, ?L47\])

- md:floats(\[-1, 8.572527594031472e-16\], \[-1.0e0, 8.572527594031472e-16\])

### md:sum(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], ?P29)

- md:sum(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], -3.429011037612589e-15)

### md:compare(lt, md:native(`abs(add(-3.429011037612589e-15, 0))`, \[-3.429011037612589e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(-3.429011037612589e-15, 0))`, \[-3.429011037612589e-15, 0\]), ?M47)

- md:eval(md:native(`abs(add(-3.429011037612589e-15, 0))`, \[-3.429011037612589e-15, 0\]), 3.429011037612589e-15)

### md:all\_native(\[-3.429011037612589e-15, 0\])

Yes.

### md:order(3.429011037612589e-15, 0.0000001, ?N47)

- md:order(3.429011037612589e-15, 0.0000001, "\<")

### md:floats(\[3.429011037612589e-15, 0.0000001\], \[?O47, ?P47\])

- md:floats(\[3.429011037612589e-15, 0.0000001\], \[3.429011037612589e-15, 1e-07\])

### md:srl\_compare(3.429011037612589e-15, 1e-07, ?Q47)

- md:srl\_compare(3.429011037612589e-15, 1e-07, "\<")

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, ?R47)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], ?S47)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`, ?T47)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)`\], ?U47)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)`, ?V47)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 0)`, \[5, 0\]), 4\], ?W47)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 0)`, \[5, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 0)`, \[5, 0\]), ?X47)

- md:eval(md:native(`mul(mul('pi', 5), 0)`, \[5, 0\]), 0.0e0)

### md:all\_native(\[5, 0\])

Yes.

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

- md:is(-0.7071067811865477e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, ?Y47)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, -0.7071067811865477e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], ?Z47)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], \[1, -0.7071067811865477e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`, ?A48)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`, -0.7071067811865477e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)`\], ?B48)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)`\], \[3.9269908169872414e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)`, ?C48)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)`, 3.9269908169872414e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 1)`, \[5, 1\]), 4\], ?D48)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 1)`, \[5, 1\]), 4\], \[15.707963267948966e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 1)`, \[5, 1\]), ?E48)

- md:eval(md:native(`mul(mul('pi', 5), 1)`, \[5, 1\]), 15.707963267948966e0)

### md:all\_native(\[5, 1\])

Yes.

### md:apply(div, \[15.707963267948966e0, 4\], ?F48)

- md:apply(div, \[15.707963267948966e0, 4\], 3.9269908169872414e0)

### md:floats(\[15.707963267948966e0, 4\], \[?G48, ?H48\])

- md:floats(\[15.707963267948966e0, 4\], \[15.707963267948966e0, 4.0e0\])

### md:apply(cos, \[3.9269908169872414e0\], ?I48)

- md:apply(cos, \[3.9269908169872414e0\], -0.7071067811865477e0)

### md:floats(\[3.9269908169872414e0\], \[?J48\])

- md:floats(\[3.9269908169872414e0\], \[3.9269908169872414e0\])

### md:apply(mul, \[1, -0.7071067811865477e0\], ?K48)

- md:apply(mul, \[1, -0.7071067811865477e0\], -0.7071067811865477e0)

### md:floats(\[1, -0.7071067811865477e0\], \[?L48, ?M48\])

- md:floats(\[1, -0.7071067811865477e0\], \[1.0e0, -0.7071067811865477e0\])

### md:floats(\[-0.7071067811865477e0\], \[?N48\])

- md:floats(\[-0.7071067811865477e0\], \[-0.7071067811865477e0\])

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

- md:is(6.123233995736766e-16, `mul(2, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, ?O48)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, 6.123233995736766e-16)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], ?P48)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], \[2, 3.061616997868383e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`, ?Q48)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`, 3.061616997868383e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)`\], ?R48)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)`\], \[7.853981633974483e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)`, ?S48)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)`, 7.853981633974483e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 2)`, \[5, 2\]), 4\], ?T48)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 2)`, \[5, 2\]), 4\], \[31.41592653589793e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 2)`, \[5, 2\]), ?U48)

- md:eval(md:native(`mul(mul('pi', 5), 2)`, \[5, 2\]), 31.41592653589793e0)

### md:all\_native(\[5, 2\])

Yes.

### md:apply(mul, \[2, 3.061616997868383e-16\], ?V48)

- md:apply(mul, \[2, 3.061616997868383e-16\], 6.123233995736766e-16)

### md:floats(\[2, 3.061616997868383e-16\], \[?W48, ?X48\])

- md:floats(\[2, 3.061616997868383e-16\], \[2.0e0, 3.061616997868383e-16\])

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

- md:is(2.1213203435596397e0, `mul(3, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, ?Y48)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, 2.1213203435596397e0)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], ?Z48)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], \[3, 0.7071067811865466e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`, ?A49)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`, 0.7071067811865466e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)`\], ?B49)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)`\], \[11.780972450961723e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)`, ?C49)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)`, 11.780972450961723e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 3)`, \[5, 3\]), 4\], ?D49)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 3)`, \[5, 3\]), 4\], \[47.12388980384689e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 3)`, \[5, 3\]), ?E49)

- md:eval(md:native(`mul(mul('pi', 5), 3)`, \[5, 3\]), 47.12388980384689e0)

### md:all\_native(\[5, 3\])

Yes.

### md:apply(div, \[47.12388980384689e0, 4\], ?F49)

- md:apply(div, \[47.12388980384689e0, 4\], 11.780972450961723e0)

### md:floats(\[47.12388980384689e0, 4\], \[?G49, ?H49\])

- md:floats(\[47.12388980384689e0, 4\], \[47.12388980384689e0, 4.0e0\])

### md:apply(cos, \[11.780972450961723e0\], ?I49)

- md:apply(cos, \[11.780972450961723e0\], 0.7071067811865466e0)

### md:floats(\[11.780972450961723e0\], \[?J49\])

- md:floats(\[11.780972450961723e0\], \[11.780972450961723e0\])

### md:apply(mul, \[3, 0.7071067811865466e0\], ?K49)

- md:apply(mul, \[3, 0.7071067811865466e0\], 2.1213203435596397e0)

### md:floats(\[3, 0.7071067811865466e0\], \[?L49, ?M49\])

- md:floats(\[3, 0.7071067811865466e0\], \[3.0e0, 0.7071067811865466e0\])

### md:floats(\[0.7071067811865466e0\], \[?N49\])

- md:floats(\[0.7071067811865466e0\], \[0.7071067811865466e0\])

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

- md:is(-4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, ?O49)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, -4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], ?P49)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], \[4, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`, ?Q49)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)`\], ?R49)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)`\], \[15.707963267948966e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)`, ?S49)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)`, 15.707963267948966e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 4)`, \[5, 4\]), 4\], ?T49)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 4)`, \[5, 4\]), 4\], \[62.83185307179586e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 4)`, \[5, 4\]), ?U49)

- md:eval(md:native(`mul(mul('pi', 5), 4)`, \[5, 4\]), 62.83185307179586e0)

### md:all\_native(\[5, 4\])

Yes.

### md:apply(mul, \[4, -1.0e0\], ?V49)

- md:apply(mul, \[4, -1.0e0\], -4.0e0)

### md:floats(\[4, -1.0e0\], \[?W49, ?X49\])

- md:floats(\[4, -1.0e0\], \[4.0e0, -1.0e0\])

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

- md:is(3.5355339059327373e0, `mul(5, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, ?Y49)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, 3.5355339059327373e0)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], ?Z49)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], \[5, 0.7071067811865475e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`, ?A50)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`, 0.7071067811865475e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)`\], ?B50)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)`\], \[19.634954084936208e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)`, ?C50)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)`, 19.634954084936208e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 5)`, \[5, 5\]), 4\], ?D50)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 5)`, \[5, 5\]), 4\], \[78.53981633974483e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 5)`, \[5, 5\]), ?E50)

- md:eval(md:native(`mul(mul('pi', 5), 5)`, \[5, 5\]), 78.53981633974483e0)

### md:all\_native(\[5, 5\])

Yes.

### md:apply(div, \[78.53981633974483e0, 4\], ?F50)

- md:apply(div, \[78.53981633974483e0, 4\], 19.634954084936208e0)

### md:floats(\[78.53981633974483e0, 4\], \[?G50, ?H50\])

- md:floats(\[78.53981633974483e0, 4\], \[78.53981633974483e0, 4.0e0\])

### md:apply(cos, \[19.634954084936208e0\], ?I50)

- md:apply(cos, \[19.634954084936208e0\], 0.7071067811865475e0)

### md:floats(\[19.634954084936208e0\], \[?J50\])

- md:floats(\[19.634954084936208e0\], \[19.634954084936208e0\])

### md:apply(mul, \[5, 0.7071067811865475e0\], ?K50)

- md:apply(mul, \[5, 0.7071067811865475e0\], 3.5355339059327373e0)

### md:floats(\[5, 0.7071067811865475e0\], \[?L50, ?M50\])

- md:floats(\[5, 0.7071067811865475e0\], \[5.0e0, 0.7071067811865475e0\])

### md:floats(\[0.7071067811865475e0\], \[?N50\])

- md:floats(\[0.7071067811865475e0\], \[0.7071067811865475e0\])

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

- md:is(-1.616905163256459e-14, `mul(6, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, ?O50)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, -1.616905163256459e-14)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], ?P50)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], \[6, -2.6948419387607653e-15\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`, ?Q50)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`, -2.6948419387607653e-15)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)`\], ?R50)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)`\], \[23.561944901923447e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)`, ?S50)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)`, 23.561944901923447e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 6)`, \[5, 6\]), 4\], ?T50)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 6)`, \[5, 6\]), 4\], \[94.24777960769379e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 6)`, \[5, 6\]), ?U50)

- md:eval(md:native(`mul(mul('pi', 5), 6)`, \[5, 6\]), 94.24777960769379e0)

### md:all\_native(\[5, 6\])

Yes.

### md:apply(mul, \[6, -2.6948419387607653e-15\], ?V50)

- md:apply(mul, \[6, -2.6948419387607653e-15\], -1.616905163256459e-14)

### md:floats(\[6, -2.6948419387607653e-15\], \[?W50, ?X50\])

- md:floats(\[6, -2.6948419387607653e-15\], \[6.0e0, -2.6948419387607653e-15\])

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

- md:is(-4.949747468305823e0, `mul(7, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, ?Y50)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, -4.949747468305823e0)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], ?Z50)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], \[7, -0.7071067811865461e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`, ?A51)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`, -0.7071067811865461e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)`\], ?B51)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)`\], \[27.48893571891069e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)`, ?C51)

- md:eval(`div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)`, 27.48893571891069e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 5), 7)`, \[5, 7\]), 4\], ?D51)

- md:eval\_args(\[md:native(`mul(mul('pi', 5), 7)`, \[5, 7\]), 4\], \[109.95574287564276e0, 4\])

### md:eval(md:native(`mul(mul('pi', 5), 7)`, \[5, 7\]), ?E51)

- md:eval(md:native(`mul(mul('pi', 5), 7)`, \[5, 7\]), 109.95574287564276e0)

### md:all\_native(\[5, 7\])

Yes.

### md:apply(div, \[109.95574287564276e0, 4\], ?F51)

- md:apply(div, \[109.95574287564276e0, 4\], 27.48893571891069e0)

### md:floats(\[109.95574287564276e0, 4\], \[?G51, ?H51\])

- md:floats(\[109.95574287564276e0, 4\], \[109.95574287564276e0, 4.0e0\])

### md:apply(cos, \[27.48893571891069e0\], ?I51)

- md:apply(cos, \[27.48893571891069e0\], -0.7071067811865461e0)

### md:floats(\[27.48893571891069e0\], \[?J51\])

- md:floats(\[27.48893571891069e0\], \[27.48893571891069e0\])

### md:apply(mul, \[7, -0.7071067811865461e0\], ?K51)

- md:apply(mul, \[7, -0.7071067811865461e0\], -4.949747468305823e0)

### md:floats(\[7, -0.7071067811865461e0\], \[?L51, ?M51\])

- md:floats(\[7, -0.7071067811865461e0\], \[7.0e0, -0.7071067811865461e0\])

### md:floats(\[-0.7071067811865461e0\], \[?N51\])

- md:floats(\[-0.7071067811865461e0\], \[-0.7071067811865461e0\])

### md:sum(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], ?K26)

- md:sum(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], -4.000000000000009e0)

### md:compare(lt, md:native(`abs(sub(-4.000000000000009, -4))`, \[-4.000000000000009e0, -4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-4.000000000000009, -4))`, \[-4.000000000000009e0, -4\]), ?O51)

- md:eval(md:native(`abs(sub(-4.000000000000009, -4))`, \[-4.000000000000009e0, -4\]), 8.881784197001252e-15)

### md:all\_native(\[-4.000000000000009e0, -4\])

Yes.

### md:order(8.881784197001252e-15, 0.0000001, ?P51)

- md:order(8.881784197001252e-15, 0.0000001, "\<")

### md:floats(\[8.881784197001252e-15, 0.0000001\], \[?Q51, ?R51\])

- md:floats(\[8.881784197001252e-15, 0.0000001\], \[8.881784197001252e-15, 1e-07\])

### md:srl\_compare(8.881784197001252e-15, 1e-07, ?S51)

- md:srl\_compare(8.881784197001252e-15, 1e-07, "\<")

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, ?T51)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], ?U51)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`, ?V51)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`, 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

- md:is(-0.7071067811865475e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, ?W51)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, -0.7071067811865475e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], ?X51)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], \[1, -0.7071067811865475e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`, ?Y51)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`, -0.7071067811865475e0)

### md:apply(sin, \[3.9269908169872414e0\], ?Z51)

- md:apply(sin, \[3.9269908169872414e0\], -0.7071067811865475e0)

### md:apply(mul, \[1, -0.7071067811865475e0\], ?A52)

- md:apply(mul, \[1, -0.7071067811865475e0\], -0.7071067811865475e0)

### md:floats(\[1, -0.7071067811865475e0\], \[?B52, ?C52\])

- md:floats(\[1, -0.7071067811865475e0\], \[1.0e0, -0.7071067811865475e0\])

### md:floats(\[-0.7071067811865475e0\], \[?D52\])

- md:floats(\[-0.7071067811865475e0\], \[-0.7071067811865475e0\])

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

- md:is(2.0e0, `mul(2, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, ?E52)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, 2.0e0)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], ?F52)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], \[2, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`, ?G52)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`, 1.0e0)

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

- md:is(-2.1213203435596455e0, `mul(3, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, ?H52)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, -2.1213203435596455e0)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], ?I52)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], \[3, -0.7071067811865485e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`, ?J52)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`, -0.7071067811865485e0)

### md:apply(sin, \[11.780972450961723e0\], ?K52)

- md:apply(sin, \[11.780972450961723e0\], -0.7071067811865485e0)

### md:apply(mul, \[3, -0.7071067811865485e0\], ?L52)

- md:apply(mul, \[3, -0.7071067811865485e0\], -2.1213203435596455e0)

### md:floats(\[3, -0.7071067811865485e0\], \[?M52, ?N52\])

- md:floats(\[3, -0.7071067811865485e0\], \[3.0e0, -0.7071067811865485e0\])

### md:floats(\[-0.7071067811865485e0\], \[?O52\])

- md:floats(\[-0.7071067811865485e0\], \[-0.7071067811865485e0\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

- md:is(2.4492935982947065e-15, `mul(4, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, ?P52)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, 2.4492935982947065e-15)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], ?Q52)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], \[4, 6.123233995736766e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`, ?R52)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`, 6.123233995736766e-16)

### md:apply(mul, \[4, 6.123233995736766e-16\], ?S52)

- md:apply(mul, \[4, 6.123233995736766e-16\], 2.4492935982947065e-15)

### md:floats(\[4, 6.123233995736766e-16\], \[?T52, ?U52\])

- md:floats(\[4, 6.123233995736766e-16\], \[4.0e0, 6.123233995736766e-16\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

- md:is(3.5355339059327378e0, `mul(5, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, ?V52)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, 3.5355339059327378e0)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], ?W52)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], \[5, 0.7071067811865476e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`, ?X52)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`, 0.7071067811865476e0)

### md:apply(sin, \[19.634954084936208e0\], ?Y52)

- md:apply(sin, \[19.634954084936208e0\], 0.7071067811865476e0)

### md:apply(mul, \[5, 0.7071067811865476e0\], ?Z52)

- md:apply(mul, \[5, 0.7071067811865476e0\], 3.5355339059327378e0)

### md:floats(\[5, 0.7071067811865476e0\], \[?A53, ?B53\])

- md:floats(\[5, 0.7071067811865476e0\], \[5.0e0, 0.7071067811865476e0\])

### md:floats(\[0.7071067811865476e0\], \[?C53\])

- md:floats(\[0.7071067811865476e0\], \[0.7071067811865476e0\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

- md:is(-6.0e0, `mul(6, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, ?D53)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, -6.0e0)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], ?E53)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], \[6, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`, ?F53)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`, -1.0e0)

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

- md:is(4.9497474683058424e0, `mul(7, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, ?G53)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, 4.9497474683058424e0)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], ?H53)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], \[7, 0.7071067811865489e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`, ?I53)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`, 0.7071067811865489e0)

### md:apply(sin, \[27.48893571891069e0\], ?J53)

- md:apply(sin, \[27.48893571891069e0\], 0.7071067811865489e0)

### md:apply(mul, \[7, 0.7071067811865489e0\], ?K53)

- md:apply(mul, \[7, 0.7071067811865489e0\], 4.9497474683058424e0)

### md:floats(\[7, 0.7071067811865489e0\], \[?L53, ?M53\])

- md:floats(\[7, 0.7071067811865489e0\], \[7.0e0, 0.7071067811865489e0\])

### md:floats(\[0.7071067811865489e0\], \[?N53\])

- md:floats(\[0.7071067811865489e0\], \[0.7071067811865489e0\])

### md:sum(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], ?P29)

- md:sum(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 1.6568542494923886e0)

### md:number(-1.65685425)

Yes.

### md:compare(lt, md:native(`abs(add(1.6568542494923886, decimal(-165685425, 8)))`, \[1.6568542494923886e0, -1.65685425\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(1.6568542494923886, decimal(-165685425, 8)))`, \[1.6568542494923886e0, -1.65685425\]), ?O53)

- md:eval(md:native(`abs(add(1.6568542494923886, decimal(-165685425, 8)))`, \[1.6568542494923886e0, -1.65685425\]), 5.076115083824106e-10)

### md:all\_native(\[1.6568542494923886e0, -1.65685425\])

No.

### md:eval(`abs(add(1.6568542494923886, decimal(-165685425, 8)))`, ?P53)

- md:eval(`abs(add(1.6568542494923886, decimal(-165685425, 8)))`, 5.076115083824106e-10)

### md:eval\_args(\[`add(1.6568542494923886, decimal(-165685425, 8))`\], ?Q53)

- md:eval\_args(\[`add(1.6568542494923886, decimal(-165685425, 8))`\], \[-5.076115083824106e-10\])

### md:eval(`add(1.6568542494923886, decimal(-165685425, 8))`, ?R53)

- md:eval(`add(1.6568542494923886, decimal(-165685425, 8))`, -5.076115083824106e-10)

### md:eval\_args(\[1.6568542494923886e0, -1.65685425\], ?S53)

- md:eval\_args(\[1.6568542494923886e0, -1.65685425\], \[1.6568542494923886e0, -1.65685425\])

### md:apply(add, \[1.6568542494923886e0, -1.65685425\], ?T53)

- md:apply(add, \[1.6568542494923886e0, -1.65685425\], -5.076115083824106e-10)

### md:floats(\[1.6568542494923886e0, -1.65685425\], \[?U53, ?V53\])

- md:floats(\[1.6568542494923886e0, -1.65685425\], \[1.6568542494923886e0, -1.65685425e0\])

### md:floats(\[-1.65685425\], \[?W53\])

- md:floats(\[-1.65685425\], \[-1.65685425e0\])

### md:float(-1.65685425, ?X53)

- md:float(-1.65685425, -1.65685425e0)

### md:srl\_float\_value(-1.65685425, ?Y53)

- md:srl\_float\_value(-1.65685425, -1.65685425e0)

### md:srl\_float\_operand(-1.65685425)

No.

### md:srl\_decimal\_lexical(-1.65685425, ?Z53)

- md:srl\_decimal\_lexical(-1.65685425, "-1.65685425")

### md:srl\_decimal\_normal(-1.65685425, `decimal(A54, B54)`)

- md:srl\_decimal\_normal(-1.65685425, -1.65685425)

### md:srl\_decimal\_normal\_(-165685425, 8, ?C54, ?D54)

- md:srl\_decimal\_normal\_(-165685425, 8, -165685425, 8)

### md:srl\_point("165685425", 9, 1, ?E54)

- md:srl\_point("165685425", 9, 1, "1.65685425")

### md:srl\_decimal\_prefix(-165685425, ?F54)

- md:srl\_decimal\_prefix(-165685425, "-")

### md:apply(abs, \[-5.076115083824106e-10\], ?G54)

- md:apply(abs, \[-5.076115083824106e-10\], 5.076115083824106e-10)

### md:order(5.076115083824106e-10, 0.0000001, ?H54)

- md:order(5.076115083824106e-10, 0.0000001, "\<")

### md:floats(\[5.076115083824106e-10, 0.0000001\], \[?I54, ?J54\])

- md:floats(\[5.076115083824106e-10, 0.0000001\], \[5.076115083824106e-10, 1e-07\])

### md:srl\_compare(5.076115083824106e-10, 1e-07, ?K54)

- md:srl\_compare(5.076115083824106e-10, 1e-07, "\<")

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, ?L54)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], ?M54)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

- md:is(0.7071067811865477e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, ?N54)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, 0.7071067811865477e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], ?O54)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], \[-1, -0.7071067811865477e0\])

### md:apply(mul, \[-1, -0.7071067811865477e0\], ?P54)

- md:apply(mul, \[-1, -0.7071067811865477e0\], 0.7071067811865477e0)

### md:floats(\[-1, -0.7071067811865477e0\], \[?Q54, ?R54\])

- md:floats(\[-1, -0.7071067811865477e0\], \[-1.0e0, -0.7071067811865477e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

- md:is(3.061616997868383e-16, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, ?S54)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, 3.061616997868383e-16)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], ?T54)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], \[1, 3.061616997868383e-16\])

### md:apply(mul, \[1, 3.061616997868383e-16\], ?U54)

- md:apply(mul, \[1, 3.061616997868383e-16\], 3.061616997868383e-16)

### md:floats(\[1, 3.061616997868383e-16\], \[?V54, ?W54\])

- md:floats(\[1, 3.061616997868383e-16\], \[1.0e0, 3.061616997868383e-16\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

- md:is(-0.7071067811865466e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, ?X54)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, -0.7071067811865466e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], ?Y54)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], \[-1, 0.7071067811865466e0\])

### md:apply(mul, \[-1, 0.7071067811865466e0\], ?Z54)

- md:apply(mul, \[-1, 0.7071067811865466e0\], -0.7071067811865466e0)

### md:floats(\[-1, 0.7071067811865466e0\], \[?A55, ?B55\])

- md:floats(\[-1, 0.7071067811865466e0\], \[-1.0e0, 0.7071067811865466e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, ?C55)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], ?D55)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], \[1, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

- md:is(-0.7071067811865475e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, ?E55)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, -0.7071067811865475e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], ?F55)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], \[-1, 0.7071067811865475e0\])

### md:apply(mul, \[-1, 0.7071067811865475e0\], ?G55)

- md:apply(mul, \[-1, 0.7071067811865475e0\], -0.7071067811865475e0)

### md:floats(\[-1, 0.7071067811865475e0\], \[?H55, ?I55\])

- md:floats(\[-1, 0.7071067811865475e0\], \[-1.0e0, 0.7071067811865475e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

- md:is(-2.6948419387607653e-15, `mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, ?J55)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, -2.6948419387607653e-15)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], ?K55)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], \[1, -2.6948419387607653e-15\])

### md:apply(mul, \[1, -2.6948419387607653e-15\], ?L55)

- md:apply(mul, \[1, -2.6948419387607653e-15\], -2.6948419387607653e-15)

### md:floats(\[1, -2.6948419387607653e-15\], \[?M55, ?N55\])

- md:floats(\[1, -2.6948419387607653e-15\], \[1.0e0, -2.6948419387607653e-15\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

- md:is(0.7071067811865461e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, ?O55)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, 0.7071067811865461e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], ?P55)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], \[-1, -0.7071067811865461e0\])

### md:apply(mul, \[-1, -0.7071067811865461e0\], ?Q55)

- md:apply(mul, \[-1, -0.7071067811865461e0\], 0.7071067811865461e0)

### md:floats(\[-1, -0.7071067811865461e0\], \[?R55, ?S55\])

- md:floats(\[-1, -0.7071067811865461e0\], \[-1.0e0, -0.7071067811865461e0\])

### md:sum(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], ?K26)

- md:sum(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], -2.4424906541753444e-15)

### md:compare(lt, md:native(`abs(sub(-2.4424906541753444e-15, 0))`, \[-2.4424906541753444e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-2.4424906541753444e-15, 0))`, \[-2.4424906541753444e-15, 0\]), ?T55)

- md:eval(md:native(`abs(sub(-2.4424906541753444e-15, 0))`, \[-2.4424906541753444e-15, 0\]), 2.4424906541753444e-15)

### md:all\_native(\[-2.4424906541753444e-15, 0\])

Yes.

### md:order(2.4424906541753444e-15, 0.0000001, ?U55)

- md:order(2.4424906541753444e-15, 0.0000001, "\<")

### md:floats(\[2.4424906541753444e-15, 0.0000001\], \[?V55, ?W55\])

- md:floats(\[2.4424906541753444e-15, 0.0000001\], \[2.4424906541753444e-15, 1e-07\])

### md:srl\_compare(2.4424906541753444e-15, 1e-07, ?X55)

- md:srl\_compare(2.4424906541753444e-15, 1e-07, "\<")

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, ?Y55)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], ?Z55)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 0), [5, 0]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

- md:is(0.7071067811865475e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, ?A56)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4)))`, 0.7071067811865475e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], ?B56)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 1), [5, 1]), 4))`\], \[-1, -0.7071067811865475e0\])

### md:apply(mul, \[-1, -0.7071067811865475e0\], ?C56)

- md:apply(mul, \[-1, -0.7071067811865475e0\], 0.7071067811865475e0)

### md:floats(\[-1, -0.7071067811865475e0\], \[?D56, ?E56\])

- md:floats(\[-1, -0.7071067811865475e0\], \[-1.0e0, -0.7071067811865475e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

- md:is(1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, ?F56)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], ?G56)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 2), [5, 2]), 4))`\], \[1, 1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

- md:is(0.7071067811865485e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, ?H56)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4)))`, 0.7071067811865485e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], ?I56)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 3), [5, 3]), 4))`\], \[-1, -0.7071067811865485e0\])

### md:apply(mul, \[-1, -0.7071067811865485e0\], ?J56)

- md:apply(mul, \[-1, -0.7071067811865485e0\], 0.7071067811865485e0)

### md:floats(\[-1, -0.7071067811865485e0\], \[?K56, ?L56\])

- md:floats(\[-1, -0.7071067811865485e0\], \[-1.0e0, -0.7071067811865485e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

- md:is(6.123233995736766e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, ?M56)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4)))`, 6.123233995736766e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], ?N56)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 4), [5, 4]), 4))`\], \[1, 6.123233995736766e-16\])

### md:apply(mul, \[1, 6.123233995736766e-16\], ?O56)

- md:apply(mul, \[1, 6.123233995736766e-16\], 6.123233995736766e-16)

### md:floats(\[1, 6.123233995736766e-16\], \[?P56, ?Q56\])

- md:floats(\[1, 6.123233995736766e-16\], \[1.0e0, 6.123233995736766e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

- md:is(-0.7071067811865476e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, ?R56)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4)))`, -0.7071067811865476e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], ?S56)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 5), [5, 5]), 4))`\], \[-1, 0.7071067811865476e0\])

### md:apply(mul, \[-1, 0.7071067811865476e0\], ?T56)

- md:apply(mul, \[-1, 0.7071067811865476e0\], -0.7071067811865476e0)

### md:floats(\[-1, 0.7071067811865476e0\], \[?U56, ?V56\])

- md:floats(\[-1, 0.7071067811865476e0\], \[-1.0e0, 0.7071067811865476e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

- md:is(-1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, ?W56)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], ?X56)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 5), 6), [5, 6]), 4))`\], \[1, -1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

- md:is(-0.7071067811865489e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, ?Y56)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4)))`, -0.7071067811865489e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], ?Z56)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 5), 7), [5, 7]), 4))`\], \[-1, 0.7071067811865489e0\])

### md:apply(mul, \[-1, 0.7071067811865489e0\], ?A57)

- md:apply(mul, \[-1, 0.7071067811865489e0\], -0.7071067811865489e0)

### md:floats(\[-1, 0.7071067811865489e0\], \[?B57, ?C57\])

- md:floats(\[-1, 0.7071067811865489e0\], \[-1.0e0, 0.7071067811865489e0\])

### md:sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], ?P29)

- md:sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 1.1102230246251565e-16)

### md:compare(lt, md:native(`abs(add(1.1102230246251565e-16, 0))`, \[1.1102230246251565e-16, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(1.1102230246251565e-16, 0))`, \[1.1102230246251565e-16, 0\]), ?D57)

- md:eval(md:native(`abs(add(1.1102230246251565e-16, 0))`, \[1.1102230246251565e-16, 0\]), 1.1102230246251565e-16)

### md:all\_native(\[1.1102230246251565e-16, 0\])

Yes.

### md:order(1.1102230246251565e-16, 0.0000001, ?E57)

- md:order(1.1102230246251565e-16, 0.0000001, "\<")

### md:floats(\[1.1102230246251565e-16, 0.0000001\], \[?F57, ?G57\])

- md:floats(\[1.1102230246251565e-16, 0.0000001\], \[1.1102230246251565e-16, 1e-07\])

### md:srl\_compare(1.1102230246251565e-16, 1e-07, ?H57)

- md:srl\_compare(1.1102230246251565e-16, 1e-07, "\<")

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, ?I57)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], ?J57)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`, ?K57)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)`\], ?L57)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)`, ?M57)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 0)`, \[0, 0\]), 4\], ?N57)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 0)`, \[0, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 0)`, \[0, 0\]), ?O57)

- md:eval(md:native(`mul(mul('pi', 0), 0)`, \[0, 0\]), 0.0e0)

### md:all\_native(\[0, 0\])

Yes.

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, ?P57)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], ?Q57)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], \[1, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`, ?R57)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)`\], ?S57)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)`, ?T57)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 1)`, \[0, 1\]), 4\], ?U57)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 1)`, \[0, 1\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 1)`, \[0, 1\]), ?V57)

- md:eval(md:native(`mul(mul('pi', 0), 1)`, \[0, 1\]), 0.0e0)

### md:all\_native(\[0, 1\])

Yes.

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

- md:is(2.0e0, `mul(2, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, ?W57)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, 2.0e0)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], ?X57)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], \[2, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`, ?Y57)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)`\], ?Z57)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)`, ?A58)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 2)`, \[0, 2\]), 4\], ?B58)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 2)`, \[0, 2\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 2)`, \[0, 2\]), ?C58)

- md:eval(md:native(`mul(mul('pi', 0), 2)`, \[0, 2\]), 0.0e0)

### md:all\_native(\[0, 2\])

Yes.

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

- md:is(3.0e0, `mul(3, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, ?D58)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, 3.0e0)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], ?E58)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], \[3, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`, ?F58)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)`\], ?G58)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)`, ?H58)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 3)`, \[0, 3\]), 4\], ?I58)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 3)`, \[0, 3\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 3)`, \[0, 3\]), ?J58)

- md:eval(md:native(`mul(mul('pi', 0), 3)`, \[0, 3\]), 0.0e0)

### md:all\_native(\[0, 3\])

Yes.

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

- md:is(4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, ?K58)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, 4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], ?L58)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], \[4, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`, ?M58)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)`\], ?N58)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)`, ?O58)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 4)`, \[0, 4\]), 4\], ?P58)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 4)`, \[0, 4\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 4)`, \[0, 4\]), ?Q58)

- md:eval(md:native(`mul(mul('pi', 0), 4)`, \[0, 4\]), 0.0e0)

### md:all\_native(\[0, 4\])

Yes.

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

- md:is(5.0e0, `mul(5, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, ?R58)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, 5.0e0)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], ?S58)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], \[5, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`, ?T58)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)`\], ?U58)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)`, ?V58)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 5)`, \[0, 5\]), 4\], ?W58)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 5)`, \[0, 5\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 5)`, \[0, 5\]), ?X58)

- md:eval(md:native(`mul(mul('pi', 0), 5)`, \[0, 5\]), 0.0e0)

### md:all\_native(\[0, 5\])

Yes.

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

- md:is(6.0e0, `mul(6, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, ?Y58)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, 6.0e0)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], ?Z58)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], \[6, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`, ?A59)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)`\], ?B59)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)`, ?C59)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 6)`, \[0, 6\]), 4\], ?D59)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 6)`, \[0, 6\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 6)`, \[0, 6\]), ?E59)

- md:eval(md:native(`mul(mul('pi', 0), 6)`, \[0, 6\]), 0.0e0)

### md:all\_native(\[0, 6\])

Yes.

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

- md:is(7.0e0, `mul(7, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, ?F59)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, 7.0e0)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], ?G59)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], \[7, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`, ?H59)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)`\], ?I59)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)`, ?J59)

- md:eval(`div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 0), 7)`, \[0, 7\]), 4\], ?K59)

- md:eval\_args(\[md:native(`mul(mul('pi', 0), 7)`, \[0, 7\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 0), 7)`, \[0, 7\]), ?L59)

- md:eval(md:native(`mul(mul('pi', 0), 7)`, \[0, 7\]), 0.0e0)

### md:all\_native(\[0, 7\])

Yes.

### md:sum(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], ?K26)

- md:sum(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 28.0e0)

### md:number(28)

Yes.

### md:compare(lt, md:native(`abs(sub(28.0, 28))`, \[28.0e0, 28\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(28.0, 28))`, \[28.0e0, 28\]), ?M59)

- md:eval(md:native(`abs(sub(28.0, 28))`, \[28.0e0, 28\]), 0.0e0)

### md:all\_native(\[28.0e0, 28\])

Yes.

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, ?N59)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], ?O59)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`, ?P59)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`, 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, ?Q59)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], ?R59)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], \[1, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`, ?S59)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`, 0.0e0)

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

- md:is(0.0e0, `mul(2, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, ?T59)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, 0.0e0)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], ?U59)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], \[2, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`, ?V59)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`, 0.0e0)

### md:apply(mul, \[2, 0.0e0\], ?W59)

- md:apply(mul, \[2, 0.0e0\], 0.0e0)

### md:floats(\[2, 0.0e0\], \[?X59, ?Y59\])

- md:floats(\[2, 0.0e0\], \[2.0e0, 0.0e0\])

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

- md:is(0.0e0, `mul(3, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, ?Z59)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, 0.0e0)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], ?A60)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], \[3, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`, ?B60)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`, 0.0e0)

### md:apply(mul, \[3, 0.0e0\], ?C60)

- md:apply(mul, \[3, 0.0e0\], 0.0e0)

### md:floats(\[3, 0.0e0\], \[?D60, ?E60\])

- md:floats(\[3, 0.0e0\], \[3.0e0, 0.0e0\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

- md:is(0.0e0, `mul(4, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, ?F60)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, 0.0e0)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], ?G60)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], \[4, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`, ?H60)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`, 0.0e0)

### md:apply(mul, \[4, 0.0e0\], ?I60)

- md:apply(mul, \[4, 0.0e0\], 0.0e0)

### md:floats(\[4, 0.0e0\], \[?J60, ?K60\])

- md:floats(\[4, 0.0e0\], \[4.0e0, 0.0e0\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

- md:is(0.0e0, `mul(5, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, ?L60)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, 0.0e0)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], ?M60)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], \[5, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`, ?N60)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`, 0.0e0)

### md:apply(mul, \[5, 0.0e0\], ?O60)

- md:apply(mul, \[5, 0.0e0\], 0.0e0)

### md:floats(\[5, 0.0e0\], \[?P60, ?Q60\])

- md:floats(\[5, 0.0e0\], \[5.0e0, 0.0e0\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

- md:is(0.0e0, `mul(6, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, ?R60)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, 0.0e0)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], ?S60)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], \[6, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`, ?T60)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`, 0.0e0)

### md:apply(mul, \[6, 0.0e0\], ?U60)

- md:apply(mul, \[6, 0.0e0\], 0.0e0)

### md:floats(\[6, 0.0e0\], \[?V60, ?W60\])

- md:floats(\[6, 0.0e0\], \[6.0e0, 0.0e0\])

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

- md:is(0.0e0, `mul(7, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, ?X60)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, 0.0e0)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], ?Y60)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], \[7, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`, ?Z60)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`, 0.0e0)

### md:apply(mul, \[7, 0.0e0\], ?A61)

- md:apply(mul, \[7, 0.0e0\], 0.0e0)

### md:floats(\[7, 0.0e0\], \[?B61, ?C61\])

- md:floats(\[7, 0.0e0\], \[7.0e0, 0.0e0\])

### md:sum(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], ?P29)

- md:sum(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0.0e0)

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, ?D61)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], ?E61)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

- md:is(-1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, ?F61)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], ?G61)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], \[-1, 1.0e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, ?H61)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], ?I61)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

- md:is(-1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, ?J61)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], ?K61)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], \[-1, 1.0e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, ?L61)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], ?M61)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

- md:is(-1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, ?N61)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], ?O61)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], \[-1, 1.0e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, ?P61)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], ?Q61)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

- md:is(-1.0e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, ?R61)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, -1.0e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], ?S61)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], \[-1, 1.0e0\])

### md:sum(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?K26)

- md:sum(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, ?T61)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], ?U61)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 0), [0, 0]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

- md:is(-0.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, ?V61)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4)))`, -0.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], ?W61)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 1), [0, 1]), 4))`\], \[-1, 0.0e0\])

### md:apply(mul, \[-1, 0.0e0\], ?X61)

- md:apply(mul, \[-1, 0.0e0\], -0.0e0)

### md:floats(\[-1, 0.0e0\], \[?Y61, ?Z61\])

- md:floats(\[-1, 0.0e0\], \[-1.0e0, 0.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, ?A62)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], ?B62)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 2), [0, 2]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

- md:is(-0.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, ?C62)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4)))`, -0.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], ?D62)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 3), [0, 3]), 4))`\], \[-1, 0.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, ?E62)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], ?F62)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 4), [0, 4]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

- md:is(-0.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, ?G62)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4)))`, -0.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], ?H62)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 5), [0, 5]), 4))`\], \[-1, 0.0e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, ?I62)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], ?J62)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 0), 6), [0, 6]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

- md:is(-0.0e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, ?K62)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4)))`, -0.0e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], ?L62)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 0), 7), [0, 7]), 4))`\], \[-1, 0.0e0\])

### md:sum(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], ?P29)

- md:sum(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0.0e0)

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, ?M62)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], ?N62)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`, ?O62)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)`\], ?P62)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)`, ?Q62)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 0)`, \[1, 0\]), 4\], ?R62)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 0)`, \[1, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 0)`, \[1, 0\]), ?S62)

- md:eval(md:native(`mul(mul('pi', 1), 0)`, \[1, 0\]), 0.0e0)

### md:all\_native(\[1, 0\])

Yes.

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

- md:is(0.7071067811865476e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, ?T62)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, 0.7071067811865476e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], ?U62)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], \[1, 0.7071067811865476e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`, ?V62)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`, 0.7071067811865476e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)`\], ?W62)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)`\], \[0.7853981633974483e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)`, ?X62)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)`, 0.7853981633974483e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 1)`, \[1, 1\]), 4\], ?Y62)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 1)`, \[1, 1\]), 4\], \[3.141592653589793e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 1)`, \[1, 1\]), ?Z62)

- md:eval(md:native(`mul(mul('pi', 1), 1)`, \[1, 1\]), 3.141592653589793e0)

### md:all\_native(\[1, 1\])

Yes.

### md:apply(cos, \[0.7853981633974483e0\], ?A63)

- md:apply(cos, \[0.7853981633974483e0\], 0.7071067811865476e0)

### md:floats(\[0.7853981633974483e0\], \[?B63\])

- md:floats(\[0.7853981633974483e0\], \[0.7853981633974483e0\])

### md:apply(mul, \[1, 0.7071067811865476e0\], ?C63)

- md:apply(mul, \[1, 0.7071067811865476e0\], 0.7071067811865476e0)

### md:floats(\[1, 0.7071067811865476e0\], \[?D63, ?E63\])

- md:floats(\[1, 0.7071067811865476e0\], \[1.0e0, 0.7071067811865476e0\])

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

- md:is(1.2246467991473532e-16, `mul(2, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, ?F63)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, 1.2246467991473532e-16)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], ?G63)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], \[2, 6.123233995736766e-17\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`, ?H63)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`, 6.123233995736766e-17)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)`\], ?I63)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)`\], \[1.5707963267948966e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)`, ?J63)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)`, 1.5707963267948966e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 2)`, \[1, 2\]), 4\], ?K63)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 2)`, \[1, 2\]), 4\], \[6.283185307179586e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 2)`, \[1, 2\]), ?L63)

- md:eval(md:native(`mul(mul('pi', 1), 2)`, \[1, 2\]), 6.283185307179586e0)

### md:all\_native(\[1, 2\])

Yes.

### md:apply(mul, \[2, 6.123233995736766e-17\], ?M63)

- md:apply(mul, \[2, 6.123233995736766e-17\], 1.2246467991473532e-16)

### md:floats(\[2, 6.123233995736766e-17\], \[?N63, ?O63\])

- md:floats(\[2, 6.123233995736766e-17\], \[2.0e0, 6.123233995736766e-17\])

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

- md:is(-2.1213203435596424e0, `mul(3, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, ?P63)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, -2.1213203435596424e0)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], ?Q63)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], \[3, -0.7071067811865475e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`, ?R63)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`, -0.7071067811865475e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)`\], ?S63)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)`\], \[2.356194490192345e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)`, ?T63)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)`, 2.356194490192345e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 3)`, \[1, 3\]), 4\], ?U63)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 3)`, \[1, 3\]), 4\], \[9.42477796076938e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 3)`, \[1, 3\]), ?V63)

- md:eval(md:native(`mul(mul('pi', 1), 3)`, \[1, 3\]), 9.42477796076938e0)

### md:all\_native(\[1, 3\])

Yes.

### md:apply(cos, \[2.356194490192345e0\], ?W63)

- md:apply(cos, \[2.356194490192345e0\], -0.7071067811865475e0)

### md:floats(\[2.356194490192345e0\], \[?X63\])

- md:floats(\[2.356194490192345e0\], \[2.356194490192345e0\])

### md:apply(mul, \[3, -0.7071067811865475e0\], ?Y63)

- md:apply(mul, \[3, -0.7071067811865475e0\], -2.1213203435596424e0)

### md:floats(\[3, -0.7071067811865475e0\], \[?Z63, ?A64\])

- md:floats(\[3, -0.7071067811865475e0\], \[3.0e0, -0.7071067811865475e0\])

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

- md:is(-4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, ?B64)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, -4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], ?C64)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], \[4, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`, ?D64)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)`\], ?E64)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)`\], \[3.141592653589793e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)`, ?F64)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)`, 3.141592653589793e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 4)`, \[1, 4\]), 4\], ?G64)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 4)`, \[1, 4\]), 4\], \[12.566370614359172e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 4)`, \[1, 4\]), ?H64)

- md:eval(md:native(`mul(mul('pi', 1), 4)`, \[1, 4\]), 12.566370614359172e0)

### md:all\_native(\[1, 4\])

Yes.

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

- md:is(-3.5355339059327386e0, `mul(5, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, ?I64)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, -3.5355339059327386e0)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], ?J64)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], \[5, -0.7071067811865477e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`, ?K64)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`, -0.7071067811865477e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)`\], ?L64)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)`\], \[3.9269908169872414e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)`, ?M64)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)`, 3.9269908169872414e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 5)`, \[1, 5\]), 4\], ?N64)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 5)`, \[1, 5\]), 4\], \[15.707963267948966e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 5)`, \[1, 5\]), ?O64)

- md:eval(md:native(`mul(mul('pi', 1), 5)`, \[1, 5\]), 15.707963267948966e0)

### md:all\_native(\[1, 5\])

Yes.

### md:apply(mul, \[5, -0.7071067811865477e0\], ?P64)

- md:apply(mul, \[5, -0.7071067811865477e0\], -3.5355339059327386e0)

### md:floats(\[5, -0.7071067811865477e0\], \[?Q64, ?R64\])

- md:floats(\[5, -0.7071067811865477e0\], \[5.0e0, -0.7071067811865477e0\])

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

- md:is(-1.102182119232618e-15, `mul(6, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, ?S64)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, -1.102182119232618e-15)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], ?T64)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], \[6, -1.8369701987210297e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`, ?U64)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`, -1.8369701987210297e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)`\], ?V64)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)`\], \[4.71238898038469e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)`, ?W64)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)`, 4.71238898038469e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 6)`, \[1, 6\]), 4\], ?X64)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 6)`, \[1, 6\]), 4\], \[18.84955592153876e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 6)`, \[1, 6\]), ?Y64)

- md:eval(md:native(`mul(mul('pi', 1), 6)`, \[1, 6\]), 18.84955592153876e0)

### md:all\_native(\[1, 6\])

Yes.

### md:apply(mul, \[6, -1.8369701987210297e-16\], ?Z64)

- md:apply(mul, \[6, -1.8369701987210297e-16\], -1.102182119232618e-15)

### md:floats(\[6, -1.8369701987210297e-16\], \[?A65, ?B65\])

- md:floats(\[6, -1.8369701987210297e-16\], \[6.0e0, -1.8369701987210297e-16\])

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

- md:is(4.949747468305832e0, `mul(7, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, ?C65)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, 4.949747468305832e0)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], ?D65)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], \[7, 0.7071067811865474e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`, ?E65)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`, 0.7071067811865474e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)`\], ?F65)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)`\], \[5.497787143782138e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)`, ?G65)

- md:eval(`div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)`, 5.497787143782138e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 1), 7)`, \[1, 7\]), 4\], ?H65)

- md:eval\_args(\[md:native(`mul(mul('pi', 1), 7)`, \[1, 7\]), 4\], \[21.991148575128552e0, 4\])

### md:eval(md:native(`mul(mul('pi', 1), 7)`, \[1, 7\]), ?I65)

- md:eval(md:native(`mul(mul('pi', 1), 7)`, \[1, 7\]), 21.991148575128552e0)

### md:all\_native(\[1, 7\])

Yes.

### md:apply(div, \[21.991148575128552e0, 4\], ?J65)

- md:apply(div, \[21.991148575128552e0, 4\], 5.497787143782138e0)

### md:floats(\[21.991148575128552e0, 4\], \[?K65, ?L65\])

- md:floats(\[21.991148575128552e0, 4\], \[21.991148575128552e0, 4.0e0\])

### md:apply(cos, \[5.497787143782138e0\], ?M65)

- md:apply(cos, \[5.497787143782138e0\], 0.7071067811865474e0)

### md:floats(\[5.497787143782138e0\], \[?N65\])

- md:floats(\[5.497787143782138e0\], \[5.497787143782138e0\])

### md:apply(mul, \[7, 0.7071067811865474e0\], ?O65)

- md:apply(mul, \[7, 0.7071067811865474e0\], 4.949747468305832e0)

### md:floats(\[7, 0.7071067811865474e0\], \[?P65, ?Q65\])

- md:floats(\[7, 0.7071067811865474e0\], \[7.0e0, 0.7071067811865474e0\])

### md:floats(\[0.7071067811865474e0\], \[?R65\])

- md:floats(\[0.7071067811865474e0\], \[0.7071067811865474e0\])

### md:sum(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], ?K26)

- md:sum(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], -4.0000000000000036e0)

### md:compare(lt, md:native(`abs(sub(-4.0000000000000036, -4))`, \[-4.0000000000000036e0, -4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-4.0000000000000036, -4))`, \[-4.0000000000000036e0, -4\]), ?S65)

- md:eval(md:native(`abs(sub(-4.0000000000000036, -4))`, \[-4.0000000000000036e0, -4\]), 3.552713678800501e-15)

### md:all\_native(\[-4.0000000000000036e0, -4\])

Yes.

### md:order(3.552713678800501e-15, 0.0000001, ?T65)

- md:order(3.552713678800501e-15, 0.0000001, "\<")

### md:floats(\[3.552713678800501e-15, 0.0000001\], \[?U65, ?V65\])

- md:floats(\[3.552713678800501e-15, 0.0000001\], \[3.552713678800501e-15, 1e-07\])

### md:srl\_compare(3.552713678800501e-15, 1e-07, ?W65)

- md:srl\_compare(3.552713678800501e-15, 1e-07, "\<")

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, ?X65)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], ?Y65)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`, ?Z65)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`, 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

- md:is(0.7071067811865475e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, ?A66)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, 0.7071067811865475e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], ?B66)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], \[1, 0.7071067811865475e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`, ?C66)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`, 0.7071067811865475e0)

### md:apply(sin, \[0.7853981633974483e0\], ?D66)

- md:apply(sin, \[0.7853981633974483e0\], 0.7071067811865475e0)

### md:apply(mul, \[1, 0.7071067811865475e0\], ?E66)

- md:apply(mul, \[1, 0.7071067811865475e0\], 0.7071067811865475e0)

### md:floats(\[1, 0.7071067811865475e0\], \[?F66, ?G66\])

- md:floats(\[1, 0.7071067811865475e0\], \[1.0e0, 0.7071067811865475e0\])

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

- md:is(2.0e0, `mul(2, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, ?H66)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, 2.0e0)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], ?I66)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], \[2, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`, ?J66)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`, 1.0e0)

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

- md:is(2.121320343559643e0, `mul(3, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, ?K66)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, 2.121320343559643e0)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], ?L66)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], \[3, 0.7071067811865476e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`, ?M66)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`, 0.7071067811865476e0)

### md:apply(sin, \[2.356194490192345e0\], ?N66)

- md:apply(sin, \[2.356194490192345e0\], 0.7071067811865476e0)

### md:apply(mul, \[3, 0.7071067811865476e0\], ?O66)

- md:apply(mul, \[3, 0.7071067811865476e0\], 2.121320343559643e0)

### md:floats(\[3, 0.7071067811865476e0\], \[?P66, ?Q66\])

- md:floats(\[3, 0.7071067811865476e0\], \[3.0e0, 0.7071067811865476e0\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

- md:is(4.898587196589413e-16, `mul(4, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, ?R66)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, 4.898587196589413e-16)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], ?S66)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], \[4, 1.2246467991473532e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`, ?T66)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`, 1.2246467991473532e-16)

### md:apply(mul, \[4, 1.2246467991473532e-16\], ?U66)

- md:apply(mul, \[4, 1.2246467991473532e-16\], 4.898587196589413e-16)

### md:floats(\[4, 1.2246467991473532e-16\], \[?V66, ?W66\])

- md:floats(\[4, 1.2246467991473532e-16\], \[4.0e0, 1.2246467991473532e-16\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

- md:is(-3.5355339059327373e0, `mul(5, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, ?X66)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, -3.5355339059327373e0)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], ?Y66)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], \[5, -0.7071067811865475e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`, ?Z66)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`, -0.7071067811865475e0)

### md:apply(mul, \[5, -0.7071067811865475e0\], ?A67)

- md:apply(mul, \[5, -0.7071067811865475e0\], -3.5355339059327373e0)

### md:floats(\[5, -0.7071067811865475e0\], \[?B67, ?C67\])

- md:floats(\[5, -0.7071067811865475e0\], \[5.0e0, -0.7071067811865475e0\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

- md:is(-6.0e0, `mul(6, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, ?D67)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, -6.0e0)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], ?E67)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], \[6, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`, ?F67)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`, -1.0e0)

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

- md:is(-4.949747468305834e0, `mul(7, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, ?G67)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, -4.949747468305834e0)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], ?H67)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], \[7, -0.7071067811865477e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`, ?I67)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`, -0.7071067811865477e0)

### md:apply(sin, \[5.497787143782138e0\], ?J67)

- md:apply(sin, \[5.497787143782138e0\], -0.7071067811865477e0)

### md:apply(mul, \[7, -0.7071067811865477e0\], ?K67)

- md:apply(mul, \[7, -0.7071067811865477e0\], -4.949747468305834e0)

### md:floats(\[7, -0.7071067811865477e0\], \[?L67, ?M67\])

- md:floats(\[7, -0.7071067811865477e0\], \[7.0e0, -0.7071067811865477e0\])

### md:sum(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], ?P29)

- md:sum(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], -9.65685424949238e0)

### md:number(9.65685425)

Yes.

### md:compare(lt, md:native(`abs(add(-9.65685424949238, decimal(965685425, 8)))`, \[-9.65685424949238e0, 9.65685425\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(-9.65685424949238, decimal(965685425, 8)))`, \[-9.65685424949238e0, 9.65685425\]), ?N67)

- md:eval(md:native(`abs(add(-9.65685424949238, decimal(965685425, 8)))`, \[-9.65685424949238e0, 9.65685425\]), 5.076206122112126e-10)

### md:all\_native(\[-9.65685424949238e0, 9.65685425\])

No.

### md:eval(`abs(add(-9.65685424949238, decimal(965685425, 8)))`, ?O67)

- md:eval(`abs(add(-9.65685424949238, decimal(965685425, 8)))`, 5.076206122112126e-10)

### md:eval\_args(\[`add(-9.65685424949238, decimal(965685425, 8))`\], ?P67)

- md:eval\_args(\[`add(-9.65685424949238, decimal(965685425, 8))`\], \[5.076206122112126e-10\])

### md:eval(`add(-9.65685424949238, decimal(965685425, 8))`, ?Q67)

- md:eval(`add(-9.65685424949238, decimal(965685425, 8))`, 5.076206122112126e-10)

### md:eval\_args(\[-9.65685424949238e0, 9.65685425\], ?R67)

- md:eval\_args(\[-9.65685424949238e0, 9.65685425\], \[-9.65685424949238e0, 9.65685425\])

### md:apply(add, \[-9.65685424949238e0, 9.65685425\], ?S67)

- md:apply(add, \[-9.65685424949238e0, 9.65685425\], 5.076206122112126e-10)

### md:floats(\[-9.65685424949238e0, 9.65685425\], \[?T67, ?U67\])

- md:floats(\[-9.65685424949238e0, 9.65685425\], \[-9.65685424949238e0, 9.65685425e0\])

### md:floats(\[9.65685425\], \[?V67\])

- md:floats(\[9.65685425\], \[9.65685425e0\])

### md:float(9.65685425, ?W67)

- md:float(9.65685425, 9.65685425e0)

### md:srl\_float\_value(9.65685425, ?X67)

- md:srl\_float\_value(9.65685425, 9.65685425e0)

### md:srl\_float\_operand(9.65685425)

No.

### md:srl\_decimal\_lexical(9.65685425, ?Y67)

- md:srl\_decimal\_lexical(9.65685425, "9.65685425")

### md:srl\_decimal\_normal(9.65685425, `decimal(Z67, A68)`)

- md:srl\_decimal\_normal(9.65685425, 9.65685425)

### md:srl\_decimal\_normal\_(965685425, 8, ?B68, ?C68)

- md:srl\_decimal\_normal\_(965685425, 8, 965685425, 8)

### md:srl\_point("965685425", 9, 1, ?D68)

- md:srl\_point("965685425", 9, 1, "9.65685425")

### md:srl\_decimal\_prefix(965685425, ?E68)

- md:srl\_decimal\_prefix(965685425, "")

### md:apply(abs, \[5.076206122112126e-10\], ?F68)

- md:apply(abs, \[5.076206122112126e-10\], 5.076206122112126e-10)

### md:order(5.076206122112126e-10, 0.0000001, ?G68)

- md:order(5.076206122112126e-10, 0.0000001, "\<")

### md:floats(\[5.076206122112126e-10, 0.0000001\], \[?H68, ?I68\])

- md:floats(\[5.076206122112126e-10, 0.0000001\], \[5.076206122112126e-10, 1e-07\])

### md:srl\_compare(5.076206122112126e-10, 1e-07, ?J68)

- md:srl\_compare(5.076206122112126e-10, 1e-07, "\<")

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, ?K68)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], ?L68)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

- md:is(-0.7071067811865476e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, ?M68)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, -0.7071067811865476e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], ?N68)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], \[-1, 0.7071067811865476e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

- md:is(6.123233995736766e-17, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, ?O68)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, 6.123233995736766e-17)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], ?P68)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], \[1, 6.123233995736766e-17\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

- md:is(0.7071067811865475e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, ?Q68)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, 0.7071067811865475e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], ?R68)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], \[-1, -0.7071067811865475e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, ?S68)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], ?T68)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], \[1, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

- md:is(0.7071067811865477e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, ?U68)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, 0.7071067811865477e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], ?V68)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], \[-1, -0.7071067811865477e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

- md:is(-1.8369701987210297e-16, `mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, ?W68)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, -1.8369701987210297e-16)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], ?X68)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], \[1, -1.8369701987210297e-16\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

- md:is(-0.7071067811865474e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, ?Y68)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, -0.7071067811865474e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], ?Z68)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], \[-1, 0.7071067811865474e0\])

### md:apply(mul, \[-1, 0.7071067811865474e0\], ?A69)

- md:apply(mul, \[-1, 0.7071067811865474e0\], -0.7071067811865474e0)

### md:floats(\[-1, 0.7071067811865474e0\], \[?B69, ?C69\])

- md:floats(\[-1, 0.7071067811865474e0\], \[-1.0e0, 0.7071067811865474e0\])

### md:sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?K26)

- md:sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 2.220446049250313e-16)

### md:compare(lt, md:native(`abs(sub(2.220446049250313e-16, 0))`, \[2.220446049250313e-16, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(2.220446049250313e-16, 0))`, \[2.220446049250313e-16, 0\]), ?D69)

- md:eval(md:native(`abs(sub(2.220446049250313e-16, 0))`, \[2.220446049250313e-16, 0\]), 2.220446049250313e-16)

### md:all\_native(\[2.220446049250313e-16, 0\])

Yes.

### md:order(2.220446049250313e-16, 0.0000001, ?E69)

- md:order(2.220446049250313e-16, 0.0000001, "\<")

### md:floats(\[2.220446049250313e-16, 0.0000001\], \[?F69, ?G69\])

- md:floats(\[2.220446049250313e-16, 0.0000001\], \[2.220446049250313e-16, 1e-07\])

### md:srl\_compare(2.220446049250313e-16, 1e-07, ?H69)

- md:srl\_compare(2.220446049250313e-16, 1e-07, "\<")

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, ?I69)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], ?J69)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 0), [1, 0]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

- md:is(-0.7071067811865475e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, ?K69)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4)))`, -0.7071067811865475e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], ?L69)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 1), [1, 1]), 4))`\], \[-1, 0.7071067811865475e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

- md:is(1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, ?M69)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], ?N69)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 2), [1, 2]), 4))`\], \[1, 1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

- md:is(-0.7071067811865476e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, ?O69)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4)))`, -0.7071067811865476e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], ?P69)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 3), [1, 3]), 4))`\], \[-1, 0.7071067811865476e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

- md:is(1.2246467991473532e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, ?Q69)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4)))`, 1.2246467991473532e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], ?R69)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 4), [1, 4]), 4))`\], \[1, 1.2246467991473532e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

- md:is(0.7071067811865475e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, ?S69)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4)))`, 0.7071067811865475e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], ?T69)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 5), [1, 5]), 4))`\], \[-1, -0.7071067811865475e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

- md:is(-1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, ?U69)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], ?V69)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 1), 6), [1, 6]), 4))`\], \[1, -1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

- md:is(0.7071067811865477e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, ?W69)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4)))`, 0.7071067811865477e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], ?X69)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 1), 7), [1, 7]), 4))`\], \[-1, -0.7071067811865477e0\])

### md:sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?P29)

- md:sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 2.220446049250313e-16)

### md:compare(lt, md:native(`abs(add(2.220446049250313e-16, 0))`, \[2.220446049250313e-16, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(2.220446049250313e-16, 0))`, \[2.220446049250313e-16, 0\]), ?Y69)

- md:eval(md:native(`abs(add(2.220446049250313e-16, 0))`, \[2.220446049250313e-16, 0\]), 2.220446049250313e-16)

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, ?Z69)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], ?A70)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`, ?B70)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)`\], ?C70)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)`, ?D70)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 0)`, \[3, 0\]), 4\], ?E70)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 0)`, \[3, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 0)`, \[3, 0\]), ?F70)

- md:eval(md:native(`mul(mul('pi', 3), 0)`, \[3, 0\]), 0.0e0)

### md:all\_native(\[3, 0\])

Yes.

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

- md:is(-0.7071067811865475e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, ?G70)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, -0.7071067811865475e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], ?H70)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], \[1, -0.7071067811865475e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`, ?I70)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`, -0.7071067811865475e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)`\], ?J70)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)`\], \[2.356194490192345e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)`, ?K70)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)`, 2.356194490192345e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 1)`, \[3, 1\]), 4\], ?L70)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 1)`, \[3, 1\]), 4\], \[9.42477796076938e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 1)`, \[3, 1\]), ?M70)

- md:eval(md:native(`mul(mul('pi', 3), 1)`, \[3, 1\]), 9.42477796076938e0)

### md:all\_native(\[3, 1\])

Yes.

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

- md:is(-3.6739403974420594e-16, `mul(2, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, ?N70)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, -3.6739403974420594e-16)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], ?O70)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], \[2, -1.8369701987210297e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`, ?P70)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`, -1.8369701987210297e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)`\], ?Q70)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)`\], \[4.71238898038469e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)`, ?R70)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)`, 4.71238898038469e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 2)`, \[3, 2\]), 4\], ?S70)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 2)`, \[3, 2\]), 4\], \[18.84955592153876e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 2)`, \[3, 2\]), ?T70)

- md:eval(md:native(`mul(mul('pi', 3), 2)`, \[3, 2\]), 18.84955592153876e0)

### md:all\_native(\[3, 2\])

Yes.

### md:apply(mul, \[2, -1.8369701987210297e-16\], ?U70)

- md:apply(mul, \[2, -1.8369701987210297e-16\], -3.6739403974420594e-16)

### md:floats(\[2, -1.8369701987210297e-16\], \[?V70, ?W70\])

- md:floats(\[2, -1.8369701987210297e-16\], \[2.0e0, -1.8369701987210297e-16\])

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

- md:is(2.121320343559643e0, `mul(3, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, ?X70)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, 2.121320343559643e0)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], ?Y70)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], \[3, 0.7071067811865477e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`, ?Z70)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`, 0.7071067811865477e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)`\], ?A71)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)`\], \[7.0685834705770345e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)`, ?B71)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)`, 7.0685834705770345e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 3)`, \[3, 3\]), 4\], ?C71)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 3)`, \[3, 3\]), 4\], \[28.274333882308138e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 3)`, \[3, 3\]), ?D71)

- md:eval(md:native(`mul(mul('pi', 3), 3)`, \[3, 3\]), 28.274333882308138e0)

### md:all\_native(\[3, 3\])

Yes.

### md:apply(div, \[28.274333882308138e0, 4\], ?E71)

- md:apply(div, \[28.274333882308138e0, 4\], 7.0685834705770345e0)

### md:floats(\[28.274333882308138e0, 4\], \[?F71, ?G71\])

- md:floats(\[28.274333882308138e0, 4\], \[28.274333882308138e0, 4.0e0\])

### md:apply(cos, \[7.0685834705770345e0\], ?H71)

- md:apply(cos, \[7.0685834705770345e0\], 0.7071067811865477e0)

### md:floats(\[7.0685834705770345e0\], \[?I71\])

- md:floats(\[7.0685834705770345e0\], \[7.0685834705770345e0\])

### md:apply(mul, \[3, 0.7071067811865477e0\], ?J71)

- md:apply(mul, \[3, 0.7071067811865477e0\], 2.121320343559643e0)

### md:floats(\[3, 0.7071067811865477e0\], \[?K71, ?L71\])

- md:floats(\[3, 0.7071067811865477e0\], \[3.0e0, 0.7071067811865477e0\])

### md:floats(\[0.7071067811865477e0\], \[?M71\])

- md:floats(\[0.7071067811865477e0\], \[0.7071067811865477e0\])

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

- md:is(-4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, ?N71)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, -4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], ?O71)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], \[4, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`, ?P71)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)`\], ?Q71)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)`\], \[9.42477796076938e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)`, ?R71)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)`, 9.42477796076938e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 4)`, \[3, 4\]), 4\], ?S71)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 4)`, \[3, 4\]), 4\], \[37.69911184307752e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 4)`, \[3, 4\]), ?T71)

- md:eval(md:native(`mul(mul('pi', 3), 4)`, \[3, 4\]), 37.69911184307752e0)

### md:all\_native(\[3, 4\])

Yes.

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

- md:is(3.535533905932733e0, `mul(5, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, ?U71)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, 3.535533905932733e0)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], ?V71)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], \[5, 0.7071067811865466e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`, ?W71)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`, 0.7071067811865466e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)`\], ?X71)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)`\], \[11.780972450961723e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)`, ?Y71)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)`, 11.780972450961723e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 5)`, \[3, 5\]), 4\], ?Z71)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 5)`, \[3, 5\]), 4\], \[47.12388980384689e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 5)`, \[3, 5\]), ?A72)

- md:eval(md:native(`mul(mul('pi', 3), 5)`, \[3, 5\]), 47.12388980384689e0)

### md:all\_native(\[3, 5\])

Yes.

### md:apply(mul, \[5, 0.7071067811865466e0\], ?B72)

- md:apply(mul, \[5, 0.7071067811865466e0\], 3.535533905932733e0)

### md:floats(\[5, 0.7071067811865466e0\], \[?C72, ?D72\])

- md:floats(\[5, 0.7071067811865466e0\], \[5.0e0, 0.7071067811865466e0\])

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

- md:is(3.3065463576978537e-15, `mul(6, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, ?E72)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, 3.3065463576978537e-15)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], ?F72)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], \[6, 5.51091059616309e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`, ?G72)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`, 5.51091059616309e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)`\], ?H72)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)`\], \[14.137166941154069e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)`, ?I72)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)`, 14.137166941154069e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 6)`, \[3, 6\]), 4\], ?J72)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 6)`, \[3, 6\]), 4\], \[56.548667764616276e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 6)`, \[3, 6\]), ?K72)

- md:eval(md:native(`mul(mul('pi', 3), 6)`, \[3, 6\]), 56.548667764616276e0)

### md:all\_native(\[3, 6\])

Yes.

### md:apply(mul, \[6, 5.51091059616309e-16\], ?L72)

- md:apply(mul, \[6, 5.51091059616309e-16\], 3.3065463576978537e-15)

### md:floats(\[6, 5.51091059616309e-16\], \[?M72, ?N72\])

- md:floats(\[6, 5.51091059616309e-16\], \[6.0e0, 5.51091059616309e-16\])

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

- md:is(-4.949747468305832e0, `mul(7, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, ?O72)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, -4.949747468305832e0)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], ?P72)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], \[7, -0.7071067811865474e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`, ?Q72)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`, -0.7071067811865474e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)`\], ?R72)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)`\], \[16.493361431346415e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)`, ?S72)

- md:eval(`div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)`, 16.493361431346415e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 3), 7)`, \[3, 7\]), 4\], ?T72)

- md:eval\_args(\[md:native(`mul(mul('pi', 3), 7)`, \[3, 7\]), 4\], \[65.97344572538566e0, 4\])

### md:eval(md:native(`mul(mul('pi', 3), 7)`, \[3, 7\]), ?U72)

- md:eval(md:native(`mul(mul('pi', 3), 7)`, \[3, 7\]), 65.97344572538566e0)

### md:all\_native(\[3, 7\])

Yes.

### md:apply(div, \[65.97344572538566e0, 4\], ?V72)

- md:apply(div, \[65.97344572538566e0, 4\], 16.493361431346415e0)

### md:floats(\[65.97344572538566e0, 4\], \[?W72, ?X72\])

- md:floats(\[65.97344572538566e0, 4\], \[65.97344572538566e0, 4.0e0\])

### md:apply(cos, \[16.493361431346415e0\], ?Y72)

- md:apply(cos, \[16.493361431346415e0\], -0.7071067811865474e0)

### md:floats(\[16.493361431346415e0\], \[?Z72\])

- md:floats(\[16.493361431346415e0\], \[16.493361431346415e0\])

### md:apply(mul, \[7, -0.7071067811865474e0\], ?A73)

- md:apply(mul, \[7, -0.7071067811865474e0\], -4.949747468305832e0)

### md:floats(\[7, -0.7071067811865474e0\], \[?B73, ?C73\])

- md:floats(\[7, -0.7071067811865474e0\], \[7.0e0, -0.7071067811865474e0\])

### md:floats(\[-0.7071067811865474e0\], \[?D73\])

- md:floats(\[-0.7071067811865474e0\], \[-0.7071067811865474e0\])

### md:sum(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], ?K26)

- md:sum(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], -4.0e0)

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, ?E73)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], ?F73)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`, ?G73)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`, 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

- md:is(0.7071067811865476e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, ?H73)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, 0.7071067811865476e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], ?I73)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], \[1, 0.7071067811865476e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`, ?J73)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`, 0.7071067811865476e0)

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

- md:is(-2.0e0, `mul(2, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, ?K73)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, -2.0e0)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], ?L73)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], \[2, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`, ?M73)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`, -1.0e0)

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

- md:is(2.121320343559642e0, `mul(3, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, ?N73)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, 2.121320343559642e0)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], ?O73)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], \[3, 0.7071067811865474e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`, ?P73)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`, 0.7071067811865474e0)

### md:apply(sin, \[7.0685834705770345e0\], ?Q73)

- md:apply(sin, \[7.0685834705770345e0\], 0.7071067811865474e0)

### md:apply(mul, \[3, 0.7071067811865474e0\], ?R73)

- md:apply(mul, \[3, 0.7071067811865474e0\], 2.121320343559642e0)

### md:floats(\[3, 0.7071067811865474e0\], \[?S73, ?T73\])

- md:floats(\[3, 0.7071067811865474e0\], \[3.0e0, 0.7071067811865474e0\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

- md:is(1.4695761589768238e-15, `mul(4, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, ?U73)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, 1.4695761589768238e-15)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], ?V73)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], \[4, 3.6739403974420594e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`, ?W73)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`, 3.6739403974420594e-16)

### md:apply(mul, \[4, 3.6739403974420594e-16\], ?X73)

- md:apply(mul, \[4, 3.6739403974420594e-16\], 1.4695761589768238e-15)

### md:floats(\[4, 3.6739403974420594e-16\], \[?Y73, ?Z73\])

- md:floats(\[4, 3.6739403974420594e-16\], \[4.0e0, 3.6739403974420594e-16\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

- md:is(-3.535533905932742e0, `mul(5, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, ?A74)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, -3.535533905932742e0)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], ?B74)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], \[5, -0.7071067811865485e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`, ?C74)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`, -0.7071067811865485e0)

### md:apply(mul, \[5, -0.7071067811865485e0\], ?D74)

- md:apply(mul, \[5, -0.7071067811865485e0\], -3.535533905932742e0)

### md:floats(\[5, -0.7071067811865485e0\], \[?E74, ?F74\])

- md:floats(\[5, -0.7071067811865485e0\], \[5.0e0, -0.7071067811865485e0\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

- md:is(6.0e0, `mul(6, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, ?G74)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, 6.0e0)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], ?H74)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], \[6, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`, ?I74)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`, 1.0e0)

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

- md:is(-4.949747468305834e0, `mul(7, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, ?J74)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, -4.949747468305834e0)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], ?K74)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], \[7, -0.7071067811865477e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`, ?L74)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`, -0.7071067811865477e0)

### md:apply(sin, \[16.493361431346415e0\], ?M74)

- md:apply(sin, \[16.493361431346415e0\], -0.7071067811865477e0)

### md:sum(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], ?P29)

- md:sum(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], -1.6568542494923832e0)

### md:number(1.65685425)

Yes.

### md:compare(lt, md:native(`abs(add(-1.6568542494923832, decimal(165685425, 8)))`, \[-1.6568542494923832e0, 1.65685425\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(-1.6568542494923832, decimal(165685425, 8)))`, \[-1.6568542494923832e0, 1.65685425\]), ?N74)

- md:eval(md:native(`abs(add(-1.6568542494923832, decimal(165685425, 8)))`, \[-1.6568542494923832e0, 1.65685425\]), 5.076168374529288e-10)

### md:all\_native(\[-1.6568542494923832e0, 1.65685425\])

No.

### md:eval(`abs(add(-1.6568542494923832, decimal(165685425, 8)))`, ?O74)

- md:eval(`abs(add(-1.6568542494923832, decimal(165685425, 8)))`, 5.076168374529288e-10)

### md:eval\_args(\[`add(-1.6568542494923832, decimal(165685425, 8))`\], ?P74)

- md:eval\_args(\[`add(-1.6568542494923832, decimal(165685425, 8))`\], \[5.076168374529288e-10\])

### md:eval(`add(-1.6568542494923832, decimal(165685425, 8))`, ?Q74)

- md:eval(`add(-1.6568542494923832, decimal(165685425, 8))`, 5.076168374529288e-10)

### md:eval\_args(\[-1.6568542494923832e0, 1.65685425\], ?R74)

- md:eval\_args(\[-1.6568542494923832e0, 1.65685425\], \[-1.6568542494923832e0, 1.65685425\])

### md:apply(add, \[-1.6568542494923832e0, 1.65685425\], ?S74)

- md:apply(add, \[-1.6568542494923832e0, 1.65685425\], 5.076168374529288e-10)

### md:floats(\[-1.6568542494923832e0, 1.65685425\], \[?T74, ?U74\])

- md:floats(\[-1.6568542494923832e0, 1.65685425\], \[-1.6568542494923832e0, 1.65685425e0\])

### md:floats(\[1.65685425\], \[?V74\])

- md:floats(\[1.65685425\], \[1.65685425e0\])

### md:float(1.65685425, ?W74)

- md:float(1.65685425, 1.65685425e0)

### md:srl\_float\_value(1.65685425, ?X74)

- md:srl\_float\_value(1.65685425, 1.65685425e0)

### md:srl\_float\_operand(1.65685425)

No.

### md:srl\_decimal\_lexical(1.65685425, ?Y74)

- md:srl\_decimal\_lexical(1.65685425, "1.65685425")

### md:srl\_decimal\_normal(1.65685425, `decimal(Z74, A75)`)

- md:srl\_decimal\_normal(1.65685425, 1.65685425)

### md:srl\_decimal\_normal\_(165685425, 8, ?B75, ?C75)

- md:srl\_decimal\_normal\_(165685425, 8, 165685425, 8)

### md:srl\_decimal\_prefix(165685425, ?D75)

- md:srl\_decimal\_prefix(165685425, "")

### md:apply(abs, \[5.076168374529288e-10\], ?E75)

- md:apply(abs, \[5.076168374529288e-10\], 5.076168374529288e-10)

### md:order(5.076168374529288e-10, 0.0000001, ?F75)

- md:order(5.076168374529288e-10, 0.0000001, "\<")

### md:floats(\[5.076168374529288e-10, 0.0000001\], \[?G75, ?H75\])

- md:floats(\[5.076168374529288e-10, 0.0000001\], \[5.076168374529288e-10, 1e-07\])

### md:srl\_compare(5.076168374529288e-10, 1e-07, ?I75)

- md:srl\_compare(5.076168374529288e-10, 1e-07, "\<")

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, ?J75)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], ?K75)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

- md:is(0.7071067811865475e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, ?L75)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, 0.7071067811865475e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], ?M75)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], \[-1, -0.7071067811865475e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

- md:is(-1.8369701987210297e-16, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, ?N75)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, -1.8369701987210297e-16)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], ?O75)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], \[1, -1.8369701987210297e-16\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

- md:is(-0.7071067811865477e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, ?P75)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, -0.7071067811865477e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], ?Q75)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], \[-1, 0.7071067811865477e0\])

### md:apply(mul, \[-1, 0.7071067811865477e0\], ?R75)

- md:apply(mul, \[-1, 0.7071067811865477e0\], -0.7071067811865477e0)

### md:floats(\[-1, 0.7071067811865477e0\], \[?S75, ?T75\])

- md:floats(\[-1, 0.7071067811865477e0\], \[-1.0e0, 0.7071067811865477e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, ?U75)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], ?V75)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], \[1, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

- md:is(-0.7071067811865466e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, ?W75)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, -0.7071067811865466e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], ?X75)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], \[-1, 0.7071067811865466e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

- md:is(5.51091059616309e-16, `mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, ?Y75)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, 5.51091059616309e-16)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], ?Z75)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], \[1, 5.51091059616309e-16\])

### md:apply(mul, \[1, 5.51091059616309e-16\], ?A76)

- md:apply(mul, \[1, 5.51091059616309e-16\], 5.51091059616309e-16)

### md:floats(\[1, 5.51091059616309e-16\], \[?B76, ?C76\])

- md:floats(\[1, 5.51091059616309e-16\], \[1.0e0, 5.51091059616309e-16\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

- md:is(0.7071067811865474e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, ?D76)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, 0.7071067811865474e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], ?E76)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], \[-1, -0.7071067811865474e0\])

### md:apply(mul, \[-1, -0.7071067811865474e0\], ?F76)

- md:apply(mul, \[-1, -0.7071067811865474e0\], 0.7071067811865474e0)

### md:floats(\[-1, -0.7071067811865474e0\], \[?G76, ?H76\])

- md:floats(\[-1, -0.7071067811865474e0\], \[-1.0e0, -0.7071067811865474e0\])

### md:sum(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], ?K26)

- md:sum(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 1.3322676295501878e-15)

### md:compare(lt, md:native(`abs(sub(1.3322676295501878e-15, 0))`, \[1.3322676295501878e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(1.3322676295501878e-15, 0))`, \[1.3322676295501878e-15, 0\]), ?I76)

- md:eval(md:native(`abs(sub(1.3322676295501878e-15, 0))`, \[1.3322676295501878e-15, 0\]), 1.3322676295501878e-15)

### md:all\_native(\[1.3322676295501878e-15, 0\])

Yes.

### md:order(1.3322676295501878e-15, 0.0000001, ?J76)

- md:order(1.3322676295501878e-15, 0.0000001, "\<")

### md:floats(\[1.3322676295501878e-15, 0.0000001\], \[?K76, ?L76\])

- md:floats(\[1.3322676295501878e-15, 0.0000001\], \[1.3322676295501878e-15, 1e-07\])

### md:srl\_compare(1.3322676295501878e-15, 1e-07, ?M76)

- md:srl\_compare(1.3322676295501878e-15, 1e-07, "\<")

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, ?N76)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], ?O76)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 0), [3, 0]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

- md:is(-0.7071067811865476e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, ?P76)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4)))`, -0.7071067811865476e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], ?Q76)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 1), [3, 1]), 4))`\], \[-1, 0.7071067811865476e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

- md:is(-1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, ?R76)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], ?S76)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 2), [3, 2]), 4))`\], \[1, -1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

- md:is(-0.7071067811865474e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, ?T76)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4)))`, -0.7071067811865474e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], ?U76)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 3), [3, 3]), 4))`\], \[-1, 0.7071067811865474e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

- md:is(3.6739403974420594e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, ?V76)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4)))`, 3.6739403974420594e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], ?W76)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 4), [3, 4]), 4))`\], \[1, 3.6739403974420594e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

- md:is(0.7071067811865485e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, ?X76)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4)))`, 0.7071067811865485e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], ?Y76)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 5), [3, 5]), 4))`\], \[-1, -0.7071067811865485e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

- md:is(1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, ?Z76)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], ?A77)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 3), 6), [3, 6]), 4))`\], \[1, 1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

- md:is(0.7071067811865477e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, ?B77)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4)))`, 0.7071067811865477e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], ?C77)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 3), 7), [3, 7]), 4))`\], \[-1, -0.7071067811865477e0\])

### md:sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], ?P29)

- md:sum(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 1.6653345369377348e-15)

### md:compare(lt, md:native(`abs(add(1.6653345369377348e-15, 0))`, \[1.6653345369377348e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(1.6653345369377348e-15, 0))`, \[1.6653345369377348e-15, 0\]), ?D77)

- md:eval(md:native(`abs(add(1.6653345369377348e-15, 0))`, \[1.6653345369377348e-15, 0\]), 1.6653345369377348e-15)

### md:all\_native(\[1.6653345369377348e-15, 0\])

Yes.

### md:order(1.6653345369377348e-15, 0.0000001, ?E77)

- md:order(1.6653345369377348e-15, 0.0000001, "\<")

### md:floats(\[1.6653345369377348e-15, 0.0000001\], \[?F77, ?G77\])

- md:floats(\[1.6653345369377348e-15, 0.0000001\], \[1.6653345369377348e-15, 1e-07\])

### md:srl\_compare(1.6653345369377348e-15, 1e-07, ?H77)

- md:srl\_compare(1.6653345369377348e-15, 1e-07, "\<")

### md:is(?O21, `mul(0, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

- md:is(0.0e0, `mul(0, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

### md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, ?I77)

- md:eval(`mul(0, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], ?J77)

- md:eval\_args(\[0, `cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], \[0, 1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`, ?K77)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`, 1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)`\], ?L77)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)`\], \[0.0e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)`, ?M77)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)`, 0.0e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 0)`, \[7, 0\]), 4\], ?N77)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 0)`, \[7, 0\]), 4\], \[0.0e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 0)`, \[7, 0\]), ?O77)

- md:eval(md:native(`mul(mul('pi', 7), 0)`, \[7, 0\]), 0.0e0)

### md:all\_native(\[7, 0\])

Yes.

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

- md:is(0.7071067811865474e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, ?P77)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, 0.7071067811865474e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], ?Q77)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], \[1, 0.7071067811865474e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`, ?R77)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`, 0.7071067811865474e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)`\], ?S77)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)`\], \[5.497787143782138e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)`, ?T77)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)`, 5.497787143782138e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 1)`, \[7, 1\]), 4\], ?U77)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 1)`, \[7, 1\]), 4\], \[21.991148575128552e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 1)`, \[7, 1\]), ?V77)

- md:eval(md:native(`mul(mul('pi', 7), 1)`, \[7, 1\]), 21.991148575128552e0)

### md:all\_native(\[7, 1\])

Yes.

### md:apply(mul, \[1, 0.7071067811865474e0\], ?W77)

- md:apply(mul, \[1, 0.7071067811865474e0\], 0.7071067811865474e0)

### md:floats(\[1, 0.7071067811865474e0\], \[?X77, ?Y77\])

- md:floats(\[1, 0.7071067811865474e0\], \[1.0e0, 0.7071067811865474e0\])

### md:is(?O21, `mul(2, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

- md:is(-8.572527594031472e-16, `mul(2, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

### md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, ?Z77)

- md:eval(`mul(2, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, -8.572527594031472e-16)

### md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], ?A78)

- md:eval\_args(\[2, `cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], \[2, -4.286263797015736e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`, ?B78)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`, -4.286263797015736e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)`\], ?C78)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)`\], \[10.995574287564276e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)`, ?D78)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)`, 10.995574287564276e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 2)`, \[7, 2\]), 4\], ?E78)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 2)`, \[7, 2\]), 4\], \[43.982297150257104e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 2)`, \[7, 2\]), ?F78)

- md:eval(md:native(`mul(mul('pi', 7), 2)`, \[7, 2\]), 43.982297150257104e0)

### md:all\_native(\[7, 2\])

Yes.

### md:apply(mul, \[2, -4.286263797015736e-16\], ?G78)

- md:apply(mul, \[2, -4.286263797015736e-16\], -8.572527594031472e-16)

### md:floats(\[2, -4.286263797015736e-16\], \[?H78, ?I78\])

- md:floats(\[2, -4.286263797015736e-16\], \[2.0e0, -4.286263797015736e-16\])

### md:is(?O21, `mul(3, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

- md:is(-2.121320343559642e0, `mul(3, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

### md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, ?J78)

- md:eval(`mul(3, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, -2.121320343559642e0)

### md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], ?K78)

- md:eval\_args(\[3, `cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], \[3, -0.7071067811865474e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`, ?L78)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`, -0.7071067811865474e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)`\], ?M78)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)`\], \[16.493361431346415e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)`, ?N78)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)`, 16.493361431346415e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 3)`, \[7, 3\]), 4\], ?O78)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 3)`, \[7, 3\]), 4\], \[65.97344572538566e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 3)`, \[7, 3\]), ?P78)

- md:eval(md:native(`mul(mul('pi', 7), 3)`, \[7, 3\]), 65.97344572538566e0)

### md:all\_native(\[7, 3\])

Yes.

### md:apply(mul, \[3, -0.7071067811865474e0\], ?Q78)

- md:apply(mul, \[3, -0.7071067811865474e0\], -2.121320343559642e0)

### md:floats(\[3, -0.7071067811865474e0\], \[?R78, ?S78\])

- md:floats(\[3, -0.7071067811865474e0\], \[3.0e0, -0.7071067811865474e0\])

### md:is(?O21, `mul(4, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

- md:is(-4.0e0, `mul(4, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

### md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, ?T78)

- md:eval(`mul(4, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, -4.0e0)

### md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], ?U78)

- md:eval\_args(\[4, `cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], \[4, -1.0e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`, ?V78)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`, -1.0e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)`\], ?W78)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)`\], \[21.991148575128552e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)`, ?X78)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)`, 21.991148575128552e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 4)`, \[7, 4\]), 4\], ?Y78)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 4)`, \[7, 4\]), 4\], \[87.96459430051421e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 4)`, \[7, 4\]), ?Z78)

- md:eval(md:native(`mul(mul('pi', 7), 4)`, \[7, 4\]), 87.96459430051421e0)

### md:all\_native(\[7, 4\])

Yes.

### md:is(?O21, `mul(5, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

- md:is(-3.5355339059327306e0, `mul(5, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

### md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, ?A79)

- md:eval(`mul(5, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, -3.5355339059327306e0)

### md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], ?B79)

- md:eval\_args(\[5, `cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], \[5, -0.7071067811865461e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`, ?C79)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`, -0.7071067811865461e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)`\], ?D79)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)`\], \[27.48893571891069e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)`, ?E79)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)`, 27.48893571891069e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 5)`, \[7, 5\]), 4\], ?F79)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 5)`, \[7, 5\]), 4\], \[109.95574287564276e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 5)`, \[7, 5\]), ?G79)

- md:eval(md:native(`mul(mul('pi', 7), 5)`, \[7, 5\]), 109.95574287564276e0)

### md:all\_native(\[7, 5\])

Yes.

### md:apply(mul, \[5, -0.7071067811865461e0\], ?H79)

- md:apply(mul, \[5, -0.7071067811865461e0\], -3.5355339059327306e0)

### md:floats(\[5, -0.7071067811865461e0\], \[?I79, ?J79\])

- md:floats(\[5, -0.7071067811865461e0\], \[5.0e0, -0.7071067811865461e0\])

### md:is(?O21, `mul(6, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

- md:is(-2.942866201773178e-15, `mul(6, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

### md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, ?K79)

- md:eval(`mul(6, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, -2.942866201773178e-15)

### md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], ?L79)

- md:eval\_args(\[6, `cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], \[6, -4.904777002955296e-16\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`, ?M79)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`, -4.904777002955296e-16)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)`\], ?N79)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)`\], \[32.98672286269283e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)`, ?O79)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)`, 32.98672286269283e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 6)`, \[7, 6\]), 4\], ?P79)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 6)`, \[7, 6\]), 4\], \[131.94689145077132e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 6)`, \[7, 6\]), ?Q79)

- md:eval(md:native(`mul(mul('pi', 7), 6)`, \[7, 6\]), 131.94689145077132e0)

### md:all\_native(\[7, 6\])

Yes.

### md:apply(mul, \[6, -4.904777002955296e-16\], ?R79)

- md:apply(mul, \[6, -4.904777002955296e-16\], -2.942866201773178e-15)

### md:floats(\[6, -4.904777002955296e-16\], \[?S79, ?T79\])

- md:floats(\[6, -4.904777002955296e-16\], \[6.0e0, -4.904777002955296e-16\])

### md:is(?O21, `mul(7, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

- md:is(4.949747468305853e0, `mul(7, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

### md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, ?U79)

- md:eval(`mul(7, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, 4.949747468305853e0)

### md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], ?V79)

- md:eval\_args(\[7, `cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], \[7, 0.7071067811865505e0\])

### md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`, ?W79)

- md:eval(`cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`, 0.7071067811865505e0)

### md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)`\], ?X79)

- md:eval\_args(\[`div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)`\], \[38.48451000647496e0\])

### md:eval(`div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)`, ?Y79)

- md:eval(`div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)`, 38.48451000647496e0)

### md:eval\_args(\[md:native(`mul(mul('pi', 7), 7)`, \[7, 7\]), 4\], ?Z79)

- md:eval\_args(\[md:native(`mul(mul('pi', 7), 7)`, \[7, 7\]), 4\], \[153.93804002589985e0, 4\])

### md:eval(md:native(`mul(mul('pi', 7), 7)`, \[7, 7\]), ?A80)

- md:eval(md:native(`mul(mul('pi', 7), 7)`, \[7, 7\]), 153.93804002589985e0)

### md:all\_native(\[7, 7\])

Yes.

### md:apply(div, \[153.93804002589985e0, 4\], ?B80)

- md:apply(div, \[153.93804002589985e0, 4\], 38.48451000647496e0)

### md:floats(\[153.93804002589985e0, 4\], \[?C80, ?D80\])

- md:floats(\[153.93804002589985e0, 4\], \[153.93804002589985e0, 4.0e0\])

### md:apply(cos, \[38.48451000647496e0\], ?E80)

- md:apply(cos, \[38.48451000647496e0\], 0.7071067811865505e0)

### md:floats(\[38.48451000647496e0\], \[?F80\])

- md:floats(\[38.48451000647496e0\], \[38.48451000647496e0\])

### md:apply(mul, \[7, 0.7071067811865505e0\], ?G80)

- md:apply(mul, \[7, 0.7071067811865505e0\], 4.949747468305853e0)

### md:floats(\[7, 0.7071067811865505e0\], \[?H80, ?I80\])

- md:floats(\[7, 0.7071067811865505e0\], \[7.0e0, 0.7071067811865505e0\])

### md:floats(\[0.7071067811865505e0\], \[?J80\])

- md:floats(\[0.7071067811865505e0\], \[0.7071067811865505e0\])

### md:sum(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], ?K26)

- md:sum(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], -3.999999999999975e0)

### md:compare(lt, md:native(`abs(sub(-3.999999999999975, -4))`, \[-3.999999999999975e0, -4\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-3.999999999999975, -4))`, \[-3.999999999999975e0, -4\]), ?K80)

- md:eval(md:native(`abs(sub(-3.999999999999975, -4))`, \[-3.999999999999975e0, -4\]), 2.4868995751603507e-14)

### md:all\_native(\[-3.999999999999975e0, -4\])

Yes.

### md:order(2.4868995751603507e-14, 0.0000001, ?L80)

- md:order(2.4868995751603507e-14, 0.0000001, "\<")

### md:floats(\[2.4868995751603507e-14, 0.0000001\], \[?M80, ?N80\])

- md:floats(\[2.4868995751603507e-14, 0.0000001\], \[2.4868995751603507e-14, 1e-07\])

### md:srl\_compare(2.4868995751603507e-14, 1e-07, ?O80)

- md:srl\_compare(2.4868995751603507e-14, 1e-07, "\<")

### md:is(?H27, `mul(0, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

- md:is(0.0e0, `mul(0, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

### md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, ?P80)

- md:eval(`mul(0, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], ?Q80)

- md:eval\_args(\[0, `sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], \[0, 0.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`, ?R80)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`, 0.0e0)

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

- md:is(-0.7071067811865477e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, ?S80)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, -0.7071067811865477e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], ?T80)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], \[1, -0.7071067811865477e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`, ?U80)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`, -0.7071067811865477e0)

### md:is(?H27, `mul(2, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

- md:is(-2.0e0, `mul(2, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

### md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, ?V80)

- md:eval(`mul(2, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, -2.0e0)

### md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], ?W80)

- md:eval\_args(\[2, `sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], \[2, -1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`, ?X80)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`, -1.0e0)

### md:is(?H27, `mul(3, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

- md:is(-2.121320343559643e0, `mul(3, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

### md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, ?Y80)

- md:eval(`mul(3, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, -2.121320343559643e0)

### md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], ?Z80)

- md:eval\_args(\[3, `sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], \[3, -0.7071067811865477e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`, ?A81)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`, -0.7071067811865477e0)

### md:apply(mul, \[3, -0.7071067811865477e0\], ?B81)

- md:apply(mul, \[3, -0.7071067811865477e0\], -2.121320343559643e0)

### md:floats(\[3, -0.7071067811865477e0\], \[?C81, ?D81\])

- md:floats(\[3, -0.7071067811865477e0\], \[3.0e0, -0.7071067811865477e0\])

### md:is(?H27, `mul(4, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

- md:is(3.429011037612589e-15, `mul(4, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

### md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, ?E81)

- md:eval(`mul(4, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, 3.429011037612589e-15)

### md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], ?F81)

- md:eval\_args(\[4, `sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], \[4, 8.572527594031472e-16\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`, ?G81)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`, 8.572527594031472e-16)

### md:apply(mul, \[4, 8.572527594031472e-16\], ?H81)

- md:apply(mul, \[4, 8.572527594031472e-16\], 3.429011037612589e-15)

### md:floats(\[4, 8.572527594031472e-16\], \[?I81, ?J81\])

- md:floats(\[4, 8.572527594031472e-16\], \[4.0e0, 8.572527594031472e-16\])

### md:is(?H27, `mul(5, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

- md:is(3.5355339059327444e0, `mul(5, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

### md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, ?K81)

- md:eval(`mul(5, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, 3.5355339059327444e0)

### md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], ?L81)

- md:eval\_args(\[5, `sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], \[5, 0.7071067811865489e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`, ?M81)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`, 0.7071067811865489e0)

### md:apply(mul, \[5, 0.7071067811865489e0\], ?N81)

- md:apply(mul, \[5, 0.7071067811865489e0\], 3.5355339059327444e0)

### md:floats(\[5, 0.7071067811865489e0\], \[?O81, ?P81\])

- md:floats(\[5, 0.7071067811865489e0\], \[5.0e0, 0.7071067811865489e0\])

### md:is(?H27, `mul(6, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

- md:is(6.0e0, `mul(6, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

### md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, ?Q81)

- md:eval(`mul(6, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, 6.0e0)

### md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], ?R81)

- md:eval\_args(\[6, `sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], \[6, 1.0e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`, ?S81)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`, 1.0e0)

### md:is(?H27, `mul(7, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

- md:is(4.949747468305812e0, `mul(7, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

### md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, ?T81)

- md:eval(`mul(7, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, 4.949747468305812e0)

### md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], ?U81)

- md:eval\_args(\[7, `sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], \[7, 0.7071067811865446e0\])

### md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`, ?V81)

- md:eval(`sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`, 0.7071067811865446e0)

### md:apply(sin, \[38.48451000647496e0\], ?W81)

- md:apply(sin, \[38.48451000647496e0\], 0.7071067811865446e0)

### md:apply(mul, \[7, 0.7071067811865446e0\], ?X81)

- md:apply(mul, \[7, 0.7071067811865446e0\], 4.949747468305812e0)

### md:floats(\[7, 0.7071067811865446e0\], \[?Y81, ?Z81\])

- md:floats(\[7, 0.7071067811865446e0\], \[7.0e0, 0.7071067811865446e0\])

### md:floats(\[0.7071067811865446e0\], \[?A82\])

- md:floats(\[0.7071067811865446e0\], \[0.7071067811865446e0\])

### md:sum(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], ?P29)

- md:sum(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 9.656854249492369e0)

### md:number(-9.65685425)

Yes.

### md:compare(lt, md:native(`abs(add(9.656854249492369, decimal(-965685425, 8)))`, \[9.656854249492369e0, -9.65685425\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(9.656854249492369, decimal(-965685425, 8)))`, \[9.656854249492369e0, -9.65685425\]), ?B82)

- md:eval(md:native(`abs(add(9.656854249492369, decimal(-965685425, 8)))`, \[9.656854249492369e0, -9.65685425\]), 5.07631270352249e-10)

### md:all\_native(\[9.656854249492369e0, -9.65685425\])

No.

### md:eval(`abs(add(9.656854249492369, decimal(-965685425, 8)))`, ?C82)

- md:eval(`abs(add(9.656854249492369, decimal(-965685425, 8)))`, 5.07631270352249e-10)

### md:eval\_args(\[`add(9.656854249492369, decimal(-965685425, 8))`\], ?D82)

- md:eval\_args(\[`add(9.656854249492369, decimal(-965685425, 8))`\], \[-5.07631270352249e-10\])

### md:eval(`add(9.656854249492369, decimal(-965685425, 8))`, ?E82)

- md:eval(`add(9.656854249492369, decimal(-965685425, 8))`, -5.07631270352249e-10)

### md:eval\_args(\[9.656854249492369e0, -9.65685425\], ?F82)

- md:eval\_args(\[9.656854249492369e0, -9.65685425\], \[9.656854249492369e0, -9.65685425\])

### md:apply(add, \[9.656854249492369e0, -9.65685425\], ?G82)

- md:apply(add, \[9.656854249492369e0, -9.65685425\], -5.07631270352249e-10)

### md:floats(\[9.656854249492369e0, -9.65685425\], \[?H82, ?I82\])

- md:floats(\[9.656854249492369e0, -9.65685425\], \[9.656854249492369e0, -9.65685425e0\])

### md:floats(\[-9.65685425\], \[?J82\])

- md:floats(\[-9.65685425\], \[-9.65685425e0\])

### md:float(-9.65685425, ?K82)

- md:float(-9.65685425, -9.65685425e0)

### md:srl\_float\_value(-9.65685425, ?L82)

- md:srl\_float\_value(-9.65685425, -9.65685425e0)

### md:srl\_float\_operand(-9.65685425)

No.

### md:srl\_decimal\_lexical(-9.65685425, ?M82)

- md:srl\_decimal\_lexical(-9.65685425, "-9.65685425")

### md:srl\_decimal\_normal(-9.65685425, `decimal(N82, O82)`)

- md:srl\_decimal\_normal(-9.65685425, -9.65685425)

### md:srl\_decimal\_normal\_(-965685425, 8, ?P82, ?Q82)

- md:srl\_decimal\_normal\_(-965685425, 8, -965685425, 8)

### md:srl\_decimal\_prefix(-965685425, ?R82)

- md:srl\_decimal\_prefix(-965685425, "-")

### md:apply(abs, \[-5.07631270352249e-10\], ?S82)

- md:apply(abs, \[-5.07631270352249e-10\], 5.07631270352249e-10)

### md:order(5.07631270352249e-10, 0.0000001, ?T82)

- md:order(5.07631270352249e-10, 0.0000001, "\<")

### md:floats(\[5.07631270352249e-10, 0.0000001\], \[?U82, ?V82\])

- md:floats(\[5.07631270352249e-10, 0.0000001\], \[5.07631270352249e-10, 1e-07\])

### md:srl\_compare(5.07631270352249e-10, 1e-07, ?W82)

- md:srl\_compare(5.07631270352249e-10, 1e-07, "\<")

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

- md:is(1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, ?X82)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], ?Y82)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], \[1, 1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

- md:is(-0.7071067811865474e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, ?Z82)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, -0.7071067811865474e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], ?A83)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], \[-1, 0.7071067811865474e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

- md:is(-4.286263797015736e-16, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, ?B83)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, -4.286263797015736e-16)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], ?C83)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], \[1, -4.286263797015736e-16\])

### md:apply(mul, \[1, -4.286263797015736e-16\], ?D83)

- md:apply(mul, \[1, -4.286263797015736e-16\], -4.286263797015736e-16)

### md:floats(\[1, -4.286263797015736e-16\], \[?E83, ?F83\])

- md:floats(\[1, -4.286263797015736e-16\], \[1.0e0, -4.286263797015736e-16\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

- md:is(0.7071067811865474e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, ?G83)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, 0.7071067811865474e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], ?H83)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], \[-1, -0.7071067811865474e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

- md:is(-1.0e0, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, ?I83)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], ?J83)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], \[1, -1.0e0\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

- md:is(0.7071067811865461e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, ?K83)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, 0.7071067811865461e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], ?L83)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], \[-1, -0.7071067811865461e0\])

### md:is(?O21, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

- md:is(-4.904777002955296e-16, `mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

### md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, ?M83)

- md:eval(`mul(1, cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, -4.904777002955296e-16)

### md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], ?N83)

- md:eval\_args(\[1, `cos(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], \[1, -4.904777002955296e-16\])

### md:apply(mul, \[1, -4.904777002955296e-16\], ?O83)

- md:apply(mul, \[1, -4.904777002955296e-16\], -4.904777002955296e-16)

### md:floats(\[1, -4.904777002955296e-16\], \[?P83, ?Q83\])

- md:floats(\[1, -4.904777002955296e-16\], \[1.0e0, -4.904777002955296e-16\])

### md:is(?O21, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

- md:is(-0.7071067811865505e0, `mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

### md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, ?R83)

- md:eval(`mul(-1, cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, -0.7071067811865505e0)

### md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], ?S83)

- md:eval\_args(\[-1, `cos(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], \[-1, 0.7071067811865505e0\])

### md:apply(mul, \[-1, 0.7071067811865505e0\], ?T83)

- md:apply(mul, \[-1, 0.7071067811865505e0\], -0.7071067811865505e0)

### md:floats(\[-1, 0.7071067811865505e0\], \[?U83, ?V83\])

- md:floats(\[-1, 0.7071067811865505e0\], \[-1.0e0, 0.7071067811865505e0\])

### md:sum(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], ?K26)

- md:sum(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], -5.329070518200751e-15)

### md:compare(lt, md:native(`abs(sub(-5.329070518200751e-15, 0))`, \[-5.329070518200751e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(sub(-5.329070518200751e-15, 0))`, \[-5.329070518200751e-15, 0\]), ?W83)

- md:eval(md:native(`abs(sub(-5.329070518200751e-15, 0))`, \[-5.329070518200751e-15, 0\]), 5.329070518200751e-15)

### md:all\_native(\[-5.329070518200751e-15, 0\])

Yes.

### md:order(5.329070518200751e-15, 0.0000001, ?X83)

- md:order(5.329070518200751e-15, 0.0000001, "\<")

### md:floats(\[5.329070518200751e-15, 0.0000001\], \[?Y83, ?Z83\])

- md:floats(\[5.329070518200751e-15, 0.0000001\], \[5.329070518200751e-15, 1e-07\])

### md:srl\_compare(5.329070518200751e-15, 1e-07, ?A84)

- md:srl\_compare(5.329070518200751e-15, 1e-07, "\<")

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

- md:is(0.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, ?B84)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4)))`, 0.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], ?C84)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 0), [7, 0]), 4))`\], \[1, 0.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

- md:is(0.7071067811865477e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, ?D84)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4)))`, 0.7071067811865477e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], ?E84)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 1), [7, 1]), 4))`\], \[-1, -0.7071067811865477e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

- md:is(-1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, ?F84)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4)))`, -1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], ?G84)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 2), [7, 2]), 4))`\], \[1, -1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

- md:is(0.7071067811865477e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, ?H84)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4)))`, 0.7071067811865477e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], ?I84)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 3), [7, 3]), 4))`\], \[-1, -0.7071067811865477e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

- md:is(8.572527594031472e-16, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, ?J84)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4)))`, 8.572527594031472e-16)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], ?K84)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 4), [7, 4]), 4))`\], \[1, 8.572527594031472e-16\])

### md:apply(mul, \[1, 8.572527594031472e-16\], ?L84)

- md:apply(mul, \[1, 8.572527594031472e-16\], 8.572527594031472e-16)

### md:floats(\[1, 8.572527594031472e-16\], \[?M84, ?N84\])

- md:floats(\[1, 8.572527594031472e-16\], \[1.0e0, 8.572527594031472e-16\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

- md:is(-0.7071067811865489e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, ?O84)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4)))`, -0.7071067811865489e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], ?P84)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 5), [7, 5]), 4))`\], \[-1, 0.7071067811865489e0\])

### md:is(?H27, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

- md:is(1.0e0, `mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`)

### md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, ?Q84)

- md:eval(`mul(1, sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4)))`, 1.0e0)

### md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], ?R84)

- md:eval\_args(\[1, `sin(div(struct('md:native', mul(mul('pi', 7), 6), [7, 6]), 4))`\], \[1, 1.0e0\])

### md:is(?H27, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

- md:is(-0.7071067811865446e0, `mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`)

### md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, ?S84)

- md:eval(`mul(-1, sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4)))`, -0.7071067811865446e0)

### md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], ?T84)

- md:eval\_args(\[-1, `sin(div(struct('md:native', mul(mul('pi', 7), 7), [7, 7]), 4))`\], \[-1, 0.7071067811865446e0\])

### md:apply(mul, \[-1, 0.7071067811865446e0\], ?U84)

- md:apply(mul, \[-1, 0.7071067811865446e0\], -0.7071067811865446e0)

### md:floats(\[-1, 0.7071067811865446e0\], \[?V84, ?W84\])

- md:floats(\[-1, 0.7071067811865446e0\], \[-1.0e0, 0.7071067811865446e0\])

### md:sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], ?P29)

- md:sum(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 3.1086244689504383e-15)

### md:compare(lt, md:native(`abs(add(3.1086244689504383e-15, 0))`, \[3.1086244689504383e-15, 0\]), 0.0000001)

Yes.

### md:eval(md:native(`abs(add(3.1086244689504383e-15, 0))`, \[3.1086244689504383e-15, 0\]), ?X84)

- md:eval(md:native(`abs(add(3.1086244689504383e-15, 0))`, \[3.1086244689504383e-15, 0\]), 3.1086244689504383e-15)

### md:all\_native(\[3.1086244689504383e-15, 0\])

Yes.

### md:order(3.1086244689504383e-15, 0.0000001, ?Y84)

- md:order(3.1086244689504383e-15, 0.0000001, "\<")

### md:floats(\[3.1086244689504383e-15, 0.0000001\], \[?Z84, ?A85\])

- md:floats(\[3.1086244689504383e-15, 0.0000001\], \[3.1086244689504383e-15, 1e-07\])

### md:srl\_compare(3.1086244689504383e-15, 1e-07, ?B85)

- md:srl\_compare(3.1086244689504383e-15, 1e-07, "\<")

### md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, none, ?C85)

- md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, none, 3.1086244689504383e-15)

### md:run(sum, \[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], ?D85, ?E85)

No answers.

### md:added(\[-0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, ?F85)

- md:added(\[-0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, 3.1086244689504383e-15)

### md:run(sum, \[-0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], ?G85, ?H85)

No answers.

### md:added(\[-0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865488e0, ?I85)

- md:added(\[-0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865488e0, 3.1086244689504383e-15)

### md:run(sum, \[-0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], ?J85, ?K85)

No answers.

### md:added(\[0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373093e0, ?L85)

- md:added(\[0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373093e0, 3.1086244689504383e-15)

### md:run(sum, \[0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], ?M85, ?N85)

No answers.

### md:added(\[8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373093e0, ?O85)

- md:added(\[8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373093e0, 3.1086244689504383e-15)

### md:run(sum, \[8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], ?P85, ?Q85)

No answers.

### md:added(\[0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730923e0, ?R85)

- md:added(\[0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730923e0, 3.1086244689504383e-15)

### md:run(sum, \[0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], ?S85, ?T85)

No answers.

### md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865446e0, ?U85)

- md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865446e0, 3.1086244689504383e-15)

### md:run(sum, \[0.7071067811865477e0, 1.0e0\], ?V85, ?W85)

No answers.

### md:added(\[1.0e0\], 0, -0.9999999999999969e0, ?X85)

- md:added(\[1.0e0\], 0, -0.9999999999999969e0, 3.1086244689504383e-15)

### md:run(sum, \[1.0e0\], ?Y85, ?Z85)

No answers.

### md:added("\[\]", 0, 3.1086244689504383e-15, ?A86)

- md:added("\[\]", 0, 3.1086244689504383e-15, 3.1086244689504383e-15)

### md:added(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, none, ?B86)

- md:added(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, none, -5.329070518200751e-15)

### md:run(sum, \[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], ?C86, ?D86)

No answers.

### md:added(\[-0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -1.0e0, ?E86)

- md:added(\[-0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -1.0e0, -5.329070518200751e-15)

### md:run(sum, \[-0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], ?F86, ?G86)

No answers.

### md:added(\[-0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -1.7071067811865506e0, ?H86)

- md:added(\[-0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -1.7071067811865506e0, -5.329070518200751e-15)

### md:run(sum, \[-0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], ?I86, ?J86)

No answers.

### md:added(\[-4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.414213562373098e0, ?K86)

- md:added(\[-4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.414213562373098e0, -5.329070518200751e-15)

### md:run(sum, \[-4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], ?L86, ?M86)

No answers.

### md:added(\[-4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.4142135623730985e0, ?N86)

- md:added(\[-4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.4142135623730985e0, -5.329070518200751e-15)

### md:run(sum, \[-4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], ?O86, ?P86)

No answers.

### md:added(\[0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.414213562373099e0, ?Q86)

- md:added(\[0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.414213562373099e0, -5.329070518200751e-15)

### md:run(sum, \[0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], ?R86, ?S86)

No answers.

### md:added(\[0.7071067811865474e0, 1.0e0\], 0, -1.7071067811865528e0, ?T86)

- md:added(\[0.7071067811865474e0, 1.0e0\], 0, -1.7071067811865528e0, -5.329070518200751e-15)

### md:run(sum, \[0.7071067811865474e0, 1.0e0\], ?U86, ?V86)

No answers.

### md:added(\[1.0e0\], 0, -1.0000000000000053e0, ?W86)

- md:added(\[1.0e0\], 0, -1.0000000000000053e0, -5.329070518200751e-15)

### md:added("\[\]", 0, -5.329070518200751e-15, ?X86)

- md:added("\[\]", 0, -5.329070518200751e-15, -5.329070518200751e-15)

### md:added(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, none, ?Y86)

- md:added(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, none, 9.656854249492369e0)

### md:run(sum, \[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], ?Z86, ?A87)

No answers.

### md:added(\[-2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -2.121320343559643e0, ?B87)

- md:added(\[-2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -2.121320343559643e0, 9.656854249492369e0)

### md:run(sum, \[-2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], ?C87, ?D87)

No answers.

### md:added(\[-0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.121320343559643e0, ?E87)

- md:added(\[-0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.121320343559643e0, 9.656854249492369e0)

### md:run(sum, \[-0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], ?F87, ?G87)

No answers.

### md:added(\[0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746191e0, ?H87)

- md:added(\[0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746191e0, 9.656854249492369e0)

### md:run(sum, \[0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], ?I87, ?J87)

No answers.

### md:added(\[3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746191e0, ?K87)

- md:added(\[3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746191e0, 9.656854249492369e0)

### md:run(sum, \[3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], ?L87, ?M87)

No answers.

### md:added(\[3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746187e0, ?N87)

- md:added(\[3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746187e0, 9.656854249492369e0)

### md:run(sum, \[3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], ?O87, ?P87)

No answers.

### md:added(\[4.949747468305812e0, 6.0e0\], 0, -1.2928932188134428e0, ?Q87)

- md:added(\[4.949747468305812e0, 6.0e0\], 0, -1.2928932188134428e0, 9.656854249492369e0)

### md:run(sum, \[4.949747468305812e0, 6.0e0\], ?R87, ?S87)

No answers.

### md:added(\[6.0e0\], 0, 3.6568542494923695e0, ?T87)

- md:added(\[6.0e0\], 0, 3.6568542494923695e0, 9.656854249492369e0)

### md:run(sum, \[6.0e0\], ?U87, ?V87)

No answers.

### md:added("\[\]", 0, 9.656854249492369e0, ?W87)

- md:added("\[\]", 0, 9.656854249492369e0, 9.656854249492369e0)

### md:added(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, none, ?X87)

- md:added(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, none, -3.999999999999975e0)

### md:run(sum, \[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], ?Y87, ?Z87)

No answers.

### md:added(\[-3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -4.0e0, ?A88)

- md:added(\[-3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -4.0e0, -3.999999999999975e0)

### md:run(sum, \[-3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], ?B88, ?C88)

No answers.

### md:added(\[-2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -7.535533905932731e0, ?D88)

- md:added(\[-2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -7.535533905932731e0, -3.999999999999975e0)

### md:run(sum, \[-2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], ?E88, ?F88)

No answers.

### md:added(\[-2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492373e0, ?G88)

- md:added(\[-2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492373e0, -3.999999999999975e0)

### md:run(sum, \[-2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], ?H88, ?I88)

No answers.

### md:added(\[-8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, ?J88)

- md:added(\[-8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, -3.999999999999975e0)

### md:run(sum, \[-8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], ?K88, ?L88)

No answers.

### md:added(\[0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, ?M88)

- md:added(\[0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, -3.999999999999975e0)

### md:run(sum, \[0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], ?N88, ?O88)

No answers.

### md:added(\[0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, ?P88)

- md:added(\[0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, -3.999999999999975e0)

### md:run(sum, \[0.7071067811865474e0, 4.949747468305853e0\], ?Q88, ?R88)

No answers.

### md:added(\[4.949747468305853e0\], 0, -8.949747468305828e0, ?S88)

- md:added(\[4.949747468305853e0\], 0, -8.949747468305828e0, -3.999999999999975e0)

### md:run(sum, \[4.949747468305853e0\], ?T88, ?U88)

No answers.

### md:added("\[\]", 0, -3.999999999999975e0, ?V88)

- md:added("\[\]", 0, -3.999999999999975e0, -3.999999999999975e0)

### md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, none, ?W88)

- md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, none, 1.6653345369377348e-15)

### md:run(sum, \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], ?X88, ?Y88)

No answers.

### md:added(\[-0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -1.0e0, ?Z88)

- md:added(\[-0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -1.0e0, 1.6653345369377348e-15)

### md:run(sum, \[-0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], ?A89, ?B89)

No answers.

### md:added(\[-0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865475e0, ?C89)

- md:added(\[-0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865475e0, 1.6653345369377348e-15)

### md:run(sum, \[-0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], ?D89, ?E89)

No answers.

### md:added(\[0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373095e0, ?F89)

- md:added(\[0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373095e0, 1.6653345369377348e-15)

### md:run(sum, \[0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], ?G89, ?H89)

No answers.

### md:added(\[3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373095e0, ?I89)

- md:added(\[3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373095e0, 1.6653345369377348e-15)

### md:run(sum, \[3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], ?J89, ?K89)

No answers.

### md:added(\[0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730945e0, ?L89)

- md:added(\[0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730945e0, 1.6653345369377348e-15)

### md:run(sum, \[0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], ?M89, ?N89)

No answers.

### md:added(\[0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865468e0, ?O89)

- md:added(\[0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865468e0, 1.6653345369377348e-15)

### md:run(sum, \[0.7071067811865485e0, 1.0e0\], ?P89, ?Q89)

No answers.

### md:added(\[1.0e0\], 0, -0.9999999999999983e0, ?R89)

- md:added(\[1.0e0\], 0, -0.9999999999999983e0, 1.6653345369377348e-15)

### md:added("\[\]", 0, 1.6653345369377348e-15, ?S89)

- md:added("\[\]", 0, 1.6653345369377348e-15, 1.6653345369377348e-15)

### md:added(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, none, ?T89)

- md:added(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, none, 1.3322676295501878e-15)

### md:run(sum, \[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], ?U89, ?V89)

No answers.

### md:added(\[-0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -1.0e0, ?W89)

- md:added(\[-0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -1.0e0, 1.3322676295501878e-15)

### md:run(sum, \[-0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], ?X89, ?Y89)

No answers.

### md:added(\[-0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -1.7071067811865477e0, ?Z89)

- md:added(\[-0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -1.7071067811865477e0, 1.3322676295501878e-15)

### md:run(sum, \[-0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], ?A90, ?B90)

No answers.

### md:added(\[-1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.414213562373094e0, ?C90)

- md:added(\[-1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.414213562373094e0, 1.3322676295501878e-15)

### md:run(sum, \[-1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], ?D90, ?E90)

No answers.

### md:added(\[5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.414213562373094e0, ?F90)

- md:added(\[5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.414213562373094e0, 1.3322676295501878e-15)

### md:run(sum, \[5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], ?G90, ?H90)

No answers.

### md:added(\[0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.4142135623730936e0, ?I90)

- md:added(\[0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.4142135623730936e0, 1.3322676295501878e-15)

### md:run(sum, \[0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], ?J90, ?K90)

No answers.

### md:added(\[0.7071067811865475e0, 1.0e0\], 0, -1.7071067811865461e0, ?L90)

- md:added(\[0.7071067811865475e0, 1.0e0\], 0, -1.7071067811865461e0, 1.3322676295501878e-15)

### md:run(sum, \[0.7071067811865475e0, 1.0e0\], ?M90, ?N90)

No answers.

### md:added(\[1.0e0\], 0, -0.9999999999999987e0, ?O90)

- md:added(\[1.0e0\], 0, -0.9999999999999987e0, 1.3322676295501878e-15)

### md:added("\[\]", 0, 1.3322676295501878e-15, ?P90)

- md:added("\[\]", 0, 1.3322676295501878e-15, 1.3322676295501878e-15)

### md:added(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, none, ?Q90)

- md:added(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, none, -1.6568542494923832e0)

### md:run(sum, \[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], ?R90, ?S90)

No answers.

### md:added(\[-3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -4.949747468305834e0, ?T90)

- md:added(\[-3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -4.949747468305834e0, -1.6568542494923832e0)

### md:run(sum, \[-3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], ?U90, ?V90)

No answers.

### md:added(\[-2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -8.485281374238575e0, ?W90)

- md:added(\[-2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -8.485281374238575e0, -1.6568542494923832e0)

### md:run(sum, \[-2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], ?X90, ?Y90)

No answers.

### md:added(\[0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238575e0, ?Z90)

- md:added(\[0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238575e0, -1.6568542494923832e0)

### md:run(sum, \[0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], ?A91, ?B91)

No answers.

### md:added(\[1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238575e0, ?C91)

- md:added(\[1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238575e0, -1.6568542494923832e0)

### md:run(sum, \[1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], ?D91, ?E91)

No answers.

### md:added(\[0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238573e0, ?F91)

- md:added(\[0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238573e0, -1.6568542494923832e0)

### md:run(sum, \[0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], ?G91, ?H91)

No answers.

### md:added(\[2.121320343559642e0, 6.0e0\], 0, -9.778174593052025e0, ?I91)

- md:added(\[2.121320343559642e0, 6.0e0\], 0, -9.778174593052025e0, -1.6568542494923832e0)

### md:run(sum, \[2.121320343559642e0, 6.0e0\], ?J91, ?K91)

No answers.

### md:added(\[6.0e0\], 0, -7.656854249492383e0, ?L91)

- md:added(\[6.0e0\], 0, -7.656854249492383e0, -1.6568542494923832e0)

### md:added("\[\]", 0, -1.6568542494923832e0, ?M91)

- md:added("\[\]", 0, -1.6568542494923832e0, -1.6568542494923832e0)

### md:added(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, none, ?N91)

- md:added(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, none, -4.0e0)

### md:run(sum, \[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], ?O91, ?P91)

No answers.

### md:added(\[-4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -4.949747468305832e0, ?Q91)

- md:added(\[-4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -4.949747468305832e0, -4.0e0)

### md:run(sum, \[-4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], ?R91, ?S91)

No answers.

### md:added(\[-0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -8.949747468305832e0, ?T91)

- md:added(\[-0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -8.949747468305832e0, -4.0e0)

### md:run(sum, \[-0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], ?U91, ?V91)

No answers.

### md:added(\[-3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, ?W91)

- md:added(\[-3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, -4.0e0)

### md:run(sum, \[-3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], ?X91, ?Y91)

No answers.

### md:added(\[0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, ?Z91)

- md:added(\[0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, -4.0e0)

### md:run(sum, \[0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], ?A92, ?B92)

No answers.

### md:added(\[3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, ?C92)

- md:added(\[3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, -4.0e0)

### md:run(sum, \[3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], ?D92, ?E92)

No answers.

### md:added(\[2.121320343559643e0, 3.535533905932733e0\], 0, -9.656854249492376e0, ?F92)

- md:added(\[2.121320343559643e0, 3.535533905932733e0\], 0, -9.656854249492376e0, -4.0e0)

### md:run(sum, \[2.121320343559643e0, 3.535533905932733e0\], ?G92, ?H92)

No answers.

### md:added(\[3.535533905932733e0\], 0, -7.535533905932733e0, ?I92)

- md:added(\[3.535533905932733e0\], 0, -7.535533905932733e0, -4.0e0)

### md:run(sum, \[3.535533905932733e0\], ?J92, ?K92)

No answers.

### md:added("\[\]", 0, -4.0e0, ?L92)

- md:added("\[\]", 0, -4.0e0, -4.0e0)

### md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, ?M92)

- md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, 2.220446049250313e-16)

### md:run(sum, \[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?N92, ?O92)

No answers.

### md:added(\[-0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, ?P92)

- md:added(\[-0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, 2.220446049250313e-16)

### md:run(sum, \[-0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?Q92, ?R92)

No answers.

### md:added(\[-0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, ?S92)

- md:added(\[-0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, 2.220446049250313e-16)

### md:run(sum, \[-0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?T92, ?U92)

No answers.

### md:added(\[0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, ?V92)

- md:added(\[0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

### md:run(sum, \[0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?W92, ?X92)

No answers.

### md:added(\[1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, ?Y92)

- md:added(\[1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

### md:run(sum, \[1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?Z92, ?A93)

No answers.

### md:added(\[0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, ?B93)

- md:added(\[0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

### md:run(sum, \[0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?C93, ?D93)

No answers.

### md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, ?E93)

- md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, 2.220446049250313e-16)

### md:added(\[1.0e0\], 0, -0.9999999999999998e0, ?F93)

- md:added(\[1.0e0\], 0, -0.9999999999999998e0, 2.220446049250313e-16)

### md:added("\[\]", 0, 2.220446049250313e-16, ?G93)

- md:added("\[\]", 0, 2.220446049250313e-16, 2.220446049250313e-16)

### md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, ?H93)

- md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, 2.220446049250313e-16)

### md:run(sum, \[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?I93, ?J93)

No answers.

### md:added(\[-0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, ?K93)

- md:added(\[-0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, 2.220446049250313e-16)

### md:run(sum, \[-0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?L93, ?M93)

No answers.

### md:added(\[-0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, ?N93)

- md:added(\[-0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, 2.220446049250313e-16)

### md:run(sum, \[-0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?O93, ?P93)

No answers.

### md:added(\[-1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, ?Q93)

- md:added(\[-1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

### md:run(sum, \[-1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?R93, ?S93)

No answers.

### md:added(\[6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, ?T93)

- md:added(\[6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

### md:run(sum, \[6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], ?U93, ?V93)

No answers.

### md:added(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, none, ?W93)

- md:added(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, none, -9.65685424949238e0)

### md:run(sum, \[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], ?X93, ?Y93)

No answers.

### md:added(\[-4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -6.0e0, ?Z93)

- md:added(\[-4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -6.0e0, -9.65685424949238e0)

### md:run(sum, \[-4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], ?A94, ?B94)

No answers.

### md:added(\[-3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -10.949747468305834e0, ?C94)

- md:added(\[-3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -10.949747468305834e0, -9.65685424949238e0)

### md:run(sum, \[-3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], ?D94, ?E94)

No answers.

### md:added(\[0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, ?F94)

- md:added(\[0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, -9.65685424949238e0)

### md:run(sum, \[0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], ?G94, ?H94)

No answers.

### md:added(\[4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, ?I94)

- md:added(\[4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, -9.65685424949238e0)

### md:run(sum, \[4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], ?J94, ?K94)

No answers.

### md:added(\[0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, ?L94)

- md:added(\[0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, -9.65685424949238e0)

### md:run(sum, \[0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], ?M94, ?N94)

No answers.

### md:added(\[2.0e0, 2.121320343559643e0\], 0, -13.778174593052023e0, ?O94)

- md:added(\[2.0e0, 2.121320343559643e0\], 0, -13.778174593052023e0, -9.65685424949238e0)

### md:run(sum, \[2.0e0, 2.121320343559643e0\], ?P94, ?Q94)

No answers.

### md:added(\[2.121320343559643e0\], 0, -11.778174593052023e0, ?R94)

- md:added(\[2.121320343559643e0\], 0, -11.778174593052023e0, -9.65685424949238e0)

### md:run(sum, \[2.121320343559643e0\], ?S94, ?T94)

No answers.

### md:added("\[\]", 0, -9.65685424949238e0, ?U94)

- md:added("\[\]", 0, -9.65685424949238e0, -9.65685424949238e0)

### md:added(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, none, ?V94)

- md:added(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, none, -4.0000000000000036e0)

### md:run(sum, \[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], ?W94, ?X94)

No answers.

### md:added(\[-3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -4.0e0, ?Y94)

- md:added(\[-3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -4.0e0, -4.0000000000000036e0)

### md:run(sum, \[-3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], ?Z94, ?A95)

No answers.

### md:added(\[-2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -7.535533905932739e0, ?B95)

- md:added(\[-2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -7.535533905932739e0, -4.0000000000000036e0)

### md:run(sum, \[-2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], ?C95, ?D95)

No answers.

### md:added(\[-1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492381e0, ?E95)

- md:added(\[-1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492381e0, -4.0000000000000036e0)

### md:run(sum, \[-1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], ?F95, ?G95)

No answers.

### md:added(\[0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, ?H95)

- md:added(\[0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, -4.0000000000000036e0)

### md:run(sum, \[0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], ?I95, ?J95)

No answers.

### md:added(\[1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, ?K95)

- md:added(\[1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, -4.0000000000000036e0)

### md:run(sum, \[1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], ?L95, ?M95)

No answers.

### md:added(\[0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, ?N95)

- md:added(\[0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, -4.0000000000000036e0)

### md:run(sum, \[0.7071067811865476e0, 4.949747468305832e0\], ?O95, ?P95)

No answers.

### md:added(\[4.949747468305832e0\], 0, -8.949747468305835e0, ?Q95)

- md:added(\[4.949747468305832e0\], 0, -8.949747468305835e0, -4.0000000000000036e0)

### md:run(sum, \[4.949747468305832e0\], ?R95, ?S95)

No answers.

### md:added("\[\]", 0, -4.0000000000000036e0, ?T95)

- md:added("\[\]", 0, -4.0000000000000036e0, -4.0000000000000036e0)

### md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, none, ?U95)

- md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, none, 0.0e0)

### md:run(sum, \[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], ?V95, ?W95)

No answers.

### md:added(\[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, ?X95)

- md:added(\[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], ?Y95, ?Z95)

No answers.

### md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, ?A96)

- md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], ?B96, ?C96)

No answers.

### md:added(\[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, ?D96)

- md:added(\[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], ?E96, ?F96)

No answers.

### md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, ?G96)

- md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, -0.0e0, 0.0e0, -0.0e0\], ?H96, ?I96)

No answers.

### md:added(\[-0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, ?J96)

- md:added(\[-0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[-0.0e0, 0.0e0, -0.0e0\], ?K96, ?L96)

No answers.

### md:added(\[0.0e0, -0.0e0\], 0, 0.0e0, ?M96)

- md:added(\[0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, -0.0e0\], ?N96, ?O96)

No answers.

### md:added(\[-0.0e0\], 0, 0.0e0, ?P96)

- md:added(\[-0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[-0.0e0\], ?Q96, ?R96)

No answers.

### md:added("\[\]", 0, 0.0e0, ?S96)

- md:added("\[\]", 0, 0.0e0, 0.0e0)

### md:added(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, ?T96)

- md:added(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, 0.0e0)

### md:run(sum, \[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?U96, ?V96)

No answers.

### md:added(\[-1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -1.0e0, ?W96)

- md:added(\[-1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -1.0e0, 0.0e0)

### md:run(sum, \[-1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?X96, ?Y96)

No answers.

### md:added(\[-1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -2.0e0, ?Z96)

- md:added(\[-1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

### md:run(sum, \[-1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?A97, ?B97)

No answers.

### md:added(\[-1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -3.0e0, ?C97)

- md:added(\[-1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -3.0e0, 0.0e0)

### md:run(sum, \[-1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?D97, ?E97)

No answers.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -4.0e0, ?F97)

- md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -4.0e0, 0.0e0)

### md:run(sum, \[1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?G97, ?H97)

No answers.

### md:added(\[1.0e0, 1.0e0, 1.0e0\], 0, -3.0e0, ?I97)

- md:added(\[1.0e0, 1.0e0, 1.0e0\], 0, -3.0e0, 0.0e0)

### md:run(sum, \[1.0e0, 1.0e0, 1.0e0\], ?J97, ?K97)

No answers.

### md:added(\[1.0e0, 1.0e0\], 0, -2.0e0, ?L97)

- md:added(\[1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

### md:run(sum, \[1.0e0, 1.0e0\], ?M97, ?N97)

No answers.

### md:added(\[1.0e0\], 0, -1.0e0, ?O97)

- md:added(\[1.0e0\], 0, -1.0e0, 0.0e0)

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, none, ?P97)

- md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, none, 0.0e0)

### md:run(sum, \[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], ?Q97, ?R97)

No answers.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, ?S97)

- md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], ?T97, ?U97)

No answers.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, ?V97)

- md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], ?W97, ?X97)

No answers.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, ?Y97)

- md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], ?Z97, ?A98)

No answers.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, ?B98)

- md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, 0.0e0, 0.0e0, 0.0e0\], ?C98, ?D98)

No answers.

### md:added(\[0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, ?E98)

- md:added(\[0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, 0.0e0, 0.0e0\], ?F98, ?G98)

No answers.

### md:added(\[0.0e0, 0.0e0\], 0, 0.0e0, ?H98)

- md:added(\[0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0, 0.0e0\], ?I98, ?J98)

No answers.

### md:added(\[0.0e0\], 0, 0.0e0, ?K98)

- md:added(\[0.0e0\], 0, 0.0e0, 0.0e0)

### md:run(sum, \[0.0e0\], ?L98, ?M98)

No answers.

### md:added(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, none, ?N98)

- md:added(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, none, 28.0e0)

### md:run(sum, \[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], ?O98, ?P98)

No answers.

### md:added(\[1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 0.0e0, ?Q98)

- md:added(\[1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 0.0e0, 28.0e0)

### md:run(sum, \[1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], ?R98, ?S98)

No answers.

### md:added(\[2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 1.0e0, ?T98)

- md:added(\[2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 1.0e0, 28.0e0)

### md:run(sum, \[2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], ?U98, ?V98)

No answers.

### md:added(\[3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 3.0e0, ?W98)

- md:added(\[3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 3.0e0, 28.0e0)

### md:run(sum, \[3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], ?X98, ?Y98)

No answers.

### md:added(\[4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 6.0e0, ?Z98)

- md:added(\[4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 6.0e0, 28.0e0)

### md:run(sum, \[4.0e0, 5.0e0, 6.0e0, 7.0e0\], ?A99, ?B99)

No answers.

### md:added(\[5.0e0, 6.0e0, 7.0e0\], 0, 10.0e0, ?C99)

- md:added(\[5.0e0, 6.0e0, 7.0e0\], 0, 10.0e0, 28.0e0)

### md:run(sum, \[5.0e0, 6.0e0, 7.0e0\], ?D99, ?E99)

No answers.

### md:added(\[6.0e0, 7.0e0\], 0, 15.0e0, ?F99)

- md:added(\[6.0e0, 7.0e0\], 0, 15.0e0, 28.0e0)

### md:run(sum, \[6.0e0, 7.0e0\], ?G99, ?H99)

No answers.

### md:added(\[7.0e0\], 0, 21.0e0, ?I99)

- md:added(\[7.0e0\], 0, 21.0e0, 28.0e0)

### md:run(sum, \[7.0e0\], ?J99, ?K99)

No answers.

### md:added("\[\]", 0, 28.0e0, ?L99)

- md:added("\[\]", 0, 28.0e0, 28.0e0)

### md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, none, ?M99)

- md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, none, 1.1102230246251565e-16)

### md:run(sum, \[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], ?N99, ?O99)

No answers.

### md:added(\[-0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -1.0e0, ?P99)

- md:added(\[-0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -1.0e0, 1.1102230246251565e-16)

### md:run(sum, \[-0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], ?Q99, ?R99)

No answers.

### md:added(\[-0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865488e0, ?S99)

- md:added(\[-0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865488e0, 1.1102230246251565e-16)

### md:run(sum, \[-0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], ?T99, ?U99)

No answers.

### md:added(\[0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730963e0, ?V99)

- md:added(\[0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730963e0, 1.1102230246251565e-16)

### md:run(sum, \[0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], ?W99, ?X99)

No answers.

### md:added(\[6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730963e0, ?Y99)

- md:added(\[6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730963e0, 1.1102230246251565e-16)

### md:run(sum, \[6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], ?Z99, ?A100)

No answers.

### md:added(\[0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373096e0, ?B100)

- md:added(\[0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373096e0, 1.1102230246251565e-16)

### md:run(sum, \[0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], ?C100, ?D100)

No answers.

### md:added(\[0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865483e0, ?E100)

- md:added(\[0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865483e0, 1.1102230246251565e-16)

### md:added(\[1.0e0\], 0, -0.9999999999999999e0, ?F100)

- md:added(\[1.0e0\], 0, -0.9999999999999999e0, 1.1102230246251565e-16)

### md:added("\[\]", 0, 1.1102230246251565e-16, ?G100)

- md:added("\[\]", 0, 1.1102230246251565e-16, 1.1102230246251565e-16)

### md:added(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, none, ?H100)

- md:added(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, none, -2.4424906541753444e-15)

### md:run(sum, \[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], ?I100, ?J100)

No answers.

### md:added(\[-0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, ?K100)

- md:added(\[-0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, -2.4424906541753444e-15)

### md:run(sum, \[-0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], ?L100, ?M100)

No answers.

### md:added(\[-0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, ?N100)

- md:added(\[-0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, -2.4424906541753444e-15)

### md:run(sum, \[-0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], ?O100, ?P100)

No answers.

### md:added(\[-2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373094e0, ?Q100)

- md:added(\[-2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373094e0, -2.4424906541753444e-15)

### md:run(sum, \[-2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], ?R100, ?S100)

No answers.

### md:added(\[3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730967e0, ?T100)

- md:added(\[3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730967e0, -2.4424906541753444e-15)

### md:run(sum, \[3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], ?U100, ?V100)

No answers.

### md:added(\[0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730963e0, ?W100)

- md:added(\[0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730963e0, -2.4424906541753444e-15)

### md:run(sum, \[0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], ?X100, ?Y100)

No answers.

### md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865501e0, ?Z100)

- md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865501e0, -2.4424906541753444e-15)

### md:added(\[1.0e0\], 0, -1.0000000000000024e0, ?A101)

- md:added(\[1.0e0\], 0, -1.0000000000000024e0, -2.4424906541753444e-15)

### md:added("\[\]", 0, -2.4424906541753444e-15, ?B101)

- md:added("\[\]", 0, -2.4424906541753444e-15, -2.4424906541753444e-15)

### md:added(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, none, ?C101)

- md:added(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, none, 1.6568542494923886e0)

### md:run(sum, \[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], ?D101, ?E101)

No answers.

### md:added(\[-2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -6.0e0, ?F101)

- md:added(\[-2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -6.0e0, 1.6568542494923886e0)

### md:run(sum, \[-2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], ?G101, ?H101)

No answers.

### md:added(\[-0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.121320343559645e0, ?I101)

- md:added(\[-0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.121320343559645e0, 1.6568542494923886e0)

### md:run(sum, \[-0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], ?J101, ?K101)

No answers.

### md:added(\[0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746193e0, ?L101)

- md:added(\[0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746193e0, 1.6568542494923886e0)

### md:run(sum, \[0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], ?M101, ?N101)

No answers.

### md:added(\[2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746193e0, ?O101)

- md:added(\[2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746193e0, 1.6568542494923886e0)

### md:run(sum, \[2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], ?P101, ?Q101)

No answers.

### md:added(\[2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746192e0, ?R101)

- md:added(\[2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746192e0, 1.6568542494923886e0)

### md:run(sum, \[2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], ?S101, ?T101)

No answers.

### md:added(\[3.5355339059327378e0, 4.9497474683058424e0\], 0, -6.828427124746192e0, ?U101)

- md:added(\[3.5355339059327378e0, 4.9497474683058424e0\], 0, -6.828427124746192e0, 1.6568542494923886e0)

### md:run(sum, \[3.5355339059327378e0, 4.9497474683058424e0\], ?V101, ?W101)

No answers.

### md:added(\[4.9497474683058424e0\], 0, -3.292893218813454e0, ?X101)

- md:added(\[4.9497474683058424e0\], 0, -3.292893218813454e0, 1.6568542494923886e0)

### md:run(sum, \[4.9497474683058424e0\], ?Y101, ?Z101)

No answers.

### md:added("\[\]", 0, 1.6568542494923886e0, ?A102)

- md:added("\[\]", 0, 1.6568542494923886e0, 1.6568542494923886e0)

### md:added(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, none, ?B102)

- md:added(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, none, -4.000000000000009e0)

### md:run(sum, \[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], ?C102, ?D102)

No answers.

### md:added(\[-4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -4.949747468305823e0, ?E102)

- md:added(\[-4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -4.949747468305823e0, -4.000000000000009e0)

### md:run(sum, \[-4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], ?F102, ?G102)

No answers.

### md:added(\[-0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -8.949747468305823e0, ?H102)

- md:added(\[-0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -8.949747468305823e0, -4.000000000000009e0)

### md:run(sum, \[-0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], ?I102, ?J102)

No answers.

### md:added(\[-1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.65685424949237e0, ?K102)

- md:added(\[-1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.65685424949237e0, -4.000000000000009e0)

### md:run(sum, \[-1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], ?L102, ?M102)

No answers.

### md:added(\[0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, ?N102)

- md:added(\[0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, -4.000000000000009e0)

### md:run(sum, \[0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], ?O102, ?P102)

No answers.

### md:added(\[6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, ?Q102)

- md:added(\[6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, -4.000000000000009e0)

### md:run(sum, \[6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], ?R102, ?S102)

No answers.

### md:added(\[2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, ?T102)

- md:added(\[2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, -4.000000000000009e0)

### md:run(sum, \[2.1213203435596397e0, 3.5355339059327373e0\], ?U102, ?V102)

No answers.

### md:added(\[3.5355339059327373e0\], 0, -7.535533905932747e0, ?W102)

- md:added(\[3.5355339059327373e0\], 0, -7.535533905932747e0, -4.000000000000009e0)

### md:run(sum, \[3.5355339059327373e0\], ?X102, ?Y102)

No answers.

### md:added("\[\]", 0, -4.000000000000009e0, ?Z102)

- md:added("\[\]", 0, -4.000000000000009e0, -4.000000000000009e0)

### md:added(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, none, ?A103)

- md:added(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, none, -3.429011037612589e-15)

### md:run(sum, \[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], ?B103, ?C103)

No answers.

### md:added(\[-7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -8.572527594031472e-16, ?D103)

- md:added(\[-7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -8.572527594031472e-16, -3.429011037612589e-15)

### md:run(sum, \[-7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], ?E103, ?F103)

No answers.

### md:added(\[-6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -1.592040838891559e-15, ?G103)

- md:added(\[-6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -1.592040838891559e-15, -3.429011037612589e-15)

### md:run(sum, \[-6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], ?H103, ?I103)

No answers.

### md:added(\[-4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -2.204364238465236e-15, ?J103)

- md:added(\[-4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -2.204364238465236e-15, -3.429011037612589e-15)

### md:run(sum, \[-4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], ?K103, ?L103)

No answers.

### md:added(\[-3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -2.6942229581241772e-15, ?M103)

- md:added(\[-3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -2.6942229581241772e-15, -3.429011037612589e-15)

### md:run(sum, \[-3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], ?N103, ?O103)

No answers.

### md:added(\[-2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -3.061616997868383e-15, ?P103)

- md:added(\[-2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -3.061616997868383e-15, -3.429011037612589e-15)

### md:run(sum, \[-2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], ?Q103, ?R103)

No answers.

### md:added(\[-1.2246467991473532e-16, 0.0e0\], 0, -3.3065463576978537e-15, ?S103)

- md:added(\[-1.2246467991473532e-16, 0.0e0\], 0, -3.3065463576978537e-15, -3.429011037612589e-15)

### md:run(sum, \[-1.2246467991473532e-16, 0.0e0\], ?T103, ?U103)

No answers.

### md:added(\[0.0e0\], 0, -3.429011037612589e-15, ?V103)

- md:added(\[0.0e0\], 0, -3.429011037612589e-15, -3.429011037612589e-15)

### md:added("\[\]", 0, -3.429011037612589e-15, ?W103)

- md:added("\[\]", 0, -3.429011037612589e-15, -3.429011037612589e-15)

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, ?X103)

- md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, 8.0e0)

### md:run(sum, \[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?Y103, ?Z103)

No answers.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 1.0e0, ?A104)

- md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 1.0e0, 8.0e0)

### md:run(sum, \[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?B104, ?C104)

No answers.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 2.0e0, ?D104)

- md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 2.0e0, 8.0e0)

### md:run(sum, \[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?E104, ?F104)

No answers.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 3.0e0, ?G104)

- md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 3.0e0, 8.0e0)

### md:run(sum, \[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], ?H104, ?I104)

No answers.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 4.0e0, ?J104)

- md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 4.0e0, 8.0e0)

### md:added(\[1.0e0, 1.0e0, 1.0e0\], 0, 5.0e0, ?K104)

- md:added(\[1.0e0, 1.0e0, 1.0e0\], 0, 5.0e0, 8.0e0)

### md:added(\[1.0e0, 1.0e0\], 0, 6.0e0, ?L104)

- md:added(\[1.0e0, 1.0e0\], 0, 6.0e0, 8.0e0)

### md:added(\[1.0e0\], 0, 7.0e0, ?M104)

- md:added(\[1.0e0\], 0, 7.0e0, 8.0e0)

### md:added("\[\]", 0, 8.0e0, ?N104)

- md:added("\[\]", 0, 8.0e0, 8.0e0)

### md:added(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, none, ?O104)

- md:added(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, none, 3.4290110376125877e-15)

### md:run(sum, \[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], ?P104, ?Q104)

No answers.

### md:added(\[-1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -4.408728476930472e-15, ?R104)

- md:added(\[-1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -4.408728476930472e-15, 3.4290110376125877e-15)

### md:run(sum, \[-1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], ?S104, ?T104)

No answers.

### md:added(\[-4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.368163355566237e-15, ?U104)

- md:added(\[-4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.368163355566237e-15, 3.4290110376125877e-15)

### md:run(sum, \[-4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], ?V104, ?W104)

No answers.

### md:added(\[0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.8580220752251786e-15, ?X104)

- md:added(\[0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.8580220752251786e-15, 3.4290110376125877e-15)

### md:run(sum, \[0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], ?Y104, ?Z104)

No answers.

### md:added(\[1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.8580220752251786e-15, ?A105)

- md:added(\[1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.8580220752251786e-15, 3.4290110376125877e-15)

### md:run(sum, \[1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], ?B105, ?C105)

No answers.

### md:added(\[1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.7355573953104434e-15, ?D105)

- md:added(\[1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.7355573953104434e-15, 3.4290110376125877e-15)

### md:run(sum, \[1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], ?E105, ?F105)

No answers.

### md:added(\[3.061616997868383e-15, 6.00076931582203e-15\], 0, -5.6333752760778255e-15, ?G105)

- md:added(\[3.061616997868383e-15, 6.00076931582203e-15\], 0, -5.6333752760778255e-15, 3.4290110376125877e-15)

### md:run(sum, \[3.061616997868383e-15, 6.00076931582203e-15\], ?H105, ?I105)

No answers.

### md:added(\[6.00076931582203e-15\], 0, -2.5717582782094424e-15, ?J105)

- md:added(\[6.00076931582203e-15\], 0, -2.5717582782094424e-15, 3.4290110376125877e-15)

### md:run(sum, \[6.00076931582203e-15\], ?K105, ?L105)

No answers.

### md:added("\[\]", 0, 3.4290110376125877e-15, ?M105)

- md:added("\[\]", 0, 3.4290110376125877e-15, 3.4290110376125877e-15)

### md:added(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, none, ?N105)

- md:added(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, none, -4.0e0)

### md:run(sum, \[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], ?O105, ?P105)

No answers.

### md:added(\[-5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -7.0e0, ?Q105)

- md:added(\[-5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -7.0e0, -4.0e0)

### md:run(sum, \[-5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], ?R105, ?S105)

No answers.

### md:added(\[-3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -12.0e0, ?T105)

- md:added(\[-3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -12.0e0, -4.0e0)

### md:run(sum, \[-3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], ?U105, ?V105)

No answers.

### md:added(\[-1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -15.0e0, ?W105)

- md:added(\[-1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -15.0e0, -4.0e0)

### md:run(sum, \[-1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], ?X105, ?Y105)

No answers.

### md:added(\[0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -16.0e0, ?Z105)

- md:added(\[0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -16.0e0, -4.0e0)

### md:run(sum, \[0.0e0, 2.0e0, 4.0e0, 6.0e0\], ?A106, ?B106)

No answers.

### md:added(\[2.0e0, 4.0e0, 6.0e0\], 0, -16.0e0, ?C106)

- md:added(\[2.0e0, 4.0e0, 6.0e0\], 0, -16.0e0, -4.0e0)

### md:run(sum, \[2.0e0, 4.0e0, 6.0e0\], ?D106, ?E106)

No answers.

### md:added(\[4.0e0, 6.0e0\], 0, -14.0e0, ?F106)

- md:added(\[4.0e0, 6.0e0\], 0, -14.0e0, -4.0e0)

### md:run(sum, \[4.0e0, 6.0e0\], ?G106, ?H106)

No answers.

### md:added(\[6.0e0\], 0, -10.0e0, ?I106)

- md:added(\[6.0e0\], 0, -10.0e0, -4.0e0)

### md:added(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, none, ?J106)

- md:added(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, none, 6.661338147750939e-16)

### md:run(sum, \[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], ?K106, ?L106)

No answers.

### md:added(\[-1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -1.0e0, ?M106)

- md:added(\[-1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -1.0e0, 6.661338147750939e-16)

### md:run(sum, \[-1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], ?N106, ?O106)

No answers.

### md:added(\[-7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.0e0, ?P106)

- md:added(\[-7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.0e0, 6.661338147750939e-16)

### md:run(sum, \[-7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], ?Q106, ?R106)

No answers.

### md:added(\[0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.000000000000001e0, ?S106)

- md:added(\[0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.000000000000001e0, 6.661338147750939e-16)

### md:run(sum, \[0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], ?T106, ?U106)

No answers.

### md:added(\[3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.000000000000001e0, ?V106)

- md:added(\[3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.000000000000001e0, 6.661338147750939e-16)

### md:run(sum, \[3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], ?W106, ?X106)

No answers.

### md:added(\[1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?Y106)

- md:added(\[1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 6.661338147750939e-16)

### md:run(sum, \[1.102182119232618e-15, 1.0e0, 1.0e0\], ?Z106, ?A107)

No answers.

### md:added(\[1.0e0, 1.0e0\], 0, -1.9999999999999993e0, ?B107)

- md:added(\[1.0e0, 1.0e0\], 0, -1.9999999999999993e0, 6.661338147750939e-16)

### md:added(\[1.0e0\], 0, -0.9999999999999993e0, ?C107)

- md:added(\[1.0e0\], 0, -0.9999999999999993e0, 6.661338147750939e-16)

### md:added("\[\]", 0, 6.661338147750939e-16, ?D107)

- md:added("\[\]", 0, 6.661338147750939e-16, 6.661338147750939e-16)

### md:added(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, none, ?E107)

- md:added(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, none, 2.6645352591003757e-15)

### md:run(sum, \[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], ?F107, ?G107)

No answers.

### md:added(\[-1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -1.0e0, ?H107)

- md:added(\[-1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -1.0e0, 2.6645352591003757e-15)

### md:run(sum, \[-1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], ?I107, ?J107)

No answers.

### md:added(\[-5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0e0, ?K107)

- md:added(\[-5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0e0, 2.6645352591003757e-15)

### md:run(sum, \[-5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], ?L107, ?M107)

No answers.

### md:added(\[1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?N107)

- md:added(\[1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 2.6645352591003757e-15)

### md:run(sum, \[1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], ?O107, ?P107)

No answers.

### md:added(\[4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?Q107)

- md:added(\[4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 2.6645352591003757e-15)

### md:run(sum, \[4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], ?R107, ?S107)

No answers.

### md:added(\[2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0e0, ?T107)

- md:added(\[2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0e0, 2.6645352591003757e-15)

### md:run(sum, \[2.6948419387607653e-15, 1.0e0, 1.0e0\], ?U107, ?V107)

No answers.

### md:added(\[1.0e0, 1.0e0\], 0, -1.9999999999999973e0, ?W107)

- md:added(\[1.0e0, 1.0e0\], 0, -1.9999999999999973e0, 2.6645352591003757e-15)

### md:added(\[1.0e0\], 0, -0.9999999999999973e0, ?X107)

- md:added(\[1.0e0\], 0, -0.9999999999999973e0, 2.6645352591003757e-15)

### md:added("\[\]", 0, 2.6645352591003757e-15, ?Y107)

- md:added("\[\]", 0, 2.6645352591003757e-15, 2.6645352591003757e-15)

### md:added(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, none, ?Z107)

- md:added(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, none, 4.000000000000004e0)

### md:run(sum, \[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], ?A108, ?B108)

No answers.

### md:added(\[-1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -5.0e0, ?C108)

- md:added(\[-1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -5.0e0, 4.000000000000004e0)

### md:run(sum, \[-1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], ?D108, ?E108)

No answers.

### md:added(\[-2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.0e0, ?F108)

- md:added(\[-2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.0e0, 4.000000000000004e0)

### md:run(sum, \[-2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], ?G108, ?H108)

No answers.

### md:added(\[0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000003e0, ?I108)

- md:added(\[0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000003e0, 4.000000000000004e0)

### md:run(sum, \[0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], ?J108, ?K108)

No answers.

### md:added(\[7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000003e0, ?L108)

- md:added(\[7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000003e0, 4.000000000000004e0)

### md:run(sum, \[7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], ?M108, ?N108)

No answers.

### md:added(\[6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000002e0, ?O108)

- md:added(\[6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000002e0, 4.000000000000004e0)

### md:run(sum, \[6.6130927153957075e-15, 3.0e0, 7.0e0\], ?P108, ?Q108)

No answers.

### md:added(\[3.0e0, 7.0e0\], 0, -5.999999999999996e0, ?R108)

- md:added(\[3.0e0, 7.0e0\], 0, -5.999999999999996e0, 4.000000000000004e0)

### md:run(sum, \[3.0e0, 7.0e0\], ?S108, ?T108)

No answers.

### md:added(\[7.0e0\], 0, -2.9999999999999956e0, ?U108)

- md:added(\[7.0e0\], 0, -2.9999999999999956e0, 4.000000000000004e0)

### md:added("\[\]", 0, 4.000000000000004e0, ?V108)

- md:added("\[\]", 0, 4.000000000000004e0, 4.000000000000004e0)

### md:added(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, none, ?W108)

- md:added(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, none, -4.000000000000016e0)

### md:run(sum, \[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], ?X108, ?Y108)

No answers.

### md:added(\[-2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -6.0e0, ?Z108)

- md:added(\[-2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -6.0e0, -4.000000000000016e0)

### md:run(sum, \[-2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], ?A109, ?B109)

No answers.

### md:added(\[-1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.0e0, ?C109)

- md:added(\[-1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.0e0, -4.000000000000016e0)

### md:run(sum, \[-1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], ?D109, ?E109)

No answers.

### md:added(\[-3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000014e0, ?F109)

- md:added(\[-3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000014e0, -4.000000000000016e0)

### md:run(sum, \[-3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], ?G109, ?H109)

No answers.

### md:added(\[-1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, ?I109)

- md:added(\[-1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, -4.000000000000016e0)

### md:run(sum, \[-1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], ?J109, ?K109)

No answers.

### md:added(\[0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, ?L109)

- md:added(\[0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, -4.000000000000016e0)

### md:run(sum, \[0.0e0, 1.6532731788489269e-15, 4.0e0\], ?M109, ?N109)

No answers.

### md:added(\[1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, ?O109)

- md:added(\[1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, -4.000000000000016e0)

### md:run(sum, \[1.6532731788489269e-15, 4.0e0\], ?P109, ?Q109)

No answers.

### md:added(\[4.0e0\], 0, -8.000000000000016e0, ?R109)

- md:added(\[4.0e0\], 0, -8.000000000000016e0, -4.000000000000016e0)

### md:run(sum, \[4.0e0\], ?S109, ?T109)

No answers.

### md:added("\[\]", 0, -4.000000000000016e0, ?U109)

- md:added("\[\]", 0, -4.000000000000016e0, -4.000000000000016e0)

### md:added(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, none, ?V109)

- md:added(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, none, 0.0e0)

### md:run(sum, \[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], ?W109, ?X109)

No answers.

### md:added(\[-1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -1.0e0, ?Y109)

- md:added(\[-1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -1.0e0, 0.0e0)

### md:run(sum, \[-1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], ?Z109, ?A110)

No answers.

### md:added(\[-2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0e0, ?B110)

- md:added(\[-2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

### md:run(sum, \[-2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], ?C110, ?D110)

No answers.

### md:added(\[0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?E110)

- md:added(\[0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

### md:run(sum, \[0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], ?F110, ?G110)

No answers.

### md:added(\[1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?H110)

- md:added(\[1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

### md:run(sum, \[1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], ?I110, ?J110)

No answers.

### md:added(\[3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?K110)

- md:added(\[3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

### md:run(sum, \[3.6739403974420594e-16, 1.0e0, 1.0e0\], ?L110, ?M110)

No answers.

### md:added(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, none, ?N110)

- md:added(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, none, 0.0e0)

### md:run(sum, \[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], ?O110, ?P110)

No answers.

### md:added(\[-1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -1.0e0, ?Q110)

- md:added(\[-1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -1.0e0, 0.0e0)

### md:run(sum, \[-1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], ?R110, ?S110)

No answers.

### md:added(\[-3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0e0, ?T110)

- md:added(\[-3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

### md:run(sum, \[-3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], ?U110, ?V110)

No answers.

### md:added(\[-6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?W110)

- md:added(\[-6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

### md:run(sum, \[-6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], ?X110, ?Y110)

No answers.

### md:added(\[1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?Z110)

- md:added(\[1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

### md:run(sum, \[1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], ?A111, ?B111)

No answers.

### md:added(\[4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, ?C111)

- md:added(\[4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

### md:run(sum, \[4.286263797015736e-16, 1.0e0, 1.0e0\], ?D111, ?E111)

No answers.

### md:added(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, none, ?F111)

- md:added(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, none, -4.0e0)

### md:run(sum, \[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], ?G111, ?H111)

No answers.

### md:added(\[-3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -7.0e0, ?I111)

- md:added(\[-3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -7.0e0, -4.0e0)

### md:run(sum, \[-3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], ?J111, ?K111)

No answers.

### md:added(\[-9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.0e0, ?L111)

- md:added(\[-9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.0e0, -4.0e0)

### md:run(sum, \[-9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], ?M111, ?N111)

No answers.

### md:added(\[0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, ?O111)

- md:added(\[0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, -4.0e0)

### md:run(sum, \[0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], ?P111, ?Q111)

No answers.

### md:added(\[2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, ?R111)

- md:added(\[2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, -4.0e0)

### md:run(sum, \[2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], ?S111, ?T111)

No answers.

### md:added(\[2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, ?U111)

- md:added(\[2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, -4.0e0)

### md:run(sum, \[2.204364238465236e-15, 1.0e0, 5.0e0\], ?V111, ?W111)

No answers.

### md:added(\[1.0e0, 5.0e0\], 0, -10.0e0, ?X111)

- md:added(\[1.0e0, 5.0e0\], 0, -10.0e0, -4.0e0)

### md:run(sum, \[1.0e0, 5.0e0\], ?Y111, ?Z111)

No answers.

### md:added(\[5.0e0\], 0, -9.0e0, ?A112)

- md:added(\[5.0e0\], 0, -9.0e0, -4.0e0)

### md:run(sum, \[5.0e0\], ?B112, ?C112)

No answers.

### md:added(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, none, ?D112)

- md:added(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, none, -4.000000000000002e0)

### md:run(sum, \[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], ?E112, ?F112)

No answers.

### md:added(\[-2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -6.0e0, ?G112)

- md:added(\[-2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -6.0e0, -4.000000000000002e0)

### md:run(sum, \[-2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], ?H112, ?I112)

No answers.

### md:added(\[-3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.0e0, ?J112)

- md:added(\[-3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.0e0, -4.000000000000002e0)

### md:run(sum, \[-3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], ?K112, ?L112)

No answers.

### md:added(\[-5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, ?M112)

- md:added(\[-5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

### md:run(sum, \[-5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], ?N112, ?O112)

No answers.

### md:added(\[0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, ?P112)

- md:added(\[0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

### md:run(sum, \[0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], ?Q112, ?R112)

No answers.

### md:added(\[6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, ?S112)

- md:added(\[6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

### md:run(sum, \[6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], ?T112, ?U112)

No answers.

### md:added(\[1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, ?V112)

- md:added(\[1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

### md:run(sum, \[1.5308084989341915e-15, 4.0e0\], ?W112, ?X112)

No answers.

### md:added(\[4.0e0\], 0, -8.000000000000002e0, ?Y112)

- md:added(\[4.0e0\], 0, -8.000000000000002e0, -4.000000000000002e0)

### md:added("\[\]", 0, -4.000000000000002e0, ?Z112)

- md:added("\[\]", 0, -4.000000000000002e0, -4.000000000000002e0)

### check 1 fails(?A113, ?B113, ?C113, ?D113)

No answers.

### check 1 holds(ramp, 2, -4, 4)

Yes.

### check 1 holds(alternating, 2, 0, 0)

Yes.

### check 1 holds(ramp, 6, -4, -4)

Yes.

### check 1 holds(alternating, 6, 0, 0)

Yes.

### check 1 holds(ramp, 4, -4, 0)

Yes.

### check 1 holds(alternating, 4, 8, 0)

Yes.

### check 1 holds(ramp, 5, -4, -1.65685425)

Yes.

### check 1 holds(alternating, 5, 0, 0)

Yes.

### check 1 holds(ramp, 0, 28, 0)

Yes.

### check 1 holds(alternating, 0, 0, 0)

Yes.

### check 1 holds(ramp, 1, -4, 9.65685425)

Yes.

### check 1 holds(alternating, 1, 0, 0)

Yes.

### check 1 holds(ramp, 3, -4, 1.65685425)

Yes.

### check 1 holds(alternating, 3, 0, 0)

Yes.

### check 1 holds(ramp, 7, -4, -9.65685425)

Yes.

### check 1 holds(alternating, 7, 0, 0)

Yes.

### spectrum(ramp, 0, 28, 0)

Yes.

### spectrum(ramp, 1, -4, 9.65685425)

Yes.

### spectrum(ramp, 2, -4, 4)

Yes.

### spectrum(ramp, 3, -4, 1.65685425)

Yes.

### spectrum(ramp, 4, -4, 0)

Yes.

### spectrum(ramp, 7, -4, -9.65685425)

Yes.

### spectrum(alternating, 4, 8, 0)

Yes.

### spectrum(alternating, 1, 0, 0)

Yes.

### spectrum(alternating, 5, 0, 0)

Yes.

### md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, none, 3.1086244689504383e-15)

Yes.

### md:added(\[-0.7071067811865489e0, -0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, 3.1086244689504383e-15)

Yes.

### md:added(\[-0.7071067811865446e0, 0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865488e0, 3.1086244689504383e-15)

Yes.

### md:added(\[0.0e0, 8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373093e0, 3.1086244689504383e-15)

Yes.

### md:added(\[8.572527594031472e-16, 0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373093e0, 3.1086244689504383e-15)

Yes.

### md:added(\[0.7071067811865477e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730923e0, 3.1086244689504383e-15)

Yes.

### md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865446e0, 3.1086244689504383e-15)

Yes.

### md:added(\[1.0e0\], 0, -0.9999999999999969e0, 3.1086244689504383e-15)

Yes.

### md:added("\[\]", 0, 3.1086244689504383e-15, 3.1086244689504383e-15)

Yes.

### md:added(\[-1.0e0, -0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, none, -5.329070518200751e-15)

Yes.

### md:added(\[-0.7071067811865505e0, -0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -1.0e0, -5.329070518200751e-15)

Yes.

### md:added(\[-0.7071067811865474e0, -4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -1.7071067811865506e0, -5.329070518200751e-15)

Yes.

### md:added(\[-4.904777002955296e-16, -4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.414213562373098e0, -5.329070518200751e-15)

Yes.

### md:added(\[-4.286263797015736e-16, 0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.4142135623730985e0, -5.329070518200751e-15)

Yes.

### md:added(\[0.7071067811865461e0, 0.7071067811865474e0, 1.0e0\], 0, -2.414213562373099e0, -5.329070518200751e-15)

Yes.

### md:added(\[0.7071067811865474e0, 1.0e0\], 0, -1.7071067811865528e0, -5.329070518200751e-15)

Yes.

### md:added(\[1.0e0\], 0, -1.0000000000000053e0, -5.329070518200751e-15)

Yes.

### md:added("\[\]", 0, -5.329070518200751e-15, -5.329070518200751e-15)

Yes.

### md:added(\[-2.121320343559643e0, -2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, none, 9.656854249492369e0)

Yes.

### md:added(\[-2.0e0, -0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -2.121320343559643e0, 9.656854249492369e0)

Yes.

### md:added(\[-0.7071067811865477e0, 0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.121320343559643e0, 9.656854249492369e0)

Yes.

### md:added(\[0.0e0, 3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746191e0, 9.656854249492369e0)

Yes.

### md:added(\[3.429011037612589e-15, 3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746191e0, 9.656854249492369e0)

Yes.

### md:added(\[3.5355339059327444e0, 4.949747468305812e0, 6.0e0\], 0, -4.828427124746187e0, 9.656854249492369e0)

Yes.

### md:added(\[4.949747468305812e0, 6.0e0\], 0, -1.2928932188134428e0, 9.656854249492369e0)

Yes.

### md:added(\[6.0e0\], 0, 3.6568542494923695e0, 9.656854249492369e0)

Yes.

### md:added("\[\]", 0, 9.656854249492369e0, 9.656854249492369e0)

Yes.

### md:added(\[-4.0e0, -3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, none, -3.999999999999975e0)

Yes.

### md:added(\[-3.5355339059327306e0, -2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -4.0e0, -3.999999999999975e0)

Yes.

### md:added(\[-2.121320343559642e0, -2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -7.535533905932731e0, -3.999999999999975e0)

Yes.

### md:added(\[-2.942866201773178e-15, -8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492373e0, -3.999999999999975e0)

Yes.

### md:added(\[-8.572527594031472e-16, 0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, -3.999999999999975e0)

Yes.

### md:added(\[0.0e0, 0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, -3.999999999999975e0)

Yes.

### md:added(\[0.7071067811865474e0, 4.949747468305853e0\], 0, -9.656854249492376e0, -3.999999999999975e0)

Yes.

### md:added(\[4.949747468305853e0\], 0, -8.949747468305828e0, -3.999999999999975e0)

Yes.

### md:added("\[\]", 0, -3.999999999999975e0, -3.999999999999975e0)

Yes.

### md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, none, 1.6653345369377348e-15)

Yes.

### md:added(\[-0.7071067811865476e0, -0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -1.0e0, 1.6653345369377348e-15)

Yes.

### md:added(\[-0.7071067811865474e0, 0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865475e0, 1.6653345369377348e-15)

Yes.

### md:added(\[0.0e0, 3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373095e0, 1.6653345369377348e-15)

Yes.

### md:added(\[3.6739403974420594e-16, 0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373095e0, 1.6653345369377348e-15)

Yes.

### md:added(\[0.7071067811865477e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730945e0, 1.6653345369377348e-15)

Yes.

### md:added(\[0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865468e0, 1.6653345369377348e-15)

Yes.

### md:added(\[1.0e0\], 0, -0.9999999999999983e0, 1.6653345369377348e-15)

Yes.

### md:added("\[\]", 0, 1.6653345369377348e-15, 1.6653345369377348e-15)

Yes.

### md:added(\[-1.0e0, -0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, none, 1.3322676295501878e-15)

Yes.

### md:added(\[-0.7071067811865477e0, -0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -1.0e0, 1.3322676295501878e-15)

Yes.

### md:added(\[-0.7071067811865466e0, -1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -1.7071067811865477e0, 1.3322676295501878e-15)

Yes.

### md:added(\[-1.8369701987210297e-16, 5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.414213562373094e0, 1.3322676295501878e-15)

Yes.

### md:added(\[5.51091059616309e-16, 0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.414213562373094e0, 1.3322676295501878e-15)

Yes.

### md:added(\[0.7071067811865474e0, 0.7071067811865475e0, 1.0e0\], 0, -2.4142135623730936e0, 1.3322676295501878e-15)

Yes.

### md:added(\[0.7071067811865475e0, 1.0e0\], 0, -1.7071067811865461e0, 1.3322676295501878e-15)

Yes.

### md:added(\[1.0e0\], 0, -0.9999999999999987e0, 1.3322676295501878e-15)

Yes.

### md:added("\[\]", 0, 1.3322676295501878e-15, 1.3322676295501878e-15)

Yes.

### md:added(\[-4.949747468305834e0, -3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, none, -1.6568542494923832e0)

Yes.

### md:added(\[-3.535533905932742e0, -2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -4.949747468305834e0, -1.6568542494923832e0)

Yes.

### md:added(\[-2.0e0, 0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -8.485281374238575e0, -1.6568542494923832e0)

Yes.

### md:added(\[0.0e0, 1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238575e0, -1.6568542494923832e0)

Yes.

### md:added(\[1.4695761589768238e-15, 0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238575e0, -1.6568542494923832e0)

Yes.

### md:added(\[0.7071067811865476e0, 2.121320343559642e0, 6.0e0\], 0, -10.485281374238573e0, -1.6568542494923832e0)

Yes.

### md:added(\[2.121320343559642e0, 6.0e0\], 0, -9.778174593052025e0, -1.6568542494923832e0)

Yes.

### md:added(\[6.0e0\], 0, -7.656854249492383e0, -1.6568542494923832e0)

Yes.

### md:added("\[\]", 0, -1.6568542494923832e0, -1.6568542494923832e0)

Yes.

### md:added(\[-4.949747468305832e0, -4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, none, -4.0e0)

Yes.

### md:added(\[-4.0e0, -0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -4.949747468305832e0, -4.0e0)

Yes.

### md:added(\[-0.7071067811865475e0, -3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -8.949747468305832e0, -4.0e0)

Yes.

### md:added(\[-3.6739403974420594e-16, 0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, -4.0e0)

Yes.

### md:added(\[0.0e0, 3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, -4.0e0)

Yes.

### md:added(\[3.3065463576978537e-15, 2.121320343559643e0, 3.535533905932733e0\], 0, -9.65685424949238e0, -4.0e0)

Yes.

### md:added(\[2.121320343559643e0, 3.535533905932733e0\], 0, -9.656854249492376e0, -4.0e0)

Yes.

### md:added(\[3.535533905932733e0\], 0, -7.535533905932733e0, -4.0e0)

Yes.

### md:added("\[\]", 0, -4.0e0, -4.0e0)

Yes.

### md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, 2.220446049250313e-16)

Yes.

### md:added(\[-0.7071067811865476e0, -0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, 2.220446049250313e-16)

Yes.

### md:added(\[-0.7071067811865475e0, 0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, 2.220446049250313e-16)

Yes.

### md:added(\[0.0e0, 1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

Yes.

### md:added(\[1.2246467991473532e-16, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

Yes.

### md:added(\[0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

Yes.

### md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, 2.220446049250313e-16)

Yes.

### md:added(\[1.0e0\], 0, -0.9999999999999998e0, 2.220446049250313e-16)

Yes.

### md:added("\[\]", 0, 2.220446049250313e-16, 2.220446049250313e-16)

Yes.

### md:added(\[-1.0e0, -0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, none, 2.220446049250313e-16)

Yes.

### md:added(\[-0.7071067811865476e0, -0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, 2.220446049250313e-16)

Yes.

### md:added(\[-0.7071067811865474e0, -1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, 2.220446049250313e-16)

Yes.

### md:added(\[-1.8369701987210297e-16, 6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

Yes.

### md:added(\[6.123233995736766e-17, 0.7071067811865475e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373095e0, 2.220446049250313e-16)

Yes.

### md:added(\[-6.0e0, -4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, none, -9.65685424949238e0)

Yes.

### md:added(\[-4.949747468305834e0, -3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -6.0e0, -9.65685424949238e0)

Yes.

### md:added(\[-3.5355339059327373e0, 0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -10.949747468305834e0, -9.65685424949238e0)

Yes.

### md:added(\[0.0e0, 4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, -9.65685424949238e0)

Yes.

### md:added(\[4.898587196589413e-16, 0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, -9.65685424949238e0)

Yes.

### md:added(\[0.7071067811865475e0, 2.0e0, 2.121320343559643e0\], 0, -14.485281374238571e0, -9.65685424949238e0)

Yes.

### md:added(\[2.0e0, 2.121320343559643e0\], 0, -13.778174593052023e0, -9.65685424949238e0)

Yes.

### md:added(\[2.121320343559643e0\], 0, -11.778174593052023e0, -9.65685424949238e0)

Yes.

### md:added("\[\]", 0, -9.65685424949238e0, -9.65685424949238e0)

Yes.

### md:added(\[-4.0e0, -3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, none, -4.0000000000000036e0)

Yes.

### md:added(\[-3.5355339059327386e0, -2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -4.0e0, -4.0000000000000036e0)

Yes.

### md:added(\[-2.1213203435596424e0, -1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -7.535533905932739e0, -4.0000000000000036e0)

Yes.

### md:added(\[-1.102182119232618e-15, 0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492381e0, -4.0000000000000036e0)

Yes.

### md:added(\[0.0e0, 1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, -4.0000000000000036e0)

Yes.

### md:added(\[1.2246467991473532e-16, 0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, -4.0000000000000036e0)

Yes.

### md:added(\[0.7071067811865476e0, 4.949747468305832e0\], 0, -9.656854249492383e0, -4.0000000000000036e0)

Yes.

### md:added(\[4.949747468305832e0\], 0, -8.949747468305835e0, -4.0000000000000036e0)

Yes.

### md:added("\[\]", 0, -4.0000000000000036e0, -4.0000000000000036e0)

Yes.

### md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, none, 0.0e0)

Yes.

### md:added(\[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[-0.0e0, 0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, -0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[-0.0e0, 0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, -0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[-0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added("\[\]", 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[-1.0e0, -1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, 0.0e0)

Yes.

### md:added(\[-1.0e0, -1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -1.0e0, 0.0e0)

Yes.

### md:added(\[-1.0e0, -1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

Yes.

### md:added(\[-1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -3.0e0, 0.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, -4.0e0, 0.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0\], 0, -3.0e0, 0.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

Yes.

### md:added(\[1.0e0\], 0, -1.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, none, 0.0e0)

Yes.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0\], 0, 0.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, none, 28.0e0)

Yes.

### md:added(\[1.0e0, 2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 0.0e0, 28.0e0)

Yes.

### md:added(\[2.0e0, 3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 1.0e0, 28.0e0)

Yes.

### md:added(\[3.0e0, 4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 3.0e0, 28.0e0)

Yes.

### md:added(\[4.0e0, 5.0e0, 6.0e0, 7.0e0\], 0, 6.0e0, 28.0e0)

Yes.

### md:added(\[5.0e0, 6.0e0, 7.0e0\], 0, 10.0e0, 28.0e0)

Yes.

### md:added(\[6.0e0, 7.0e0\], 0, 15.0e0, 28.0e0)

Yes.

### md:added(\[7.0e0\], 0, 21.0e0, 28.0e0)

Yes.

### md:added("\[\]", 0, 28.0e0, 28.0e0)

Yes.

### md:added(\[-1.0e0, -0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, none, 1.1102230246251565e-16)

Yes.

### md:added(\[-0.7071067811865489e0, -0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -1.0e0, 1.1102230246251565e-16)

Yes.

### md:added(\[-0.7071067811865476e0, 0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865488e0, 1.1102230246251565e-16)

Yes.

### md:added(\[0.0e0, 6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730963e0, 1.1102230246251565e-16)

Yes.

### md:added(\[6.123233995736766e-16, 0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.4142135623730963e0, 1.1102230246251565e-16)

Yes.

### md:added(\[0.7071067811865475e0, 0.7071067811865485e0, 1.0e0\], 0, -2.414213562373096e0, 1.1102230246251565e-16)

Yes.

### md:added(\[0.7071067811865485e0, 1.0e0\], 0, -1.7071067811865483e0, 1.1102230246251565e-16)

Yes.

### md:added(\[1.0e0\], 0, -0.9999999999999999e0, 1.1102230246251565e-16)

Yes.

### md:added("\[\]", 0, 1.1102230246251565e-16, 1.1102230246251565e-16)

Yes.

### md:added(\[-1.0e0, -0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, none, -2.4424906541753444e-15)

Yes.

### md:added(\[-0.7071067811865475e0, -0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -1.0e0, -2.4424906541753444e-15)

Yes.

### md:added(\[-0.7071067811865466e0, -2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865475e0, -2.4424906541753444e-15)

Yes.

### md:added(\[-2.6948419387607653e-15, 3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.414213562373094e0, -2.4424906541753444e-15)

Yes.

### md:added(\[3.061616997868383e-16, 0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730967e0, -2.4424906541753444e-15)

Yes.

### md:added(\[0.7071067811865461e0, 0.7071067811865477e0, 1.0e0\], 0, -2.4142135623730963e0, -2.4424906541753444e-15)

Yes.

### md:added(\[0.7071067811865477e0, 1.0e0\], 0, -1.7071067811865501e0, -2.4424906541753444e-15)

Yes.

### md:added(\[1.0e0\], 0, -1.0000000000000024e0, -2.4424906541753444e-15)

Yes.

### md:added("\[\]", 0, -2.4424906541753444e-15, -2.4424906541753444e-15)

Yes.

### md:added(\[-6.0e0, -2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, none, 1.6568542494923886e0)

Yes.

### md:added(\[-2.1213203435596455e0, -0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -6.0e0, 1.6568542494923886e0)

Yes.

### md:added(\[-0.7071067811865475e0, 0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.121320343559645e0, 1.6568542494923886e0)

Yes.

### md:added(\[0.0e0, 2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746193e0, 1.6568542494923886e0)

Yes.

### md:added(\[2.4492935982947065e-15, 2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746193e0, 1.6568542494923886e0)

Yes.

### md:added(\[2.0e0, 3.5355339059327378e0, 4.9497474683058424e0\], 0, -8.828427124746192e0, 1.6568542494923886e0)

Yes.

### md:added(\[3.5355339059327378e0, 4.9497474683058424e0\], 0, -6.828427124746192e0, 1.6568542494923886e0)

Yes.

### md:added(\[4.9497474683058424e0\], 0, -3.292893218813454e0, 1.6568542494923886e0)

Yes.

### md:added("\[\]", 0, 1.6568542494923886e0, 1.6568542494923886e0)

Yes.

### md:added(\[-4.949747468305823e0, -4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, none, -4.000000000000009e0)

Yes.

### md:added(\[-4.0e0, -0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -4.949747468305823e0, -4.000000000000009e0)

Yes.

### md:added(\[-0.7071067811865477e0, -1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -8.949747468305823e0, -4.000000000000009e0)

Yes.

### md:added(\[-1.616905163256459e-14, 0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.65685424949237e0, -4.000000000000009e0)

Yes.

### md:added(\[0.0e0, 6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, -4.000000000000009e0)

Yes.

### md:added(\[6.123233995736766e-16, 2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, -4.000000000000009e0)

Yes.

### md:added(\[2.1213203435596397e0, 3.5355339059327373e0\], 0, -9.656854249492387e0, -4.000000000000009e0)

Yes.

### md:added(\[3.5355339059327373e0\], 0, -7.535533905932747e0, -4.000000000000009e0)

Yes.

### md:added("\[\]", 0, -4.000000000000009e0, -4.000000000000009e0)

Yes.

### md:added(\[-8.572527594031472e-16, -7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, none, -3.429011037612589e-15)

Yes.

### md:added(\[-7.347880794884119e-16, -6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -8.572527594031472e-16, -3.429011037612589e-15)

Yes.

### md:added(\[-6.123233995736766e-16, -4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -1.592040838891559e-15, -3.429011037612589e-15)

Yes.

### md:added(\[-4.898587196589413e-16, -3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -2.204364238465236e-15, -3.429011037612589e-15)

Yes.

### md:added(\[-3.6739403974420594e-16, -2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -2.6942229581241772e-15, -3.429011037612589e-15)

Yes.

### md:added(\[-2.4492935982947064e-16, -1.2246467991473532e-16, 0.0e0\], 0, -3.061616997868383e-15, -3.429011037612589e-15)

Yes.

### md:added(\[-1.2246467991473532e-16, 0.0e0\], 0, -3.3065463576978537e-15, -3.429011037612589e-15)

Yes.

### md:added(\[0.0e0\], 0, -3.429011037612589e-15, -3.429011037612589e-15)

Yes.

### md:added("\[\]", 0, -3.429011037612589e-15, -3.429011037612589e-15)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, none, 8.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 1.0e0, 8.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 2.0e0, 8.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 3.0e0, 8.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0, 1.0e0\], 0, 4.0e0, 8.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0, 1.0e0\], 0, 5.0e0, 8.0e0)

Yes.

### md:added(\[1.0e0, 1.0e0\], 0, 6.0e0, 8.0e0)

Yes.

### md:added(\[1.0e0\], 0, 7.0e0, 8.0e0)

Yes.

### md:added("\[\]", 0, 8.0e0, 8.0e0)

Yes.

### md:added(\[-4.408728476930472e-15, -1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, none, 3.4290110376125877e-15)

Yes.

### md:added(\[-1.959434878635765e-15, -4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -4.408728476930472e-15, 3.4290110376125877e-15)

Yes.

### md:added(\[-4.898587196589413e-16, 0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.368163355566237e-15, 3.4290110376125877e-15)

Yes.

### md:added(\[0.0e0, 1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.8580220752251786e-15, 3.4290110376125877e-15)

Yes.

### md:added(\[1.2246467991473532e-16, 1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.8580220752251786e-15, 3.4290110376125877e-15)

Yes.

### md:added(\[1.102182119232618e-15, 3.061616997868383e-15, 6.00076931582203e-15\], 0, -6.7355573953104434e-15, 3.4290110376125877e-15)

Yes.

### md:added(\[3.061616997868383e-15, 6.00076931582203e-15\], 0, -5.6333752760778255e-15, 3.4290110376125877e-15)

Yes.

### md:added(\[6.00076931582203e-15\], 0, -2.5717582782094424e-15, 3.4290110376125877e-15)

Yes.

### md:added("\[\]", 0, 3.4290110376125877e-15, 3.4290110376125877e-15)

Yes.

### md:added(\[-7.0e0, -5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, none, -4.0e0)

Yes.

### md:added(\[-5.0e0, -3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -7.0e0, -4.0e0)

Yes.

### md:added(\[-3.0e0, -1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -12.0e0, -4.0e0)

Yes.

### md:added(\[-1.0e0, 0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -15.0e0, -4.0e0)

Yes.

### md:added(\[0.0e0, 2.0e0, 4.0e0, 6.0e0\], 0, -16.0e0, -4.0e0)

Yes.

### md:added(\[2.0e0, 4.0e0, 6.0e0\], 0, -16.0e0, -4.0e0)

Yes.

### md:added(\[4.0e0, 6.0e0\], 0, -14.0e0, -4.0e0)

Yes.

### md:added(\[6.0e0\], 0, -10.0e0, -4.0e0)

Yes.

### md:added(\[-1.0e0, -1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, none, 6.661338147750939e-16)

Yes.

### md:added(\[-1.0e0, -7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -1.0e0, 6.661338147750939e-16)

Yes.

### md:added(\[-7.347880794884119e-16, 0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.0e0, 6.661338147750939e-16)

Yes.

### md:added(\[0.0e0, 3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.000000000000001e0, 6.661338147750939e-16)

Yes.

### md:added(\[3.6739403974420594e-16, 1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.000000000000001e0, 6.661338147750939e-16)

Yes.

### md:added(\[1.102182119232618e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 6.661338147750939e-16)

Yes.

### md:added(\[1.0e0, 1.0e0\], 0, -1.9999999999999993e0, 6.661338147750939e-16)

Yes.

### md:added(\[1.0e0\], 0, -0.9999999999999993e0, 6.661338147750939e-16)

Yes.

### md:added("\[\]", 0, 6.661338147750939e-16, 6.661338147750939e-16)

Yes.

### md:added(\[-1.0e0, -1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, none, 2.6645352591003757e-15)

Yes.

### md:added(\[-1.0e0, -5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -1.0e0, 2.6645352591003757e-15)

Yes.

### md:added(\[-5.51091059616309e-16, 1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0e0, 2.6645352591003757e-15)

Yes.

### md:added(\[1.8369701987210297e-16, 4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 2.6645352591003757e-15)

Yes.

### md:added(\[4.904777002955296e-16, 2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 2.6645352591003757e-15)

Yes.

### md:added(\[2.6948419387607653e-15, 1.0e0, 1.0e0\], 0, -2.0e0, 2.6645352591003757e-15)

Yes.

### md:added(\[1.0e0, 1.0e0\], 0, -1.9999999999999973e0, 2.6645352591003757e-15)

Yes.

### md:added(\[1.0e0\], 0, -0.9999999999999973e0, 2.6645352591003757e-15)

Yes.

### md:added("\[\]", 0, 2.6645352591003757e-15, 2.6645352591003757e-15)

Yes.

### md:added(\[-5.0e0, -1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, none, 4.000000000000004e0)

Yes.

### md:added(\[-1.0e0, -2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -5.0e0, 4.000000000000004e0)

Yes.

### md:added(\[-2.9391523179536475e-15, 0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.0e0, 4.000000000000004e0)

Yes.

### md:added(\[0.0e0, 7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000003e0, 4.000000000000004e0)

Yes.

### md:added(\[7.347880794884119e-16, 6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000003e0, 4.000000000000004e0)

Yes.

### md:added(\[6.6130927153957075e-15, 3.0e0, 7.0e0\], 0, -6.000000000000002e0, 4.000000000000004e0)

Yes.

### md:added(\[3.0e0, 7.0e0\], 0, -5.999999999999996e0, 4.000000000000004e0)

Yes.

### md:added(\[7.0e0\], 0, -2.9999999999999956e0, 4.000000000000004e0)

Yes.

### md:added("\[\]", 0, 4.000000000000004e0, 4.000000000000004e0)

Yes.

### md:added(\[-6.0e0, -2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, none, -4.000000000000016e0)

Yes.

### md:added(\[-2.0e0, -1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -6.0e0, -4.000000000000016e0)

Yes.

### md:added(\[-1.3474209693803827e-14, -3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.0e0, -4.000000000000016e0)

Yes.

### md:added(\[-3.4333439020687072e-15, -1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000014e0, -4.000000000000016e0)

Yes.

### md:added(\[-1.8369701987210297e-16, 0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, -4.000000000000016e0)

Yes.

### md:added(\[0.0e0, 1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, -4.000000000000016e0)

Yes.

### md:added(\[1.6532731788489269e-15, 4.0e0\], 0, -8.000000000000018e0, -4.000000000000016e0)

Yes.

### md:added(\[4.0e0\], 0, -8.000000000000016e0, -4.000000000000016e0)

Yes.

### md:added("\[\]", 0, -4.000000000000016e0, -4.000000000000016e0)

Yes.

### md:added(\[-1.0e0, -1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, none, 0.0e0)

Yes.

### md:added(\[-1.0e0, -2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -1.0e0, 0.0e0)

Yes.

### md:added(\[-2.4492935982947064e-16, 0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

Yes.

### md:added(\[0.0e0, 1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

Yes.

### md:added(\[1.2246467991473532e-16, 3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

Yes.

### md:added(\[3.6739403974420594e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

Yes.

### md:added(\[-1.0e0, -1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, none, 0.0e0)

Yes.

### md:added(\[-1.0e0, -3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -1.0e0, 0.0e0)

Yes.

### md:added(\[-3.061616997868383e-16, -6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0e0, 0.0e0)

Yes.

### md:added(\[-6.123233995736766e-17, 1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

Yes.

### md:added(\[1.8369701987210297e-16, 4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

Yes.

### md:added(\[4.286263797015736e-16, 1.0e0, 1.0e0\], 0, -2.0000000000000004e0, 0.0e0)

Yes.

### md:added(\[-7.0e0, -3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, none, -4.0e0)

Yes.

### md:added(\[-3.0e0, -9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -7.0e0, -4.0e0)

Yes.

### md:added(\[-9.797174393178826e-16, 0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.0e0, -4.0e0)

Yes.

### md:added(\[0.0e0, 2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, -4.0e0)

Yes.

### md:added(\[2.4492935982947064e-16, 2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, -4.0e0)

Yes.

### md:added(\[2.204364238465236e-15, 1.0e0, 5.0e0\], 0, -10.000000000000002e0, -4.0e0)

Yes.

### md:added(\[1.0e0, 5.0e0\], 0, -10.0e0, -4.0e0)

Yes.

### md:added(\[5.0e0\], 0, -9.0e0, -4.0e0)

Yes.

### md:added(\[-6.0e0, -2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, none, -4.000000000000002e0)

Yes.

### md:added(\[-2.0e0, -3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -6.0e0, -4.000000000000002e0)

Yes.

### md:added(\[-3.000384657911015e-15, -5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.0e0, -4.000000000000002e0)

Yes.

### md:added(\[-5.51091059616309e-16, 0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

Yes.

### md:added(\[0.0e0, 6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

Yes.

### md:added(\[6.123233995736766e-17, 1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

Yes.

### md:added(\[1.5308084989341915e-15, 4.0e0\], 0, -8.000000000000004e0, -4.000000000000002e0)

Yes.

### md:added(\[4.0e0\], 0, -8.000000000000002e0, -4.000000000000002e0)

Yes.

### md:added("\[\]", 0, -4.000000000000002e0, -4.000000000000002e0)

Yes.
