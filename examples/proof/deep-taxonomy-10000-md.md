# Proof in Logic Markdown

## Answers

### at\_top(?thing)

- at\_top(ind)

### at\_level(?thing, ?level)

- at\_level(ind, 1234)
- at\_level(ind, 10000)

## Check results

### at\_top(?thing)

- [x] at\_top(ind)

## Steps

### question 1(ind)

Clause 12, line 70:

?thing = ind

- at\_top(ind)

### at\_top(ind)

Clause 11, line 63:

?top = 10000, ?thing = ind

- top(10000)
- at\_level(ind, 10000)

### at\_level(ind, 10000)

Clause 8, line 48:

?level = 10000, ?n = 99, ?thing = ind, ?floor = 9900, ?steps = 100

- asked(10000)
- floor\_at(99, ind, 9900)
- rise(100)
- ?level must be a number
- ?floor must be a number
- ?steps must be a number
- 10000 = 9900 + 100

### asked(10000)

Clause 9, line 55:

?top = 10000

- top(10000)

### floor\_at(99, ind, 9900)

Clause 7, line 35:

?n = 98, ?thing = ind, ?level = 9800, ?size = 100, ?top = 10000, ?next = 99, ?higher = 9900

- floor\_at(98, ind, 9800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 99 = 98 + 1
- 99 \<= 1000
- ?level must be a number
- ?size must be a number
- 9900 = 9800 + 100
- ?top must be a number or a date
- 9900 \<= 10000

### floor\_at(98, ind, 9800)

Clause 7, line 35:

?n = 97, ?thing = ind, ?level = 9700, ?size = 100, ?top = 10000, ?next = 98, ?higher = 9800

- floor\_at(97, ind, 9700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 98 = 97 + 1
- 98 \<= 1000
- ?level must be a number
- ?size must be a number
- 9800 = 9700 + 100
- ?top must be a number or a date
- 9800 \<= 10000

### floor\_at(97, ind, 9700)

Clause 7, line 35:

?n = 96, ?thing = ind, ?level = 9600, ?size = 100, ?top = 10000, ?next = 97, ?higher = 9700

- floor\_at(96, ind, 9600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 97 = 96 + 1
- 97 \<= 1000
- ?level must be a number
- ?size must be a number
- 9700 = 9600 + 100
- ?top must be a number or a date
- 9700 \<= 10000

### floor\_at(96, ind, 9600)

Clause 7, line 35:

?n = 95, ?thing = ind, ?level = 9500, ?size = 100, ?top = 10000, ?next = 96, ?higher = 9600

- floor\_at(95, ind, 9500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 96 = 95 + 1
- 96 \<= 1000
- ?level must be a number
- ?size must be a number
- 9600 = 9500 + 100
- ?top must be a number or a date
- 9600 \<= 10000

### floor\_at(95, ind, 9500)

Clause 7, line 35:

?n = 94, ?thing = ind, ?level = 9400, ?size = 100, ?top = 10000, ?next = 95, ?higher = 9500

- floor\_at(94, ind, 9400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 95 = 94 + 1
- 95 \<= 1000
- ?level must be a number
- ?size must be a number
- 9500 = 9400 + 100
- ?top must be a number or a date
- 9500 \<= 10000

### floor\_at(94, ind, 9400)

Clause 7, line 35:

?n = 93, ?thing = ind, ?level = 9300, ?size = 100, ?top = 10000, ?next = 94, ?higher = 9400

- floor\_at(93, ind, 9300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 94 = 93 + 1
- 94 \<= 1000
- ?level must be a number
- ?size must be a number
- 9400 = 9300 + 100
- ?top must be a number or a date
- 9400 \<= 10000

### floor\_at(93, ind, 9300)

Clause 7, line 35:

?n = 92, ?thing = ind, ?level = 9200, ?size = 100, ?top = 10000, ?next = 93, ?higher = 9300

- floor\_at(92, ind, 9200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 93 = 92 + 1
- 93 \<= 1000
- ?level must be a number
- ?size must be a number
- 9300 = 9200 + 100
- ?top must be a number or a date
- 9300 \<= 10000

### floor\_at(92, ind, 9200)

Clause 7, line 35:

?n = 91, ?thing = ind, ?level = 9100, ?size = 100, ?top = 10000, ?next = 92, ?higher = 9200

- floor\_at(91, ind, 9100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 92 = 91 + 1
- 92 \<= 1000
- ?level must be a number
- ?size must be a number
- 9200 = 9100 + 100
- ?top must be a number or a date
- 9200 \<= 10000

### floor\_at(91, ind, 9100)

Clause 7, line 35:

?n = 90, ?thing = ind, ?level = 9000, ?size = 100, ?top = 10000, ?next = 91, ?higher = 9100

- floor\_at(90, ind, 9000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 91 = 90 + 1
- 91 \<= 1000
- ?level must be a number
- ?size must be a number
- 9100 = 9000 + 100
- ?top must be a number or a date
- 9100 \<= 10000

### floor\_at(90, ind, 9000)

Clause 7, line 35:

?n = 89, ?thing = ind, ?level = 8900, ?size = 100, ?top = 10000, ?next = 90, ?higher = 9000

- floor\_at(89, ind, 8900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 90 = 89 + 1
- 90 \<= 1000
- ?level must be a number
- ?size must be a number
- 9000 = 8900 + 100
- ?top must be a number or a date
- 9000 \<= 10000

### floor\_at(89, ind, 8900)

Clause 7, line 35:

?n = 88, ?thing = ind, ?level = 8800, ?size = 100, ?top = 10000, ?next = 89, ?higher = 8900

- floor\_at(88, ind, 8800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 89 = 88 + 1
- 89 \<= 1000
- ?level must be a number
- ?size must be a number
- 8900 = 8800 + 100
- ?top must be a number or a date
- 8900 \<= 10000

### floor\_at(88, ind, 8800)

Clause 7, line 35:

?n = 87, ?thing = ind, ?level = 8700, ?size = 100, ?top = 10000, ?next = 88, ?higher = 8800

- floor\_at(87, ind, 8700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 88 = 87 + 1
- 88 \<= 1000
- ?level must be a number
- ?size must be a number
- 8800 = 8700 + 100
- ?top must be a number or a date
- 8800 \<= 10000

### floor\_at(87, ind, 8700)

Clause 7, line 35:

?n = 86, ?thing = ind, ?level = 8600, ?size = 100, ?top = 10000, ?next = 87, ?higher = 8700

- floor\_at(86, ind, 8600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 87 = 86 + 1
- 87 \<= 1000
- ?level must be a number
- ?size must be a number
- 8700 = 8600 + 100
- ?top must be a number or a date
- 8700 \<= 10000

### floor\_at(86, ind, 8600)

Clause 7, line 35:

?n = 85, ?thing = ind, ?level = 8500, ?size = 100, ?top = 10000, ?next = 86, ?higher = 8600

- floor\_at(85, ind, 8500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 86 = 85 + 1
- 86 \<= 1000
- ?level must be a number
- ?size must be a number
- 8600 = 8500 + 100
- ?top must be a number or a date
- 8600 \<= 10000

### floor\_at(85, ind, 8500)

Clause 7, line 35:

?n = 84, ?thing = ind, ?level = 8400, ?size = 100, ?top = 10000, ?next = 85, ?higher = 8500

- floor\_at(84, ind, 8400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 85 = 84 + 1
- 85 \<= 1000
- ?level must be a number
- ?size must be a number
- 8500 = 8400 + 100
- ?top must be a number or a date
- 8500 \<= 10000

### floor\_at(84, ind, 8400)

Clause 7, line 35:

?n = 83, ?thing = ind, ?level = 8300, ?size = 100, ?top = 10000, ?next = 84, ?higher = 8400

- floor\_at(83, ind, 8300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 84 = 83 + 1
- 84 \<= 1000
- ?level must be a number
- ?size must be a number
- 8400 = 8300 + 100
- ?top must be a number or a date
- 8400 \<= 10000

### floor\_at(83, ind, 8300)

Clause 7, line 35:

?n = 82, ?thing = ind, ?level = 8200, ?size = 100, ?top = 10000, ?next = 83, ?higher = 8300

- floor\_at(82, ind, 8200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 83 = 82 + 1
- 83 \<= 1000
- ?level must be a number
- ?size must be a number
- 8300 = 8200 + 100
- ?top must be a number or a date
- 8300 \<= 10000

### floor\_at(82, ind, 8200)

Clause 7, line 35:

?n = 81, ?thing = ind, ?level = 8100, ?size = 100, ?top = 10000, ?next = 82, ?higher = 8200

- floor\_at(81, ind, 8100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 82 = 81 + 1
- 82 \<= 1000
- ?level must be a number
- ?size must be a number
- 8200 = 8100 + 100
- ?top must be a number or a date
- 8200 \<= 10000

### floor\_at(81, ind, 8100)

Clause 7, line 35:

?n = 80, ?thing = ind, ?level = 8000, ?size = 100, ?top = 10000, ?next = 81, ?higher = 8100

- floor\_at(80, ind, 8000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 81 = 80 + 1
- 81 \<= 1000
- ?level must be a number
- ?size must be a number
- 8100 = 8000 + 100
- ?top must be a number or a date
- 8100 \<= 10000

### floor\_at(80, ind, 8000)

Clause 7, line 35:

?n = 79, ?thing = ind, ?level = 7900, ?size = 100, ?top = 10000, ?next = 80, ?higher = 8000

- floor\_at(79, ind, 7900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 80 = 79 + 1
- 80 \<= 1000
- ?level must be a number
- ?size must be a number
- 8000 = 7900 + 100
- ?top must be a number or a date
- 8000 \<= 10000

### floor\_at(79, ind, 7900)

Clause 7, line 35:

?n = 78, ?thing = ind, ?level = 7800, ?size = 100, ?top = 10000, ?next = 79, ?higher = 7900

- floor\_at(78, ind, 7800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 79 = 78 + 1
- 79 \<= 1000
- ?level must be a number
- ?size must be a number
- 7900 = 7800 + 100
- ?top must be a number or a date
- 7900 \<= 10000

### floor\_at(78, ind, 7800)

Clause 7, line 35:

?n = 77, ?thing = ind, ?level = 7700, ?size = 100, ?top = 10000, ?next = 78, ?higher = 7800

- floor\_at(77, ind, 7700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 78 = 77 + 1
- 78 \<= 1000
- ?level must be a number
- ?size must be a number
- 7800 = 7700 + 100
- ?top must be a number or a date
- 7800 \<= 10000

### floor\_at(77, ind, 7700)

Clause 7, line 35:

?n = 76, ?thing = ind, ?level = 7600, ?size = 100, ?top = 10000, ?next = 77, ?higher = 7700

- floor\_at(76, ind, 7600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 77 = 76 + 1
- 77 \<= 1000
- ?level must be a number
- ?size must be a number
- 7700 = 7600 + 100
- ?top must be a number or a date
- 7700 \<= 10000

### floor\_at(76, ind, 7600)

Clause 7, line 35:

?n = 75, ?thing = ind, ?level = 7500, ?size = 100, ?top = 10000, ?next = 76, ?higher = 7600

- floor\_at(75, ind, 7500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 76 = 75 + 1
- 76 \<= 1000
- ?level must be a number
- ?size must be a number
- 7600 = 7500 + 100
- ?top must be a number or a date
- 7600 \<= 10000

### floor\_at(75, ind, 7500)

Clause 7, line 35:

?n = 74, ?thing = ind, ?level = 7400, ?size = 100, ?top = 10000, ?next = 75, ?higher = 7500

- floor\_at(74, ind, 7400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 75 = 74 + 1
- 75 \<= 1000
- ?level must be a number
- ?size must be a number
- 7500 = 7400 + 100
- ?top must be a number or a date
- 7500 \<= 10000

### floor\_at(74, ind, 7400)

Clause 7, line 35:

?n = 73, ?thing = ind, ?level = 7300, ?size = 100, ?top = 10000, ?next = 74, ?higher = 7400

- floor\_at(73, ind, 7300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 74 = 73 + 1
- 74 \<= 1000
- ?level must be a number
- ?size must be a number
- 7400 = 7300 + 100
- ?top must be a number or a date
- 7400 \<= 10000

### floor\_at(73, ind, 7300)

Clause 7, line 35:

?n = 72, ?thing = ind, ?level = 7200, ?size = 100, ?top = 10000, ?next = 73, ?higher = 7300

- floor\_at(72, ind, 7200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 73 = 72 + 1
- 73 \<= 1000
- ?level must be a number
- ?size must be a number
- 7300 = 7200 + 100
- ?top must be a number or a date
- 7300 \<= 10000

### floor\_at(72, ind, 7200)

Clause 7, line 35:

?n = 71, ?thing = ind, ?level = 7100, ?size = 100, ?top = 10000, ?next = 72, ?higher = 7200

- floor\_at(71, ind, 7100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 72 = 71 + 1
- 72 \<= 1000
- ?level must be a number
- ?size must be a number
- 7200 = 7100 + 100
- ?top must be a number or a date
- 7200 \<= 10000

### floor\_at(71, ind, 7100)

Clause 7, line 35:

?n = 70, ?thing = ind, ?level = 7000, ?size = 100, ?top = 10000, ?next = 71, ?higher = 7100

- floor\_at(70, ind, 7000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 71 = 70 + 1
- 71 \<= 1000
- ?level must be a number
- ?size must be a number
- 7100 = 7000 + 100
- ?top must be a number or a date
- 7100 \<= 10000

### floor\_at(70, ind, 7000)

Clause 7, line 35:

?n = 69, ?thing = ind, ?level = 6900, ?size = 100, ?top = 10000, ?next = 70, ?higher = 7000

- floor\_at(69, ind, 6900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 70 = 69 + 1
- 70 \<= 1000
- ?level must be a number
- ?size must be a number
- 7000 = 6900 + 100
- ?top must be a number or a date
- 7000 \<= 10000

### floor\_at(69, ind, 6900)

Clause 7, line 35:

?n = 68, ?thing = ind, ?level = 6800, ?size = 100, ?top = 10000, ?next = 69, ?higher = 6900

- floor\_at(68, ind, 6800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 69 = 68 + 1
- 69 \<= 1000
- ?level must be a number
- ?size must be a number
- 6900 = 6800 + 100
- ?top must be a number or a date
- 6900 \<= 10000

### floor\_at(68, ind, 6800)

Clause 7, line 35:

?n = 67, ?thing = ind, ?level = 6700, ?size = 100, ?top = 10000, ?next = 68, ?higher = 6800

- floor\_at(67, ind, 6700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 68 = 67 + 1
- 68 \<= 1000
- ?level must be a number
- ?size must be a number
- 6800 = 6700 + 100
- ?top must be a number or a date
- 6800 \<= 10000

### floor\_at(67, ind, 6700)

Clause 7, line 35:

?n = 66, ?thing = ind, ?level = 6600, ?size = 100, ?top = 10000, ?next = 67, ?higher = 6700

- floor\_at(66, ind, 6600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 67 = 66 + 1
- 67 \<= 1000
- ?level must be a number
- ?size must be a number
- 6700 = 6600 + 100
- ?top must be a number or a date
- 6700 \<= 10000

### floor\_at(66, ind, 6600)

Clause 7, line 35:

?n = 65, ?thing = ind, ?level = 6500, ?size = 100, ?top = 10000, ?next = 66, ?higher = 6600

- floor\_at(65, ind, 6500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 66 = 65 + 1
- 66 \<= 1000
- ?level must be a number
- ?size must be a number
- 6600 = 6500 + 100
- ?top must be a number or a date
- 6600 \<= 10000

### floor\_at(65, ind, 6500)

Clause 7, line 35:

?n = 64, ?thing = ind, ?level = 6400, ?size = 100, ?top = 10000, ?next = 65, ?higher = 6500

- floor\_at(64, ind, 6400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 65 = 64 + 1
- 65 \<= 1000
- ?level must be a number
- ?size must be a number
- 6500 = 6400 + 100
- ?top must be a number or a date
- 6500 \<= 10000

### floor\_at(64, ind, 6400)

Clause 7, line 35:

?n = 63, ?thing = ind, ?level = 6300, ?size = 100, ?top = 10000, ?next = 64, ?higher = 6400

- floor\_at(63, ind, 6300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 64 = 63 + 1
- 64 \<= 1000
- ?level must be a number
- ?size must be a number
- 6400 = 6300 + 100
- ?top must be a number or a date
- 6400 \<= 10000

### floor\_at(63, ind, 6300)

Clause 7, line 35:

?n = 62, ?thing = ind, ?level = 6200, ?size = 100, ?top = 10000, ?next = 63, ?higher = 6300

- floor\_at(62, ind, 6200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 63 = 62 + 1
- 63 \<= 1000
- ?level must be a number
- ?size must be a number
- 6300 = 6200 + 100
- ?top must be a number or a date
- 6300 \<= 10000

### floor\_at(62, ind, 6200)

Clause 7, line 35:

?n = 61, ?thing = ind, ?level = 6100, ?size = 100, ?top = 10000, ?next = 62, ?higher = 6200

- floor\_at(61, ind, 6100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 62 = 61 + 1
- 62 \<= 1000
- ?level must be a number
- ?size must be a number
- 6200 = 6100 + 100
- ?top must be a number or a date
- 6200 \<= 10000

### floor\_at(61, ind, 6100)

Clause 7, line 35:

?n = 60, ?thing = ind, ?level = 6000, ?size = 100, ?top = 10000, ?next = 61, ?higher = 6100

- floor\_at(60, ind, 6000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 61 = 60 + 1
- 61 \<= 1000
- ?level must be a number
- ?size must be a number
- 6100 = 6000 + 100
- ?top must be a number or a date
- 6100 \<= 10000

### floor\_at(60, ind, 6000)

Clause 7, line 35:

?n = 59, ?thing = ind, ?level = 5900, ?size = 100, ?top = 10000, ?next = 60, ?higher = 6000

- floor\_at(59, ind, 5900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 60 = 59 + 1
- 60 \<= 1000
- ?level must be a number
- ?size must be a number
- 6000 = 5900 + 100
- ?top must be a number or a date
- 6000 \<= 10000

### floor\_at(59, ind, 5900)

Clause 7, line 35:

?n = 58, ?thing = ind, ?level = 5800, ?size = 100, ?top = 10000, ?next = 59, ?higher = 5900

- floor\_at(58, ind, 5800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 59 = 58 + 1
- 59 \<= 1000
- ?level must be a number
- ?size must be a number
- 5900 = 5800 + 100
- ?top must be a number or a date
- 5900 \<= 10000

### floor\_at(58, ind, 5800)

Clause 7, line 35:

?n = 57, ?thing = ind, ?level = 5700, ?size = 100, ?top = 10000, ?next = 58, ?higher = 5800

- floor\_at(57, ind, 5700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 58 = 57 + 1
- 58 \<= 1000
- ?level must be a number
- ?size must be a number
- 5800 = 5700 + 100
- ?top must be a number or a date
- 5800 \<= 10000

### floor\_at(57, ind, 5700)

Clause 7, line 35:

?n = 56, ?thing = ind, ?level = 5600, ?size = 100, ?top = 10000, ?next = 57, ?higher = 5700

- floor\_at(56, ind, 5600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 57 = 56 + 1
- 57 \<= 1000
- ?level must be a number
- ?size must be a number
- 5700 = 5600 + 100
- ?top must be a number or a date
- 5700 \<= 10000

### floor\_at(56, ind, 5600)

Clause 7, line 35:

?n = 55, ?thing = ind, ?level = 5500, ?size = 100, ?top = 10000, ?next = 56, ?higher = 5600

- floor\_at(55, ind, 5500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 56 = 55 + 1
- 56 \<= 1000
- ?level must be a number
- ?size must be a number
- 5600 = 5500 + 100
- ?top must be a number or a date
- 5600 \<= 10000

### floor\_at(55, ind, 5500)

Clause 7, line 35:

?n = 54, ?thing = ind, ?level = 5400, ?size = 100, ?top = 10000, ?next = 55, ?higher = 5500

- floor\_at(54, ind, 5400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 55 = 54 + 1
- 55 \<= 1000
- ?level must be a number
- ?size must be a number
- 5500 = 5400 + 100
- ?top must be a number or a date
- 5500 \<= 10000

### floor\_at(54, ind, 5400)

Clause 7, line 35:

?n = 53, ?thing = ind, ?level = 5300, ?size = 100, ?top = 10000, ?next = 54, ?higher = 5400

- floor\_at(53, ind, 5300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 54 = 53 + 1
- 54 \<= 1000
- ?level must be a number
- ?size must be a number
- 5400 = 5300 + 100
- ?top must be a number or a date
- 5400 \<= 10000

### floor\_at(53, ind, 5300)

Clause 7, line 35:

?n = 52, ?thing = ind, ?level = 5200, ?size = 100, ?top = 10000, ?next = 53, ?higher = 5300

- floor\_at(52, ind, 5200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 53 = 52 + 1
- 53 \<= 1000
- ?level must be a number
- ?size must be a number
- 5300 = 5200 + 100
- ?top must be a number or a date
- 5300 \<= 10000

### floor\_at(52, ind, 5200)

Clause 7, line 35:

?n = 51, ?thing = ind, ?level = 5100, ?size = 100, ?top = 10000, ?next = 52, ?higher = 5200

- floor\_at(51, ind, 5100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 52 = 51 + 1
- 52 \<= 1000
- ?level must be a number
- ?size must be a number
- 5200 = 5100 + 100
- ?top must be a number or a date
- 5200 \<= 10000

### floor\_at(51, ind, 5100)

Clause 7, line 35:

?n = 50, ?thing = ind, ?level = 5000, ?size = 100, ?top = 10000, ?next = 51, ?higher = 5100

- floor\_at(50, ind, 5000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 51 = 50 + 1
- 51 \<= 1000
- ?level must be a number
- ?size must be a number
- 5100 = 5000 + 100
- ?top must be a number or a date
- 5100 \<= 10000

### floor\_at(50, ind, 5000)

Clause 7, line 35:

?n = 49, ?thing = ind, ?level = 4900, ?size = 100, ?top = 10000, ?next = 50, ?higher = 5000

- floor\_at(49, ind, 4900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 50 = 49 + 1
- 50 \<= 1000
- ?level must be a number
- ?size must be a number
- 5000 = 4900 + 100
- ?top must be a number or a date
- 5000 \<= 10000

### floor\_at(49, ind, 4900)

Clause 7, line 35:

?n = 48, ?thing = ind, ?level = 4800, ?size = 100, ?top = 10000, ?next = 49, ?higher = 4900

- floor\_at(48, ind, 4800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 49 = 48 + 1
- 49 \<= 1000
- ?level must be a number
- ?size must be a number
- 4900 = 4800 + 100
- ?top must be a number or a date
- 4900 \<= 10000

### floor\_at(48, ind, 4800)

Clause 7, line 35:

?n = 47, ?thing = ind, ?level = 4700, ?size = 100, ?top = 10000, ?next = 48, ?higher = 4800

- floor\_at(47, ind, 4700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 48 = 47 + 1
- 48 \<= 1000
- ?level must be a number
- ?size must be a number
- 4800 = 4700 + 100
- ?top must be a number or a date
- 4800 \<= 10000

### floor\_at(47, ind, 4700)

Clause 7, line 35:

?n = 46, ?thing = ind, ?level = 4600, ?size = 100, ?top = 10000, ?next = 47, ?higher = 4700

- floor\_at(46, ind, 4600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 47 = 46 + 1
- 47 \<= 1000
- ?level must be a number
- ?size must be a number
- 4700 = 4600 + 100
- ?top must be a number or a date
- 4700 \<= 10000

### floor\_at(46, ind, 4600)

Clause 7, line 35:

?n = 45, ?thing = ind, ?level = 4500, ?size = 100, ?top = 10000, ?next = 46, ?higher = 4600

- floor\_at(45, ind, 4500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 46 = 45 + 1
- 46 \<= 1000
- ?level must be a number
- ?size must be a number
- 4600 = 4500 + 100
- ?top must be a number or a date
- 4600 \<= 10000

### floor\_at(45, ind, 4500)

Clause 7, line 35:

?n = 44, ?thing = ind, ?level = 4400, ?size = 100, ?top = 10000, ?next = 45, ?higher = 4500

- floor\_at(44, ind, 4400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 45 = 44 + 1
- 45 \<= 1000
- ?level must be a number
- ?size must be a number
- 4500 = 4400 + 100
- ?top must be a number or a date
- 4500 \<= 10000

### floor\_at(44, ind, 4400)

Clause 7, line 35:

?n = 43, ?thing = ind, ?level = 4300, ?size = 100, ?top = 10000, ?next = 44, ?higher = 4400

- floor\_at(43, ind, 4300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 44 = 43 + 1
- 44 \<= 1000
- ?level must be a number
- ?size must be a number
- 4400 = 4300 + 100
- ?top must be a number or a date
- 4400 \<= 10000

### floor\_at(43, ind, 4300)

Clause 7, line 35:

?n = 42, ?thing = ind, ?level = 4200, ?size = 100, ?top = 10000, ?next = 43, ?higher = 4300

- floor\_at(42, ind, 4200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 43 = 42 + 1
- 43 \<= 1000
- ?level must be a number
- ?size must be a number
- 4300 = 4200 + 100
- ?top must be a number or a date
- 4300 \<= 10000

### floor\_at(42, ind, 4200)

Clause 7, line 35:

?n = 41, ?thing = ind, ?level = 4100, ?size = 100, ?top = 10000, ?next = 42, ?higher = 4200

- floor\_at(41, ind, 4100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 42 = 41 + 1
- 42 \<= 1000
- ?level must be a number
- ?size must be a number
- 4200 = 4100 + 100
- ?top must be a number or a date
- 4200 \<= 10000

### floor\_at(41, ind, 4100)

Clause 7, line 35:

?n = 40, ?thing = ind, ?level = 4000, ?size = 100, ?top = 10000, ?next = 41, ?higher = 4100

- floor\_at(40, ind, 4000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 41 = 40 + 1
- 41 \<= 1000
- ?level must be a number
- ?size must be a number
- 4100 = 4000 + 100
- ?top must be a number or a date
- 4100 \<= 10000

### floor\_at(40, ind, 4000)

Clause 7, line 35:

?n = 39, ?thing = ind, ?level = 3900, ?size = 100, ?top = 10000, ?next = 40, ?higher = 4000

- floor\_at(39, ind, 3900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 40 = 39 + 1
- 40 \<= 1000
- ?level must be a number
- ?size must be a number
- 4000 = 3900 + 100
- ?top must be a number or a date
- 4000 \<= 10000

### floor\_at(39, ind, 3900)

Clause 7, line 35:

?n = 38, ?thing = ind, ?level = 3800, ?size = 100, ?top = 10000, ?next = 39, ?higher = 3900

- floor\_at(38, ind, 3800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 39 = 38 + 1
- 39 \<= 1000
- ?level must be a number
- ?size must be a number
- 3900 = 3800 + 100
- ?top must be a number or a date
- 3900 \<= 10000

### floor\_at(38, ind, 3800)

Clause 7, line 35:

?n = 37, ?thing = ind, ?level = 3700, ?size = 100, ?top = 10000, ?next = 38, ?higher = 3800

- floor\_at(37, ind, 3700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 38 = 37 + 1
- 38 \<= 1000
- ?level must be a number
- ?size must be a number
- 3800 = 3700 + 100
- ?top must be a number or a date
- 3800 \<= 10000

### floor\_at(37, ind, 3700)

Clause 7, line 35:

?n = 36, ?thing = ind, ?level = 3600, ?size = 100, ?top = 10000, ?next = 37, ?higher = 3700

- floor\_at(36, ind, 3600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 37 = 36 + 1
- 37 \<= 1000
- ?level must be a number
- ?size must be a number
- 3700 = 3600 + 100
- ?top must be a number or a date
- 3700 \<= 10000

### floor\_at(36, ind, 3600)

Clause 7, line 35:

?n = 35, ?thing = ind, ?level = 3500, ?size = 100, ?top = 10000, ?next = 36, ?higher = 3600

- floor\_at(35, ind, 3500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 36 = 35 + 1
- 36 \<= 1000
- ?level must be a number
- ?size must be a number
- 3600 = 3500 + 100
- ?top must be a number or a date
- 3600 \<= 10000

### floor\_at(35, ind, 3500)

Clause 7, line 35:

?n = 34, ?thing = ind, ?level = 3400, ?size = 100, ?top = 10000, ?next = 35, ?higher = 3500

- floor\_at(34, ind, 3400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 35 = 34 + 1
- 35 \<= 1000
- ?level must be a number
- ?size must be a number
- 3500 = 3400 + 100
- ?top must be a number or a date
- 3500 \<= 10000

### floor\_at(34, ind, 3400)

Clause 7, line 35:

?n = 33, ?thing = ind, ?level = 3300, ?size = 100, ?top = 10000, ?next = 34, ?higher = 3400

- floor\_at(33, ind, 3300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 34 = 33 + 1
- 34 \<= 1000
- ?level must be a number
- ?size must be a number
- 3400 = 3300 + 100
- ?top must be a number or a date
- 3400 \<= 10000

### floor\_at(33, ind, 3300)

Clause 7, line 35:

?n = 32, ?thing = ind, ?level = 3200, ?size = 100, ?top = 10000, ?next = 33, ?higher = 3300

- floor\_at(32, ind, 3200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 33 = 32 + 1
- 33 \<= 1000
- ?level must be a number
- ?size must be a number
- 3300 = 3200 + 100
- ?top must be a number or a date
- 3300 \<= 10000

### floor\_at(32, ind, 3200)

Clause 7, line 35:

?n = 31, ?thing = ind, ?level = 3100, ?size = 100, ?top = 10000, ?next = 32, ?higher = 3200

- floor\_at(31, ind, 3100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 32 = 31 + 1
- 32 \<= 1000
- ?level must be a number
- ?size must be a number
- 3200 = 3100 + 100
- ?top must be a number or a date
- 3200 \<= 10000

### floor\_at(31, ind, 3100)

Clause 7, line 35:

?n = 30, ?thing = ind, ?level = 3000, ?size = 100, ?top = 10000, ?next = 31, ?higher = 3100

- floor\_at(30, ind, 3000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 31 = 30 + 1
- 31 \<= 1000
- ?level must be a number
- ?size must be a number
- 3100 = 3000 + 100
- ?top must be a number or a date
- 3100 \<= 10000

### floor\_at(30, ind, 3000)

Clause 7, line 35:

?n = 29, ?thing = ind, ?level = 2900, ?size = 100, ?top = 10000, ?next = 30, ?higher = 3000

- floor\_at(29, ind, 2900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 30 = 29 + 1
- 30 \<= 1000
- ?level must be a number
- ?size must be a number
- 3000 = 2900 + 100
- ?top must be a number or a date
- 3000 \<= 10000

### floor\_at(29, ind, 2900)

Clause 7, line 35:

?n = 28, ?thing = ind, ?level = 2800, ?size = 100, ?top = 10000, ?next = 29, ?higher = 2900

- floor\_at(28, ind, 2800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 29 = 28 + 1
- 29 \<= 1000
- ?level must be a number
- ?size must be a number
- 2900 = 2800 + 100
- ?top must be a number or a date
- 2900 \<= 10000

### floor\_at(28, ind, 2800)

Clause 7, line 35:

?n = 27, ?thing = ind, ?level = 2700, ?size = 100, ?top = 10000, ?next = 28, ?higher = 2800

- floor\_at(27, ind, 2700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 28 = 27 + 1
- 28 \<= 1000
- ?level must be a number
- ?size must be a number
- 2800 = 2700 + 100
- ?top must be a number or a date
- 2800 \<= 10000

### floor\_at(27, ind, 2700)

Clause 7, line 35:

?n = 26, ?thing = ind, ?level = 2600, ?size = 100, ?top = 10000, ?next = 27, ?higher = 2700

- floor\_at(26, ind, 2600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 27 = 26 + 1
- 27 \<= 1000
- ?level must be a number
- ?size must be a number
- 2700 = 2600 + 100
- ?top must be a number or a date
- 2700 \<= 10000

### floor\_at(26, ind, 2600)

Clause 7, line 35:

?n = 25, ?thing = ind, ?level = 2500, ?size = 100, ?top = 10000, ?next = 26, ?higher = 2600

- floor\_at(25, ind, 2500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 26 = 25 + 1
- 26 \<= 1000
- ?level must be a number
- ?size must be a number
- 2600 = 2500 + 100
- ?top must be a number or a date
- 2600 \<= 10000

### floor\_at(25, ind, 2500)

Clause 7, line 35:

?n = 24, ?thing = ind, ?level = 2400, ?size = 100, ?top = 10000, ?next = 25, ?higher = 2500

- floor\_at(24, ind, 2400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 25 = 24 + 1
- 25 \<= 1000
- ?level must be a number
- ?size must be a number
- 2500 = 2400 + 100
- ?top must be a number or a date
- 2500 \<= 10000

### floor\_at(24, ind, 2400)

Clause 7, line 35:

?n = 23, ?thing = ind, ?level = 2300, ?size = 100, ?top = 10000, ?next = 24, ?higher = 2400

- floor\_at(23, ind, 2300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 24 = 23 + 1
- 24 \<= 1000
- ?level must be a number
- ?size must be a number
- 2400 = 2300 + 100
- ?top must be a number or a date
- 2400 \<= 10000

### floor\_at(23, ind, 2300)

Clause 7, line 35:

?n = 22, ?thing = ind, ?level = 2200, ?size = 100, ?top = 10000, ?next = 23, ?higher = 2300

- floor\_at(22, ind, 2200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 23 = 22 + 1
- 23 \<= 1000
- ?level must be a number
- ?size must be a number
- 2300 = 2200 + 100
- ?top must be a number or a date
- 2300 \<= 10000

### floor\_at(22, ind, 2200)

Clause 7, line 35:

?n = 21, ?thing = ind, ?level = 2100, ?size = 100, ?top = 10000, ?next = 22, ?higher = 2200

- floor\_at(21, ind, 2100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 22 = 21 + 1
- 22 \<= 1000
- ?level must be a number
- ?size must be a number
- 2200 = 2100 + 100
- ?top must be a number or a date
- 2200 \<= 10000

### floor\_at(21, ind, 2100)

Clause 7, line 35:

?n = 20, ?thing = ind, ?level = 2000, ?size = 100, ?top = 10000, ?next = 21, ?higher = 2100

- floor\_at(20, ind, 2000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 21 = 20 + 1
- 21 \<= 1000
- ?level must be a number
- ?size must be a number
- 2100 = 2000 + 100
- ?top must be a number or a date
- 2100 \<= 10000

### floor\_at(20, ind, 2000)

Clause 7, line 35:

?n = 19, ?thing = ind, ?level = 1900, ?size = 100, ?top = 10000, ?next = 20, ?higher = 2000

- floor\_at(19, ind, 1900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 20 = 19 + 1
- 20 \<= 1000
- ?level must be a number
- ?size must be a number
- 2000 = 1900 + 100
- ?top must be a number or a date
- 2000 \<= 10000

### floor\_at(19, ind, 1900)

Clause 7, line 35:

?n = 18, ?thing = ind, ?level = 1800, ?size = 100, ?top = 10000, ?next = 19, ?higher = 1900

- floor\_at(18, ind, 1800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 19 = 18 + 1
- 19 \<= 1000
- ?level must be a number
- ?size must be a number
- 1900 = 1800 + 100
- ?top must be a number or a date
- 1900 \<= 10000

### floor\_at(18, ind, 1800)

Clause 7, line 35:

?n = 17, ?thing = ind, ?level = 1700, ?size = 100, ?top = 10000, ?next = 18, ?higher = 1800

- floor\_at(17, ind, 1700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 18 = 17 + 1
- 18 \<= 1000
- ?level must be a number
- ?size must be a number
- 1800 = 1700 + 100
- ?top must be a number or a date
- 1800 \<= 10000

### floor\_at(17, ind, 1700)

Clause 7, line 35:

?n = 16, ?thing = ind, ?level = 1600, ?size = 100, ?top = 10000, ?next = 17, ?higher = 1700

- floor\_at(16, ind, 1600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 17 = 16 + 1
- 17 \<= 1000
- ?level must be a number
- ?size must be a number
- 1700 = 1600 + 100
- ?top must be a number or a date
- 1700 \<= 10000

### floor\_at(16, ind, 1600)

Clause 7, line 35:

?n = 15, ?thing = ind, ?level = 1500, ?size = 100, ?top = 10000, ?next = 16, ?higher = 1600

- floor\_at(15, ind, 1500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 1000
- ?level must be a number
- ?size must be a number
- 1600 = 1500 + 100
- ?top must be a number or a date
- 1600 \<= 10000

### floor\_at(15, ind, 1500)

Clause 7, line 35:

?n = 14, ?thing = ind, ?level = 1400, ?size = 100, ?top = 10000, ?next = 15, ?higher = 1500

- floor\_at(14, ind, 1400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 1000
- ?level must be a number
- ?size must be a number
- 1500 = 1400 + 100
- ?top must be a number or a date
- 1500 \<= 10000

### floor\_at(14, ind, 1400)

Clause 7, line 35:

?n = 13, ?thing = ind, ?level = 1300, ?size = 100, ?top = 10000, ?next = 14, ?higher = 1400

- floor\_at(13, ind, 1300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 1000
- ?level must be a number
- ?size must be a number
- 1400 = 1300 + 100
- ?top must be a number or a date
- 1400 \<= 10000

### floor\_at(13, ind, 1300)

Clause 7, line 35:

?n = 12, ?thing = ind, ?level = 1200, ?size = 100, ?top = 10000, ?next = 13, ?higher = 1300

- floor\_at(12, ind, 1200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 1000
- ?level must be a number
- ?size must be a number
- 1300 = 1200 + 100
- ?top must be a number or a date
- 1300 \<= 10000

### floor\_at(12, ind, 1200)

Clause 7, line 35:

?n = 11, ?thing = ind, ?level = 1100, ?size = 100, ?top = 10000, ?next = 12, ?higher = 1200

- floor\_at(11, ind, 1100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 1000
- ?level must be a number
- ?size must be a number
- 1200 = 1100 + 100
- ?top must be a number or a date
- 1200 \<= 10000

### floor\_at(11, ind, 1100)

Clause 7, line 35:

?n = 10, ?thing = ind, ?level = 1000, ?size = 100, ?top = 10000, ?next = 11, ?higher = 1100

- floor\_at(10, ind, 1000)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 1000
- ?level must be a number
- ?size must be a number
- 1100 = 1000 + 100
- ?top must be a number or a date
- 1100 \<= 10000

### floor\_at(10, ind, 1000)

Clause 7, line 35:

?n = 9, ?thing = ind, ?level = 900, ?size = 100, ?top = 10000, ?next = 10, ?higher = 1000

- floor\_at(9, ind, 900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 1000
- ?level must be a number
- ?size must be a number
- 1000 = 900 + 100
- ?top must be a number or a date
- 1000 \<= 10000

### floor\_at(9, ind, 900)

Clause 7, line 35:

?n = 8, ?thing = ind, ?level = 800, ?size = 100, ?top = 10000, ?next = 9, ?higher = 900

- floor\_at(8, ind, 800)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 1000
- ?level must be a number
- ?size must be a number
- 900 = 800 + 100
- ?top must be a number or a date
- 900 \<= 10000

### floor\_at(8, ind, 800)

Clause 7, line 35:

?n = 7, ?thing = ind, ?level = 700, ?size = 100, ?top = 10000, ?next = 8, ?higher = 800

- floor\_at(7, ind, 700)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 1000
- ?level must be a number
- ?size must be a number
- 800 = 700 + 100
- ?top must be a number or a date
- 800 \<= 10000

### floor\_at(7, ind, 700)

Clause 7, line 35:

?n = 6, ?thing = ind, ?level = 600, ?size = 100, ?top = 10000, ?next = 7, ?higher = 700

- floor\_at(6, ind, 600)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 1000
- ?level must be a number
- ?size must be a number
- 700 = 600 + 100
- ?top must be a number or a date
- 700 \<= 10000

### floor\_at(6, ind, 600)

Clause 7, line 35:

?n = 5, ?thing = ind, ?level = 500, ?size = 100, ?top = 10000, ?next = 6, ?higher = 600

- floor\_at(5, ind, 500)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 1000
- ?level must be a number
- ?size must be a number
- 600 = 500 + 100
- ?top must be a number or a date
- 600 \<= 10000

### floor\_at(5, ind, 500)

Clause 7, line 35:

?n = 4, ?thing = ind, ?level = 400, ?size = 100, ?top = 10000, ?next = 5, ?higher = 500

- floor\_at(4, ind, 400)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 1000
- ?level must be a number
- ?size must be a number
- 500 = 400 + 100
- ?top must be a number or a date
- 500 \<= 10000

### floor\_at(4, ind, 400)

Clause 7, line 35:

?n = 3, ?thing = ind, ?level = 300, ?size = 100, ?top = 10000, ?next = 4, ?higher = 400

- floor\_at(3, ind, 300)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 1000
- ?level must be a number
- ?size must be a number
- 400 = 300 + 100
- ?top must be a number or a date
- 400 \<= 10000

### floor\_at(3, ind, 300)

Clause 7, line 35:

?n = 2, ?thing = ind, ?level = 200, ?size = 100, ?top = 10000, ?next = 3, ?higher = 300

- floor\_at(2, ind, 200)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 1000
- ?level must be a number
- ?size must be a number
- 300 = 200 + 100
- ?top must be a number or a date
- 300 \<= 10000

### floor\_at(2, ind, 200)

Clause 7, line 35:

?n = 1, ?thing = ind, ?level = 100, ?size = 100, ?top = 10000, ?next = 2, ?higher = 200

- floor\_at(1, ind, 100)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- 2 \<= 1000
- ?level must be a number
- ?size must be a number
- 200 = 100 + 100
- ?top must be a number or a date
- 200 \<= 10000

### floor\_at(1, ind, 100)

Clause 7, line 35:

?n = 0, ?thing = ind, ?level = 0, ?size = 100, ?top = 10000, ?next = 1, ?higher = 100

- floor\_at(0, ind, 0)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- 1 \<= 1000
- ?level must be a number
- ?size must be a number
- 100 = 0 + 100
- ?top must be a number or a date
- 100 \<= 10000

### floor\_at(0, ind, 0)

Clause 6, line 31:

?thing = ind

- start(ind)

### rise(100)

Clause 5, line 22:

?n = 99, ?size = 100, ?next = 100

- rise(99)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 100 = 99 + 1
- ?size must be a number or a date
- 100 \<= 100

### rise(99)

Clause 5, line 22:

?n = 98, ?size = 100, ?next = 99

- rise(98)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 99 = 98 + 1
- ?size must be a number or a date
- 99 \<= 100

### rise(98)

Clause 5, line 22:

?n = 97, ?size = 100, ?next = 98

- rise(97)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 98 = 97 + 1
- ?size must be a number or a date
- 98 \<= 100

### rise(97)

Clause 5, line 22:

?n = 96, ?size = 100, ?next = 97

- rise(96)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 97 = 96 + 1
- ?size must be a number or a date
- 97 \<= 100

### rise(96)

Clause 5, line 22:

?n = 95, ?size = 100, ?next = 96

- rise(95)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 96 = 95 + 1
- ?size must be a number or a date
- 96 \<= 100

### rise(95)

Clause 5, line 22:

?n = 94, ?size = 100, ?next = 95

- rise(94)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 95 = 94 + 1
- ?size must be a number or a date
- 95 \<= 100

### rise(94)

Clause 5, line 22:

?n = 93, ?size = 100, ?next = 94

- rise(93)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 94 = 93 + 1
- ?size must be a number or a date
- 94 \<= 100

### rise(93)

Clause 5, line 22:

?n = 92, ?size = 100, ?next = 93

- rise(92)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 93 = 92 + 1
- ?size must be a number or a date
- 93 \<= 100

### rise(92)

Clause 5, line 22:

?n = 91, ?size = 100, ?next = 92

- rise(91)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 92 = 91 + 1
- ?size must be a number or a date
- 92 \<= 100

### rise(91)

Clause 5, line 22:

?n = 90, ?size = 100, ?next = 91

- rise(90)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 91 = 90 + 1
- ?size must be a number or a date
- 91 \<= 100

### rise(90)

Clause 5, line 22:

?n = 89, ?size = 100, ?next = 90

- rise(89)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 90 = 89 + 1
- ?size must be a number or a date
- 90 \<= 100

### rise(89)

Clause 5, line 22:

?n = 88, ?size = 100, ?next = 89

- rise(88)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 89 = 88 + 1
- ?size must be a number or a date
- 89 \<= 100

### rise(88)

Clause 5, line 22:

?n = 87, ?size = 100, ?next = 88

- rise(87)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 88 = 87 + 1
- ?size must be a number or a date
- 88 \<= 100

### rise(87)

Clause 5, line 22:

?n = 86, ?size = 100, ?next = 87

- rise(86)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 87 = 86 + 1
- ?size must be a number or a date
- 87 \<= 100

### rise(86)

Clause 5, line 22:

?n = 85, ?size = 100, ?next = 86

- rise(85)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 86 = 85 + 1
- ?size must be a number or a date
- 86 \<= 100

### rise(85)

Clause 5, line 22:

?n = 84, ?size = 100, ?next = 85

- rise(84)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 85 = 84 + 1
- ?size must be a number or a date
- 85 \<= 100

### rise(84)

Clause 5, line 22:

?n = 83, ?size = 100, ?next = 84

- rise(83)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 84 = 83 + 1
- ?size must be a number or a date
- 84 \<= 100

### rise(83)

Clause 5, line 22:

?n = 82, ?size = 100, ?next = 83

- rise(82)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 83 = 82 + 1
- ?size must be a number or a date
- 83 \<= 100

### rise(82)

Clause 5, line 22:

?n = 81, ?size = 100, ?next = 82

- rise(81)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 82 = 81 + 1
- ?size must be a number or a date
- 82 \<= 100

### rise(81)

Clause 5, line 22:

?n = 80, ?size = 100, ?next = 81

- rise(80)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 81 = 80 + 1
- ?size must be a number or a date
- 81 \<= 100

### rise(80)

Clause 5, line 22:

?n = 79, ?size = 100, ?next = 80

- rise(79)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 80 = 79 + 1
- ?size must be a number or a date
- 80 \<= 100

### rise(79)

Clause 5, line 22:

?n = 78, ?size = 100, ?next = 79

- rise(78)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 79 = 78 + 1
- ?size must be a number or a date
- 79 \<= 100

### rise(78)

Clause 5, line 22:

?n = 77, ?size = 100, ?next = 78

- rise(77)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 78 = 77 + 1
- ?size must be a number or a date
- 78 \<= 100

### rise(77)

Clause 5, line 22:

?n = 76, ?size = 100, ?next = 77

- rise(76)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 77 = 76 + 1
- ?size must be a number or a date
- 77 \<= 100

### rise(76)

Clause 5, line 22:

?n = 75, ?size = 100, ?next = 76

- rise(75)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 76 = 75 + 1
- ?size must be a number or a date
- 76 \<= 100

### rise(75)

Clause 5, line 22:

?n = 74, ?size = 100, ?next = 75

- rise(74)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 75 = 74 + 1
- ?size must be a number or a date
- 75 \<= 100

### rise(74)

Clause 5, line 22:

?n = 73, ?size = 100, ?next = 74

- rise(73)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 74 = 73 + 1
- ?size must be a number or a date
- 74 \<= 100

### rise(73)

Clause 5, line 22:

?n = 72, ?size = 100, ?next = 73

- rise(72)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 73 = 72 + 1
- ?size must be a number or a date
- 73 \<= 100

### rise(72)

Clause 5, line 22:

?n = 71, ?size = 100, ?next = 72

- rise(71)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 72 = 71 + 1
- ?size must be a number or a date
- 72 \<= 100

### rise(71)

Clause 5, line 22:

?n = 70, ?size = 100, ?next = 71

- rise(70)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 71 = 70 + 1
- ?size must be a number or a date
- 71 \<= 100

### rise(70)

Clause 5, line 22:

?n = 69, ?size = 100, ?next = 70

- rise(69)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 70 = 69 + 1
- ?size must be a number or a date
- 70 \<= 100

### rise(69)

Clause 5, line 22:

?n = 68, ?size = 100, ?next = 69

- rise(68)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 69 = 68 + 1
- ?size must be a number or a date
- 69 \<= 100

### rise(68)

Clause 5, line 22:

?n = 67, ?size = 100, ?next = 68

- rise(67)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 68 = 67 + 1
- ?size must be a number or a date
- 68 \<= 100

### rise(67)

Clause 5, line 22:

?n = 66, ?size = 100, ?next = 67

- rise(66)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 67 = 66 + 1
- ?size must be a number or a date
- 67 \<= 100

### rise(66)

Clause 5, line 22:

?n = 65, ?size = 100, ?next = 66

- rise(65)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 66 = 65 + 1
- ?size must be a number or a date
- 66 \<= 100

### rise(65)

Clause 5, line 22:

?n = 64, ?size = 100, ?next = 65

- rise(64)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 65 = 64 + 1
- ?size must be a number or a date
- 65 \<= 100

### rise(64)

Clause 5, line 22:

?n = 63, ?size = 100, ?next = 64

- rise(63)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 64 = 63 + 1
- ?size must be a number or a date
- 64 \<= 100

### rise(63)

Clause 5, line 22:

?n = 62, ?size = 100, ?next = 63

- rise(62)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 63 = 62 + 1
- ?size must be a number or a date
- 63 \<= 100

### rise(62)

Clause 5, line 22:

?n = 61, ?size = 100, ?next = 62

- rise(61)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 62 = 61 + 1
- ?size must be a number or a date
- 62 \<= 100

### rise(61)

Clause 5, line 22:

?n = 60, ?size = 100, ?next = 61

- rise(60)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 61 = 60 + 1
- ?size must be a number or a date
- 61 \<= 100

### rise(60)

Clause 5, line 22:

?n = 59, ?size = 100, ?next = 60

- rise(59)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 60 = 59 + 1
- ?size must be a number or a date
- 60 \<= 100

### rise(59)

Clause 5, line 22:

?n = 58, ?size = 100, ?next = 59

- rise(58)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 59 = 58 + 1
- ?size must be a number or a date
- 59 \<= 100

### rise(58)

Clause 5, line 22:

?n = 57, ?size = 100, ?next = 58

- rise(57)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 58 = 57 + 1
- ?size must be a number or a date
- 58 \<= 100

### rise(57)

Clause 5, line 22:

?n = 56, ?size = 100, ?next = 57

- rise(56)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 57 = 56 + 1
- ?size must be a number or a date
- 57 \<= 100

### rise(56)

Clause 5, line 22:

?n = 55, ?size = 100, ?next = 56

- rise(55)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 56 = 55 + 1
- ?size must be a number or a date
- 56 \<= 100

### rise(55)

Clause 5, line 22:

?n = 54, ?size = 100, ?next = 55

- rise(54)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 55 = 54 + 1
- ?size must be a number or a date
- 55 \<= 100

### rise(54)

Clause 5, line 22:

?n = 53, ?size = 100, ?next = 54

- rise(53)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 54 = 53 + 1
- ?size must be a number or a date
- 54 \<= 100

### rise(53)

Clause 5, line 22:

?n = 52, ?size = 100, ?next = 53

- rise(52)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 53 = 52 + 1
- ?size must be a number or a date
- 53 \<= 100

### rise(52)

Clause 5, line 22:

?n = 51, ?size = 100, ?next = 52

- rise(51)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 52 = 51 + 1
- ?size must be a number or a date
- 52 \<= 100

### rise(51)

Clause 5, line 22:

?n = 50, ?size = 100, ?next = 51

- rise(50)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 51 = 50 + 1
- ?size must be a number or a date
- 51 \<= 100

### rise(50)

Clause 5, line 22:

?n = 49, ?size = 100, ?next = 50

- rise(49)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 50 = 49 + 1
- ?size must be a number or a date
- 50 \<= 100

### rise(49)

Clause 5, line 22:

?n = 48, ?size = 100, ?next = 49

- rise(48)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 49 = 48 + 1
- ?size must be a number or a date
- 49 \<= 100

### rise(48)

Clause 5, line 22:

?n = 47, ?size = 100, ?next = 48

- rise(47)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 48 = 47 + 1
- ?size must be a number or a date
- 48 \<= 100

### rise(47)

Clause 5, line 22:

?n = 46, ?size = 100, ?next = 47

- rise(46)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 47 = 46 + 1
- ?size must be a number or a date
- 47 \<= 100

### rise(46)

Clause 5, line 22:

?n = 45, ?size = 100, ?next = 46

- rise(45)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 46 = 45 + 1
- ?size must be a number or a date
- 46 \<= 100

### rise(45)

Clause 5, line 22:

?n = 44, ?size = 100, ?next = 45

- rise(44)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 45 = 44 + 1
- ?size must be a number or a date
- 45 \<= 100

### rise(44)

Clause 5, line 22:

?n = 43, ?size = 100, ?next = 44

- rise(43)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 44 = 43 + 1
- ?size must be a number or a date
- 44 \<= 100

### rise(43)

Clause 5, line 22:

?n = 42, ?size = 100, ?next = 43

- rise(42)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 43 = 42 + 1
- ?size must be a number or a date
- 43 \<= 100

### rise(42)

Clause 5, line 22:

?n = 41, ?size = 100, ?next = 42

- rise(41)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 42 = 41 + 1
- ?size must be a number or a date
- 42 \<= 100

### rise(41)

Clause 5, line 22:

?n = 40, ?size = 100, ?next = 41

- rise(40)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 41 = 40 + 1
- ?size must be a number or a date
- 41 \<= 100

### rise(40)

Clause 5, line 22:

?n = 39, ?size = 100, ?next = 40

- rise(39)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 40 = 39 + 1
- ?size must be a number or a date
- 40 \<= 100

### rise(39)

Clause 5, line 22:

?n = 38, ?size = 100, ?next = 39

- rise(38)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 39 = 38 + 1
- ?size must be a number or a date
- 39 \<= 100

### rise(38)

Clause 5, line 22:

?n = 37, ?size = 100, ?next = 38

- rise(37)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 38 = 37 + 1
- ?size must be a number or a date
- 38 \<= 100

### rise(37)

Clause 5, line 22:

?n = 36, ?size = 100, ?next = 37

- rise(36)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 37 = 36 + 1
- ?size must be a number or a date
- 37 \<= 100

### rise(36)

Clause 5, line 22:

?n = 35, ?size = 100, ?next = 36

- rise(35)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 36 = 35 + 1
- ?size must be a number or a date
- 36 \<= 100

### rise(35)

Clause 5, line 22:

?n = 34, ?size = 100, ?next = 35

- rise(34)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 35 = 34 + 1
- ?size must be a number or a date
- 35 \<= 100

### rise(34)

Clause 5, line 22:

?n = 33, ?size = 100, ?next = 34

- rise(33)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 34 = 33 + 1
- ?size must be a number or a date
- 34 \<= 100

### rise(33)

Clause 5, line 22:

?n = 32, ?size = 100, ?next = 33

- rise(32)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 33 = 32 + 1
- ?size must be a number or a date
- 33 \<= 100

### rise(32)

Clause 5, line 22:

?n = 31, ?size = 100, ?next = 32

- rise(31)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 32 = 31 + 1
- ?size must be a number or a date
- 32 \<= 100

### rise(31)

Clause 5, line 22:

?n = 30, ?size = 100, ?next = 31

- rise(30)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 31 = 30 + 1
- ?size must be a number or a date
- 31 \<= 100

### rise(30)

Clause 5, line 22:

?n = 29, ?size = 100, ?next = 30

- rise(29)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 30 = 29 + 1
- ?size must be a number or a date
- 30 \<= 100

### rise(29)

Clause 5, line 22:

?n = 28, ?size = 100, ?next = 29

- rise(28)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 29 = 28 + 1
- ?size must be a number or a date
- 29 \<= 100

### rise(28)

Clause 5, line 22:

?n = 27, ?size = 100, ?next = 28

- rise(27)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 28 = 27 + 1
- ?size must be a number or a date
- 28 \<= 100

### rise(27)

Clause 5, line 22:

?n = 26, ?size = 100, ?next = 27

- rise(26)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 27 = 26 + 1
- ?size must be a number or a date
- 27 \<= 100

### rise(26)

Clause 5, line 22:

?n = 25, ?size = 100, ?next = 26

- rise(25)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 26 = 25 + 1
- ?size must be a number or a date
- 26 \<= 100

### rise(25)

Clause 5, line 22:

?n = 24, ?size = 100, ?next = 25

- rise(24)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 25 = 24 + 1
- ?size must be a number or a date
- 25 \<= 100

### rise(24)

Clause 5, line 22:

?n = 23, ?size = 100, ?next = 24

- rise(23)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 24 = 23 + 1
- ?size must be a number or a date
- 24 \<= 100

### rise(23)

Clause 5, line 22:

?n = 22, ?size = 100, ?next = 23

- rise(22)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 23 = 22 + 1
- ?size must be a number or a date
- 23 \<= 100

### rise(22)

Clause 5, line 22:

?n = 21, ?size = 100, ?next = 22

- rise(21)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 22 = 21 + 1
- ?size must be a number or a date
- 22 \<= 100

### rise(21)

Clause 5, line 22:

?n = 20, ?size = 100, ?next = 21

- rise(20)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 21 = 20 + 1
- ?size must be a number or a date
- 21 \<= 100

### rise(20)

Clause 5, line 22:

?n = 19, ?size = 100, ?next = 20

- rise(19)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 20 = 19 + 1
- ?size must be a number or a date
- 20 \<= 100

### rise(19)

Clause 5, line 22:

?n = 18, ?size = 100, ?next = 19

- rise(18)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 19 = 18 + 1
- ?size must be a number or a date
- 19 \<= 100

### rise(18)

Clause 5, line 22:

?n = 17, ?size = 100, ?next = 18

- rise(17)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 18 = 17 + 1
- ?size must be a number or a date
- 18 \<= 100

### rise(17)

Clause 5, line 22:

?n = 16, ?size = 100, ?next = 17

- rise(16)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 17 = 16 + 1
- ?size must be a number or a date
- 17 \<= 100

### rise(16)

Clause 5, line 22:

?n = 15, ?size = 100, ?next = 16

- rise(15)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- ?size must be a number or a date
- 16 \<= 100

### rise(15)

Clause 5, line 22:

?n = 14, ?size = 100, ?next = 15

- rise(14)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- ?size must be a number or a date
- 15 \<= 100

### rise(14)

Clause 5, line 22:

?n = 13, ?size = 100, ?next = 14

- rise(13)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- ?size must be a number or a date
- 14 \<= 100

### rise(13)

Clause 5, line 22:

?n = 12, ?size = 100, ?next = 13

- rise(12)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- ?size must be a number or a date
- 13 \<= 100

### rise(12)

Clause 5, line 22:

?n = 11, ?size = 100, ?next = 12

- rise(11)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- ?size must be a number or a date
- 12 \<= 100

### rise(11)

Clause 5, line 22:

?n = 10, ?size = 100, ?next = 11

- rise(10)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- ?size must be a number or a date
- 11 \<= 100

### rise(10)

Clause 5, line 22:

?n = 9, ?size = 100, ?next = 10

- rise(9)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- ?size must be a number or a date
- 10 \<= 100

### rise(9)

Clause 5, line 22:

?n = 8, ?size = 100, ?next = 9

- rise(8)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- ?size must be a number or a date
- 9 \<= 100

### rise(8)

Clause 5, line 22:

?n = 7, ?size = 100, ?next = 8

- rise(7)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- ?size must be a number or a date
- 8 \<= 100

### rise(7)

Clause 5, line 22:

?n = 6, ?size = 100, ?next = 7

- rise(6)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- ?size must be a number or a date
- 7 \<= 100

### rise(6)

Clause 5, line 22:

?n = 5, ?size = 100, ?next = 6

- rise(5)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- ?size must be a number or a date
- 6 \<= 100

### rise(5)

Clause 5, line 22:

?n = 4, ?size = 100, ?next = 5

- rise(4)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- ?size must be a number or a date
- 5 \<= 100

### rise(4)

Clause 5, line 22:

?n = 3, ?size = 100, ?next = 4

- rise(3)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- ?size must be a number or a date
- 4 \<= 100

### rise(3)

Clause 5, line 22:

?n = 2, ?size = 100, ?next = 3

- rise(2)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- ?size must be a number or a date
- 3 \<= 100

### rise(2)

Clause 5, line 22:

?n = 1, ?size = 100, ?next = 2

- rise(1)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 2 = 1 + 1
- ?size must be a number or a date
- 2 \<= 100

### rise(1)

Clause 5, line 22:

?n = 0, ?size = 100, ?next = 1

- rise(0)
- staircase(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 1 = 0 + 1
- ?size must be a number or a date
- 1 \<= 100

### rise(0)

Clause 4, line 18:

?size = 100

- staircase(100)

### at\_level(ind, 1234)

Clause 8, line 48:

?level = 1234, ?n = 12, ?thing = ind, ?floor = 1200, ?steps = 34

- asked(1234)
- floor\_at(12, ind, 1200)
- rise(34)
- ?level must be a number
- ?floor must be a number
- ?steps must be a number
- 1234 = 1200 + 34

### asked(1234)

Clause 10, line 59:

?top = 10000

- top(10000)

### floor\_at(100, ind, 10000)

Clause 7, line 35:

?n = 99, ?thing = ind, ?level = 9900, ?size = 100, ?top = 10000, ?next = 100, ?higher = 10000

- floor\_at(99, ind, 9900)
- staircase(100)
- rise(100)
- top(10000)
- ?n must be a whole number, because it counts
- ?n must be a number
- 100 = 99 + 1
- 100 \<= 1000
- ?level must be a number
- ?size must be a number
- 10000 = 9900 + 100
- ?top must be a number or a date
- 10000 \<= 10000

### question 2(ind, 1234)

Clause 14, line 71:

?thing = ind, ?level = 1234

- at\_level(ind, 1234)

### question 2(ind, 10000)

Clause 14, line 71:

?thing = ind, ?level = 10000

- at\_level(ind, 10000)

### check 1 holds(ind)

Clause 16, line 77:

?thing = ind, ?top = 10000, ?size = 100, ?n = ?A, ?level = ?B, `List0` = \[\[0, 0\], \[1, 100\], \[2, 200\], \[3, 300\], \[4, 400\], \[5, 500\], \[6, 600\], \[7, 700\], \[8, 800\], \[9, 900\], \[10, 1000\], \[11, 1100\], \[12, 1200\], \[13, 1300\], \[14, 1400\], \[15, 1500\], \[16, 1600\], \[17, 1700\], \[18, 1800\], \[19, 1900\], \[20, 2000\], \[21, 2100\], \[22, 2200\], \[23, 2300\], \[24, 2400\], \[25, 2500\], \[26, 2600\], \[27, 2700\], \[28, 2800\], \[29, 2900\], \[30, 3000\], \[31, 3100\], \[32, 3200\], \[33, 3300\], \[34, 3400\], \[35, 3500\], \[36, 3600\], \[37, 3700\], \[38, 3800\], \[39, 3900\], \[40, 4000\], \[41, 4100\], \[42, 4200\], \[43, 4300\], \[44, 4400\], \[45, 4500\], \[46, 4600\], \[47, 4700\], \[48, 4800\], \[49, 4900\], \[50, 5000\], \[51, 5100\], \[52, 5200\], \[53, 5300\], \[54, 5400\], \[55, 5500\], \[56, 5600\], \[57, 5700\], \[58, 5800\], \[59, 5900\], \[60, 6000\], \[61, 6100\], \[62, 6200\], \[63, 6300\], \[64, 6400\], \[65, 6500\], \[66, 6600\], \[67, 6700\], \[68, 6800\], \[69, 6900\], \[70, 7000\], \[71, 7100\], \[72, 7200\], \[73, 7300\], \[74, 7400\], \[75, 7500\], \[76, 7600\], \[77, 7700\], \[78, 7800\], \[79, 7900\], \[80, 8000\], \[81, 8100\], \[82, 8200\], \[83, 8300\], \[84, 8400\], \[85, 8500\], \[86, 8600\], \[87, 8700\], \[88, 8800\], \[89, 8900\], \[90, 9000\], \[91, 9100\], \[92, 9200\], \[93, 9300\], \[94, 9400\], \[95, 9500\], \[96, 9600\], \[97, 9700\], \[98, 9800\], \[99, 9900\], \[100, 10000\]\], `Total0` = 101

- at\_top(ind)
- start(ind)
- top(10000)
- staircase(100)
- every \[?A, ?B\] for floor\_at(?A, ind, ?B): \[\[0, 0\], \[1, 100\], \[2, 200\], \[3, 300\], \[4, 400\], \[5, 500\], \[6, 600\], \[7, 700\], \[8, 800\], \[9, 900\], \[10, 1000\], \[11, 1100\], \[12, 1200\], \[13, 1300\], \[14, 1400\], \[15, 1500\], \[16, 1600\], \[17, 1700\], \[18, 1800\], \[19, 1900\], \[20, 2000\], \[21, 2100\], \[22, 2200\], \[23, 2300\], \[24, 2400\], \[25, 2500\], \[26, 2600\], \[27, 2700\], \[28, 2800\], \[29, 2900\], \[30, 3000\], \[31, 3100\], \[32, 3200\], \[33, 3300\], \[34, 3400\], \[35, 3500\], \[36, 3600\], \[37, 3700\], \[38, 3800\], \[39, 3900\], \[40, 4000\], \[41, 4100\], \[42, 4200\], \[43, 4300\], \[44, 4400\], \[45, 4500\], \[46, 4600\], \[47, 4700\], \[48, 4800\], \[49, 4900\], \[50, 5000\], \[51, 5100\], \[52, 5200\], \[53, 5300\], \[54, 5400\], \[55, 5500\], \[56, 5600\], \[57, 5700\], \[58, 5800\], \[59, 5900\], \[60, 6000\], \[61, 6100\], \[62, 6200\], \[63, 6300\], \[64, 6400\], \[65, 6500\], \[66, 6600\], \[67, 6700\], \[68, 6800\], \[69, 6900\], \[70, 7000\], \[71, 7100\], \[72, 7200\], \[73, 7300\], \[74, 7400\], \[75, 7500\], \[76, 7600\], \[77, 7700\], \[78, 7800\], \[79, 7900\], \[80, 8000\], \[81, 8100\], \[82, 8200\], \[83, 8300\], \[84, 8400\], \[85, 8500\], \[86, 8600\], \[87, 8700\], \[88, 8800\], \[89, 8900\], \[90, 9000\], \[91, 9100\], \[92, 9200\], \[93, 9300\], \[94, 9400\], \[95, 9500\], \[96, 9600\], \[97, 9700\], \[98, 9800\], \[99, 9900\], \[100, 10000\]\]
- 101 = count(\[\[0, 0\], \[1, 100\], \[2, 200\], \[3, 300\], \[4, 400\], \[5, 500\], \[6, 600\], \[7, 700\], \[8, 800\], \[9, 900\], \[10, 1000\], \[11, 1100\], \[12, 1200\], \[13, 1300\], \[14, 1400\], \[15, 1500\], \[16, 1600\], \[17, 1700\], \[18, 1800\], \[19, 1900\], \[20, 2000\], \[21, 2100\], \[22, 2200\], \[23, 2300\], \[24, 2400\], \[25, 2500\], \[26, 2600\], \[27, 2700\], \[28, 2800\], \[29, 2900\], \[30, 3000\], \[31, 3100\], \[32, 3200\], \[33, 3300\], \[34, 3400\], \[35, 3500\], \[36, 3600\], \[37, 3700\], \[38, 3800\], \[39, 3900\], \[40, 4000\], \[41, 4100\], \[42, 4200\], \[43, 4300\], \[44, 4400\], \[45, 4500\], \[46, 4600\], \[47, 4700\], \[48, 4800\], \[49, 4900\], \[50, 5000\], \[51, 5100\], \[52, 5200\], \[53, 5300\], \[54, 5400\], \[55, 5500\], \[56, 5600\], \[57, 5700\], \[58, 5800\], \[59, 5900\], \[60, 6000\], \[61, 6100\], \[62, 6200\], \[63, 6300\], \[64, 6400\], \[65, 6500\], \[66, 6600\], \[67, 6700\], \[68, 6800\], \[69, 6900\], \[70, 7000\], \[71, 7100\], \[72, 7200\], \[73, 7300\], \[74, 7400\], \[75, 7500\], \[76, 7600\], \[77, 7700\], \[78, 7800\], \[79, 7900\], \[80, 8000\], \[81, 8100\], \[82, 8200\], \[83, 8300\], \[84, 8400\], \[85, 8500\], \[86, 8600\], \[87, 8700\], \[88, 8800\], \[89, 8900\], \[90, 9000\], \[91, 9100\], \[92, 9200\], \[93, 9300\], \[94, 9400\], \[95, 9500\], \[96, 9600\], \[97, 9700\], \[98, 9800\], \[99, 9900\], \[100, 10000\]\])
- ?size must be a number
- ?top must be a number
- 101 \* 100 = 10000 + 100

## Derived facts

### question 1(?C)

- question 1(ind)

### at\_top(?C)

- at\_top(ind)

### at\_level(?C, ?D)

- at\_level(ind, 1234)
- at\_level(ind, 10000)

### asked(?C)

- asked(10000)
- asked(1234)

### floor\_at(?C, ?D, ?E)

- floor\_at(0, ind, 0)
- floor\_at(1, ind, 100)
- floor\_at(2, ind, 200)
- floor\_at(3, ind, 300)
- floor\_at(4, ind, 400)
- floor\_at(5, ind, 500)
- floor\_at(6, ind, 600)
- floor\_at(7, ind, 700)
- floor\_at(8, ind, 800)
- floor\_at(9, ind, 900)
- floor\_at(10, ind, 1000)
- floor\_at(11, ind, 1100)
- floor\_at(12, ind, 1200)
- floor\_at(13, ind, 1300)
- floor\_at(14, ind, 1400)
- floor\_at(15, ind, 1500)
- floor\_at(16, ind, 1600)
- floor\_at(17, ind, 1700)
- floor\_at(18, ind, 1800)
- floor\_at(19, ind, 1900)
- floor\_at(20, ind, 2000)
- floor\_at(21, ind, 2100)
- floor\_at(22, ind, 2200)
- floor\_at(23, ind, 2300)
- floor\_at(24, ind, 2400)
- floor\_at(25, ind, 2500)
- floor\_at(26, ind, 2600)
- floor\_at(27, ind, 2700)
- floor\_at(28, ind, 2800)
- floor\_at(29, ind, 2900)
- floor\_at(30, ind, 3000)
- floor\_at(31, ind, 3100)
- floor\_at(32, ind, 3200)
- floor\_at(33, ind, 3300)
- floor\_at(34, ind, 3400)
- floor\_at(35, ind, 3500)
- floor\_at(36, ind, 3600)
- floor\_at(37, ind, 3700)
- floor\_at(38, ind, 3800)
- floor\_at(39, ind, 3900)
- floor\_at(40, ind, 4000)
- floor\_at(41, ind, 4100)
- floor\_at(42, ind, 4200)
- floor\_at(43, ind, 4300)
- floor\_at(44, ind, 4400)
- floor\_at(45, ind, 4500)
- floor\_at(46, ind, 4600)
- floor\_at(47, ind, 4700)
- floor\_at(48, ind, 4800)
- floor\_at(49, ind, 4900)
- floor\_at(50, ind, 5000)
- floor\_at(51, ind, 5100)
- floor\_at(52, ind, 5200)
- floor\_at(53, ind, 5300)
- floor\_at(54, ind, 5400)
- floor\_at(55, ind, 5500)
- floor\_at(56, ind, 5600)
- floor\_at(57, ind, 5700)
- floor\_at(58, ind, 5800)
- floor\_at(59, ind, 5900)
- floor\_at(60, ind, 6000)
- floor\_at(61, ind, 6100)
- floor\_at(62, ind, 6200)
- floor\_at(63, ind, 6300)
- floor\_at(64, ind, 6400)
- floor\_at(65, ind, 6500)
- floor\_at(66, ind, 6600)
- floor\_at(67, ind, 6700)
- floor\_at(68, ind, 6800)
- floor\_at(69, ind, 6900)
- floor\_at(70, ind, 7000)
- floor\_at(71, ind, 7100)
- floor\_at(72, ind, 7200)
- floor\_at(73, ind, 7300)
- floor\_at(74, ind, 7400)
- floor\_at(75, ind, 7500)
- floor\_at(76, ind, 7600)
- floor\_at(77, ind, 7700)
- floor\_at(78, ind, 7800)
- floor\_at(79, ind, 7900)
- floor\_at(80, ind, 8000)
- floor\_at(81, ind, 8100)
- floor\_at(82, ind, 8200)
- floor\_at(83, ind, 8300)
- floor\_at(84, ind, 8400)
- floor\_at(85, ind, 8500)
- floor\_at(86, ind, 8600)
- floor\_at(87, ind, 8700)
- floor\_at(88, ind, 8800)
- floor\_at(89, ind, 8900)
- floor\_at(90, ind, 9000)
- floor\_at(91, ind, 9100)
- floor\_at(92, ind, 9200)
- floor\_at(93, ind, 9300)
- floor\_at(94, ind, 9400)
- floor\_at(95, ind, 9500)
- floor\_at(96, ind, 9600)
- floor\_at(97, ind, 9700)
- floor\_at(98, ind, 9800)
- floor\_at(99, ind, 9900)
- floor\_at(100, ind, 10000)

### rise(?C)

- rise(0)
- rise(1)
- rise(2)
- rise(3)
- rise(4)
- rise(5)
- rise(6)
- rise(7)
- rise(8)
- rise(9)
- rise(10)
- rise(11)
- rise(12)
- rise(13)
- rise(14)
- rise(15)
- rise(16)
- rise(17)
- rise(18)
- rise(19)
- rise(20)
- rise(21)
- rise(22)
- rise(23)
- rise(24)
- rise(25)
- rise(26)
- rise(27)
- rise(28)
- rise(29)
- rise(30)
- rise(31)
- rise(32)
- rise(33)
- rise(34)
- rise(35)
- rise(36)
- rise(37)
- rise(38)
- rise(39)
- rise(40)
- rise(41)
- rise(42)
- rise(43)
- rise(44)
- rise(45)
- rise(46)
- rise(47)
- rise(48)
- rise(49)
- rise(50)
- rise(51)
- rise(52)
- rise(53)
- rise(54)
- rise(55)
- rise(56)
- rise(57)
- rise(58)
- rise(59)
- rise(60)
- rise(61)
- rise(62)
- rise(63)
- rise(64)
- rise(65)
- rise(66)
- rise(67)
- rise(68)
- rise(69)
- rise(70)
- rise(71)
- rise(72)
- rise(73)
- rise(74)
- rise(75)
- rise(76)
- rise(77)
- rise(78)
- rise(79)
- rise(80)
- rise(81)
- rise(82)
- rise(83)
- rise(84)
- rise(85)
- rise(86)
- rise(87)
- rise(88)
- rise(89)
- rise(90)
- rise(91)
- rise(92)
- rise(93)
- rise(94)
- rise(95)
- rise(96)
- rise(97)
- rise(98)
- rise(99)
- rise(100)

### question 2(?C, ?D)

- question 2(ind, 1234)
- question 2(ind, 10000)

### check 1 holds(?C)

- check 1 holds(ind)

### check 1 fails(?C)

No answers.

## Calls

### question 1(?A)

- question 1(ind)

### at\_top(?B)

- at\_top(ind)

### at\_level(?C, 10000)

- at\_level(ind, 10000)

### asked(?D)

- asked(10000)
- asked(1234)

### floor\_at(?E, ?F, ?G)

- floor\_at(0, ind, 0)
- floor\_at(1, ind, 100)
- floor\_at(2, ind, 200)
- floor\_at(3, ind, 300)
- floor\_at(4, ind, 400)
- floor\_at(5, ind, 500)
- floor\_at(6, ind, 600)
- floor\_at(7, ind, 700)
- floor\_at(8, ind, 800)
- floor\_at(9, ind, 900)
- floor\_at(10, ind, 1000)
- floor\_at(11, ind, 1100)
- floor\_at(12, ind, 1200)
- floor\_at(13, ind, 1300)
- floor\_at(14, ind, 1400)
- floor\_at(15, ind, 1500)
- floor\_at(16, ind, 1600)
- floor\_at(17, ind, 1700)
- floor\_at(18, ind, 1800)
- floor\_at(19, ind, 1900)
- floor\_at(20, ind, 2000)
- floor\_at(21, ind, 2100)
- floor\_at(22, ind, 2200)
- floor\_at(23, ind, 2300)
- floor\_at(24, ind, 2400)
- floor\_at(25, ind, 2500)
- floor\_at(26, ind, 2600)
- floor\_at(27, ind, 2700)
- floor\_at(28, ind, 2800)
- floor\_at(29, ind, 2900)
- floor\_at(30, ind, 3000)
- floor\_at(31, ind, 3100)
- floor\_at(32, ind, 3200)
- floor\_at(33, ind, 3300)
- floor\_at(34, ind, 3400)
- floor\_at(35, ind, 3500)
- floor\_at(36, ind, 3600)
- floor\_at(37, ind, 3700)
- floor\_at(38, ind, 3800)
- floor\_at(39, ind, 3900)
- floor\_at(40, ind, 4000)
- floor\_at(41, ind, 4100)
- floor\_at(42, ind, 4200)
- floor\_at(43, ind, 4300)
- floor\_at(44, ind, 4400)
- floor\_at(45, ind, 4500)
- floor\_at(46, ind, 4600)
- floor\_at(47, ind, 4700)
- floor\_at(48, ind, 4800)
- floor\_at(49, ind, 4900)
- floor\_at(50, ind, 5000)
- floor\_at(51, ind, 5100)
- floor\_at(52, ind, 5200)
- floor\_at(53, ind, 5300)
- floor\_at(54, ind, 5400)
- floor\_at(55, ind, 5500)
- floor\_at(56, ind, 5600)
- floor\_at(57, ind, 5700)
- floor\_at(58, ind, 5800)
- floor\_at(59, ind, 5900)
- floor\_at(60, ind, 6000)
- floor\_at(61, ind, 6100)
- floor\_at(62, ind, 6200)
- floor\_at(63, ind, 6300)
- floor\_at(64, ind, 6400)
- floor\_at(65, ind, 6500)
- floor\_at(66, ind, 6600)
- floor\_at(67, ind, 6700)
- floor\_at(68, ind, 6800)
- floor\_at(69, ind, 6900)
- floor\_at(70, ind, 7000)
- floor\_at(71, ind, 7100)
- floor\_at(72, ind, 7200)
- floor\_at(73, ind, 7300)
- floor\_at(74, ind, 7400)
- floor\_at(75, ind, 7500)
- floor\_at(76, ind, 7600)
- floor\_at(77, ind, 7700)
- floor\_at(78, ind, 7800)
- floor\_at(79, ind, 7900)
- floor\_at(80, ind, 8000)
- floor\_at(81, ind, 8100)
- floor\_at(82, ind, 8200)
- floor\_at(83, ind, 8300)
- floor\_at(84, ind, 8400)
- floor\_at(85, ind, 8500)
- floor\_at(86, ind, 8600)
- floor\_at(87, ind, 8700)
- floor\_at(88, ind, 8800)
- floor\_at(89, ind, 8900)
- floor\_at(90, ind, 9000)
- floor\_at(91, ind, 9100)
- floor\_at(92, ind, 9200)
- floor\_at(93, ind, 9300)
- floor\_at(94, ind, 9400)
- floor\_at(95, ind, 9500)
- floor\_at(96, ind, 9600)
- floor\_at(97, ind, 9700)
- floor\_at(98, ind, 9800)
- floor\_at(99, ind, 9900)
- floor\_at(100, ind, 10000)

### rise(?H)

- rise(0)
- rise(1)
- rise(2)
- rise(3)
- rise(4)
- rise(5)
- rise(6)
- rise(7)
- rise(8)
- rise(9)
- rise(10)
- rise(11)
- rise(12)
- rise(13)
- rise(14)
- rise(15)
- rise(16)
- rise(17)
- rise(18)
- rise(19)
- rise(20)
- rise(21)
- rise(22)
- rise(23)
- rise(24)
- rise(25)
- rise(26)
- rise(27)
- rise(28)
- rise(29)
- rise(30)
- rise(31)
- rise(32)
- rise(33)
- rise(34)
- rise(35)
- rise(36)
- rise(37)
- rise(38)
- rise(39)
- rise(40)
- rise(41)
- rise(42)
- rise(43)
- rise(44)
- rise(45)
- rise(46)
- rise(47)
- rise(48)
- rise(49)
- rise(50)
- rise(51)
- rise(52)
- rise(53)
- rise(54)
- rise(55)
- rise(56)
- rise(57)
- rise(58)
- rise(59)
- rise(60)
- rise(61)
- rise(62)
- rise(63)
- rise(64)
- rise(65)
- rise(66)
- rise(67)
- rise(68)
- rise(69)
- rise(70)
- rise(71)
- rise(72)
- rise(73)
- rise(74)
- rise(75)
- rise(76)
- rise(77)
- rise(78)
- rise(79)
- rise(80)
- rise(81)
- rise(82)
- rise(83)
- rise(84)
- rise(85)
- rise(86)
- rise(87)
- rise(88)
- rise(89)
- rise(90)
- rise(91)
- rise(92)
- rise(93)
- rise(94)
- rise(95)
- rise(96)
- rise(97)
- rise(98)
- rise(99)
- rise(100)

### rise(100)

Yes.

### question 2(?I, ?J)

- question 2(ind, 1234)
- question 2(ind, 10000)

### at\_level(?K, ?L)

- at\_level(ind, 1234)
- at\_level(ind, 10000)

### check 1 holds(?M)

- check 1 holds(ind)

### floor\_at(?N, ind, ?O)

- floor\_at(0, ind, 0)
- floor\_at(1, ind, 100)
- floor\_at(2, ind, 200)
- floor\_at(3, ind, 300)
- floor\_at(4, ind, 400)
- floor\_at(5, ind, 500)
- floor\_at(6, ind, 600)
- floor\_at(7, ind, 700)
- floor\_at(8, ind, 800)
- floor\_at(9, ind, 900)
- floor\_at(10, ind, 1000)
- floor\_at(11, ind, 1100)
- floor\_at(12, ind, 1200)
- floor\_at(13, ind, 1300)
- floor\_at(14, ind, 1400)
- floor\_at(15, ind, 1500)
- floor\_at(16, ind, 1600)
- floor\_at(17, ind, 1700)
- floor\_at(18, ind, 1800)
- floor\_at(19, ind, 1900)
- floor\_at(20, ind, 2000)
- floor\_at(21, ind, 2100)
- floor\_at(22, ind, 2200)
- floor\_at(23, ind, 2300)
- floor\_at(24, ind, 2400)
- floor\_at(25, ind, 2500)
- floor\_at(26, ind, 2600)
- floor\_at(27, ind, 2700)
- floor\_at(28, ind, 2800)
- floor\_at(29, ind, 2900)
- floor\_at(30, ind, 3000)
- floor\_at(31, ind, 3100)
- floor\_at(32, ind, 3200)
- floor\_at(33, ind, 3300)
- floor\_at(34, ind, 3400)
- floor\_at(35, ind, 3500)
- floor\_at(36, ind, 3600)
- floor\_at(37, ind, 3700)
- floor\_at(38, ind, 3800)
- floor\_at(39, ind, 3900)
- floor\_at(40, ind, 4000)
- floor\_at(41, ind, 4100)
- floor\_at(42, ind, 4200)
- floor\_at(43, ind, 4300)
- floor\_at(44, ind, 4400)
- floor\_at(45, ind, 4500)
- floor\_at(46, ind, 4600)
- floor\_at(47, ind, 4700)
- floor\_at(48, ind, 4800)
- floor\_at(49, ind, 4900)
- floor\_at(50, ind, 5000)
- floor\_at(51, ind, 5100)
- floor\_at(52, ind, 5200)
- floor\_at(53, ind, 5300)
- floor\_at(54, ind, 5400)
- floor\_at(55, ind, 5500)
- floor\_at(56, ind, 5600)
- floor\_at(57, ind, 5700)
- floor\_at(58, ind, 5800)
- floor\_at(59, ind, 5900)
- floor\_at(60, ind, 6000)
- floor\_at(61, ind, 6100)
- floor\_at(62, ind, 6200)
- floor\_at(63, ind, 6300)
- floor\_at(64, ind, 6400)
- floor\_at(65, ind, 6500)
- floor\_at(66, ind, 6600)
- floor\_at(67, ind, 6700)
- floor\_at(68, ind, 6800)
- floor\_at(69, ind, 6900)
- floor\_at(70, ind, 7000)
- floor\_at(71, ind, 7100)
- floor\_at(72, ind, 7200)
- floor\_at(73, ind, 7300)
- floor\_at(74, ind, 7400)
- floor\_at(75, ind, 7500)
- floor\_at(76, ind, 7600)
- floor\_at(77, ind, 7700)
- floor\_at(78, ind, 7800)
- floor\_at(79, ind, 7900)
- floor\_at(80, ind, 8000)
- floor\_at(81, ind, 8100)
- floor\_at(82, ind, 8200)
- floor\_at(83, ind, 8300)
- floor\_at(84, ind, 8400)
- floor\_at(85, ind, 8500)
- floor\_at(86, ind, 8600)
- floor\_at(87, ind, 8700)
- floor\_at(88, ind, 8800)
- floor\_at(89, ind, 8900)
- floor\_at(90, ind, 9000)
- floor\_at(91, ind, 9100)
- floor\_at(92, ind, 9200)
- floor\_at(93, ind, 9300)
- floor\_at(94, ind, 9400)
- floor\_at(95, ind, 9500)
- floor\_at(96, ind, 9600)
- floor\_at(97, ind, 9700)
- floor\_at(98, ind, 9800)
- floor\_at(99, ind, 9900)
- floor\_at(100, ind, 10000)

### md:count(\[\[0, 0\], \[1, 100\], \[2, 200\], \[3, 300\], \[4, 400\], \[5, 500\], \[6, 600\], \[7, 700\], \[8, 800\], \[9, 900\], \[10, 1000\], \[11, 1100\], \[12, 1200\], \[13, 1300\], \[14, 1400\], \[15, 1500\], \[16, 1600\], \[17, 1700\], \[18, 1800\], \[19, 1900\], \[20, 2000\], \[21, 2100\], \[22, 2200\], \[23, 2300\], \[24, 2400\], \[25, 2500\], \[26, 2600\], \[27, 2700\], \[28, 2800\], \[29, 2900\], \[30, 3000\], \[31, 3100\], \[32, 3200\], \[33, 3300\], \[34, 3400\], \[35, 3500\], \[36, 3600\], \[37, 3700\], \[38, 3800\], \[39, 3900\], \[40, 4000\], \[41, 4100\], \[42, 4200\], \[43, 4300\], \[44, 4400\], \[45, 4500\], \[46, 4600\], \[47, 4700\], \[48, 4800\], \[49, 4900\], \[50, 5000\], \[51, 5100\], \[52, 5200\], \[53, 5300\], \[54, 5400\], \[55, 5500\], \[56, 5600\], \[57, 5700\], \[58, 5800\], \[59, 5900\], \[60, 6000\], \[61, 6100\], \[62, 6200\], \[63, 6300\], \[64, 6400\], \[65, 6500\], \[66, 6600\], \[67, 6700\], \[68, 6800\], \[69, 6900\], \[70, 7000\], \[71, 7100\], \[72, 7200\], \[73, 7300\], \[74, 7400\], \[75, 7500\], \[76, 7600\], \[77, 7700\], \[78, 7800\], \[79, 7900\], \[80, 8000\], \[81, 8100\], \[82, 8200\], \[83, 8300\], \[84, 8400\], \[85, 8500\], \[86, 8600\], \[87, 8700\], \[88, 8800\], \[89, 8900\], \[90, 9000\], \[91, 9100\], \[92, 9200\], \[93, 9300\], \[94, 9400\], \[95, 9500\], \[96, 9600\], \[97, 9700\], \[98, 9800\], \[99, 9900\], \[100, 10000\]\], ?P)

- md:count(\[\[0, 0\], \[1, 100\], \[2, 200\], \[3, 300\], \[4, 400\], \[5, 500\], \[6, 600\], \[7, 700\], \[8, 800\], \[9, 900\], \[10, 1000\], \[11, 1100\], \[12, 1200\], \[13, 1300\], \[14, 1400\], \[15, 1500\], \[16, 1600\], \[17, 1700\], \[18, 1800\], \[19, 1900\], \[20, 2000\], \[21, 2100\], \[22, 2200\], \[23, 2300\], \[24, 2400\], \[25, 2500\], \[26, 2600\], \[27, 2700\], \[28, 2800\], \[29, 2900\], \[30, 3000\], \[31, 3100\], \[32, 3200\], \[33, 3300\], \[34, 3400\], \[35, 3500\], \[36, 3600\], \[37, 3700\], \[38, 3800\], \[39, 3900\], \[40, 4000\], \[41, 4100\], \[42, 4200\], \[43, 4300\], \[44, 4400\], \[45, 4500\], \[46, 4600\], \[47, 4700\], \[48, 4800\], \[49, 4900\], \[50, 5000\], \[51, 5100\], \[52, 5200\], \[53, 5300\], \[54, 5400\], \[55, 5500\], \[56, 5600\], \[57, 5700\], \[58, 5800\], \[59, 5900\], \[60, 6000\], \[61, 6100\], \[62, 6200\], \[63, 6300\], \[64, 6400\], \[65, 6500\], \[66, 6600\], \[67, 6700\], \[68, 6800\], \[69, 6900\], \[70, 7000\], \[71, 7100\], \[72, 7200\], \[73, 7300\], \[74, 7400\], \[75, 7500\], \[76, 7600\], \[77, 7700\], \[78, 7800\], \[79, 7900\], \[80, 8000\], \[81, 8100\], \[82, 8200\], \[83, 8300\], \[84, 8400\], \[85, 8500\], \[86, 8600\], \[87, 8700\], \[88, 8800\], \[89, 8900\], \[90, 9000\], \[91, 9100\], \[92, 9200\], \[93, 9300\], \[94, 9400\], \[95, 9500\], \[96, 9600\], \[97, 9700\], \[98, 9800\], \[99, 9900\], \[100, 10000\]\], 101)

### check 1 fails(?Q)

No answers.

### check 1 holds(ind)

Yes.

### at\_top(ind)

Yes.

### at\_level(ind, 1234)

Yes.

### at\_level(ind, 10000)

Yes.

### floor\_at(1, ind, 50)

No.

### at\_level(ind, 5)

No.
