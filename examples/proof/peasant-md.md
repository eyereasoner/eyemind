# Proof in Logic Markdown

## Answers

### product(?a, ?b, ?sum)

- product(0, 7, 0)
- product(13, 238, 3094)
- product(2713, 8367238, 22700316694)
- product(8367238, 62713345408849, 524737486812046889062)

### raised(?base, ?n, ?result)

- raised(238, 13, 7861409907565911395902147452928)
- raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

## Check results

### product(?a, ?b, ?sum)

- [x] product(0, 7, 0)
- [x] product(13, 238, 3094)
- [x] product(2713, 8367238, 22700316694)
- [x] product(8367238, 62713345408849, 524737486812046889062)

### raised(?base, ?n, ?result)

- [x] raised(238, 13, 7861409907565911395902147452928)
- [x] raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

## Steps

### question 1(0, 7, 0)

Clause 15, line 71:

?a = 0, ?b = 7, ?sum = 0

- product(0, 7, 0)

### product(0, 7, 0)

Clause 11, line 44:

?a = 0, ?b = 7, ?row = 0, ?double = 7, ?sum = 0

- row(0, 7, 0, 0, 7, 0)

### row(0, 7, 0, 0, 7, 0)

Clause 9, line 27:

?a = 0, ?b = 7

- task(0, 7)

### question 1(13, 238, 3094)

Clause 15, line 71:

?a = 13, ?b = 238, ?sum = 3094

- product(13, 238, 3094)

### product(13, 238, 3094)

Clause 11, line 44:

?a = 13, ?b = 238, ?row = 4, ?double = 3808, ?sum = 3094

- row(13, 238, 4, 0, 3808, 3094)

### row(13, 238, 4, 0, 3808, 3094)

Clause 10, line 33:

?a = 13, ?b = 238, ?row = 3, ?left = 1, ?right = 1904, ?before = 1190, ?most = 30, ?next = 4, ?half = 0, ?double = 3808, ?sum = 3094

- row(13, 238, 3, 1, 1904, 1190)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?row must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 30
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?right must be a number
- 3808 = 1904 + 1904
- ?before must be a number
- 3094 = 1190 + mod(1, 2) \* 1904

### row(13, 238, 3, 1, 1904, 1190)

Clause 10, line 33:

?a = 13, ?b = 238, ?row = 2, ?left = 3, ?right = 952, ?before = 238, ?most = 30, ?next = 3, ?half = 1, ?double = 1904, ?sum = 1190

- row(13, 238, 2, 3, 952, 238)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?row must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 30
- ?left must be a number
- 1 = (3 - mod(3, 2)) / 2
- ?right must be a number
- 1904 = 952 + 952
- ?before must be a number
- 1190 = 238 + mod(3, 2) \* 952

### row(13, 238, 2, 3, 952, 238)

Clause 10, line 33:

?a = 13, ?b = 238, ?row = 1, ?left = 6, ?right = 476, ?before = 238, ?most = 30, ?next = 2, ?half = 3, ?double = 952, ?sum = 238

- row(13, 238, 1, 6, 476, 238)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?row must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 30
- ?left must be a number
- 3 = (6 - mod(6, 2)) / 2
- ?right must be a number
- 952 = 476 + 476
- ?before must be a number
- 238 = 238 + mod(6, 2) \* 476

### row(13, 238, 1, 6, 476, 238)

Clause 10, line 33:

?a = 13, ?b = 238, ?row = 0, ?left = 13, ?right = 238, ?before = 0, ?most = 30, ?next = 1, ?half = 6, ?double = 476, ?sum = 238

- row(13, 238, 0, 13, 238, 0)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 13 \> 0
- ?row must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 30
- ?left must be a number
- 6 = (13 - mod(13, 2)) / 2
- ?right must be a number
- 476 = 238 + 238
- ?before must be a number
- 238 = 0 + mod(13, 2) \* 238

### row(13, 238, 0, 13, 238, 0)

Clause 9, line 27:

?a = 13, ?b = 238

- task(13, 238)

### question 1(2713, 8367238, 22700316694)

Clause 15, line 71:

?a = 2713, ?b = 8367238, ?sum = 22700316694

- product(2713, 8367238, 22700316694)

### product(2713, 8367238, 22700316694)

Clause 11, line 44:

?a = 2713, ?b = 8367238, ?row = 12, ?double = 34272206848, ?sum = 22700316694

- row(2713, 8367238, 12, 0, 34272206848, 22700316694)

### row(2713, 8367238, 12, 0, 34272206848, 22700316694)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 11, ?left = 1, ?right = 17136103424, ?before = 5564213270, ?most = 30, ?next = 12, ?half = 0, ?double = 34272206848, ?sum = 22700316694

- row(2713, 8367238, 11, 1, 17136103424, 5564213270)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?row must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 30
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?right must be a number
- 34272206848 = 17136103424 + 17136103424
- ?before must be a number
- 22700316694 = 5564213270 + mod(1, 2) \* 17136103424

### row(2713, 8367238, 11, 1, 17136103424, 5564213270)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 10, ?left = 2, ?right = 8568051712, ?before = 5564213270, ?most = 30, ?next = 11, ?half = 1, ?double = 17136103424, ?sum = 5564213270

- row(2713, 8367238, 10, 2, 8568051712, 5564213270)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 2 \> 0
- ?row must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 30
- ?left must be a number
- 1 = (2 - mod(2, 2)) / 2
- ?right must be a number
- 17136103424 = 8568051712 + 8568051712
- ?before must be a number
- 5564213270 = 5564213270 + mod(2, 2) \* 8568051712

### row(2713, 8367238, 10, 2, 8568051712, 5564213270)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 9, ?left = 5, ?right = 4284025856, ?before = 1280187414, ?most = 30, ?next = 10, ?half = 2, ?double = 8568051712, ?sum = 5564213270

- row(2713, 8367238, 9, 5, 4284025856, 1280187414)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 5 \> 0
- ?row must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 30
- ?left must be a number
- 2 = (5 - mod(5, 2)) / 2
- ?right must be a number
- 8568051712 = 4284025856 + 4284025856
- ?before must be a number
- 5564213270 = 1280187414 + mod(5, 2) \* 4284025856

### row(2713, 8367238, 9, 5, 4284025856, 1280187414)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 8, ?left = 10, ?right = 2142012928, ?before = 1280187414, ?most = 30, ?next = 9, ?half = 5, ?double = 4284025856, ?sum = 1280187414

- row(2713, 8367238, 8, 10, 2142012928, 1280187414)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 10 \> 0
- ?row must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 30
- ?left must be a number
- 5 = (10 - mod(10, 2)) / 2
- ?right must be a number
- 4284025856 = 2142012928 + 2142012928
- ?before must be a number
- 1280187414 = 1280187414 + mod(10, 2) \* 2142012928

### row(2713, 8367238, 8, 10, 2142012928, 1280187414)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 7, ?left = 21, ?right = 1071006464, ?before = 209180950, ?most = 30, ?next = 8, ?half = 10, ?double = 2142012928, ?sum = 1280187414

- row(2713, 8367238, 7, 21, 1071006464, 209180950)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 21 \> 0
- ?row must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 30
- ?left must be a number
- 10 = (21 - mod(21, 2)) / 2
- ?right must be a number
- 2142012928 = 1071006464 + 1071006464
- ?before must be a number
- 1280187414 = 209180950 + mod(21, 2) \* 1071006464

### row(2713, 8367238, 7, 21, 1071006464, 209180950)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 6, ?left = 42, ?right = 535503232, ?before = 209180950, ?most = 30, ?next = 7, ?half = 21, ?double = 1071006464, ?sum = 209180950

- row(2713, 8367238, 6, 42, 535503232, 209180950)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 42 \> 0
- ?row must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 30
- ?left must be a number
- 21 = (42 - mod(42, 2)) / 2
- ?right must be a number
- 1071006464 = 535503232 + 535503232
- ?before must be a number
- 209180950 = 209180950 + mod(42, 2) \* 535503232

### row(2713, 8367238, 6, 42, 535503232, 209180950)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 5, ?left = 84, ?right = 267751616, ?before = 209180950, ?most = 30, ?next = 6, ?half = 42, ?double = 535503232, ?sum = 209180950

- row(2713, 8367238, 5, 84, 267751616, 209180950)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 84 \> 0
- ?row must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 30
- ?left must be a number
- 42 = (84 - mod(84, 2)) / 2
- ?right must be a number
- 535503232 = 267751616 + 267751616
- ?before must be a number
- 209180950 = 209180950 + mod(84, 2) \* 267751616

### row(2713, 8367238, 5, 84, 267751616, 209180950)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 4, ?left = 169, ?right = 133875808, ?before = 75305142, ?most = 30, ?next = 5, ?half = 84, ?double = 267751616, ?sum = 209180950

- row(2713, 8367238, 4, 169, 133875808, 75305142)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 169 \> 0
- ?row must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 30
- ?left must be a number
- 84 = (169 - mod(169, 2)) / 2
- ?right must be a number
- 267751616 = 133875808 + 133875808
- ?before must be a number
- 209180950 = 75305142 + mod(169, 2) \* 133875808

### row(2713, 8367238, 4, 169, 133875808, 75305142)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 3, ?left = 339, ?right = 66937904, ?before = 8367238, ?most = 30, ?next = 4, ?half = 169, ?double = 133875808, ?sum = 75305142

- row(2713, 8367238, 3, 339, 66937904, 8367238)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 339 \> 0
- ?row must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 30
- ?left must be a number
- 169 = (339 - mod(339, 2)) / 2
- ?right must be a number
- 133875808 = 66937904 + 66937904
- ?before must be a number
- 75305142 = 8367238 + mod(339, 2) \* 66937904

### row(2713, 8367238, 3, 339, 66937904, 8367238)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 2, ?left = 678, ?right = 33468952, ?before = 8367238, ?most = 30, ?next = 3, ?half = 339, ?double = 66937904, ?sum = 8367238

- row(2713, 8367238, 2, 678, 33468952, 8367238)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 678 \> 0
- ?row must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 30
- ?left must be a number
- 339 = (678 - mod(678, 2)) / 2
- ?right must be a number
- 66937904 = 33468952 + 33468952
- ?before must be a number
- 8367238 = 8367238 + mod(678, 2) \* 33468952

### row(2713, 8367238, 2, 678, 33468952, 8367238)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 1, ?left = 1356, ?right = 16734476, ?before = 8367238, ?most = 30, ?next = 2, ?half = 678, ?double = 33468952, ?sum = 8367238

- row(2713, 8367238, 1, 1356, 16734476, 8367238)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1356 \> 0
- ?row must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 30
- ?left must be a number
- 678 = (1356 - mod(1356, 2)) / 2
- ?right must be a number
- 33468952 = 16734476 + 16734476
- ?before must be a number
- 8367238 = 8367238 + mod(1356, 2) \* 16734476

### row(2713, 8367238, 1, 1356, 16734476, 8367238)

Clause 10, line 33:

?a = 2713, ?b = 8367238, ?row = 0, ?left = 2713, ?right = 8367238, ?before = 0, ?most = 30, ?next = 1, ?half = 1356, ?double = 16734476, ?sum = 8367238

- row(2713, 8367238, 0, 2713, 8367238, 0)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 2713 \> 0
- ?row must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 30
- ?left must be a number
- 1356 = (2713 - mod(2713, 2)) / 2
- ?right must be a number
- 16734476 = 8367238 + 8367238
- ?before must be a number
- 8367238 = 0 + mod(2713, 2) \* 8367238

### row(2713, 8367238, 0, 2713, 8367238, 0)

Clause 9, line 27:

?a = 2713, ?b = 8367238

- task(2713, 8367238)

### question 1(8367238, 62713345408849, 524737486812046889062)

Clause 15, line 71:

?a = 8367238, ?b = 62713345408849, ?sum = 524737486812046889062

- product(8367238, 62713345408849, 524737486812046889062)

### product(8367238, 62713345408849, 524737486812046889062)

Clause 11, line 44:

?a = 8367238, ?b = 62713345408849, ?row = 23, ?double = 526077671003433992192, ?sum = 524737486812046889062

- row(8367238, 62713345408849, 23, 0, 526077671003433992192, 524737486812046889062)

### row(8367238, 62713345408849, 23, 0, 526077671003433992192, 524737486812046889062)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 22, ?left = 1, ?right = 263038835501716996096, ?before = 261698651310329892966, ?most = 30, ?next = 23, ?half = 0, ?double = 526077671003433992192, ?sum = 524737486812046889062

- row(8367238, 62713345408849, 22, 1, 263038835501716996096, 261698651310329892966)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?row must be a number
- 23 = 22 + 1
- ?most must be a number or a date
- 23 \<= 30
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?right must be a number
- 526077671003433992192 = 263038835501716996096 + 263038835501716996096
- ?before must be a number
- 524737486812046889062 = 261698651310329892966 + mod(1, 2) \* 263038835501716996096

### row(8367238, 62713345408849, 22, 1, 263038835501716996096, 261698651310329892966)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 21, ?left = 3, ?right = 131519417750858498048, ?before = 130179233559471394918, ?most = 30, ?next = 22, ?half = 1, ?double = 263038835501716996096, ?sum = 261698651310329892966

- row(8367238, 62713345408849, 21, 3, 131519417750858498048, 130179233559471394918)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?row must be a number
- 22 = 21 + 1
- ?most must be a number or a date
- 22 \<= 30
- ?left must be a number
- 1 = (3 - mod(3, 2)) / 2
- ?right must be a number
- 263038835501716996096 = 131519417750858498048 + 131519417750858498048
- ?before must be a number
- 261698651310329892966 = 130179233559471394918 + mod(3, 2) \* 131519417750858498048

### row(8367238, 62713345408849, 21, 3, 131519417750858498048, 130179233559471394918)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 20, ?left = 7, ?right = 65759708875429249024, ?before = 64419524684042145894, ?most = 30, ?next = 21, ?half = 3, ?double = 131519417750858498048, ?sum = 130179233559471394918

- row(8367238, 62713345408849, 20, 7, 65759708875429249024, 64419524684042145894)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 7 \> 0
- ?row must be a number
- 21 = 20 + 1
- ?most must be a number or a date
- 21 \<= 30
- ?left must be a number
- 3 = (7 - mod(7, 2)) / 2
- ?right must be a number
- 131519417750858498048 = 65759708875429249024 + 65759708875429249024
- ?before must be a number
- 130179233559471394918 = 64419524684042145894 + mod(7, 2) \* 65759708875429249024

### row(8367238, 62713345408849, 20, 7, 65759708875429249024, 64419524684042145894)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 19, ?left = 15, ?right = 32879854437714624512, ?before = 31539670246327521382, ?most = 30, ?next = 20, ?half = 7, ?double = 65759708875429249024, ?sum = 64419524684042145894

- row(8367238, 62713345408849, 19, 15, 32879854437714624512, 31539670246327521382)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 15 \> 0
- ?row must be a number
- 20 = 19 + 1
- ?most must be a number or a date
- 20 \<= 30
- ?left must be a number
- 7 = (15 - mod(15, 2)) / 2
- ?right must be a number
- 65759708875429249024 = 32879854437714624512 + 32879854437714624512
- ?before must be a number
- 64419524684042145894 = 31539670246327521382 + mod(15, 2) \* 32879854437714624512

### row(8367238, 62713345408849, 19, 15, 32879854437714624512, 31539670246327521382)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 18, ?left = 31, ?right = 16439927218857312256, ?before = 15099743027470209126, ?most = 30, ?next = 19, ?half = 15, ?double = 32879854437714624512, ?sum = 31539670246327521382

- row(8367238, 62713345408849, 18, 31, 16439927218857312256, 15099743027470209126)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 31 \> 0
- ?row must be a number
- 19 = 18 + 1
- ?most must be a number or a date
- 19 \<= 30
- ?left must be a number
- 15 = (31 - mod(31, 2)) / 2
- ?right must be a number
- 32879854437714624512 = 16439927218857312256 + 16439927218857312256
- ?before must be a number
- 31539670246327521382 = 15099743027470209126 + mod(31, 2) \* 16439927218857312256

### row(8367238, 62713345408849, 18, 31, 16439927218857312256, 15099743027470209126)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 17, ?left = 63, ?right = 8219963609428656128, ?before = 6879779418041552998, ?most = 30, ?next = 18, ?half = 31, ?double = 16439927218857312256, ?sum = 15099743027470209126

- row(8367238, 62713345408849, 17, 63, 8219963609428656128, 6879779418041552998)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 63 \> 0
- ?row must be a number
- 18 = 17 + 1
- ?most must be a number or a date
- 18 \<= 30
- ?left must be a number
- 31 = (63 - mod(63, 2)) / 2
- ?right must be a number
- 16439927218857312256 = 8219963609428656128 + 8219963609428656128
- ?before must be a number
- 15099743027470209126 = 6879779418041552998 + mod(63, 2) \* 8219963609428656128

### row(8367238, 62713345408849, 17, 63, 8219963609428656128, 6879779418041552998)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 16, ?left = 127, ?right = 4109981804714328064, ?before = 2769797613327224934, ?most = 30, ?next = 17, ?half = 63, ?double = 8219963609428656128, ?sum = 6879779418041552998

- row(8367238, 62713345408849, 16, 127, 4109981804714328064, 2769797613327224934)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 127 \> 0
- ?row must be a number
- 17 = 16 + 1
- ?most must be a number or a date
- 17 \<= 30
- ?left must be a number
- 63 = (127 - mod(127, 2)) / 2
- ?right must be a number
- 8219963609428656128 = 4109981804714328064 + 4109981804714328064
- ?before must be a number
- 6879779418041552998 = 2769797613327224934 + mod(127, 2) \* 4109981804714328064

### row(8367238, 62713345408849, 16, 127, 4109981804714328064, 2769797613327224934)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 15, ?left = 255, ?right = 2054990902357164032, ?before = 714806710970060902, ?most = 30, ?next = 16, ?half = 127, ?double = 4109981804714328064, ?sum = 2769797613327224934

- row(8367238, 62713345408849, 15, 255, 2054990902357164032, 714806710970060902)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 255 \> 0
- ?row must be a number
- 16 = 15 + 1
- ?most must be a number or a date
- 16 \<= 30
- ?left must be a number
- 127 = (255 - mod(255, 2)) / 2
- ?right must be a number
- 4109981804714328064 = 2054990902357164032 + 2054990902357164032
- ?before must be a number
- 2769797613327224934 = 714806710970060902 + mod(255, 2) \* 2054990902357164032

### row(8367238, 62713345408849, 15, 255, 2054990902357164032, 714806710970060902)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 14, ?left = 510, ?right = 1027495451178582016, ?before = 714806710970060902, ?most = 30, ?next = 15, ?half = 255, ?double = 2054990902357164032, ?sum = 714806710970060902

- row(8367238, 62713345408849, 14, 510, 1027495451178582016, 714806710970060902)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 510 \> 0
- ?row must be a number
- 15 = 14 + 1
- ?most must be a number or a date
- 15 \<= 30
- ?left must be a number
- 255 = (510 - mod(510, 2)) / 2
- ?right must be a number
- 2054990902357164032 = 1027495451178582016 + 1027495451178582016
- ?before must be a number
- 714806710970060902 = 714806710970060902 + mod(510, 2) \* 1027495451178582016

### row(8367238, 62713345408849, 14, 510, 1027495451178582016, 714806710970060902)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 13, ?left = 1021, ?right = 513747725589291008, ?before = 201058985380769894, ?most = 30, ?next = 14, ?half = 510, ?double = 1027495451178582016, ?sum = 714806710970060902

- row(8367238, 62713345408849, 13, 1021, 513747725589291008, 201058985380769894)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1021 \> 0
- ?row must be a number
- 14 = 13 + 1
- ?most must be a number or a date
- 14 \<= 30
- ?left must be a number
- 510 = (1021 - mod(1021, 2)) / 2
- ?right must be a number
- 1027495451178582016 = 513747725589291008 + 513747725589291008
- ?before must be a number
- 714806710970060902 = 201058985380769894 + mod(1021, 2) \* 513747725589291008

### row(8367238, 62713345408849, 13, 1021, 513747725589291008, 201058985380769894)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 12, ?left = 2042, ?right = 256873862794645504, ?before = 201058985380769894, ?most = 30, ?next = 13, ?half = 1021, ?double = 513747725589291008, ?sum = 201058985380769894

- row(8367238, 62713345408849, 12, 2042, 256873862794645504, 201058985380769894)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 2042 \> 0
- ?row must be a number
- 13 = 12 + 1
- ?most must be a number or a date
- 13 \<= 30
- ?left must be a number
- 1021 = (2042 - mod(2042, 2)) / 2
- ?right must be a number
- 513747725589291008 = 256873862794645504 + 256873862794645504
- ?before must be a number
- 201058985380769894 = 201058985380769894 + mod(2042, 2) \* 256873862794645504

### row(8367238, 62713345408849, 12, 2042, 256873862794645504, 201058985380769894)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 11, ?left = 4085, ?right = 128436931397322752, ?before = 72622053983447142, ?most = 30, ?next = 12, ?half = 2042, ?double = 256873862794645504, ?sum = 201058985380769894

- row(8367238, 62713345408849, 11, 4085, 128436931397322752, 72622053983447142)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 4085 \> 0
- ?row must be a number
- 12 = 11 + 1
- ?most must be a number or a date
- 12 \<= 30
- ?left must be a number
- 2042 = (4085 - mod(4085, 2)) / 2
- ?right must be a number
- 256873862794645504 = 128436931397322752 + 128436931397322752
- ?before must be a number
- 201058985380769894 = 72622053983447142 + mod(4085, 2) \* 128436931397322752

### row(8367238, 62713345408849, 11, 4085, 128436931397322752, 72622053983447142)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 10, ?left = 8171, ?right = 64218465698661376, ?before = 8403588284785766, ?most = 30, ?next = 11, ?half = 4085, ?double = 128436931397322752, ?sum = 72622053983447142

- row(8367238, 62713345408849, 10, 8171, 64218465698661376, 8403588284785766)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 8171 \> 0
- ?row must be a number
- 11 = 10 + 1
- ?most must be a number or a date
- 11 \<= 30
- ?left must be a number
- 4085 = (8171 - mod(8171, 2)) / 2
- ?right must be a number
- 128436931397322752 = 64218465698661376 + 64218465698661376
- ?before must be a number
- 72622053983447142 = 8403588284785766 + mod(8171, 2) \* 64218465698661376

### row(8367238, 62713345408849, 10, 8171, 64218465698661376, 8403588284785766)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 9, ?left = 16342, ?right = 32109232849330688, ?before = 8403588284785766, ?most = 30, ?next = 10, ?half = 8171, ?double = 64218465698661376, ?sum = 8403588284785766

- row(8367238, 62713345408849, 9, 16342, 32109232849330688, 8403588284785766)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 16342 \> 0
- ?row must be a number
- 10 = 9 + 1
- ?most must be a number or a date
- 10 \<= 30
- ?left must be a number
- 8171 = (16342 - mod(16342, 2)) / 2
- ?right must be a number
- 64218465698661376 = 32109232849330688 + 32109232849330688
- ?before must be a number
- 8403588284785766 = 8403588284785766 + mod(16342, 2) \* 32109232849330688

### row(8367238, 62713345408849, 9, 16342, 32109232849330688, 8403588284785766)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 8, ?left = 32684, ?right = 16054616424665344, ?before = 8403588284785766, ?most = 30, ?next = 9, ?half = 16342, ?double = 32109232849330688, ?sum = 8403588284785766

- row(8367238, 62713345408849, 8, 32684, 16054616424665344, 8403588284785766)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 32684 \> 0
- ?row must be a number
- 9 = 8 + 1
- ?most must be a number or a date
- 9 \<= 30
- ?left must be a number
- 16342 = (32684 - mod(32684, 2)) / 2
- ?right must be a number
- 32109232849330688 = 16054616424665344 + 16054616424665344
- ?before must be a number
- 8403588284785766 = 8403588284785766 + mod(32684, 2) \* 16054616424665344

### row(8367238, 62713345408849, 8, 32684, 16054616424665344, 8403588284785766)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 7, ?left = 65369, ?right = 8027308212332672, ?before = 376280072453094, ?most = 30, ?next = 8, ?half = 32684, ?double = 16054616424665344, ?sum = 8403588284785766

- row(8367238, 62713345408849, 7, 65369, 8027308212332672, 376280072453094)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 65369 \> 0
- ?row must be a number
- 8 = 7 + 1
- ?most must be a number or a date
- 8 \<= 30
- ?left must be a number
- 32684 = (65369 - mod(65369, 2)) / 2
- ?right must be a number
- 16054616424665344 = 8027308212332672 + 8027308212332672
- ?before must be a number
- 8403588284785766 = 376280072453094 + mod(65369, 2) \* 8027308212332672

### row(8367238, 62713345408849, 7, 65369, 8027308212332672, 376280072453094)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 6, ?left = 130738, ?right = 4013654106166336, ?before = 376280072453094, ?most = 30, ?next = 7, ?half = 65369, ?double = 8027308212332672, ?sum = 376280072453094

- row(8367238, 62713345408849, 6, 130738, 4013654106166336, 376280072453094)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 130738 \> 0
- ?row must be a number
- 7 = 6 + 1
- ?most must be a number or a date
- 7 \<= 30
- ?left must be a number
- 65369 = (130738 - mod(130738, 2)) / 2
- ?right must be a number
- 8027308212332672 = 4013654106166336 + 4013654106166336
- ?before must be a number
- 376280072453094 = 376280072453094 + mod(130738, 2) \* 4013654106166336

### row(8367238, 62713345408849, 6, 130738, 4013654106166336, 376280072453094)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 5, ?left = 261476, ?right = 2006827053083168, ?before = 376280072453094, ?most = 30, ?next = 6, ?half = 130738, ?double = 4013654106166336, ?sum = 376280072453094

- row(8367238, 62713345408849, 5, 261476, 2006827053083168, 376280072453094)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 261476 \> 0
- ?row must be a number
- 6 = 5 + 1
- ?most must be a number or a date
- 6 \<= 30
- ?left must be a number
- 130738 = (261476 - mod(261476, 2)) / 2
- ?right must be a number
- 4013654106166336 = 2006827053083168 + 2006827053083168
- ?before must be a number
- 376280072453094 = 376280072453094 + mod(261476, 2) \* 2006827053083168

### row(8367238, 62713345408849, 5, 261476, 2006827053083168, 376280072453094)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 4, ?left = 522952, ?right = 1003413526541584, ?before = 376280072453094, ?most = 30, ?next = 5, ?half = 261476, ?double = 2006827053083168, ?sum = 376280072453094

- row(8367238, 62713345408849, 4, 522952, 1003413526541584, 376280072453094)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 522952 \> 0
- ?row must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 30
- ?left must be a number
- 261476 = (522952 - mod(522952, 2)) / 2
- ?right must be a number
- 2006827053083168 = 1003413526541584 + 1003413526541584
- ?before must be a number
- 376280072453094 = 376280072453094 + mod(522952, 2) \* 1003413526541584

### row(8367238, 62713345408849, 4, 522952, 1003413526541584, 376280072453094)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 3, ?left = 1045904, ?right = 501706763270792, ?before = 376280072453094, ?most = 30, ?next = 4, ?half = 522952, ?double = 1003413526541584, ?sum = 376280072453094

- row(8367238, 62713345408849, 3, 1045904, 501706763270792, 376280072453094)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1045904 \> 0
- ?row must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 30
- ?left must be a number
- 522952 = (1045904 - mod(1045904, 2)) / 2
- ?right must be a number
- 1003413526541584 = 501706763270792 + 501706763270792
- ?before must be a number
- 376280072453094 = 376280072453094 + mod(1045904, 2) \* 501706763270792

### row(8367238, 62713345408849, 3, 1045904, 501706763270792, 376280072453094)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 2, ?left = 2091809, ?right = 250853381635396, ?before = 125426690817698, ?most = 30, ?next = 3, ?half = 1045904, ?double = 501706763270792, ?sum = 376280072453094

- row(8367238, 62713345408849, 2, 2091809, 250853381635396, 125426690817698)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 2091809 \> 0
- ?row must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 30
- ?left must be a number
- 1045904 = (2091809 - mod(2091809, 2)) / 2
- ?right must be a number
- 501706763270792 = 250853381635396 + 250853381635396
- ?before must be a number
- 376280072453094 = 125426690817698 + mod(2091809, 2) \* 250853381635396

### row(8367238, 62713345408849, 2, 2091809, 250853381635396, 125426690817698)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 1, ?left = 4183619, ?right = 125426690817698, ?before = 0, ?most = 30, ?next = 2, ?half = 2091809, ?double = 250853381635396, ?sum = 125426690817698

- row(8367238, 62713345408849, 1, 4183619, 125426690817698, 0)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 4183619 \> 0
- ?row must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 30
- ?left must be a number
- 2091809 = (4183619 - mod(4183619, 2)) / 2
- ?right must be a number
- 250853381635396 = 125426690817698 + 125426690817698
- ?before must be a number
- 125426690817698 = 0 + mod(4183619, 2) \* 125426690817698

### row(8367238, 62713345408849, 1, 4183619, 125426690817698, 0)

Clause 10, line 33:

?a = 8367238, ?b = 62713345408849, ?row = 0, ?left = 8367238, ?right = 62713345408849, ?before = 0, ?most = 30, ?next = 1, ?half = 4183619, ?double = 125426690817698, ?sum = 0

- row(8367238, 62713345408849, 0, 8367238, 62713345408849, 0)
- rows(product, 30)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 8367238 \> 0
- ?row must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 30
- ?left must be a number
- 4183619 = (8367238 - mod(8367238, 2)) / 2
- ?right must be a number
- 125426690817698 = 62713345408849 + 62713345408849
- ?before must be a number
- 0 = 0 + mod(8367238, 2) \* 62713345408849

### row(8367238, 62713345408849, 0, 8367238, 62713345408849, 0)

Clause 9, line 27:

?a = 8367238, ?b = 62713345408849

- task(8367238, 62713345408849)

### question 2(238, 13, 7861409907565911395902147452928)

Clause 17, line 72:

?base = 238, ?n = 13, ?result = 7861409907565911395902147452928

- raised(238, 13, 7861409907565911395902147452928)

### raised(238, 13, 7861409907565911395902147452928)

Clause 14, line 65:

?base = 238, ?n = 13, ?row = 4, ?squared = 105981805267390909456056535197029564416, ?result = 7861409907565911395902147452928

- square(238, 13, 4, 0, 105981805267390909456056535197029564416, 7861409907565911395902147452928)

### square(238, 13, 4, 0, 105981805267390909456056535197029564416, 7861409907565911395902147452928)

Clause 13, line 54:

?base = 238, ?n = 13, ?row = 3, ?left = 1, ?right = 10294746488738365696, ?before = 763633171168, ?most = 6, ?next = 4, ?half = 0, ?squared = 105981805267390909456056535197029564416, ?result = 7861409907565911395902147452928

- square(238, 13, 3, 1, 10294746488738365696, 763633171168)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?row must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 6
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?right must be a number
- 105981805267390909456056535197029564416 = 10294746488738365696 \* 10294746488738365696
- ?before must be a number
- 7861409907565911395902147452928 = 763633171168 \* 10294746488738365696 ^ mod(1, 2)

### square(238, 13, 3, 1, 10294746488738365696, 763633171168)

Clause 13, line 54:

?base = 238, ?n = 13, ?row = 2, ?left = 3, ?right = 3208542736, ?before = 238, ?most = 6, ?next = 3, ?half = 1, ?squared = 10294746488738365696, ?result = 763633171168

- square(238, 13, 2, 3, 3208542736, 238)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?row must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 6
- ?left must be a number
- 1 = (3 - mod(3, 2)) / 2
- ?right must be a number
- 10294746488738365696 = 3208542736 \* 3208542736
- ?before must be a number
- 763633171168 = 238 \* 3208542736 ^ mod(3, 2)

### square(238, 13, 2, 3, 3208542736, 238)

Clause 13, line 54:

?base = 238, ?n = 13, ?row = 1, ?left = 6, ?right = 56644, ?before = 238, ?most = 6, ?next = 2, ?half = 3, ?squared = 3208542736, ?result = 238

- square(238, 13, 1, 6, 56644, 238)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?row must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 6
- ?left must be a number
- 3 = (6 - mod(6, 2)) / 2
- ?right must be a number
- 3208542736 = 56644 \* 56644
- ?before must be a number
- 238 = 238 \* 56644 ^ mod(6, 2)

### square(238, 13, 1, 6, 56644, 238)

Clause 13, line 54:

?base = 238, ?n = 13, ?row = 0, ?left = 13, ?right = 238, ?before = 1, ?most = 6, ?next = 1, ?half = 6, ?squared = 56644, ?result = 238

- square(238, 13, 0, 13, 238, 1)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 13 \> 0
- ?row must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 6
- ?left must be a number
- 6 = (13 - mod(13, 2)) / 2
- ?right must be a number
- 56644 = 238 \* 238
- ?before must be a number
- 238 = 1 \* 238 ^ mod(13, 2)

### square(238, 13, 0, 13, 238, 1)

Clause 12, line 50:

?base = 238, ?n = 13

- power(238, 13)

### question 2(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

Clause 17, line 72:

?base = 8367238, ?n = 27, ?result = 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792

- raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

Clause 14, line 65:

?base = 8367238, ?n = 27, ?row = 5, ?squared = 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, ?result = 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792

- square(8367238, 27, 5, 0, 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### square(8367238, 27, 5, 0, 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

Clause 13, line 54:

?base = 8367238, ?n = 27, ?row = 4, ?left = 1, ?right = 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, ?before = 14073539807536967288468717458211486505014018662070515700910837476534267533312, ?most = 6, ?next = 5, ?half = 0, ?squared = 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, ?result = 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792

- square(8367238, 27, 4, 1, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 14073539807536967288468717458211486505014018662070515700910837476534267533312)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 1 \> 0
- ?row must be a number
- 5 = 4 + 1
- ?most must be a number or a date
- 5 \<= 6
- ?left must be a number
- 0 = (1 - mod(1, 2)) / 2
- ?right must be a number
- 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056 = 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416 \* 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416
- ?before must be a number
- 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792 = 14073539807536967288468717458211486505014018662070515700910837476534267533312 \* 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416 ^ mod(1, 2)

### square(8367238, 27, 4, 1, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 14073539807536967288468717458211486505014018662070515700910837476534267533312)

Clause 13, line 54:

?base = 8367238, ?n = 27, ?row = 3, ?left = 3, ?right = 24024644987734725348368664564917173274587609735958077696, ?before = 585795953060780525272, ?most = 6, ?next = 4, ?half = 1, ?squared = 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, ?result = 14073539807536967288468717458211486505014018662070515700910837476534267533312

- square(8367238, 27, 3, 3, 24024644987734725348368664564917173274587609735958077696, 585795953060780525272)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 3 \> 0
- ?row must be a number
- 4 = 3 + 1
- ?most must be a number or a date
- 4 \<= 6
- ?left must be a number
- 1 = (3 - mod(3, 2)) / 2
- ?right must be a number
- 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416 = 24024644987734725348368664564917173274587609735958077696 \* 24024644987734725348368664564917173274587609735958077696
- ?before must be a number
- 14073539807536967288468717458211486505014018662070515700910837476534267533312 = 585795953060780525272 \* 24024644987734725348368664564917173274587609735958077696 ^ mod(3, 2)

### square(8367238, 27, 3, 3, 24024644987734725348368664564917173274587609735958077696, 585795953060780525272)

Clause 13, line 54:

?base = 8367238, ?n = 27, ?row = 2, ?left = 6, ?right = 4901494158696379120715838736, ?before = 585795953060780525272, ?most = 6, ?next = 3, ?half = 3, ?squared = 24024644987734725348368664564917173274587609735958077696, ?result = 585795953060780525272

- square(8367238, 27, 2, 6, 4901494158696379120715838736, 585795953060780525272)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 6 \> 0
- ?row must be a number
- 3 = 2 + 1
- ?most must be a number or a date
- 3 \<= 6
- ?left must be a number
- 3 = (6 - mod(6, 2)) / 2
- ?right must be a number
- 24024644987734725348368664564917173274587609735958077696 = 4901494158696379120715838736 \* 4901494158696379120715838736
- ?before must be a number
- 585795953060780525272 = 585795953060780525272 \* 4901494158696379120715838736 ^ mod(6, 2)

### square(8367238, 27, 2, 6, 4901494158696379120715838736, 585795953060780525272)

Clause 13, line 54:

?base = 8367238, ?n = 27, ?row = 1, ?left = 13, ?right = 70010671748644, ?before = 8367238, ?most = 6, ?next = 2, ?half = 6, ?squared = 4901494158696379120715838736, ?result = 585795953060780525272

- square(8367238, 27, 1, 13, 70010671748644, 8367238)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 13 \> 0
- ?row must be a number
- 2 = 1 + 1
- ?most must be a number or a date
- 2 \<= 6
- ?left must be a number
- 6 = (13 - mod(13, 2)) / 2
- ?right must be a number
- 4901494158696379120715838736 = 70010671748644 \* 70010671748644
- ?before must be a number
- 585795953060780525272 = 8367238 \* 70010671748644 ^ mod(13, 2)

### square(8367238, 27, 1, 13, 70010671748644, 8367238)

Clause 13, line 54:

?base = 8367238, ?n = 27, ?row = 0, ?left = 27, ?right = 8367238, ?before = 1, ?most = 6, ?next = 1, ?half = 13, ?squared = 70010671748644, ?result = 8367238

- square(8367238, 27, 0, 27, 8367238, 1)
- rows(power, 6)
- ?row must be a whole number, because it counts
- ?left must be a number or a date
- 27 \> 0
- ?row must be a number
- 1 = 0 + 1
- ?most must be a number or a date
- 1 \<= 6
- ?left must be a number
- 13 = (27 - mod(27, 2)) / 2
- ?right must be a number
- 70010671748644 = 8367238 \* 8367238
- ?before must be a number
- 8367238 = 1 \* 8367238 ^ mod(27, 2)

### square(8367238, 27, 0, 27, 8367238, 1)

Clause 12, line 50:

?base = 8367238, ?n = 27

- power(8367238, 27)

### check 1 holds(0, 7, 0)

Clause 19, line 78:

?a = 0, ?b = 7, ?sum = 0

- product(0, 7, 0)
- task(0, 7)
- ?sum must be a number
- ?a must be a number
- ?b must be a number
- 0 = 0 \* 7

### check 1 holds(13, 238, 3094)

Clause 19, line 78:

?a = 13, ?b = 238, ?sum = 3094

- product(13, 238, 3094)
- task(13, 238)
- ?sum must be a number
- ?a must be a number
- ?b must be a number
- 3094 = 13 \* 238

### check 1 holds(2713, 8367238, 22700316694)

Clause 19, line 78:

?a = 2713, ?b = 8367238, ?sum = 22700316694

- product(2713, 8367238, 22700316694)
- task(2713, 8367238)
- ?sum must be a number
- ?a must be a number
- ?b must be a number
- 22700316694 = 2713 \* 8367238

### check 1 holds(8367238, 62713345408849, 524737486812046889062)

Clause 19, line 78:

?a = 8367238, ?b = 62713345408849, ?sum = 524737486812046889062

- product(8367238, 62713345408849, 524737486812046889062)
- task(8367238, 62713345408849)
- ?sum must be a number
- ?a must be a number
- ?b must be a number
- 524737486812046889062 = 8367238 \* 62713345408849

### check 2 holds(238, 13, 7861409907565911395902147452928)

Clause 23, line 83:

?base = 238, ?n = 13, ?result = 7861409907565911395902147452928

- raised(238, 13, 7861409907565911395902147452928)
- power(238, 13)
- ?result must be a number
- ?base must be a number
- ?n must be a number
- 7861409907565911395902147452928 = 238 ^ 13

### check 2 holds(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

Clause 23, line 83:

?base = 8367238, ?n = 27, ?result = 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792

- raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)
- power(8367238, 27)
- ?result must be a number
- ?base must be a number
- ?n must be a number
- 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792 = 8367238 ^ 27

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(0, 7, 0)
- question 1(13, 238, 3094)
- question 1(2713, 8367238, 22700316694)
- question 1(8367238, 62713345408849, 524737486812046889062)

### product(?A, ?B, ?C)

- product(0, 7, 0)
- product(13, 238, 3094)
- product(2713, 8367238, 22700316694)
- product(8367238, 62713345408849, 524737486812046889062)

### row(?A, ?B, ?C, ?D, ?E, ?F)

- row(13, 238, 0, 13, 238, 0)
- row(0, 7, 0, 0, 7, 0)
- row(2713, 8367238, 0, 2713, 8367238, 0)
- row(8367238, 62713345408849, 0, 8367238, 62713345408849, 0)
- row(13, 238, 1, 6, 476, 238)
- row(2713, 8367238, 1, 1356, 16734476, 8367238)
- row(8367238, 62713345408849, 1, 4183619, 125426690817698, 0)
- row(13, 238, 2, 3, 952, 238)
- row(2713, 8367238, 2, 678, 33468952, 8367238)
- row(8367238, 62713345408849, 2, 2091809, 250853381635396, 125426690817698)
- row(13, 238, 3, 1, 1904, 1190)
- row(2713, 8367238, 3, 339, 66937904, 8367238)
- row(8367238, 62713345408849, 3, 1045904, 501706763270792, 376280072453094)
- row(13, 238, 4, 0, 3808, 3094)
- row(2713, 8367238, 4, 169, 133875808, 75305142)
- row(8367238, 62713345408849, 4, 522952, 1003413526541584, 376280072453094)
- row(2713, 8367238, 5, 84, 267751616, 209180950)
- row(8367238, 62713345408849, 5, 261476, 2006827053083168, 376280072453094)
- row(2713, 8367238, 6, 42, 535503232, 209180950)
- row(8367238, 62713345408849, 6, 130738, 4013654106166336, 376280072453094)
- row(2713, 8367238, 7, 21, 1071006464, 209180950)
- row(8367238, 62713345408849, 7, 65369, 8027308212332672, 376280072453094)
- row(2713, 8367238, 8, 10, 2142012928, 1280187414)
- row(8367238, 62713345408849, 8, 32684, 16054616424665344, 8403588284785766)
- row(2713, 8367238, 9, 5, 4284025856, 1280187414)
- row(8367238, 62713345408849, 9, 16342, 32109232849330688, 8403588284785766)
- row(2713, 8367238, 10, 2, 8568051712, 5564213270)
- row(8367238, 62713345408849, 10, 8171, 64218465698661376, 8403588284785766)
- row(2713, 8367238, 11, 1, 17136103424, 5564213270)
- row(8367238, 62713345408849, 11, 4085, 128436931397322752, 72622053983447142)
- row(2713, 8367238, 12, 0, 34272206848, 22700316694)
- row(8367238, 62713345408849, 12, 2042, 256873862794645504, 201058985380769894)
- row(8367238, 62713345408849, 13, 1021, 513747725589291008, 201058985380769894)
- row(8367238, 62713345408849, 14, 510, 1027495451178582016, 714806710970060902)
- row(8367238, 62713345408849, 15, 255, 2054990902357164032, 714806710970060902)
- row(8367238, 62713345408849, 16, 127, 4109981804714328064, 2769797613327224934)
- row(8367238, 62713345408849, 17, 63, 8219963609428656128, 6879779418041552998)
- row(8367238, 62713345408849, 18, 31, 16439927218857312256, 15099743027470209126)
- row(8367238, 62713345408849, 19, 15, 32879854437714624512, 31539670246327521382)
- row(8367238, 62713345408849, 20, 7, 65759708875429249024, 64419524684042145894)
- row(8367238, 62713345408849, 21, 3, 131519417750858498048, 130179233559471394918)
- row(8367238, 62713345408849, 22, 1, 263038835501716996096, 261698651310329892966)
- row(8367238, 62713345408849, 23, 0, 526077671003433992192, 524737486812046889062)

### question 2(?A, ?B, ?C)

- question 2(238, 13, 7861409907565911395902147452928)
- question 2(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### raised(?A, ?B, ?C)

- raised(238, 13, 7861409907565911395902147452928)
- raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### square(?A, ?B, ?C, ?D, ?E, ?F)

- square(238, 13, 0, 13, 238, 1)
- square(8367238, 27, 0, 27, 8367238, 1)
- square(238, 13, 1, 6, 56644, 238)
- square(8367238, 27, 1, 13, 70010671748644, 8367238)
- square(238, 13, 2, 3, 3208542736, 238)
- square(8367238, 27, 2, 6, 4901494158696379120715838736, 585795953060780525272)
- square(238, 13, 3, 1, 10294746488738365696, 763633171168)
- square(8367238, 27, 3, 3, 24024644987734725348368664564917173274587609735958077696, 585795953060780525272)
- square(238, 13, 4, 0, 105981805267390909456056535197029564416, 7861409907565911395902147452928)
- square(8367238, 27, 4, 1, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 14073539807536967288468717458211486505014018662070515700910837476534267533312)
- square(8367238, 27, 5, 0, 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(0, 7, 0)
- check 1 holds(13, 238, 3094)
- check 1 holds(2713, 8367238, 22700316694)
- check 1 holds(8367238, 62713345408849, 524737486812046889062)

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(238, 13, 7861409907565911395902147452928)
- check 2 holds(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### check 2 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(0, 7, 0)
- question 1(13, 238, 3094)
- question 1(2713, 8367238, 22700316694)
- question 1(8367238, 62713345408849, 524737486812046889062)

### product(?D, ?E, ?F)

- product(0, 7, 0)
- product(13, 238, 3094)
- product(2713, 8367238, 22700316694)
- product(8367238, 62713345408849, 524737486812046889062)

### row(?G, ?H, ?I, 0, ?J, ?K)

- row(0, 7, 0, 0, 7, 0)
- row(13, 238, 4, 0, 3808, 3094)
- row(2713, 8367238, 12, 0, 34272206848, 22700316694)
- row(8367238, 62713345408849, 23, 0, 526077671003433992192, 524737486812046889062)

### row(?L, ?M, ?N, ?O, ?P, ?Q)

- row(13, 238, 0, 13, 238, 0)
- row(0, 7, 0, 0, 7, 0)
- row(2713, 8367238, 0, 2713, 8367238, 0)
- row(8367238, 62713345408849, 0, 8367238, 62713345408849, 0)
- row(13, 238, 1, 6, 476, 238)
- row(2713, 8367238, 1, 1356, 16734476, 8367238)
- row(8367238, 62713345408849, 1, 4183619, 125426690817698, 0)
- row(13, 238, 2, 3, 952, 238)
- row(2713, 8367238, 2, 678, 33468952, 8367238)
- row(8367238, 62713345408849, 2, 2091809, 250853381635396, 125426690817698)
- row(13, 238, 3, 1, 1904, 1190)
- row(2713, 8367238, 3, 339, 66937904, 8367238)
- row(8367238, 62713345408849, 3, 1045904, 501706763270792, 376280072453094)
- row(13, 238, 4, 0, 3808, 3094)
- row(2713, 8367238, 4, 169, 133875808, 75305142)
- row(8367238, 62713345408849, 4, 522952, 1003413526541584, 376280072453094)
- row(2713, 8367238, 5, 84, 267751616, 209180950)
- row(8367238, 62713345408849, 5, 261476, 2006827053083168, 376280072453094)
- row(2713, 8367238, 6, 42, 535503232, 209180950)
- row(8367238, 62713345408849, 6, 130738, 4013654106166336, 376280072453094)
- row(2713, 8367238, 7, 21, 1071006464, 209180950)
- row(8367238, 62713345408849, 7, 65369, 8027308212332672, 376280072453094)
- row(2713, 8367238, 8, 10, 2142012928, 1280187414)
- row(8367238, 62713345408849, 8, 32684, 16054616424665344, 8403588284785766)
- row(2713, 8367238, 9, 5, 4284025856, 1280187414)
- row(8367238, 62713345408849, 9, 16342, 32109232849330688, 8403588284785766)
- row(2713, 8367238, 10, 2, 8568051712, 5564213270)
- row(8367238, 62713345408849, 10, 8171, 64218465698661376, 8403588284785766)
- row(2713, 8367238, 11, 1, 17136103424, 5564213270)
- row(8367238, 62713345408849, 11, 4085, 128436931397322752, 72622053983447142)
- row(2713, 8367238, 12, 0, 34272206848, 22700316694)
- row(8367238, 62713345408849, 12, 2042, 256873862794645504, 201058985380769894)
- row(8367238, 62713345408849, 13, 1021, 513747725589291008, 201058985380769894)
- row(8367238, 62713345408849, 14, 510, 1027495451178582016, 714806710970060902)
- row(8367238, 62713345408849, 15, 255, 2054990902357164032, 714806710970060902)
- row(8367238, 62713345408849, 16, 127, 4109981804714328064, 2769797613327224934)
- row(8367238, 62713345408849, 17, 63, 8219963609428656128, 6879779418041552998)
- row(8367238, 62713345408849, 18, 31, 16439927218857312256, 15099743027470209126)
- row(8367238, 62713345408849, 19, 15, 32879854437714624512, 31539670246327521382)
- row(8367238, 62713345408849, 20, 7, 65759708875429249024, 64419524684042145894)
- row(8367238, 62713345408849, 21, 3, 131519417750858498048, 130179233559471394918)
- row(8367238, 62713345408849, 22, 1, 263038835501716996096, 261698651310329892966)
- row(8367238, 62713345408849, 23, 0, 526077671003433992192, 524737486812046889062)

### md:ordered(13)

Yes.

### md:number(13)

Yes.

### md:compare(gt, 13, 0)

Yes.

### md:order(13, 0, ?R)

- md:order(13, 0, "\>")

### md:srl\_compare(13, 0, ?S)

- md:srl\_compare(13, 0, "\>")

### md:number(0)

Yes.

### md:is(?T, md:native(`add(0, 1)`, \[0\]))

- md:is(1, md:native(`add(0, 1)`, \[0\]))

### md:eval(md:native(`add(0, 1)`, \[0\]), ?U)

- md:eval(md:native(`add(0, 1)`, \[0\]), 1)

### md:all\_native(\[0\])

Yes.

### md:ordered(30)

Yes.

### md:number(30)

Yes.

### md:compare(le, 1, 30)

Yes.

### md:order(1, 30, ?V)

- md:order(1, 30, "\<")

### md:srl\_compare(1, 30, ?W)

- md:srl\_compare(1, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(13, mod(13, 2)), [13]), 2)`)

- md:is(6, `div(struct('md:native', sub(13, mod(13, 2)), [13]), 2)`)

### md:eval(`div(struct('md:native', sub(13, mod(13, 2)), [13]), 2)`, ?Y)

- md:eval(`div(struct('md:native', sub(13, mod(13, 2)), [13]), 2)`, 6)

### md:eval\_args(\[md:native(`sub(13, mod(13, 2))`, \[13\]), 2\], ?Z)

- md:eval\_args(\[md:native(`sub(13, mod(13, 2))`, \[13\]), 2\], \[12, 2\])

### md:eval(md:native(`sub(13, mod(13, 2))`, \[13\]), ?A1)

- md:eval(md:native(`sub(13, mod(13, 2))`, \[13\]), 12)

### md:all\_native(\[13\])

Yes.

### md:apply(div, \[12, 2\], ?B1)

- md:apply(div, \[12, 2\], 6)

### md:calculate(div, \[12, 2\], ?C1)

- md:calculate(div, \[12, 2\], 6)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(D1, E1)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(2, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_places(1, 6, ?F1)

- md:srl\_decimal\_places(1, 6, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?G1, ?H1)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?I1, ?J1)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?K1, ?L1)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?M1, ?N1)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 6, 1, 0, 0, ?O1)

- md:srl\_decimal\_precision(1, 6, 1, 0, 0, 0)

### md:srl\_decimal\_round(6, 0, 1, ?P1)

- md:srl\_decimal\_round(6, 0, 1, 6)

### md:srl\_decimal\_round\_(-1, 6, ?Q1)

- md:srl\_decimal\_round\_(-1, 6, 6)

### md:srl\_decimal\_quotient\_sign(12, 2, 6, ?R1)

- md:srl\_decimal\_quotient\_sign(12, 2, 6, 6)

### md:srl\_float\_operand(`decimal(12, 0)`)

No.

### md:shortest(6, 0, ?S1)

- md:shortest(6, 0, 6)

### md:number(238)

Yes.

### md:is(?T1, md:native(`add(238, 238)`, \[238\]))

- md:is(476, md:native(`add(238, 238)`, \[238\]))

### md:eval(md:native(`add(238, 238)`, \[238\]), ?U1)

- md:eval(md:native(`add(238, 238)`, \[238\]), 476)

### md:all\_native(\[238\])

Yes.

### md:is(?V1, md:native(`add(0, mul(mod(13, 2), 238))`, \[0, 13, 238\]))

- md:is(238, md:native(`add(0, mul(mod(13, 2), 238))`, \[0, 13, 238\]))

### md:eval(md:native(`add(0, mul(mod(13, 2), 238))`, \[0, 13, 238\]), ?W1)

- md:eval(md:native(`add(0, mul(mod(13, 2), 238))`, \[0, 13, 238\]), 238)

### md:all\_native(\[0, 13, 238\])

Yes.

### md:ordered(0)

Yes.

### md:compare(gt, 0, 0)

No.

### md:order(0, 0, ?X1)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?Y1)

- md:srl\_compare(0, 0, "=")

### md:ordered(2713)

Yes.

### md:number(2713)

Yes.

### md:compare(gt, 2713, 0)

Yes.

### md:order(2713, 0, ?Z1)

- md:order(2713, 0, "\>")

### md:srl\_compare(2713, 0, ?A2)

- md:srl\_compare(2713, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(2713, mod(2713, 2)), [2713]), 2)`)

- md:is(1356, `div(struct('md:native', sub(2713, mod(2713, 2)), [2713]), 2)`)

### md:eval(`div(struct('md:native', sub(2713, mod(2713, 2)), [2713]), 2)`, ?B2)

- md:eval(`div(struct('md:native', sub(2713, mod(2713, 2)), [2713]), 2)`, 1356)

### md:eval\_args(\[md:native(`sub(2713, mod(2713, 2))`, \[2713\]), 2\], ?C2)

- md:eval\_args(\[md:native(`sub(2713, mod(2713, 2))`, \[2713\]), 2\], \[2712, 2\])

### md:eval(md:native(`sub(2713, mod(2713, 2))`, \[2713\]), ?D2)

- md:eval(md:native(`sub(2713, mod(2713, 2))`, \[2713\]), 2712)

### md:all\_native(\[2713\])

Yes.

### md:apply(div, \[2712, 2\], ?E2)

- md:apply(div, \[2712, 2\], 1356)

### md:calculate(div, \[2712, 2\], ?F2)

- md:calculate(div, \[2712, 2\], 1356)

### md:srl\_calculate(div, `decimal(2712, 0)`, `decimal(2, 0)`, `decimal(G2, H2)`)

- md:srl\_calculate(div, `decimal(2712, 0)`, `decimal(2, 0)`, `decimal(1356, 0)`)

### md:srl\_decimal\_places(1, 1356, ?I2)

- md:srl\_decimal\_places(1, 1356, 0)

### md:srl\_decimal\_precision(1, 1356, 1, 0, 0, ?J2)

- md:srl\_decimal\_precision(1, 1356, 1, 0, 0, 0)

### md:srl\_decimal\_round(1356, 0, 1, ?K2)

- md:srl\_decimal\_round(1356, 0, 1, 1356)

### md:srl\_decimal\_round\_(-1, 1356, ?L2)

- md:srl\_decimal\_round\_(-1, 1356, 1356)

### md:srl\_decimal\_quotient\_sign(2712, 2, 1356, ?M2)

- md:srl\_decimal\_quotient\_sign(2712, 2, 1356, 1356)

### md:srl\_float\_operand(`decimal(2712, 0)`)

No.

### md:shortest(1356, 0, ?N2)

- md:shortest(1356, 0, 1356)

### md:number(8367238)

Yes.

### md:is(?T1, md:native(`add(8367238, 8367238)`, \[8367238\]))

- md:is(16734476, md:native(`add(8367238, 8367238)`, \[8367238\]))

### md:eval(md:native(`add(8367238, 8367238)`, \[8367238\]), ?O2)

- md:eval(md:native(`add(8367238, 8367238)`, \[8367238\]), 16734476)

### md:all\_native(\[8367238\])

Yes.

### md:is(?V1, md:native(`add(0, mul(mod(2713, 2), 8367238))`, \[0, 2713, 8367238\]))

- md:is(8367238, md:native(`add(0, mul(mod(2713, 2), 8367238))`, \[0, 2713, 8367238\]))

### md:eval(md:native(`add(0, mul(mod(2713, 2), 8367238))`, \[0, 2713, 8367238\]), ?P2)

- md:eval(md:native(`add(0, mul(mod(2713, 2), 8367238))`, \[0, 2713, 8367238\]), 8367238)

### md:all\_native(\[0, 2713, 8367238\])

Yes.

### md:ordered(8367238)

Yes.

### md:compare(gt, 8367238, 0)

Yes.

### md:order(8367238, 0, ?Q2)

- md:order(8367238, 0, "\>")

### md:srl\_compare(8367238, 0, ?R2)

- md:srl\_compare(8367238, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(8367238, mod(8367238, 2)), [8367238]), 2)`)

- md:is(4183619, `div(struct('md:native', sub(8367238, mod(8367238, 2)), [8367238]), 2)`)

### md:eval(`div(struct('md:native', sub(8367238, mod(8367238, 2)), [8367238]), 2)`, ?S2)

- md:eval(`div(struct('md:native', sub(8367238, mod(8367238, 2)), [8367238]), 2)`, 4183619)

### md:eval\_args(\[md:native(`sub(8367238, mod(8367238, 2))`, \[8367238\]), 2\], ?T2)

- md:eval\_args(\[md:native(`sub(8367238, mod(8367238, 2))`, \[8367238\]), 2\], \[8367238, 2\])

### md:eval(md:native(`sub(8367238, mod(8367238, 2))`, \[8367238\]), ?U2)

- md:eval(md:native(`sub(8367238, mod(8367238, 2))`, \[8367238\]), 8367238)

### md:apply(div, \[8367238, 2\], ?V2)

- md:apply(div, \[8367238, 2\], 4183619)

### md:calculate(div, \[8367238, 2\], ?W2)

- md:calculate(div, \[8367238, 2\], 4183619)

### md:srl\_calculate(div, `decimal(8367238, 0)`, `decimal(2, 0)`, `decimal(X2, Y2)`)

- md:srl\_calculate(div, `decimal(8367238, 0)`, `decimal(2, 0)`, `decimal(4183619, 0)`)

### md:srl\_decimal\_places(1, 4183619, ?Z2)

- md:srl\_decimal\_places(1, 4183619, 0)

### md:srl\_decimal\_precision(1, 4183619, 1, 0, 0, ?A3)

- md:srl\_decimal\_precision(1, 4183619, 1, 0, 0, 0)

### md:srl\_decimal\_round(4183619, 0, 1, ?B3)

- md:srl\_decimal\_round(4183619, 0, 1, 4183619)

### md:srl\_decimal\_round\_(-1, 4183619, ?C3)

- md:srl\_decimal\_round\_(-1, 4183619, 4183619)

### md:srl\_decimal\_quotient\_sign(8367238, 2, 4183619, ?D3)

- md:srl\_decimal\_quotient\_sign(8367238, 2, 4183619, 4183619)

### md:srl\_float\_operand(`decimal(8367238, 0)`)

No.

### md:shortest(4183619, 0, ?E3)

- md:shortest(4183619, 0, 4183619)

### md:number(62713345408849)

Yes.

### md:is(?T1, md:native(`add(62713345408849, 62713345408849)`, \[62713345408849\]))

- md:is(125426690817698, md:native(`add(62713345408849, 62713345408849)`, \[62713345408849\]))

### md:eval(md:native(`add(62713345408849, 62713345408849)`, \[62713345408849\]), ?F3)

- md:eval(md:native(`add(62713345408849, 62713345408849)`, \[62713345408849\]), 125426690817698)

### md:all\_native(\[62713345408849\])

Yes.

### md:is(?V1, md:native(`add(0, mul(mod(8367238, 2), 62713345408849))`, \[0, 8367238, 62713345408849\]))

- md:is(0, md:native(`add(0, mul(mod(8367238, 2), 62713345408849))`, \[0, 8367238, 62713345408849\]))

### md:eval(md:native(`add(0, mul(mod(8367238, 2), 62713345408849))`, \[0, 8367238, 62713345408849\]), ?G3)

- md:eval(md:native(`add(0, mul(mod(8367238, 2), 62713345408849))`, \[0, 8367238, 62713345408849\]), 0)

### md:all\_native(\[0, 8367238, 62713345408849\])

Yes.

### md:ordered(6)

Yes.

### md:number(6)

Yes.

### md:compare(gt, 6, 0)

Yes.

### md:order(6, 0, ?H3)

- md:order(6, 0, "\>")

### md:srl\_compare(6, 0, ?I3)

- md:srl\_compare(6, 0, "\>")

### md:number(1)

Yes.

### md:is(?T, md:native(`add(1, 1)`, \[1\]))

- md:is(2, md:native(`add(1, 1)`, \[1\]))

### md:eval(md:native(`add(1, 1)`, \[1\]), ?J3)

- md:eval(md:native(`add(1, 1)`, \[1\]), 2)

### md:all\_native(\[1\])

Yes.

### md:compare(le, 2, 30)

Yes.

### md:order(2, 30, ?K3)

- md:order(2, 30, "\<")

### md:srl\_compare(2, 30, ?L3)

- md:srl\_compare(2, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`)

- md:is(3, `div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`)

### md:eval(`div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`, ?M3)

- md:eval(`div(struct('md:native', sub(6, mod(6, 2)), [6]), 2)`, 3)

### md:eval\_args(\[md:native(`sub(6, mod(6, 2))`, \[6\]), 2\], ?N3)

- md:eval\_args(\[md:native(`sub(6, mod(6, 2))`, \[6\]), 2\], \[6, 2\])

### md:eval(md:native(`sub(6, mod(6, 2))`, \[6\]), ?O3)

- md:eval(md:native(`sub(6, mod(6, 2))`, \[6\]), 6)

### md:all\_native(\[6\])

Yes.

### md:apply(div, \[6, 2\], ?P3)

- md:apply(div, \[6, 2\], 3)

### md:calculate(div, \[6, 2\], ?Q3)

- md:calculate(div, \[6, 2\], 3)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(R3, S3)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(2, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_places(1, 3, ?T3)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?U3)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?V3)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?W3)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(6, 2, 3, ?X3)

- md:srl\_decimal\_quotient\_sign(6, 2, 3, 3)

### md:srl\_float\_operand(`decimal(6, 0)`)

No.

### md:shortest(3, 0, ?Y3)

- md:shortest(3, 0, 3)

### md:number(476)

Yes.

### md:is(?T1, md:native(`add(476, 476)`, \[476\]))

- md:is(952, md:native(`add(476, 476)`, \[476\]))

### md:eval(md:native(`add(476, 476)`, \[476\]), ?Z3)

- md:eval(md:native(`add(476, 476)`, \[476\]), 952)

### md:all\_native(\[476\])

Yes.

### md:is(?V1, md:native(`add(238, mul(mod(6, 2), 476))`, \[238, 6, 476\]))

- md:is(238, md:native(`add(238, mul(mod(6, 2), 476))`, \[238, 6, 476\]))

### md:eval(md:native(`add(238, mul(mod(6, 2), 476))`, \[238, 6, 476\]), ?A4)

- md:eval(md:native(`add(238, mul(mod(6, 2), 476))`, \[238, 6, 476\]), 238)

### md:all\_native(\[238, 6, 476\])

Yes.

### md:ordered(1356)

Yes.

### md:number(1356)

Yes.

### md:compare(gt, 1356, 0)

Yes.

### md:order(1356, 0, ?B4)

- md:order(1356, 0, "\>")

### md:srl\_compare(1356, 0, ?C4)

- md:srl\_compare(1356, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(1356, mod(1356, 2)), [1356]), 2)`)

- md:is(678, `div(struct('md:native', sub(1356, mod(1356, 2)), [1356]), 2)`)

### md:eval(`div(struct('md:native', sub(1356, mod(1356, 2)), [1356]), 2)`, ?D4)

- md:eval(`div(struct('md:native', sub(1356, mod(1356, 2)), [1356]), 2)`, 678)

### md:eval\_args(\[md:native(`sub(1356, mod(1356, 2))`, \[1356\]), 2\], ?E4)

- md:eval\_args(\[md:native(`sub(1356, mod(1356, 2))`, \[1356\]), 2\], \[1356, 2\])

### md:eval(md:native(`sub(1356, mod(1356, 2))`, \[1356\]), ?F4)

- md:eval(md:native(`sub(1356, mod(1356, 2))`, \[1356\]), 1356)

### md:all\_native(\[1356\])

Yes.

### md:apply(div, \[1356, 2\], ?G4)

- md:apply(div, \[1356, 2\], 678)

### md:calculate(div, \[1356, 2\], ?H4)

- md:calculate(div, \[1356, 2\], 678)

### md:srl\_calculate(div, `decimal(1356, 0)`, `decimal(2, 0)`, `decimal(I4, J4)`)

- md:srl\_calculate(div, `decimal(1356, 0)`, `decimal(2, 0)`, `decimal(678, 0)`)

### md:srl\_decimal\_places(1, 678, ?K4)

- md:srl\_decimal\_places(1, 678, 0)

### md:srl\_decimal\_precision(1, 678, 1, 0, 0, ?L4)

- md:srl\_decimal\_precision(1, 678, 1, 0, 0, 0)

### md:srl\_decimal\_round(678, 0, 1, ?M4)

- md:srl\_decimal\_round(678, 0, 1, 678)

### md:srl\_decimal\_round\_(-1, 678, ?N4)

- md:srl\_decimal\_round\_(-1, 678, 678)

### md:srl\_decimal\_quotient\_sign(1356, 2, 678, ?O4)

- md:srl\_decimal\_quotient\_sign(1356, 2, 678, 678)

### md:srl\_float\_operand(`decimal(1356, 0)`)

No.

### md:shortest(678, 0, ?P4)

- md:shortest(678, 0, 678)

### md:number(16734476)

Yes.

### md:is(?T1, md:native(`add(16734476, 16734476)`, \[16734476\]))

- md:is(33468952, md:native(`add(16734476, 16734476)`, \[16734476\]))

### md:eval(md:native(`add(16734476, 16734476)`, \[16734476\]), ?Q4)

- md:eval(md:native(`add(16734476, 16734476)`, \[16734476\]), 33468952)

### md:all\_native(\[16734476\])

Yes.

### md:is(?V1, md:native(`add(8367238, mul(mod(1356, 2), 16734476))`, \[8367238, 1356, 16734476\]))

- md:is(8367238, md:native(`add(8367238, mul(mod(1356, 2), 16734476))`, \[8367238, 1356, 16734476\]))

### md:eval(md:native(`add(8367238, mul(mod(1356, 2), 16734476))`, \[8367238, 1356, 16734476\]), ?R4)

- md:eval(md:native(`add(8367238, mul(mod(1356, 2), 16734476))`, \[8367238, 1356, 16734476\]), 8367238)

### md:all\_native(\[8367238, 1356, 16734476\])

Yes.

### md:ordered(4183619)

Yes.

### md:number(4183619)

Yes.

### md:compare(gt, 4183619, 0)

Yes.

### md:order(4183619, 0, ?S4)

- md:order(4183619, 0, "\>")

### md:srl\_compare(4183619, 0, ?T4)

- md:srl\_compare(4183619, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(4183619, mod(4183619, 2)), [4183619]), 2)`)

- md:is(2091809, `div(struct('md:native', sub(4183619, mod(4183619, 2)), [4183619]), 2)`)

### md:eval(`div(struct('md:native', sub(4183619, mod(4183619, 2)), [4183619]), 2)`, ?U4)

- md:eval(`div(struct('md:native', sub(4183619, mod(4183619, 2)), [4183619]), 2)`, 2091809)

### md:eval\_args(\[md:native(`sub(4183619, mod(4183619, 2))`, \[4183619\]), 2\], ?V4)

- md:eval\_args(\[md:native(`sub(4183619, mod(4183619, 2))`, \[4183619\]), 2\], \[4183618, 2\])

### md:eval(md:native(`sub(4183619, mod(4183619, 2))`, \[4183619\]), ?W4)

- md:eval(md:native(`sub(4183619, mod(4183619, 2))`, \[4183619\]), 4183618)

### md:all\_native(\[4183619\])

Yes.

### md:apply(div, \[4183618, 2\], ?X4)

- md:apply(div, \[4183618, 2\], 2091809)

### md:calculate(div, \[4183618, 2\], ?Y4)

- md:calculate(div, \[4183618, 2\], 2091809)

### md:srl\_calculate(div, `decimal(4183618, 0)`, `decimal(2, 0)`, `decimal(Z4, A5)`)

- md:srl\_calculate(div, `decimal(4183618, 0)`, `decimal(2, 0)`, `decimal(2091809, 0)`)

### md:srl\_decimal\_places(1, 2091809, ?B5)

- md:srl\_decimal\_places(1, 2091809, 0)

### md:srl\_decimal\_precision(1, 2091809, 1, 0, 0, ?C5)

- md:srl\_decimal\_precision(1, 2091809, 1, 0, 0, 0)

### md:srl\_decimal\_round(2091809, 0, 1, ?D5)

- md:srl\_decimal\_round(2091809, 0, 1, 2091809)

### md:srl\_decimal\_round\_(-1, 2091809, ?E5)

- md:srl\_decimal\_round\_(-1, 2091809, 2091809)

### md:srl\_decimal\_quotient\_sign(4183618, 2, 2091809, ?F5)

- md:srl\_decimal\_quotient\_sign(4183618, 2, 2091809, 2091809)

### md:srl\_float\_operand(`decimal(4183618, 0)`)

No.

### md:shortest(2091809, 0, ?G5)

- md:shortest(2091809, 0, 2091809)

### md:number(125426690817698)

Yes.

### md:is(?T1, md:native(`add(125426690817698, 125426690817698)`, \[125426690817698\]))

- md:is(250853381635396, md:native(`add(125426690817698, 125426690817698)`, \[125426690817698\]))

### md:eval(md:native(`add(125426690817698, 125426690817698)`, \[125426690817698\]), ?H5)

- md:eval(md:native(`add(125426690817698, 125426690817698)`, \[125426690817698\]), 250853381635396)

### md:all\_native(\[125426690817698\])

Yes.

### md:is(?V1, md:native(`add(0, mul(mod(4183619, 2), 125426690817698))`, \[0, 4183619, 125426690817698\]))

- md:is(125426690817698, md:native(`add(0, mul(mod(4183619, 2), 125426690817698))`, \[0, 4183619, 125426690817698\]))

### md:eval(md:native(`add(0, mul(mod(4183619, 2), 125426690817698))`, \[0, 4183619, 125426690817698\]), ?I5)

- md:eval(md:native(`add(0, mul(mod(4183619, 2), 125426690817698))`, \[0, 4183619, 125426690817698\]), 125426690817698)

### md:all\_native(\[0, 4183619, 125426690817698\])

Yes.

### md:ordered(3)

Yes.

### md:number(3)

Yes.

### md:compare(gt, 3, 0)

Yes.

### md:order(3, 0, ?J5)

- md:order(3, 0, "\>")

### md:srl\_compare(3, 0, ?K5)

- md:srl\_compare(3, 0, "\>")

### md:number(2)

Yes.

### md:is(?T, md:native(`add(2, 1)`, \[2\]))

- md:is(3, md:native(`add(2, 1)`, \[2\]))

### md:eval(md:native(`add(2, 1)`, \[2\]), ?L5)

- md:eval(md:native(`add(2, 1)`, \[2\]), 3)

### md:all\_native(\[2\])

Yes.

### md:compare(le, 3, 30)

Yes.

### md:order(3, 30, ?M5)

- md:order(3, 30, "\<")

### md:srl\_compare(3, 30, ?N5)

- md:srl\_compare(3, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`)

- md:is(1, `div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`)

### md:eval(`div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`, ?O5)

- md:eval(`div(struct('md:native', sub(3, mod(3, 2)), [3]), 2)`, 1)

### md:eval\_args(\[md:native(`sub(3, mod(3, 2))`, \[3\]), 2\], ?P5)

- md:eval\_args(\[md:native(`sub(3, mod(3, 2))`, \[3\]), 2\], \[2, 2\])

### md:eval(md:native(`sub(3, mod(3, 2))`, \[3\]), ?Q5)

- md:eval(md:native(`sub(3, mod(3, 2))`, \[3\]), 2)

### md:all\_native(\[3\])

Yes.

### md:apply(div, \[2, 2\], ?R5)

- md:apply(div, \[2, 2\], 1)

### md:calculate(div, \[2, 2\], ?S5)

- md:calculate(div, \[2, 2\], 1)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(T5, U5)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(2, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?V5)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?W5)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?X5)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?Y5)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(2, 2, 1, ?Z5)

- md:srl\_decimal\_quotient\_sign(2, 2, 1, 1)

### md:srl\_float\_operand(`decimal(2, 0)`)

No.

### md:shortest(1, 0, ?A6)

- md:shortest(1, 0, 1)

### md:number(952)

Yes.

### md:is(?T1, md:native(`add(952, 952)`, \[952\]))

- md:is(1904, md:native(`add(952, 952)`, \[952\]))

### md:eval(md:native(`add(952, 952)`, \[952\]), ?B6)

- md:eval(md:native(`add(952, 952)`, \[952\]), 1904)

### md:all\_native(\[952\])

Yes.

### md:is(?V1, md:native(`add(238, mul(mod(3, 2), 952))`, \[238, 3, 952\]))

- md:is(1190, md:native(`add(238, mul(mod(3, 2), 952))`, \[238, 3, 952\]))

### md:eval(md:native(`add(238, mul(mod(3, 2), 952))`, \[238, 3, 952\]), ?C6)

- md:eval(md:native(`add(238, mul(mod(3, 2), 952))`, \[238, 3, 952\]), 1190)

### md:all\_native(\[238, 3, 952\])

Yes.

### md:ordered(678)

Yes.

### md:number(678)

Yes.

### md:compare(gt, 678, 0)

Yes.

### md:order(678, 0, ?D6)

- md:order(678, 0, "\>")

### md:srl\_compare(678, 0, ?E6)

- md:srl\_compare(678, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(678, mod(678, 2)), [678]), 2)`)

- md:is(339, `div(struct('md:native', sub(678, mod(678, 2)), [678]), 2)`)

### md:eval(`div(struct('md:native', sub(678, mod(678, 2)), [678]), 2)`, ?F6)

- md:eval(`div(struct('md:native', sub(678, mod(678, 2)), [678]), 2)`, 339)

### md:eval\_args(\[md:native(`sub(678, mod(678, 2))`, \[678\]), 2\], ?G6)

- md:eval\_args(\[md:native(`sub(678, mod(678, 2))`, \[678\]), 2\], \[678, 2\])

### md:eval(md:native(`sub(678, mod(678, 2))`, \[678\]), ?H6)

- md:eval(md:native(`sub(678, mod(678, 2))`, \[678\]), 678)

### md:all\_native(\[678\])

Yes.

### md:apply(div, \[678, 2\], ?I6)

- md:apply(div, \[678, 2\], 339)

### md:calculate(div, \[678, 2\], ?J6)

- md:calculate(div, \[678, 2\], 339)

### md:srl\_calculate(div, `decimal(678, 0)`, `decimal(2, 0)`, `decimal(K6, L6)`)

- md:srl\_calculate(div, `decimal(678, 0)`, `decimal(2, 0)`, `decimal(339, 0)`)

### md:srl\_decimal\_places(1, 339, ?M6)

- md:srl\_decimal\_places(1, 339, 0)

### md:srl\_decimal\_precision(1, 339, 1, 0, 0, ?N6)

- md:srl\_decimal\_precision(1, 339, 1, 0, 0, 0)

### md:srl\_decimal\_round(339, 0, 1, ?O6)

- md:srl\_decimal\_round(339, 0, 1, 339)

### md:srl\_decimal\_round\_(-1, 339, ?P6)

- md:srl\_decimal\_round\_(-1, 339, 339)

### md:srl\_decimal\_quotient\_sign(678, 2, 339, ?Q6)

- md:srl\_decimal\_quotient\_sign(678, 2, 339, 339)

### md:srl\_float\_operand(`decimal(678, 0)`)

No.

### md:shortest(339, 0, ?R6)

- md:shortest(339, 0, 339)

### md:number(33468952)

Yes.

### md:is(?T1, md:native(`add(33468952, 33468952)`, \[33468952\]))

- md:is(66937904, md:native(`add(33468952, 33468952)`, \[33468952\]))

### md:eval(md:native(`add(33468952, 33468952)`, \[33468952\]), ?S6)

- md:eval(md:native(`add(33468952, 33468952)`, \[33468952\]), 66937904)

### md:all\_native(\[33468952\])

Yes.

### md:is(?V1, md:native(`add(8367238, mul(mod(678, 2), 33468952))`, \[8367238, 678, 33468952\]))

- md:is(8367238, md:native(`add(8367238, mul(mod(678, 2), 33468952))`, \[8367238, 678, 33468952\]))

### md:eval(md:native(`add(8367238, mul(mod(678, 2), 33468952))`, \[8367238, 678, 33468952\]), ?T6)

- md:eval(md:native(`add(8367238, mul(mod(678, 2), 33468952))`, \[8367238, 678, 33468952\]), 8367238)

### md:all\_native(\[8367238, 678, 33468952\])

Yes.

### md:ordered(2091809)

Yes.

### md:number(2091809)

Yes.

### md:compare(gt, 2091809, 0)

Yes.

### md:order(2091809, 0, ?U6)

- md:order(2091809, 0, "\>")

### md:srl\_compare(2091809, 0, ?V6)

- md:srl\_compare(2091809, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(2091809, mod(2091809, 2)), [2091809]), 2)`)

- md:is(1045904, `div(struct('md:native', sub(2091809, mod(2091809, 2)), [2091809]), 2)`)

### md:eval(`div(struct('md:native', sub(2091809, mod(2091809, 2)), [2091809]), 2)`, ?W6)

- md:eval(`div(struct('md:native', sub(2091809, mod(2091809, 2)), [2091809]), 2)`, 1045904)

### md:eval\_args(\[md:native(`sub(2091809, mod(2091809, 2))`, \[2091809\]), 2\], ?X6)

- md:eval\_args(\[md:native(`sub(2091809, mod(2091809, 2))`, \[2091809\]), 2\], \[2091808, 2\])

### md:eval(md:native(`sub(2091809, mod(2091809, 2))`, \[2091809\]), ?Y6)

- md:eval(md:native(`sub(2091809, mod(2091809, 2))`, \[2091809\]), 2091808)

### md:all\_native(\[2091809\])

Yes.

### md:apply(div, \[2091808, 2\], ?Z6)

- md:apply(div, \[2091808, 2\], 1045904)

### md:calculate(div, \[2091808, 2\], ?A7)

- md:calculate(div, \[2091808, 2\], 1045904)

### md:srl\_calculate(div, `decimal(2091808, 0)`, `decimal(2, 0)`, `decimal(B7, C7)`)

- md:srl\_calculate(div, `decimal(2091808, 0)`, `decimal(2, 0)`, `decimal(1045904, 0)`)

### md:srl\_decimal\_places(1, 1045904, ?D7)

- md:srl\_decimal\_places(1, 1045904, 0)

### md:srl\_decimal\_precision(1, 1045904, 1, 0, 0, ?E7)

- md:srl\_decimal\_precision(1, 1045904, 1, 0, 0, 0)

### md:srl\_decimal\_round(1045904, 0, 1, ?F7)

- md:srl\_decimal\_round(1045904, 0, 1, 1045904)

### md:srl\_decimal\_round\_(-1, 1045904, ?G7)

- md:srl\_decimal\_round\_(-1, 1045904, 1045904)

### md:srl\_decimal\_quotient\_sign(2091808, 2, 1045904, ?H7)

- md:srl\_decimal\_quotient\_sign(2091808, 2, 1045904, 1045904)

### md:srl\_float\_operand(`decimal(2091808, 0)`)

No.

### md:shortest(1045904, 0, ?I7)

- md:shortest(1045904, 0, 1045904)

### md:number(250853381635396)

Yes.

### md:is(?T1, md:native(`add(250853381635396, 250853381635396)`, \[250853381635396\]))

- md:is(501706763270792, md:native(`add(250853381635396, 250853381635396)`, \[250853381635396\]))

### md:eval(md:native(`add(250853381635396, 250853381635396)`, \[250853381635396\]), ?J7)

- md:eval(md:native(`add(250853381635396, 250853381635396)`, \[250853381635396\]), 501706763270792)

### md:all\_native(\[250853381635396\])

Yes.

### md:is(?V1, md:native(`add(125426690817698, mul(mod(2091809, 2), 250853381635396))`, \[125426690817698, 2091809, 250853381635396\]))

- md:is(376280072453094, md:native(`add(125426690817698, mul(mod(2091809, 2), 250853381635396))`, \[125426690817698, 2091809, 250853381635396\]))

### md:eval(md:native(`add(125426690817698, mul(mod(2091809, 2), 250853381635396))`, \[125426690817698, 2091809, 250853381635396\]), ?K7)

- md:eval(md:native(`add(125426690817698, mul(mod(2091809, 2), 250853381635396))`, \[125426690817698, 2091809, 250853381635396\]), 376280072453094)

### md:all\_native(\[125426690817698, 2091809, 250853381635396\])

Yes.

### md:ordered(1)

Yes.

### md:compare(gt, 1, 0)

Yes.

### md:order(1, 0, ?L7)

- md:order(1, 0, "\>")

### md:srl\_compare(1, 0, ?M7)

- md:srl\_compare(1, 0, "\>")

### md:is(?T, md:native(`add(3, 1)`, \[3\]))

- md:is(4, md:native(`add(3, 1)`, \[3\]))

### md:eval(md:native(`add(3, 1)`, \[3\]), ?N7)

- md:eval(md:native(`add(3, 1)`, \[3\]), 4)

### md:compare(le, 4, 30)

Yes.

### md:order(4, 30, ?O7)

- md:order(4, 30, "\<")

### md:srl\_compare(4, 30, ?P7)

- md:srl\_compare(4, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`)

- md:is(0, `div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`)

### md:eval(`div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`, ?Q7)

- md:eval(`div(struct('md:native', sub(1, mod(1, 2)), [1]), 2)`, 0)

### md:eval\_args(\[md:native(`sub(1, mod(1, 2))`, \[1\]), 2\], ?R7)

- md:eval\_args(\[md:native(`sub(1, mod(1, 2))`, \[1\]), 2\], \[0, 2\])

### md:eval(md:native(`sub(1, mod(1, 2))`, \[1\]), ?S7)

- md:eval(md:native(`sub(1, mod(1, 2))`, \[1\]), 0)

### md:apply(div, \[0, 2\], ?T7)

- md:apply(div, \[0, 2\], 0)

### md:calculate(div, \[0, 2\], ?U7)

- md:calculate(div, \[0, 2\], 0)

### md:srl\_calculate(div, `decimal(0, 0)`, `decimal(2, 0)`, `decimal(V7, W7)`)

- md:srl\_calculate(div, `decimal(0, 0)`, `decimal(2, 0)`, `decimal(0, 0)`)

### md:srl\_decimal\_places(1, 0, ?X7)

- md:srl\_decimal\_places(1, 0, 0)

### md:srl\_decimal\_precision(1, 0, 1, 0, 0, ?Y7)

- md:srl\_decimal\_precision(1, 0, 1, 0, 0, 0)

### md:srl\_decimal\_round(0, 0, 1, ?Z7)

- md:srl\_decimal\_round(0, 0, 1, 0)

### md:srl\_decimal\_round\_(-1, 0, ?A8)

- md:srl\_decimal\_round\_(-1, 0, 0)

### md:srl\_decimal\_quotient\_sign(0, 2, 0, ?B8)

- md:srl\_decimal\_quotient\_sign(0, 2, 0, 0)

### md:srl\_float\_operand(`decimal(0, 0)`)

No.

### md:shortest(0, 0, ?C8)

- md:shortest(0, 0, 0)

### md:number(1904)

Yes.

### md:is(?T1, md:native(`add(1904, 1904)`, \[1904\]))

- md:is(3808, md:native(`add(1904, 1904)`, \[1904\]))

### md:eval(md:native(`add(1904, 1904)`, \[1904\]), ?D8)

- md:eval(md:native(`add(1904, 1904)`, \[1904\]), 3808)

### md:all\_native(\[1904\])

Yes.

### md:number(1190)

Yes.

### md:is(?V1, md:native(`add(1190, mul(mod(1, 2), 1904))`, \[1190, 1, 1904\]))

- md:is(3094, md:native(`add(1190, mul(mod(1, 2), 1904))`, \[1190, 1, 1904\]))

### md:eval(md:native(`add(1190, mul(mod(1, 2), 1904))`, \[1190, 1, 1904\]), ?E8)

- md:eval(md:native(`add(1190, mul(mod(1, 2), 1904))`, \[1190, 1, 1904\]), 3094)

### md:all\_native(\[1190, 1, 1904\])

Yes.

### md:ordered(339)

Yes.

### md:number(339)

Yes.

### md:compare(gt, 339, 0)

Yes.

### md:order(339, 0, ?F8)

- md:order(339, 0, "\>")

### md:srl\_compare(339, 0, ?G8)

- md:srl\_compare(339, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(339, mod(339, 2)), [339]), 2)`)

- md:is(169, `div(struct('md:native', sub(339, mod(339, 2)), [339]), 2)`)

### md:eval(`div(struct('md:native', sub(339, mod(339, 2)), [339]), 2)`, ?H8)

- md:eval(`div(struct('md:native', sub(339, mod(339, 2)), [339]), 2)`, 169)

### md:eval\_args(\[md:native(`sub(339, mod(339, 2))`, \[339\]), 2\], ?I8)

- md:eval\_args(\[md:native(`sub(339, mod(339, 2))`, \[339\]), 2\], \[338, 2\])

### md:eval(md:native(`sub(339, mod(339, 2))`, \[339\]), ?J8)

- md:eval(md:native(`sub(339, mod(339, 2))`, \[339\]), 338)

### md:all\_native(\[339\])

Yes.

### md:apply(div, \[338, 2\], ?K8)

- md:apply(div, \[338, 2\], 169)

### md:calculate(div, \[338, 2\], ?L8)

- md:calculate(div, \[338, 2\], 169)

### md:srl\_calculate(div, `decimal(338, 0)`, `decimal(2, 0)`, `decimal(M8, N8)`)

- md:srl\_calculate(div, `decimal(338, 0)`, `decimal(2, 0)`, `decimal(169, 0)`)

### md:srl\_decimal\_places(1, 169, ?O8)

- md:srl\_decimal\_places(1, 169, 0)

### md:srl\_decimal\_precision(1, 169, 1, 0, 0, ?P8)

- md:srl\_decimal\_precision(1, 169, 1, 0, 0, 0)

### md:srl\_decimal\_round(169, 0, 1, ?Q8)

- md:srl\_decimal\_round(169, 0, 1, 169)

### md:srl\_decimal\_round\_(-1, 169, ?R8)

- md:srl\_decimal\_round\_(-1, 169, 169)

### md:srl\_decimal\_quotient\_sign(338, 2, 169, ?S8)

- md:srl\_decimal\_quotient\_sign(338, 2, 169, 169)

### md:srl\_float\_operand(`decimal(338, 0)`)

No.

### md:shortest(169, 0, ?T8)

- md:shortest(169, 0, 169)

### md:number(66937904)

Yes.

### md:is(?T1, md:native(`add(66937904, 66937904)`, \[66937904\]))

- md:is(133875808, md:native(`add(66937904, 66937904)`, \[66937904\]))

### md:eval(md:native(`add(66937904, 66937904)`, \[66937904\]), ?U8)

- md:eval(md:native(`add(66937904, 66937904)`, \[66937904\]), 133875808)

### md:all\_native(\[66937904\])

Yes.

### md:is(?V1, md:native(`add(8367238, mul(mod(339, 2), 66937904))`, \[8367238, 339, 66937904\]))

- md:is(75305142, md:native(`add(8367238, mul(mod(339, 2), 66937904))`, \[8367238, 339, 66937904\]))

### md:eval(md:native(`add(8367238, mul(mod(339, 2), 66937904))`, \[8367238, 339, 66937904\]), ?V8)

- md:eval(md:native(`add(8367238, mul(mod(339, 2), 66937904))`, \[8367238, 339, 66937904\]), 75305142)

### md:all\_native(\[8367238, 339, 66937904\])

Yes.

### md:ordered(1045904)

Yes.

### md:number(1045904)

Yes.

### md:compare(gt, 1045904, 0)

Yes.

### md:order(1045904, 0, ?W8)

- md:order(1045904, 0, "\>")

### md:srl\_compare(1045904, 0, ?X8)

- md:srl\_compare(1045904, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(1045904, mod(1045904, 2)), [1045904]), 2)`)

- md:is(522952, `div(struct('md:native', sub(1045904, mod(1045904, 2)), [1045904]), 2)`)

### md:eval(`div(struct('md:native', sub(1045904, mod(1045904, 2)), [1045904]), 2)`, ?Y8)

- md:eval(`div(struct('md:native', sub(1045904, mod(1045904, 2)), [1045904]), 2)`, 522952)

### md:eval\_args(\[md:native(`sub(1045904, mod(1045904, 2))`, \[1045904\]), 2\], ?Z8)

- md:eval\_args(\[md:native(`sub(1045904, mod(1045904, 2))`, \[1045904\]), 2\], \[1045904, 2\])

### md:eval(md:native(`sub(1045904, mod(1045904, 2))`, \[1045904\]), ?A9)

- md:eval(md:native(`sub(1045904, mod(1045904, 2))`, \[1045904\]), 1045904)

### md:all\_native(\[1045904\])

Yes.

### md:apply(div, \[1045904, 2\], ?B9)

- md:apply(div, \[1045904, 2\], 522952)

### md:calculate(div, \[1045904, 2\], ?C9)

- md:calculate(div, \[1045904, 2\], 522952)

### md:srl\_calculate(div, `decimal(1045904, 0)`, `decimal(2, 0)`, `decimal(D9, E9)`)

- md:srl\_calculate(div, `decimal(1045904, 0)`, `decimal(2, 0)`, `decimal(522952, 0)`)

### md:srl\_decimal\_places(1, 522952, ?F9)

- md:srl\_decimal\_places(1, 522952, 0)

### md:srl\_decimal\_precision(1, 522952, 1, 0, 0, ?G9)

- md:srl\_decimal\_precision(1, 522952, 1, 0, 0, 0)

### md:srl\_decimal\_round(522952, 0, 1, ?H9)

- md:srl\_decimal\_round(522952, 0, 1, 522952)

### md:srl\_decimal\_round\_(-1, 522952, ?I9)

- md:srl\_decimal\_round\_(-1, 522952, 522952)

### md:srl\_decimal\_quotient\_sign(1045904, 2, 522952, ?J9)

- md:srl\_decimal\_quotient\_sign(1045904, 2, 522952, 522952)

### md:srl\_float\_operand(`decimal(1045904, 0)`)

No.

### md:shortest(522952, 0, ?K9)

- md:shortest(522952, 0, 522952)

### md:number(501706763270792)

Yes.

### md:is(?T1, md:native(`add(501706763270792, 501706763270792)`, \[501706763270792\]))

- md:is(1003413526541584, md:native(`add(501706763270792, 501706763270792)`, \[501706763270792\]))

### md:eval(md:native(`add(501706763270792, 501706763270792)`, \[501706763270792\]), ?L9)

- md:eval(md:native(`add(501706763270792, 501706763270792)`, \[501706763270792\]), 1003413526541584)

### md:all\_native(\[501706763270792\])

Yes.

### md:number(376280072453094)

Yes.

### md:is(?V1, md:native(`add(376280072453094, mul(mod(1045904, 2), 501706763270792))`, \[376280072453094, 1045904, 501706763270792\]))

- md:is(376280072453094, md:native(`add(376280072453094, mul(mod(1045904, 2), 501706763270792))`, \[376280072453094, 1045904, 501706763270792\]))

### md:eval(md:native(`add(376280072453094, mul(mod(1045904, 2), 501706763270792))`, \[376280072453094, 1045904, 501706763270792\]), ?M9)

- md:eval(md:native(`add(376280072453094, mul(mod(1045904, 2), 501706763270792))`, \[376280072453094, 1045904, 501706763270792\]), 376280072453094)

### md:all\_native(\[376280072453094, 1045904, 501706763270792\])

Yes.

### md:ordered(169)

Yes.

### md:number(169)

Yes.

### md:compare(gt, 169, 0)

Yes.

### md:order(169, 0, ?N9)

- md:order(169, 0, "\>")

### md:srl\_compare(169, 0, ?O9)

- md:srl\_compare(169, 0, "\>")

### md:number(4)

Yes.

### md:is(?T, md:native(`add(4, 1)`, \[4\]))

- md:is(5, md:native(`add(4, 1)`, \[4\]))

### md:eval(md:native(`add(4, 1)`, \[4\]), ?P9)

- md:eval(md:native(`add(4, 1)`, \[4\]), 5)

### md:all\_native(\[4\])

Yes.

### md:compare(le, 5, 30)

Yes.

### md:order(5, 30, ?Q9)

- md:order(5, 30, "\<")

### md:srl\_compare(5, 30, ?R9)

- md:srl\_compare(5, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(169, mod(169, 2)), [169]), 2)`)

- md:is(84, `div(struct('md:native', sub(169, mod(169, 2)), [169]), 2)`)

### md:eval(`div(struct('md:native', sub(169, mod(169, 2)), [169]), 2)`, ?S9)

- md:eval(`div(struct('md:native', sub(169, mod(169, 2)), [169]), 2)`, 84)

### md:eval\_args(\[md:native(`sub(169, mod(169, 2))`, \[169\]), 2\], ?T9)

- md:eval\_args(\[md:native(`sub(169, mod(169, 2))`, \[169\]), 2\], \[168, 2\])

### md:eval(md:native(`sub(169, mod(169, 2))`, \[169\]), ?U9)

- md:eval(md:native(`sub(169, mod(169, 2))`, \[169\]), 168)

### md:all\_native(\[169\])

Yes.

### md:apply(div, \[168, 2\], ?V9)

- md:apply(div, \[168, 2\], 84)

### md:calculate(div, \[168, 2\], ?W9)

- md:calculate(div, \[168, 2\], 84)

### md:srl\_calculate(div, `decimal(168, 0)`, `decimal(2, 0)`, `decimal(X9, Y9)`)

- md:srl\_calculate(div, `decimal(168, 0)`, `decimal(2, 0)`, `decimal(84, 0)`)

### md:srl\_decimal\_places(1, 84, ?Z9)

- md:srl\_decimal\_places(1, 84, 0)

### md:srl\_decimal\_precision(1, 84, 1, 0, 0, ?A10)

- md:srl\_decimal\_precision(1, 84, 1, 0, 0, 0)

### md:srl\_decimal\_round(84, 0, 1, ?B10)

- md:srl\_decimal\_round(84, 0, 1, 84)

### md:srl\_decimal\_round\_(-1, 84, ?C10)

- md:srl\_decimal\_round\_(-1, 84, 84)

### md:srl\_decimal\_quotient\_sign(168, 2, 84, ?D10)

- md:srl\_decimal\_quotient\_sign(168, 2, 84, 84)

### md:srl\_float\_operand(`decimal(168, 0)`)

No.

### md:shortest(84, 0, ?E10)

- md:shortest(84, 0, 84)

### md:number(133875808)

Yes.

### md:is(?T1, md:native(`add(133875808, 133875808)`, \[133875808\]))

- md:is(267751616, md:native(`add(133875808, 133875808)`, \[133875808\]))

### md:eval(md:native(`add(133875808, 133875808)`, \[133875808\]), ?F10)

- md:eval(md:native(`add(133875808, 133875808)`, \[133875808\]), 267751616)

### md:all\_native(\[133875808\])

Yes.

### md:number(75305142)

Yes.

### md:is(?V1, md:native(`add(75305142, mul(mod(169, 2), 133875808))`, \[75305142, 169, 133875808\]))

- md:is(209180950, md:native(`add(75305142, mul(mod(169, 2), 133875808))`, \[75305142, 169, 133875808\]))

### md:eval(md:native(`add(75305142, mul(mod(169, 2), 133875808))`, \[75305142, 169, 133875808\]), ?G10)

- md:eval(md:native(`add(75305142, mul(mod(169, 2), 133875808))`, \[75305142, 169, 133875808\]), 209180950)

### md:all\_native(\[75305142, 169, 133875808\])

Yes.

### md:ordered(522952)

Yes.

### md:number(522952)

Yes.

### md:compare(gt, 522952, 0)

Yes.

### md:order(522952, 0, ?H10)

- md:order(522952, 0, "\>")

### md:srl\_compare(522952, 0, ?I10)

- md:srl\_compare(522952, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(522952, mod(522952, 2)), [522952]), 2)`)

- md:is(261476, `div(struct('md:native', sub(522952, mod(522952, 2)), [522952]), 2)`)

### md:eval(`div(struct('md:native', sub(522952, mod(522952, 2)), [522952]), 2)`, ?J10)

- md:eval(`div(struct('md:native', sub(522952, mod(522952, 2)), [522952]), 2)`, 261476)

### md:eval\_args(\[md:native(`sub(522952, mod(522952, 2))`, \[522952\]), 2\], ?K10)

- md:eval\_args(\[md:native(`sub(522952, mod(522952, 2))`, \[522952\]), 2\], \[522952, 2\])

### md:eval(md:native(`sub(522952, mod(522952, 2))`, \[522952\]), ?L10)

- md:eval(md:native(`sub(522952, mod(522952, 2))`, \[522952\]), 522952)

### md:all\_native(\[522952\])

Yes.

### md:apply(div, \[522952, 2\], ?M10)

- md:apply(div, \[522952, 2\], 261476)

### md:calculate(div, \[522952, 2\], ?N10)

- md:calculate(div, \[522952, 2\], 261476)

### md:srl\_calculate(div, `decimal(522952, 0)`, `decimal(2, 0)`, `decimal(O10, P10)`)

- md:srl\_calculate(div, `decimal(522952, 0)`, `decimal(2, 0)`, `decimal(261476, 0)`)

### md:srl\_decimal\_places(1, 261476, ?Q10)

- md:srl\_decimal\_places(1, 261476, 0)

### md:srl\_decimal\_precision(1, 261476, 1, 0, 0, ?R10)

- md:srl\_decimal\_precision(1, 261476, 1, 0, 0, 0)

### md:srl\_decimal\_round(261476, 0, 1, ?S10)

- md:srl\_decimal\_round(261476, 0, 1, 261476)

### md:srl\_decimal\_round\_(-1, 261476, ?T10)

- md:srl\_decimal\_round\_(-1, 261476, 261476)

### md:srl\_decimal\_quotient\_sign(522952, 2, 261476, ?U10)

- md:srl\_decimal\_quotient\_sign(522952, 2, 261476, 261476)

### md:srl\_float\_operand(`decimal(522952, 0)`)

No.

### md:shortest(261476, 0, ?V10)

- md:shortest(261476, 0, 261476)

### md:number(1003413526541584)

Yes.

### md:is(?T1, md:native(`add(1003413526541584, 1003413526541584)`, \[1003413526541584\]))

- md:is(2006827053083168, md:native(`add(1003413526541584, 1003413526541584)`, \[1003413526541584\]))

### md:eval(md:native(`add(1003413526541584, 1003413526541584)`, \[1003413526541584\]), ?W10)

- md:eval(md:native(`add(1003413526541584, 1003413526541584)`, \[1003413526541584\]), 2006827053083168)

### md:all\_native(\[1003413526541584\])

Yes.

### md:is(?V1, md:native(`add(376280072453094, mul(mod(522952, 2), 1003413526541584))`, \[376280072453094, 522952, 1003413526541584\]))

- md:is(376280072453094, md:native(`add(376280072453094, mul(mod(522952, 2), 1003413526541584))`, \[376280072453094, 522952, 1003413526541584\]))

### md:eval(md:native(`add(376280072453094, mul(mod(522952, 2), 1003413526541584))`, \[376280072453094, 522952, 1003413526541584\]), ?X10)

- md:eval(md:native(`add(376280072453094, mul(mod(522952, 2), 1003413526541584))`, \[376280072453094, 522952, 1003413526541584\]), 376280072453094)

### md:all\_native(\[376280072453094, 522952, 1003413526541584\])

Yes.

### md:ordered(84)

Yes.

### md:number(84)

Yes.

### md:compare(gt, 84, 0)

Yes.

### md:order(84, 0, ?Y10)

- md:order(84, 0, "\>")

### md:srl\_compare(84, 0, ?Z10)

- md:srl\_compare(84, 0, "\>")

### md:number(5)

Yes.

### md:is(?T, md:native(`add(5, 1)`, \[5\]))

- md:is(6, md:native(`add(5, 1)`, \[5\]))

### md:eval(md:native(`add(5, 1)`, \[5\]), ?A11)

- md:eval(md:native(`add(5, 1)`, \[5\]), 6)

### md:all\_native(\[5\])

Yes.

### md:compare(le, 6, 30)

Yes.

### md:order(6, 30, ?B11)

- md:order(6, 30, "\<")

### md:srl\_compare(6, 30, ?C11)

- md:srl\_compare(6, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(84, mod(84, 2)), [84]), 2)`)

- md:is(42, `div(struct('md:native', sub(84, mod(84, 2)), [84]), 2)`)

### md:eval(`div(struct('md:native', sub(84, mod(84, 2)), [84]), 2)`, ?D11)

- md:eval(`div(struct('md:native', sub(84, mod(84, 2)), [84]), 2)`, 42)

### md:eval\_args(\[md:native(`sub(84, mod(84, 2))`, \[84\]), 2\], ?E11)

- md:eval\_args(\[md:native(`sub(84, mod(84, 2))`, \[84\]), 2\], \[84, 2\])

### md:eval(md:native(`sub(84, mod(84, 2))`, \[84\]), ?F11)

- md:eval(md:native(`sub(84, mod(84, 2))`, \[84\]), 84)

### md:all\_native(\[84\])

Yes.

### md:apply(div, \[84, 2\], ?G11)

- md:apply(div, \[84, 2\], 42)

### md:calculate(div, \[84, 2\], ?H11)

- md:calculate(div, \[84, 2\], 42)

### md:srl\_calculate(div, `decimal(84, 0)`, `decimal(2, 0)`, `decimal(I11, J11)`)

- md:srl\_calculate(div, `decimal(84, 0)`, `decimal(2, 0)`, `decimal(42, 0)`)

### md:srl\_decimal\_places(1, 42, ?K11)

- md:srl\_decimal\_places(1, 42, 0)

### md:srl\_decimal\_precision(1, 42, 1, 0, 0, ?L11)

- md:srl\_decimal\_precision(1, 42, 1, 0, 0, 0)

### md:srl\_decimal\_round(42, 0, 1, ?M11)

- md:srl\_decimal\_round(42, 0, 1, 42)

### md:srl\_decimal\_round\_(-1, 42, ?N11)

- md:srl\_decimal\_round\_(-1, 42, 42)

### md:srl\_decimal\_quotient\_sign(84, 2, 42, ?O11)

- md:srl\_decimal\_quotient\_sign(84, 2, 42, 42)

### md:srl\_float\_operand(`decimal(84, 0)`)

No.

### md:shortest(42, 0, ?P11)

- md:shortest(42, 0, 42)

### md:number(267751616)

Yes.

### md:is(?T1, md:native(`add(267751616, 267751616)`, \[267751616\]))

- md:is(535503232, md:native(`add(267751616, 267751616)`, \[267751616\]))

### md:eval(md:native(`add(267751616, 267751616)`, \[267751616\]), ?Q11)

- md:eval(md:native(`add(267751616, 267751616)`, \[267751616\]), 535503232)

### md:all\_native(\[267751616\])

Yes.

### md:number(209180950)

Yes.

### md:is(?V1, md:native(`add(209180950, mul(mod(84, 2), 267751616))`, \[209180950, 84, 267751616\]))

- md:is(209180950, md:native(`add(209180950, mul(mod(84, 2), 267751616))`, \[209180950, 84, 267751616\]))

### md:eval(md:native(`add(209180950, mul(mod(84, 2), 267751616))`, \[209180950, 84, 267751616\]), ?R11)

- md:eval(md:native(`add(209180950, mul(mod(84, 2), 267751616))`, \[209180950, 84, 267751616\]), 209180950)

### md:all\_native(\[209180950, 84, 267751616\])

Yes.

### md:ordered(261476)

Yes.

### md:number(261476)

Yes.

### md:compare(gt, 261476, 0)

Yes.

### md:order(261476, 0, ?S11)

- md:order(261476, 0, "\>")

### md:srl\_compare(261476, 0, ?T11)

- md:srl\_compare(261476, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(261476, mod(261476, 2)), [261476]), 2)`)

- md:is(130738, `div(struct('md:native', sub(261476, mod(261476, 2)), [261476]), 2)`)

### md:eval(`div(struct('md:native', sub(261476, mod(261476, 2)), [261476]), 2)`, ?U11)

- md:eval(`div(struct('md:native', sub(261476, mod(261476, 2)), [261476]), 2)`, 130738)

### md:eval\_args(\[md:native(`sub(261476, mod(261476, 2))`, \[261476\]), 2\], ?V11)

- md:eval\_args(\[md:native(`sub(261476, mod(261476, 2))`, \[261476\]), 2\], \[261476, 2\])

### md:eval(md:native(`sub(261476, mod(261476, 2))`, \[261476\]), ?W11)

- md:eval(md:native(`sub(261476, mod(261476, 2))`, \[261476\]), 261476)

### md:all\_native(\[261476\])

Yes.

### md:apply(div, \[261476, 2\], ?X11)

- md:apply(div, \[261476, 2\], 130738)

### md:calculate(div, \[261476, 2\], ?Y11)

- md:calculate(div, \[261476, 2\], 130738)

### md:srl\_calculate(div, `decimal(261476, 0)`, `decimal(2, 0)`, `decimal(Z11, A12)`)

- md:srl\_calculate(div, `decimal(261476, 0)`, `decimal(2, 0)`, `decimal(130738, 0)`)

### md:srl\_decimal\_places(1, 130738, ?B12)

- md:srl\_decimal\_places(1, 130738, 0)

### md:srl\_decimal\_precision(1, 130738, 1, 0, 0, ?C12)

- md:srl\_decimal\_precision(1, 130738, 1, 0, 0, 0)

### md:srl\_decimal\_round(130738, 0, 1, ?D12)

- md:srl\_decimal\_round(130738, 0, 1, 130738)

### md:srl\_decimal\_round\_(-1, 130738, ?E12)

- md:srl\_decimal\_round\_(-1, 130738, 130738)

### md:srl\_decimal\_quotient\_sign(261476, 2, 130738, ?F12)

- md:srl\_decimal\_quotient\_sign(261476, 2, 130738, 130738)

### md:srl\_float\_operand(`decimal(261476, 0)`)

No.

### md:shortest(130738, 0, ?G12)

- md:shortest(130738, 0, 130738)

### md:number(2006827053083168)

Yes.

### md:is(?T1, md:native(`add(2006827053083168, 2006827053083168)`, \[2006827053083168\]))

- md:is(4013654106166336, md:native(`add(2006827053083168, 2006827053083168)`, \[2006827053083168\]))

### md:eval(md:native(`add(2006827053083168, 2006827053083168)`, \[2006827053083168\]), ?H12)

- md:eval(md:native(`add(2006827053083168, 2006827053083168)`, \[2006827053083168\]), 4013654106166336)

### md:all\_native(\[2006827053083168\])

Yes.

### md:is(?V1, md:native(`add(376280072453094, mul(mod(261476, 2), 2006827053083168))`, \[376280072453094, 261476, 2006827053083168\]))

- md:is(376280072453094, md:native(`add(376280072453094, mul(mod(261476, 2), 2006827053083168))`, \[376280072453094, 261476, 2006827053083168\]))

### md:eval(md:native(`add(376280072453094, mul(mod(261476, 2), 2006827053083168))`, \[376280072453094, 261476, 2006827053083168\]), ?I12)

- md:eval(md:native(`add(376280072453094, mul(mod(261476, 2), 2006827053083168))`, \[376280072453094, 261476, 2006827053083168\]), 376280072453094)

### md:all\_native(\[376280072453094, 261476, 2006827053083168\])

Yes.

### md:ordered(42)

Yes.

### md:number(42)

Yes.

### md:compare(gt, 42, 0)

Yes.

### md:order(42, 0, ?J12)

- md:order(42, 0, "\>")

### md:srl\_compare(42, 0, ?K12)

- md:srl\_compare(42, 0, "\>")

### md:is(?T, md:native(`add(6, 1)`, \[6\]))

- md:is(7, md:native(`add(6, 1)`, \[6\]))

### md:eval(md:native(`add(6, 1)`, \[6\]), ?L12)

- md:eval(md:native(`add(6, 1)`, \[6\]), 7)

### md:compare(le, 7, 30)

Yes.

### md:order(7, 30, ?M12)

- md:order(7, 30, "\<")

### md:srl\_compare(7, 30, ?N12)

- md:srl\_compare(7, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(42, mod(42, 2)), [42]), 2)`)

- md:is(21, `div(struct('md:native', sub(42, mod(42, 2)), [42]), 2)`)

### md:eval(`div(struct('md:native', sub(42, mod(42, 2)), [42]), 2)`, ?O12)

- md:eval(`div(struct('md:native', sub(42, mod(42, 2)), [42]), 2)`, 21)

### md:eval\_args(\[md:native(`sub(42, mod(42, 2))`, \[42\]), 2\], ?P12)

- md:eval\_args(\[md:native(`sub(42, mod(42, 2))`, \[42\]), 2\], \[42, 2\])

### md:eval(md:native(`sub(42, mod(42, 2))`, \[42\]), ?Q12)

- md:eval(md:native(`sub(42, mod(42, 2))`, \[42\]), 42)

### md:all\_native(\[42\])

Yes.

### md:apply(div, \[42, 2\], ?R12)

- md:apply(div, \[42, 2\], 21)

### md:calculate(div, \[42, 2\], ?S12)

- md:calculate(div, \[42, 2\], 21)

### md:srl\_calculate(div, `decimal(42, 0)`, `decimal(2, 0)`, `decimal(T12, U12)`)

- md:srl\_calculate(div, `decimal(42, 0)`, `decimal(2, 0)`, `decimal(21, 0)`)

### md:srl\_decimal\_places(1, 21, ?V12)

- md:srl\_decimal\_places(1, 21, 0)

### md:srl\_decimal\_precision(1, 21, 1, 0, 0, ?W12)

- md:srl\_decimal\_precision(1, 21, 1, 0, 0, 0)

### md:srl\_decimal\_round(21, 0, 1, ?X12)

- md:srl\_decimal\_round(21, 0, 1, 21)

### md:srl\_decimal\_round\_(-1, 21, ?Y12)

- md:srl\_decimal\_round\_(-1, 21, 21)

### md:srl\_decimal\_quotient\_sign(42, 2, 21, ?Z12)

- md:srl\_decimal\_quotient\_sign(42, 2, 21, 21)

### md:srl\_float\_operand(`decimal(42, 0)`)

No.

### md:shortest(21, 0, ?A13)

- md:shortest(21, 0, 21)

### md:number(535503232)

Yes.

### md:is(?T1, md:native(`add(535503232, 535503232)`, \[535503232\]))

- md:is(1071006464, md:native(`add(535503232, 535503232)`, \[535503232\]))

### md:eval(md:native(`add(535503232, 535503232)`, \[535503232\]), ?B13)

- md:eval(md:native(`add(535503232, 535503232)`, \[535503232\]), 1071006464)

### md:all\_native(\[535503232\])

Yes.

### md:is(?V1, md:native(`add(209180950, mul(mod(42, 2), 535503232))`, \[209180950, 42, 535503232\]))

- md:is(209180950, md:native(`add(209180950, mul(mod(42, 2), 535503232))`, \[209180950, 42, 535503232\]))

### md:eval(md:native(`add(209180950, mul(mod(42, 2), 535503232))`, \[209180950, 42, 535503232\]), ?C13)

- md:eval(md:native(`add(209180950, mul(mod(42, 2), 535503232))`, \[209180950, 42, 535503232\]), 209180950)

### md:all\_native(\[209180950, 42, 535503232\])

Yes.

### md:ordered(130738)

Yes.

### md:number(130738)

Yes.

### md:compare(gt, 130738, 0)

Yes.

### md:order(130738, 0, ?D13)

- md:order(130738, 0, "\>")

### md:srl\_compare(130738, 0, ?E13)

- md:srl\_compare(130738, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(130738, mod(130738, 2)), [130738]), 2)`)

- md:is(65369, `div(struct('md:native', sub(130738, mod(130738, 2)), [130738]), 2)`)

### md:eval(`div(struct('md:native', sub(130738, mod(130738, 2)), [130738]), 2)`, ?F13)

- md:eval(`div(struct('md:native', sub(130738, mod(130738, 2)), [130738]), 2)`, 65369)

### md:eval\_args(\[md:native(`sub(130738, mod(130738, 2))`, \[130738\]), 2\], ?G13)

- md:eval\_args(\[md:native(`sub(130738, mod(130738, 2))`, \[130738\]), 2\], \[130738, 2\])

### md:eval(md:native(`sub(130738, mod(130738, 2))`, \[130738\]), ?H13)

- md:eval(md:native(`sub(130738, mod(130738, 2))`, \[130738\]), 130738)

### md:all\_native(\[130738\])

Yes.

### md:apply(div, \[130738, 2\], ?I13)

- md:apply(div, \[130738, 2\], 65369)

### md:calculate(div, \[130738, 2\], ?J13)

- md:calculate(div, \[130738, 2\], 65369)

### md:srl\_calculate(div, `decimal(130738, 0)`, `decimal(2, 0)`, `decimal(K13, L13)`)

- md:srl\_calculate(div, `decimal(130738, 0)`, `decimal(2, 0)`, `decimal(65369, 0)`)

### md:srl\_decimal\_places(1, 65369, ?M13)

- md:srl\_decimal\_places(1, 65369, 0)

### md:srl\_decimal\_precision(1, 65369, 1, 0, 0, ?N13)

- md:srl\_decimal\_precision(1, 65369, 1, 0, 0, 0)

### md:srl\_decimal\_round(65369, 0, 1, ?O13)

- md:srl\_decimal\_round(65369, 0, 1, 65369)

### md:srl\_decimal\_round\_(-1, 65369, ?P13)

- md:srl\_decimal\_round\_(-1, 65369, 65369)

### md:srl\_decimal\_quotient\_sign(130738, 2, 65369, ?Q13)

- md:srl\_decimal\_quotient\_sign(130738, 2, 65369, 65369)

### md:srl\_float\_operand(`decimal(130738, 0)`)

No.

### md:shortest(65369, 0, ?R13)

- md:shortest(65369, 0, 65369)

### md:number(4013654106166336)

Yes.

### md:is(?T1, md:native(`add(4013654106166336, 4013654106166336)`, \[4013654106166336\]))

- md:is(8027308212332672, md:native(`add(4013654106166336, 4013654106166336)`, \[4013654106166336\]))

### md:eval(md:native(`add(4013654106166336, 4013654106166336)`, \[4013654106166336\]), ?S13)

- md:eval(md:native(`add(4013654106166336, 4013654106166336)`, \[4013654106166336\]), 8027308212332672)

### md:all\_native(\[4013654106166336\])

Yes.

### md:is(?V1, md:native(`add(376280072453094, mul(mod(130738, 2), 4013654106166336))`, \[376280072453094, 130738, 4013654106166336\]))

- md:is(376280072453094, md:native(`add(376280072453094, mul(mod(130738, 2), 4013654106166336))`, \[376280072453094, 130738, 4013654106166336\]))

### md:eval(md:native(`add(376280072453094, mul(mod(130738, 2), 4013654106166336))`, \[376280072453094, 130738, 4013654106166336\]), ?T13)

- md:eval(md:native(`add(376280072453094, mul(mod(130738, 2), 4013654106166336))`, \[376280072453094, 130738, 4013654106166336\]), 376280072453094)

### md:all\_native(\[376280072453094, 130738, 4013654106166336\])

Yes.

### md:ordered(21)

Yes.

### md:number(21)

Yes.

### md:compare(gt, 21, 0)

Yes.

### md:order(21, 0, ?U13)

- md:order(21, 0, "\>")

### md:srl\_compare(21, 0, ?V13)

- md:srl\_compare(21, 0, "\>")

### md:number(7)

Yes.

### md:is(?T, md:native(`add(7, 1)`, \[7\]))

- md:is(8, md:native(`add(7, 1)`, \[7\]))

### md:eval(md:native(`add(7, 1)`, \[7\]), ?W13)

- md:eval(md:native(`add(7, 1)`, \[7\]), 8)

### md:all\_native(\[7\])

Yes.

### md:compare(le, 8, 30)

Yes.

### md:order(8, 30, ?X13)

- md:order(8, 30, "\<")

### md:srl\_compare(8, 30, ?Y13)

- md:srl\_compare(8, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(21, mod(21, 2)), [21]), 2)`)

- md:is(10, `div(struct('md:native', sub(21, mod(21, 2)), [21]), 2)`)

### md:eval(`div(struct('md:native', sub(21, mod(21, 2)), [21]), 2)`, ?Z13)

- md:eval(`div(struct('md:native', sub(21, mod(21, 2)), [21]), 2)`, 10)

### md:eval\_args(\[md:native(`sub(21, mod(21, 2))`, \[21\]), 2\], ?A14)

- md:eval\_args(\[md:native(`sub(21, mod(21, 2))`, \[21\]), 2\], \[20, 2\])

### md:eval(md:native(`sub(21, mod(21, 2))`, \[21\]), ?B14)

- md:eval(md:native(`sub(21, mod(21, 2))`, \[21\]), 20)

### md:all\_native(\[21\])

Yes.

### md:apply(div, \[20, 2\], ?C14)

- md:apply(div, \[20, 2\], 10)

### md:calculate(div, \[20, 2\], ?D14)

- md:calculate(div, \[20, 2\], 10)

### md:srl\_calculate(div, `decimal(20, 0)`, `decimal(2, 0)`, `decimal(E14, F14)`)

- md:srl\_calculate(div, `decimal(20, 0)`, `decimal(2, 0)`, `decimal(10, 0)`)

### md:srl\_decimal\_places(1, 10, ?G14)

- md:srl\_decimal\_places(1, 10, 0)

### md:srl\_decimal\_precision(1, 10, 1, 0, 0, ?H14)

- md:srl\_decimal\_precision(1, 10, 1, 0, 0, 0)

### md:srl\_decimal\_round(10, 0, 1, ?I14)

- md:srl\_decimal\_round(10, 0, 1, 10)

### md:srl\_decimal\_round\_(-1, 10, ?J14)

- md:srl\_decimal\_round\_(-1, 10, 10)

### md:srl\_decimal\_quotient\_sign(20, 2, 10, ?K14)

- md:srl\_decimal\_quotient\_sign(20, 2, 10, 10)

### md:srl\_float\_operand(`decimal(20, 0)`)

No.

### md:shortest(10, 0, ?L14)

- md:shortest(10, 0, 10)

### md:number(1071006464)

Yes.

### md:is(?T1, md:native(`add(1071006464, 1071006464)`, \[1071006464\]))

- md:is(2142012928, md:native(`add(1071006464, 1071006464)`, \[1071006464\]))

### md:eval(md:native(`add(1071006464, 1071006464)`, \[1071006464\]), ?M14)

- md:eval(md:native(`add(1071006464, 1071006464)`, \[1071006464\]), 2142012928)

### md:all\_native(\[1071006464\])

Yes.

### md:is(?V1, md:native(`add(209180950, mul(mod(21, 2), 1071006464))`, \[209180950, 21, 1071006464\]))

- md:is(1280187414, md:native(`add(209180950, mul(mod(21, 2), 1071006464))`, \[209180950, 21, 1071006464\]))

### md:eval(md:native(`add(209180950, mul(mod(21, 2), 1071006464))`, \[209180950, 21, 1071006464\]), ?N14)

- md:eval(md:native(`add(209180950, mul(mod(21, 2), 1071006464))`, \[209180950, 21, 1071006464\]), 1280187414)

### md:all\_native(\[209180950, 21, 1071006464\])

Yes.

### md:ordered(65369)

Yes.

### md:number(65369)

Yes.

### md:compare(gt, 65369, 0)

Yes.

### md:order(65369, 0, ?O14)

- md:order(65369, 0, "\>")

### md:srl\_compare(65369, 0, ?P14)

- md:srl\_compare(65369, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(65369, mod(65369, 2)), [65369]), 2)`)

- md:is(32684, `div(struct('md:native', sub(65369, mod(65369, 2)), [65369]), 2)`)

### md:eval(`div(struct('md:native', sub(65369, mod(65369, 2)), [65369]), 2)`, ?Q14)

- md:eval(`div(struct('md:native', sub(65369, mod(65369, 2)), [65369]), 2)`, 32684)

### md:eval\_args(\[md:native(`sub(65369, mod(65369, 2))`, \[65369\]), 2\], ?R14)

- md:eval\_args(\[md:native(`sub(65369, mod(65369, 2))`, \[65369\]), 2\], \[65368, 2\])

### md:eval(md:native(`sub(65369, mod(65369, 2))`, \[65369\]), ?S14)

- md:eval(md:native(`sub(65369, mod(65369, 2))`, \[65369\]), 65368)

### md:all\_native(\[65369\])

Yes.

### md:apply(div, \[65368, 2\], ?T14)

- md:apply(div, \[65368, 2\], 32684)

### md:calculate(div, \[65368, 2\], ?U14)

- md:calculate(div, \[65368, 2\], 32684)

### md:srl\_calculate(div, `decimal(65368, 0)`, `decimal(2, 0)`, `decimal(V14, W14)`)

- md:srl\_calculate(div, `decimal(65368, 0)`, `decimal(2, 0)`, `decimal(32684, 0)`)

### md:srl\_decimal\_places(1, 32684, ?X14)

- md:srl\_decimal\_places(1, 32684, 0)

### md:srl\_decimal\_precision(1, 32684, 1, 0, 0, ?Y14)

- md:srl\_decimal\_precision(1, 32684, 1, 0, 0, 0)

### md:srl\_decimal\_round(32684, 0, 1, ?Z14)

- md:srl\_decimal\_round(32684, 0, 1, 32684)

### md:srl\_decimal\_round\_(-1, 32684, ?A15)

- md:srl\_decimal\_round\_(-1, 32684, 32684)

### md:srl\_decimal\_quotient\_sign(65368, 2, 32684, ?B15)

- md:srl\_decimal\_quotient\_sign(65368, 2, 32684, 32684)

### md:srl\_float\_operand(`decimal(65368, 0)`)

No.

### md:shortest(32684, 0, ?C15)

- md:shortest(32684, 0, 32684)

### md:number(8027308212332672)

Yes.

### md:is(?T1, md:native(`add(8027308212332672, 8027308212332672)`, \[8027308212332672\]))

- md:is(16054616424665344, md:native(`add(8027308212332672, 8027308212332672)`, \[8027308212332672\]))

### md:eval(md:native(`add(8027308212332672, 8027308212332672)`, \[8027308212332672\]), ?D15)

- md:eval(md:native(`add(8027308212332672, 8027308212332672)`, \[8027308212332672\]), 16054616424665344)

### md:all\_native(\[8027308212332672\])

Yes.

### md:is(?V1, md:native(`add(376280072453094, mul(mod(65369, 2), 8027308212332672))`, \[376280072453094, 65369, 8027308212332672\]))

- md:is(8403588284785766, md:native(`add(376280072453094, mul(mod(65369, 2), 8027308212332672))`, \[376280072453094, 65369, 8027308212332672\]))

### md:eval(md:native(`add(376280072453094, mul(mod(65369, 2), 8027308212332672))`, \[376280072453094, 65369, 8027308212332672\]), ?E15)

- md:eval(md:native(`add(376280072453094, mul(mod(65369, 2), 8027308212332672))`, \[376280072453094, 65369, 8027308212332672\]), 8403588284785766)

### md:all\_native(\[376280072453094, 65369, 8027308212332672\])

Yes.

### md:ordered(10)

Yes.

### md:number(10)

Yes.

### md:compare(gt, 10, 0)

Yes.

### md:order(10, 0, ?F15)

- md:order(10, 0, "\>")

### md:srl\_compare(10, 0, ?G15)

- md:srl\_compare(10, 0, "\>")

### md:number(8)

Yes.

### md:is(?T, md:native(`add(8, 1)`, \[8\]))

- md:is(9, md:native(`add(8, 1)`, \[8\]))

### md:eval(md:native(`add(8, 1)`, \[8\]), ?H15)

- md:eval(md:native(`add(8, 1)`, \[8\]), 9)

### md:all\_native(\[8\])

Yes.

### md:compare(le, 9, 30)

Yes.

### md:order(9, 30, ?I15)

- md:order(9, 30, "\<")

### md:srl\_compare(9, 30, ?J15)

- md:srl\_compare(9, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(10, mod(10, 2)), [10]), 2)`)

- md:is(5, `div(struct('md:native', sub(10, mod(10, 2)), [10]), 2)`)

### md:eval(`div(struct('md:native', sub(10, mod(10, 2)), [10]), 2)`, ?K15)

- md:eval(`div(struct('md:native', sub(10, mod(10, 2)), [10]), 2)`, 5)

### md:eval\_args(\[md:native(`sub(10, mod(10, 2))`, \[10\]), 2\], ?L15)

- md:eval\_args(\[md:native(`sub(10, mod(10, 2))`, \[10\]), 2\], \[10, 2\])

### md:eval(md:native(`sub(10, mod(10, 2))`, \[10\]), ?M15)

- md:eval(md:native(`sub(10, mod(10, 2))`, \[10\]), 10)

### md:all\_native(\[10\])

Yes.

### md:apply(div, \[10, 2\], ?N15)

- md:apply(div, \[10, 2\], 5)

### md:calculate(div, \[10, 2\], ?O15)

- md:calculate(div, \[10, 2\], 5)

### md:srl\_calculate(div, `decimal(10, 0)`, `decimal(2, 0)`, `decimal(P15, Q15)`)

- md:srl\_calculate(div, `decimal(10, 0)`, `decimal(2, 0)`, `decimal(5, 0)`)

### md:srl\_decimal\_places(1, 5, ?R15)

- md:srl\_decimal\_places(1, 5, 0)

### md:srl\_decimal\_precision(1, 5, 1, 0, 0, ?S15)

- md:srl\_decimal\_precision(1, 5, 1, 0, 0, 0)

### md:srl\_decimal\_round(5, 0, 1, ?T15)

- md:srl\_decimal\_round(5, 0, 1, 5)

### md:srl\_decimal\_round\_(-1, 5, ?U15)

- md:srl\_decimal\_round\_(-1, 5, 5)

### md:srl\_decimal\_quotient\_sign(10, 2, 5, ?V15)

- md:srl\_decimal\_quotient\_sign(10, 2, 5, 5)

### md:srl\_float\_operand(`decimal(10, 0)`)

No.

### md:shortest(5, 0, ?W15)

- md:shortest(5, 0, 5)

### md:number(2142012928)

Yes.

### md:is(?T1, md:native(`add(2142012928, 2142012928)`, \[2142012928\]))

- md:is(4284025856, md:native(`add(2142012928, 2142012928)`, \[2142012928\]))

### md:eval(md:native(`add(2142012928, 2142012928)`, \[2142012928\]), ?X15)

- md:eval(md:native(`add(2142012928, 2142012928)`, \[2142012928\]), 4284025856)

### md:all\_native(\[2142012928\])

Yes.

### md:number(1280187414)

Yes.

### md:is(?V1, md:native(`add(1280187414, mul(mod(10, 2), 2142012928))`, \[1280187414, 10, 2142012928\]))

- md:is(1280187414, md:native(`add(1280187414, mul(mod(10, 2), 2142012928))`, \[1280187414, 10, 2142012928\]))

### md:eval(md:native(`add(1280187414, mul(mod(10, 2), 2142012928))`, \[1280187414, 10, 2142012928\]), ?Y15)

- md:eval(md:native(`add(1280187414, mul(mod(10, 2), 2142012928))`, \[1280187414, 10, 2142012928\]), 1280187414)

### md:all\_native(\[1280187414, 10, 2142012928\])

Yes.

### md:ordered(32684)

Yes.

### md:number(32684)

Yes.

### md:compare(gt, 32684, 0)

Yes.

### md:order(32684, 0, ?Z15)

- md:order(32684, 0, "\>")

### md:srl\_compare(32684, 0, ?A16)

- md:srl\_compare(32684, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(32684, mod(32684, 2)), [32684]), 2)`)

- md:is(16342, `div(struct('md:native', sub(32684, mod(32684, 2)), [32684]), 2)`)

### md:eval(`div(struct('md:native', sub(32684, mod(32684, 2)), [32684]), 2)`, ?B16)

- md:eval(`div(struct('md:native', sub(32684, mod(32684, 2)), [32684]), 2)`, 16342)

### md:eval\_args(\[md:native(`sub(32684, mod(32684, 2))`, \[32684\]), 2\], ?C16)

- md:eval\_args(\[md:native(`sub(32684, mod(32684, 2))`, \[32684\]), 2\], \[32684, 2\])

### md:eval(md:native(`sub(32684, mod(32684, 2))`, \[32684\]), ?D16)

- md:eval(md:native(`sub(32684, mod(32684, 2))`, \[32684\]), 32684)

### md:all\_native(\[32684\])

Yes.

### md:apply(div, \[32684, 2\], ?E16)

- md:apply(div, \[32684, 2\], 16342)

### md:calculate(div, \[32684, 2\], ?F16)

- md:calculate(div, \[32684, 2\], 16342)

### md:srl\_calculate(div, `decimal(32684, 0)`, `decimal(2, 0)`, `decimal(G16, H16)`)

- md:srl\_calculate(div, `decimal(32684, 0)`, `decimal(2, 0)`, `decimal(16342, 0)`)

### md:srl\_decimal\_places(1, 16342, ?I16)

- md:srl\_decimal\_places(1, 16342, 0)

### md:srl\_decimal\_precision(1, 16342, 1, 0, 0, ?J16)

- md:srl\_decimal\_precision(1, 16342, 1, 0, 0, 0)

### md:srl\_decimal\_round(16342, 0, 1, ?K16)

- md:srl\_decimal\_round(16342, 0, 1, 16342)

### md:srl\_decimal\_round\_(-1, 16342, ?L16)

- md:srl\_decimal\_round\_(-1, 16342, 16342)

### md:srl\_decimal\_quotient\_sign(32684, 2, 16342, ?M16)

- md:srl\_decimal\_quotient\_sign(32684, 2, 16342, 16342)

### md:srl\_float\_operand(`decimal(32684, 0)`)

No.

### md:shortest(16342, 0, ?N16)

- md:shortest(16342, 0, 16342)

### md:number(16054616424665344)

Yes.

### md:is(?T1, md:native(`add(16054616424665344, 16054616424665344)`, \[16054616424665344\]))

- md:is(32109232849330688, md:native(`add(16054616424665344, 16054616424665344)`, \[16054616424665344\]))

### md:eval(md:native(`add(16054616424665344, 16054616424665344)`, \[16054616424665344\]), ?O16)

- md:eval(md:native(`add(16054616424665344, 16054616424665344)`, \[16054616424665344\]), 32109232849330688)

### md:all\_native(\[16054616424665344\])

Yes.

### md:number(8403588284785766)

Yes.

### md:is(?V1, md:native(`add(8403588284785766, mul(mod(32684, 2), 16054616424665344))`, \[8403588284785766, 32684, 16054616424665344\]))

- md:is(8403588284785766, md:native(`add(8403588284785766, mul(mod(32684, 2), 16054616424665344))`, \[8403588284785766, 32684, 16054616424665344\]))

### md:eval(md:native(`add(8403588284785766, mul(mod(32684, 2), 16054616424665344))`, \[8403588284785766, 32684, 16054616424665344\]), ?P16)

- md:eval(md:native(`add(8403588284785766, mul(mod(32684, 2), 16054616424665344))`, \[8403588284785766, 32684, 16054616424665344\]), 8403588284785766)

### md:all\_native(\[8403588284785766, 32684, 16054616424665344\])

Yes.

### md:ordered(5)

Yes.

### md:compare(gt, 5, 0)

Yes.

### md:order(5, 0, ?Q16)

- md:order(5, 0, "\>")

### md:srl\_compare(5, 0, ?R16)

- md:srl\_compare(5, 0, "\>")

### md:number(9)

Yes.

### md:is(?T, md:native(`add(9, 1)`, \[9\]))

- md:is(10, md:native(`add(9, 1)`, \[9\]))

### md:eval(md:native(`add(9, 1)`, \[9\]), ?S16)

- md:eval(md:native(`add(9, 1)`, \[9\]), 10)

### md:all\_native(\[9\])

Yes.

### md:compare(le, 10, 30)

Yes.

### md:order(10, 30, ?T16)

- md:order(10, 30, "\<")

### md:srl\_compare(10, 30, ?U16)

- md:srl\_compare(10, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(5, mod(5, 2)), [5]), 2)`)

- md:is(2, `div(struct('md:native', sub(5, mod(5, 2)), [5]), 2)`)

### md:eval(`div(struct('md:native', sub(5, mod(5, 2)), [5]), 2)`, ?V16)

- md:eval(`div(struct('md:native', sub(5, mod(5, 2)), [5]), 2)`, 2)

### md:eval\_args(\[md:native(`sub(5, mod(5, 2))`, \[5\]), 2\], ?W16)

- md:eval\_args(\[md:native(`sub(5, mod(5, 2))`, \[5\]), 2\], \[4, 2\])

### md:eval(md:native(`sub(5, mod(5, 2))`, \[5\]), ?X16)

- md:eval(md:native(`sub(5, mod(5, 2))`, \[5\]), 4)

### md:apply(div, \[4, 2\], ?Y16)

- md:apply(div, \[4, 2\], 2)

### md:calculate(div, \[4, 2\], ?Z16)

- md:calculate(div, \[4, 2\], 2)

### md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(A17, B17)`)

- md:srl\_calculate(div, `decimal(4, 0)`, `decimal(2, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?C17)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?D17)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?E17)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?F17)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(4, 2, 2, ?G17)

- md:srl\_decimal\_quotient\_sign(4, 2, 2, 2)

### md:srl\_float\_operand(`decimal(4, 0)`)

No.

### md:shortest(2, 0, ?H17)

- md:shortest(2, 0, 2)

### md:number(4284025856)

Yes.

### md:is(?T1, md:native(`add(4284025856, 4284025856)`, \[4284025856\]))

- md:is(8568051712, md:native(`add(4284025856, 4284025856)`, \[4284025856\]))

### md:eval(md:native(`add(4284025856, 4284025856)`, \[4284025856\]), ?I17)

- md:eval(md:native(`add(4284025856, 4284025856)`, \[4284025856\]), 8568051712)

### md:all\_native(\[4284025856\])

Yes.

### md:is(?V1, md:native(`add(1280187414, mul(mod(5, 2), 4284025856))`, \[1280187414, 5, 4284025856\]))

- md:is(5564213270, md:native(`add(1280187414, mul(mod(5, 2), 4284025856))`, \[1280187414, 5, 4284025856\]))

### md:eval(md:native(`add(1280187414, mul(mod(5, 2), 4284025856))`, \[1280187414, 5, 4284025856\]), ?J17)

- md:eval(md:native(`add(1280187414, mul(mod(5, 2), 4284025856))`, \[1280187414, 5, 4284025856\]), 5564213270)

### md:all\_native(\[1280187414, 5, 4284025856\])

Yes.

### md:ordered(16342)

Yes.

### md:number(16342)

Yes.

### md:compare(gt, 16342, 0)

Yes.

### md:order(16342, 0, ?K17)

- md:order(16342, 0, "\>")

### md:srl\_compare(16342, 0, ?L17)

- md:srl\_compare(16342, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(16342, mod(16342, 2)), [16342]), 2)`)

- md:is(8171, `div(struct('md:native', sub(16342, mod(16342, 2)), [16342]), 2)`)

### md:eval(`div(struct('md:native', sub(16342, mod(16342, 2)), [16342]), 2)`, ?M17)

- md:eval(`div(struct('md:native', sub(16342, mod(16342, 2)), [16342]), 2)`, 8171)

### md:eval\_args(\[md:native(`sub(16342, mod(16342, 2))`, \[16342\]), 2\], ?N17)

- md:eval\_args(\[md:native(`sub(16342, mod(16342, 2))`, \[16342\]), 2\], \[16342, 2\])

### md:eval(md:native(`sub(16342, mod(16342, 2))`, \[16342\]), ?O17)

- md:eval(md:native(`sub(16342, mod(16342, 2))`, \[16342\]), 16342)

### md:all\_native(\[16342\])

Yes.

### md:apply(div, \[16342, 2\], ?P17)

- md:apply(div, \[16342, 2\], 8171)

### md:calculate(div, \[16342, 2\], ?Q17)

- md:calculate(div, \[16342, 2\], 8171)

### md:srl\_calculate(div, `decimal(16342, 0)`, `decimal(2, 0)`, `decimal(R17, S17)`)

- md:srl\_calculate(div, `decimal(16342, 0)`, `decimal(2, 0)`, `decimal(8171, 0)`)

### md:srl\_decimal\_places(1, 8171, ?T17)

- md:srl\_decimal\_places(1, 8171, 0)

### md:srl\_decimal\_precision(1, 8171, 1, 0, 0, ?U17)

- md:srl\_decimal\_precision(1, 8171, 1, 0, 0, 0)

### md:srl\_decimal\_round(8171, 0, 1, ?V17)

- md:srl\_decimal\_round(8171, 0, 1, 8171)

### md:srl\_decimal\_round\_(-1, 8171, ?W17)

- md:srl\_decimal\_round\_(-1, 8171, 8171)

### md:srl\_decimal\_quotient\_sign(16342, 2, 8171, ?X17)

- md:srl\_decimal\_quotient\_sign(16342, 2, 8171, 8171)

### md:srl\_float\_operand(`decimal(16342, 0)`)

No.

### md:shortest(8171, 0, ?Y17)

- md:shortest(8171, 0, 8171)

### md:number(32109232849330688)

Yes.

### md:is(?T1, md:native(`add(32109232849330688, 32109232849330688)`, \[32109232849330688\]))

- md:is(64218465698661376, md:native(`add(32109232849330688, 32109232849330688)`, \[32109232849330688\]))

### md:eval(md:native(`add(32109232849330688, 32109232849330688)`, \[32109232849330688\]), ?Z17)

- md:eval(md:native(`add(32109232849330688, 32109232849330688)`, \[32109232849330688\]), 64218465698661376)

### md:all\_native(\[32109232849330688\])

Yes.

### md:is(?V1, md:native(`add(8403588284785766, mul(mod(16342, 2), 32109232849330688))`, \[8403588284785766, 16342, 32109232849330688\]))

- md:is(8403588284785766, md:native(`add(8403588284785766, mul(mod(16342, 2), 32109232849330688))`, \[8403588284785766, 16342, 32109232849330688\]))

### md:eval(md:native(`add(8403588284785766, mul(mod(16342, 2), 32109232849330688))`, \[8403588284785766, 16342, 32109232849330688\]), ?A18)

- md:eval(md:native(`add(8403588284785766, mul(mod(16342, 2), 32109232849330688))`, \[8403588284785766, 16342, 32109232849330688\]), 8403588284785766)

### md:all\_native(\[8403588284785766, 16342, 32109232849330688\])

Yes.

### md:ordered(2)

Yes.

### md:compare(gt, 2, 0)

Yes.

### md:order(2, 0, ?B18)

- md:order(2, 0, "\>")

### md:srl\_compare(2, 0, ?C18)

- md:srl\_compare(2, 0, "\>")

### md:is(?T, md:native(`add(10, 1)`, \[10\]))

- md:is(11, md:native(`add(10, 1)`, \[10\]))

### md:eval(md:native(`add(10, 1)`, \[10\]), ?D18)

- md:eval(md:native(`add(10, 1)`, \[10\]), 11)

### md:compare(le, 11, 30)

Yes.

### md:order(11, 30, ?E18)

- md:order(11, 30, "\<")

### md:srl\_compare(11, 30, ?F18)

- md:srl\_compare(11, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`)

- md:is(1, `div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`)

### md:eval(`div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`, ?G18)

- md:eval(`div(struct('md:native', sub(2, mod(2, 2)), [2]), 2)`, 1)

### md:eval\_args(\[md:native(`sub(2, mod(2, 2))`, \[2\]), 2\], ?H18)

- md:eval\_args(\[md:native(`sub(2, mod(2, 2))`, \[2\]), 2\], \[2, 2\])

### md:eval(md:native(`sub(2, mod(2, 2))`, \[2\]), ?I18)

- md:eval(md:native(`sub(2, mod(2, 2))`, \[2\]), 2)

### md:number(8568051712)

Yes.

### md:is(?T1, md:native(`add(8568051712, 8568051712)`, \[8568051712\]))

- md:is(17136103424, md:native(`add(8568051712, 8568051712)`, \[8568051712\]))

### md:eval(md:native(`add(8568051712, 8568051712)`, \[8568051712\]), ?J18)

- md:eval(md:native(`add(8568051712, 8568051712)`, \[8568051712\]), 17136103424)

### md:all\_native(\[8568051712\])

Yes.

### md:number(5564213270)

Yes.

### md:is(?V1, md:native(`add(5564213270, mul(mod(2, 2), 8568051712))`, \[5564213270, 2, 8568051712\]))

- md:is(5564213270, md:native(`add(5564213270, mul(mod(2, 2), 8568051712))`, \[5564213270, 2, 8568051712\]))

### md:eval(md:native(`add(5564213270, mul(mod(2, 2), 8568051712))`, \[5564213270, 2, 8568051712\]), ?K18)

- md:eval(md:native(`add(5564213270, mul(mod(2, 2), 8568051712))`, \[5564213270, 2, 8568051712\]), 5564213270)

### md:all\_native(\[5564213270, 2, 8568051712\])

Yes.

### md:ordered(8171)

Yes.

### md:number(8171)

Yes.

### md:compare(gt, 8171, 0)

Yes.

### md:order(8171, 0, ?L18)

- md:order(8171, 0, "\>")

### md:srl\_compare(8171, 0, ?M18)

- md:srl\_compare(8171, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(8171, mod(8171, 2)), [8171]), 2)`)

- md:is(4085, `div(struct('md:native', sub(8171, mod(8171, 2)), [8171]), 2)`)

### md:eval(`div(struct('md:native', sub(8171, mod(8171, 2)), [8171]), 2)`, ?N18)

- md:eval(`div(struct('md:native', sub(8171, mod(8171, 2)), [8171]), 2)`, 4085)

### md:eval\_args(\[md:native(`sub(8171, mod(8171, 2))`, \[8171\]), 2\], ?O18)

- md:eval\_args(\[md:native(`sub(8171, mod(8171, 2))`, \[8171\]), 2\], \[8170, 2\])

### md:eval(md:native(`sub(8171, mod(8171, 2))`, \[8171\]), ?P18)

- md:eval(md:native(`sub(8171, mod(8171, 2))`, \[8171\]), 8170)

### md:all\_native(\[8171\])

Yes.

### md:apply(div, \[8170, 2\], ?Q18)

- md:apply(div, \[8170, 2\], 4085)

### md:calculate(div, \[8170, 2\], ?R18)

- md:calculate(div, \[8170, 2\], 4085)

### md:srl\_calculate(div, `decimal(8170, 0)`, `decimal(2, 0)`, `decimal(S18, T18)`)

- md:srl\_calculate(div, `decimal(8170, 0)`, `decimal(2, 0)`, `decimal(4085, 0)`)

### md:srl\_decimal\_places(1, 4085, ?U18)

- md:srl\_decimal\_places(1, 4085, 0)

### md:srl\_decimal\_precision(1, 4085, 1, 0, 0, ?V18)

- md:srl\_decimal\_precision(1, 4085, 1, 0, 0, 0)

### md:srl\_decimal\_round(4085, 0, 1, ?W18)

- md:srl\_decimal\_round(4085, 0, 1, 4085)

### md:srl\_decimal\_round\_(-1, 4085, ?X18)

- md:srl\_decimal\_round\_(-1, 4085, 4085)

### md:srl\_decimal\_quotient\_sign(8170, 2, 4085, ?Y18)

- md:srl\_decimal\_quotient\_sign(8170, 2, 4085, 4085)

### md:srl\_float\_operand(`decimal(8170, 0)`)

No.

### md:shortest(4085, 0, ?Z18)

- md:shortest(4085, 0, 4085)

### md:number(64218465698661376)

Yes.

### md:is(?T1, md:native(`add(64218465698661376, 64218465698661376)`, \[64218465698661376\]))

- md:is(128436931397322752, md:native(`add(64218465698661376, 64218465698661376)`, \[64218465698661376\]))

### md:eval(md:native(`add(64218465698661376, 64218465698661376)`, \[64218465698661376\]), ?A19)

- md:eval(md:native(`add(64218465698661376, 64218465698661376)`, \[64218465698661376\]), 128436931397322752)

### md:all\_native(\[64218465698661376\])

Yes.

### md:is(?V1, md:native(`add(8403588284785766, mul(mod(8171, 2), 64218465698661376))`, \[8403588284785766, 8171, 64218465698661376\]))

- md:is(72622053983447142, md:native(`add(8403588284785766, mul(mod(8171, 2), 64218465698661376))`, \[8403588284785766, 8171, 64218465698661376\]))

### md:eval(md:native(`add(8403588284785766, mul(mod(8171, 2), 64218465698661376))`, \[8403588284785766, 8171, 64218465698661376\]), ?B19)

- md:eval(md:native(`add(8403588284785766, mul(mod(8171, 2), 64218465698661376))`, \[8403588284785766, 8171, 64218465698661376\]), 72622053983447142)

### md:all\_native(\[8403588284785766, 8171, 64218465698661376\])

Yes.

### md:number(11)

Yes.

### md:is(?T, md:native(`add(11, 1)`, \[11\]))

- md:is(12, md:native(`add(11, 1)`, \[11\]))

### md:eval(md:native(`add(11, 1)`, \[11\]), ?C19)

- md:eval(md:native(`add(11, 1)`, \[11\]), 12)

### md:all\_native(\[11\])

Yes.

### md:compare(le, 12, 30)

Yes.

### md:order(12, 30, ?D19)

- md:order(12, 30, "\<")

### md:srl\_compare(12, 30, ?E19)

- md:srl\_compare(12, 30, "\<")

### md:number(17136103424)

Yes.

### md:is(?T1, md:native(`add(17136103424, 17136103424)`, \[17136103424\]))

- md:is(34272206848, md:native(`add(17136103424, 17136103424)`, \[17136103424\]))

### md:eval(md:native(`add(17136103424, 17136103424)`, \[17136103424\]), ?F19)

- md:eval(md:native(`add(17136103424, 17136103424)`, \[17136103424\]), 34272206848)

### md:all\_native(\[17136103424\])

Yes.

### md:is(?V1, md:native(`add(5564213270, mul(mod(1, 2), 17136103424))`, \[5564213270, 1, 17136103424\]))

- md:is(22700316694, md:native(`add(5564213270, mul(mod(1, 2), 17136103424))`, \[5564213270, 1, 17136103424\]))

### md:eval(md:native(`add(5564213270, mul(mod(1, 2), 17136103424))`, \[5564213270, 1, 17136103424\]), ?G19)

- md:eval(md:native(`add(5564213270, mul(mod(1, 2), 17136103424))`, \[5564213270, 1, 17136103424\]), 22700316694)

### md:all\_native(\[5564213270, 1, 17136103424\])

Yes.

### md:ordered(4085)

Yes.

### md:number(4085)

Yes.

### md:compare(gt, 4085, 0)

Yes.

### md:order(4085, 0, ?H19)

- md:order(4085, 0, "\>")

### md:srl\_compare(4085, 0, ?I19)

- md:srl\_compare(4085, 0, "\>")

### md:is(?X, `div(struct('md:native', sub(4085, mod(4085, 2)), [4085]), 2)`)

- md:is(2042, `div(struct('md:native', sub(4085, mod(4085, 2)), [4085]), 2)`)

### md:eval(`div(struct('md:native', sub(4085, mod(4085, 2)), [4085]), 2)`, ?J19)

- md:eval(`div(struct('md:native', sub(4085, mod(4085, 2)), [4085]), 2)`, 2042)

### md:eval\_args(\[md:native(`sub(4085, mod(4085, 2))`, \[4085\]), 2\], ?K19)

- md:eval\_args(\[md:native(`sub(4085, mod(4085, 2))`, \[4085\]), 2\], \[4084, 2\])

### md:eval(md:native(`sub(4085, mod(4085, 2))`, \[4085\]), ?L19)

- md:eval(md:native(`sub(4085, mod(4085, 2))`, \[4085\]), 4084)

### md:all\_native(\[4085\])

Yes.

### md:apply(div, \[4084, 2\], ?M19)

- md:apply(div, \[4084, 2\], 2042)

### md:calculate(div, \[4084, 2\], ?N19)

- md:calculate(div, \[4084, 2\], 2042)

### md:srl\_calculate(div, `decimal(4084, 0)`, `decimal(2, 0)`, `decimal(O19, P19)`)

- md:srl\_calculate(div, `decimal(4084, 0)`, `decimal(2, 0)`, `decimal(2042, 0)`)

### md:srl\_decimal\_places(1, 2042, ?Q19)

- md:srl\_decimal\_places(1, 2042, 0)

### md:srl\_decimal\_precision(1, 2042, 1, 0, 0, ?R19)

- md:srl\_decimal\_precision(1, 2042, 1, 0, 0, 0)

### md:srl\_decimal\_round(2042, 0, 1, ?S19)

- md:srl\_decimal\_round(2042, 0, 1, 2042)

### md:srl\_decimal\_round\_(-1, 2042, ?T19)

- md:srl\_decimal\_round\_(-1, 2042, 2042)

### md:srl\_decimal\_quotient\_sign(4084, 2, 2042, ?U19)

- md:srl\_decimal\_quotient\_sign(4084, 2, 2042, 2042)

### md:srl\_float\_operand(`decimal(4084, 0)`)

No.

### md:shortest(2042, 0, ?V19)

- md:shortest(2042, 0, 2042)

### md:number(128436931397322752)

Yes.

### md:is(?T1, md:native(`add(128436931397322752, 128436931397322752)`, \[128436931397322752\]))

- md:is(256873862794645504, md:native(`add(128436931397322752, 128436931397322752)`, \[128436931397322752\]))

### md:eval(md:native(`add(128436931397322752, 128436931397322752)`, \[128436931397322752\]), ?W19)

- md:eval(md:native(`add(128436931397322752, 128436931397322752)`, \[128436931397322752\]), 256873862794645504)

### md:all\_native(\[128436931397322752\])

Yes.

### md:number(72622053983447142)

Yes.

### md:is(?V1, md:native(`add(72622053983447142, mul(mod(4085, 2), 128436931397322752))`, \[72622053983447142, 4085, 128436931397322752\]))

- md:is(201058985380769894, md:native(`add(72622053983447142, mul(mod(4085, 2), 128436931397322752))`, \[72622053983447142, 4085, 128436931397322752\]))

### md:eval(md:native(`add(72622053983447142, mul(mod(4085, 2), 128436931397322752))`, \[72622053983447142, 4085, 128436931397322752\]), ?X19)

- md:eval(md:native(`add(72622053983447142, mul(mod(4085, 2), 128436931397322752))`, \[72622053983447142, 4085, 128436931397322752\]), 201058985380769894)

### md:all\_native(\[72622053983447142, 4085, 128436931397322752\])

Yes.

### md:ordered(2042)

Yes.

### md:number(2042)

Yes.

### md:compare(gt, 2042, 0)

Yes.

### md:order(2042, 0, ?Y19)

- md:order(2042, 0, "\>")

### md:srl\_compare(2042, 0, ?Z19)

- md:srl\_compare(2042, 0, "\>")

### md:number(12)

Yes.

### md:is(?T, md:native(`add(12, 1)`, \[12\]))

- md:is(13, md:native(`add(12, 1)`, \[12\]))

### md:eval(md:native(`add(12, 1)`, \[12\]), ?A20)

- md:eval(md:native(`add(12, 1)`, \[12\]), 13)

### md:all\_native(\[12\])

Yes.

### md:compare(le, 13, 30)

Yes.

### md:order(13, 30, ?B20)

- md:order(13, 30, "\<")

### md:srl\_compare(13, 30, ?C20)

- md:srl\_compare(13, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(2042, mod(2042, 2)), [2042]), 2)`)

- md:is(1021, `div(struct('md:native', sub(2042, mod(2042, 2)), [2042]), 2)`)

### md:eval(`div(struct('md:native', sub(2042, mod(2042, 2)), [2042]), 2)`, ?D20)

- md:eval(`div(struct('md:native', sub(2042, mod(2042, 2)), [2042]), 2)`, 1021)

### md:eval\_args(\[md:native(`sub(2042, mod(2042, 2))`, \[2042\]), 2\], ?E20)

- md:eval\_args(\[md:native(`sub(2042, mod(2042, 2))`, \[2042\]), 2\], \[2042, 2\])

### md:eval(md:native(`sub(2042, mod(2042, 2))`, \[2042\]), ?F20)

- md:eval(md:native(`sub(2042, mod(2042, 2))`, \[2042\]), 2042)

### md:all\_native(\[2042\])

Yes.

### md:apply(div, \[2042, 2\], ?G20)

- md:apply(div, \[2042, 2\], 1021)

### md:calculate(div, \[2042, 2\], ?H20)

- md:calculate(div, \[2042, 2\], 1021)

### md:srl\_calculate(div, `decimal(2042, 0)`, `decimal(2, 0)`, `decimal(I20, J20)`)

- md:srl\_calculate(div, `decimal(2042, 0)`, `decimal(2, 0)`, `decimal(1021, 0)`)

### md:srl\_decimal\_places(1, 1021, ?K20)

- md:srl\_decimal\_places(1, 1021, 0)

### md:srl\_decimal\_precision(1, 1021, 1, 0, 0, ?L20)

- md:srl\_decimal\_precision(1, 1021, 1, 0, 0, 0)

### md:srl\_decimal\_round(1021, 0, 1, ?M20)

- md:srl\_decimal\_round(1021, 0, 1, 1021)

### md:srl\_decimal\_round\_(-1, 1021, ?N20)

- md:srl\_decimal\_round\_(-1, 1021, 1021)

### md:srl\_decimal\_quotient\_sign(2042, 2, 1021, ?O20)

- md:srl\_decimal\_quotient\_sign(2042, 2, 1021, 1021)

### md:srl\_float\_operand(`decimal(2042, 0)`)

No.

### md:shortest(1021, 0, ?P20)

- md:shortest(1021, 0, 1021)

### md:number(256873862794645504)

Yes.

### md:is(?T1, md:native(`add(256873862794645504, 256873862794645504)`, \[256873862794645504\]))

- md:is(513747725589291008, md:native(`add(256873862794645504, 256873862794645504)`, \[256873862794645504\]))

### md:eval(md:native(`add(256873862794645504, 256873862794645504)`, \[256873862794645504\]), ?Q20)

- md:eval(md:native(`add(256873862794645504, 256873862794645504)`, \[256873862794645504\]), 513747725589291008)

### md:all\_native(\[256873862794645504\])

Yes.

### md:number(201058985380769894)

Yes.

### md:is(?V1, md:native(`add(201058985380769894, mul(mod(2042, 2), 256873862794645504))`, \[201058985380769894, 2042, 256873862794645504\]))

- md:is(201058985380769894, md:native(`add(201058985380769894, mul(mod(2042, 2), 256873862794645504))`, \[201058985380769894, 2042, 256873862794645504\]))

### md:eval(md:native(`add(201058985380769894, mul(mod(2042, 2), 256873862794645504))`, \[201058985380769894, 2042, 256873862794645504\]), ?R20)

- md:eval(md:native(`add(201058985380769894, mul(mod(2042, 2), 256873862794645504))`, \[201058985380769894, 2042, 256873862794645504\]), 201058985380769894)

### md:all\_native(\[201058985380769894, 2042, 256873862794645504\])

Yes.

### md:ordered(1021)

Yes.

### md:number(1021)

Yes.

### md:compare(gt, 1021, 0)

Yes.

### md:order(1021, 0, ?S20)

- md:order(1021, 0, "\>")

### md:srl\_compare(1021, 0, ?T20)

- md:srl\_compare(1021, 0, "\>")

### md:is(?T, md:native(`add(13, 1)`, \[13\]))

- md:is(14, md:native(`add(13, 1)`, \[13\]))

### md:eval(md:native(`add(13, 1)`, \[13\]), ?U20)

- md:eval(md:native(`add(13, 1)`, \[13\]), 14)

### md:compare(le, 14, 30)

Yes.

### md:order(14, 30, ?V20)

- md:order(14, 30, "\<")

### md:srl\_compare(14, 30, ?W20)

- md:srl\_compare(14, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(1021, mod(1021, 2)), [1021]), 2)`)

- md:is(510, `div(struct('md:native', sub(1021, mod(1021, 2)), [1021]), 2)`)

### md:eval(`div(struct('md:native', sub(1021, mod(1021, 2)), [1021]), 2)`, ?X20)

- md:eval(`div(struct('md:native', sub(1021, mod(1021, 2)), [1021]), 2)`, 510)

### md:eval\_args(\[md:native(`sub(1021, mod(1021, 2))`, \[1021\]), 2\], ?Y20)

- md:eval\_args(\[md:native(`sub(1021, mod(1021, 2))`, \[1021\]), 2\], \[1020, 2\])

### md:eval(md:native(`sub(1021, mod(1021, 2))`, \[1021\]), ?Z20)

- md:eval(md:native(`sub(1021, mod(1021, 2))`, \[1021\]), 1020)

### md:all\_native(\[1021\])

Yes.

### md:apply(div, \[1020, 2\], ?A21)

- md:apply(div, \[1020, 2\], 510)

### md:calculate(div, \[1020, 2\], ?B21)

- md:calculate(div, \[1020, 2\], 510)

### md:srl\_calculate(div, `decimal(1020, 0)`, `decimal(2, 0)`, `decimal(C21, D21)`)

- md:srl\_calculate(div, `decimal(1020, 0)`, `decimal(2, 0)`, `decimal(510, 0)`)

### md:srl\_decimal\_places(1, 510, ?E21)

- md:srl\_decimal\_places(1, 510, 0)

### md:srl\_decimal\_precision(1, 510, 1, 0, 0, ?F21)

- md:srl\_decimal\_precision(1, 510, 1, 0, 0, 0)

### md:srl\_decimal\_round(510, 0, 1, ?G21)

- md:srl\_decimal\_round(510, 0, 1, 510)

### md:srl\_decimal\_round\_(-1, 510, ?H21)

- md:srl\_decimal\_round\_(-1, 510, 510)

### md:srl\_decimal\_quotient\_sign(1020, 2, 510, ?I21)

- md:srl\_decimal\_quotient\_sign(1020, 2, 510, 510)

### md:srl\_float\_operand(`decimal(1020, 0)`)

No.

### md:shortest(510, 0, ?J21)

- md:shortest(510, 0, 510)

### md:number(513747725589291008)

Yes.

### md:is(?T1, md:native(`add(513747725589291008, 513747725589291008)`, \[513747725589291008\]))

- md:is(1027495451178582016, md:native(`add(513747725589291008, 513747725589291008)`, \[513747725589291008\]))

### md:eval(md:native(`add(513747725589291008, 513747725589291008)`, \[513747725589291008\]), ?K21)

- md:eval(md:native(`add(513747725589291008, 513747725589291008)`, \[513747725589291008\]), 1027495451178582016)

### md:all\_native(\[513747725589291008\])

Yes.

### md:is(?V1, md:native(`add(201058985380769894, mul(mod(1021, 2), 513747725589291008))`, \[201058985380769894, 1021, 513747725589291008\]))

- md:is(714806710970060902, md:native(`add(201058985380769894, mul(mod(1021, 2), 513747725589291008))`, \[201058985380769894, 1021, 513747725589291008\]))

### md:eval(md:native(`add(201058985380769894, mul(mod(1021, 2), 513747725589291008))`, \[201058985380769894, 1021, 513747725589291008\]), ?L21)

- md:eval(md:native(`add(201058985380769894, mul(mod(1021, 2), 513747725589291008))`, \[201058985380769894, 1021, 513747725589291008\]), 714806710970060902)

### md:all\_native(\[201058985380769894, 1021, 513747725589291008\])

Yes.

### md:ordered(510)

Yes.

### md:number(510)

Yes.

### md:compare(gt, 510, 0)

Yes.

### md:order(510, 0, ?M21)

- md:order(510, 0, "\>")

### md:srl\_compare(510, 0, ?N21)

- md:srl\_compare(510, 0, "\>")

### md:number(14)

Yes.

### md:is(?T, md:native(`add(14, 1)`, \[14\]))

- md:is(15, md:native(`add(14, 1)`, \[14\]))

### md:eval(md:native(`add(14, 1)`, \[14\]), ?O21)

- md:eval(md:native(`add(14, 1)`, \[14\]), 15)

### md:all\_native(\[14\])

Yes.

### md:compare(le, 15, 30)

Yes.

### md:order(15, 30, ?P21)

- md:order(15, 30, "\<")

### md:srl\_compare(15, 30, ?Q21)

- md:srl\_compare(15, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(510, mod(510, 2)), [510]), 2)`)

- md:is(255, `div(struct('md:native', sub(510, mod(510, 2)), [510]), 2)`)

### md:eval(`div(struct('md:native', sub(510, mod(510, 2)), [510]), 2)`, ?R21)

- md:eval(`div(struct('md:native', sub(510, mod(510, 2)), [510]), 2)`, 255)

### md:eval\_args(\[md:native(`sub(510, mod(510, 2))`, \[510\]), 2\], ?S21)

- md:eval\_args(\[md:native(`sub(510, mod(510, 2))`, \[510\]), 2\], \[510, 2\])

### md:eval(md:native(`sub(510, mod(510, 2))`, \[510\]), ?T21)

- md:eval(md:native(`sub(510, mod(510, 2))`, \[510\]), 510)

### md:all\_native(\[510\])

Yes.

### md:apply(div, \[510, 2\], ?U21)

- md:apply(div, \[510, 2\], 255)

### md:calculate(div, \[510, 2\], ?V21)

- md:calculate(div, \[510, 2\], 255)

### md:srl\_calculate(div, `decimal(510, 0)`, `decimal(2, 0)`, `decimal(W21, X21)`)

- md:srl\_calculate(div, `decimal(510, 0)`, `decimal(2, 0)`, `decimal(255, 0)`)

### md:srl\_decimal\_places(1, 255, ?Y21)

- md:srl\_decimal\_places(1, 255, 0)

### md:srl\_decimal\_precision(1, 255, 1, 0, 0, ?Z21)

- md:srl\_decimal\_precision(1, 255, 1, 0, 0, 0)

### md:srl\_decimal\_round(255, 0, 1, ?A22)

- md:srl\_decimal\_round(255, 0, 1, 255)

### md:srl\_decimal\_round\_(-1, 255, ?B22)

- md:srl\_decimal\_round\_(-1, 255, 255)

### md:srl\_decimal\_quotient\_sign(510, 2, 255, ?C22)

- md:srl\_decimal\_quotient\_sign(510, 2, 255, 255)

### md:srl\_float\_operand(`decimal(510, 0)`)

No.

### md:shortest(255, 0, ?D22)

- md:shortest(255, 0, 255)

### md:number(1027495451178582016)

Yes.

### md:is(?T1, md:native(`add(1027495451178582016, 1027495451178582016)`, \[1027495451178582016\]))

- md:is(2054990902357164032, md:native(`add(1027495451178582016, 1027495451178582016)`, \[1027495451178582016\]))

### md:eval(md:native(`add(1027495451178582016, 1027495451178582016)`, \[1027495451178582016\]), ?E22)

- md:eval(md:native(`add(1027495451178582016, 1027495451178582016)`, \[1027495451178582016\]), 2054990902357164032)

### md:all\_native(\[1027495451178582016\])

Yes.

### md:number(714806710970060902)

Yes.

### md:is(?V1, md:native(`add(714806710970060902, mul(mod(510, 2), 1027495451178582016))`, \[714806710970060902, 510, 1027495451178582016\]))

- md:is(714806710970060902, md:native(`add(714806710970060902, mul(mod(510, 2), 1027495451178582016))`, \[714806710970060902, 510, 1027495451178582016\]))

### md:eval(md:native(`add(714806710970060902, mul(mod(510, 2), 1027495451178582016))`, \[714806710970060902, 510, 1027495451178582016\]), ?F22)

- md:eval(md:native(`add(714806710970060902, mul(mod(510, 2), 1027495451178582016))`, \[714806710970060902, 510, 1027495451178582016\]), 714806710970060902)

### md:all\_native(\[714806710970060902, 510, 1027495451178582016\])

Yes.

### md:ordered(255)

Yes.

### md:number(255)

Yes.

### md:compare(gt, 255, 0)

Yes.

### md:order(255, 0, ?G22)

- md:order(255, 0, "\>")

### md:srl\_compare(255, 0, ?H22)

- md:srl\_compare(255, 0, "\>")

### md:number(15)

Yes.

### md:is(?T, md:native(`add(15, 1)`, \[15\]))

- md:is(16, md:native(`add(15, 1)`, \[15\]))

### md:eval(md:native(`add(15, 1)`, \[15\]), ?I22)

- md:eval(md:native(`add(15, 1)`, \[15\]), 16)

### md:all\_native(\[15\])

Yes.

### md:compare(le, 16, 30)

Yes.

### md:order(16, 30, ?J22)

- md:order(16, 30, "\<")

### md:srl\_compare(16, 30, ?K22)

- md:srl\_compare(16, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(255, mod(255, 2)), [255]), 2)`)

- md:is(127, `div(struct('md:native', sub(255, mod(255, 2)), [255]), 2)`)

### md:eval(`div(struct('md:native', sub(255, mod(255, 2)), [255]), 2)`, ?L22)

- md:eval(`div(struct('md:native', sub(255, mod(255, 2)), [255]), 2)`, 127)

### md:eval\_args(\[md:native(`sub(255, mod(255, 2))`, \[255\]), 2\], ?M22)

- md:eval\_args(\[md:native(`sub(255, mod(255, 2))`, \[255\]), 2\], \[254, 2\])

### md:eval(md:native(`sub(255, mod(255, 2))`, \[255\]), ?N22)

- md:eval(md:native(`sub(255, mod(255, 2))`, \[255\]), 254)

### md:all\_native(\[255\])

Yes.

### md:apply(div, \[254, 2\], ?O22)

- md:apply(div, \[254, 2\], 127)

### md:calculate(div, \[254, 2\], ?P22)

- md:calculate(div, \[254, 2\], 127)

### md:srl\_calculate(div, `decimal(254, 0)`, `decimal(2, 0)`, `decimal(Q22, R22)`)

- md:srl\_calculate(div, `decimal(254, 0)`, `decimal(2, 0)`, `decimal(127, 0)`)

### md:srl\_decimal\_places(1, 127, ?S22)

- md:srl\_decimal\_places(1, 127, 0)

### md:srl\_decimal\_precision(1, 127, 1, 0, 0, ?T22)

- md:srl\_decimal\_precision(1, 127, 1, 0, 0, 0)

### md:srl\_decimal\_round(127, 0, 1, ?U22)

- md:srl\_decimal\_round(127, 0, 1, 127)

### md:srl\_decimal\_round\_(-1, 127, ?V22)

- md:srl\_decimal\_round\_(-1, 127, 127)

### md:srl\_decimal\_quotient\_sign(254, 2, 127, ?W22)

- md:srl\_decimal\_quotient\_sign(254, 2, 127, 127)

### md:srl\_float\_operand(`decimal(254, 0)`)

No.

### md:shortest(127, 0, ?X22)

- md:shortest(127, 0, 127)

### md:number(2054990902357164032)

Yes.

### md:is(?T1, md:native(`add(2054990902357164032, 2054990902357164032)`, \[2054990902357164032\]))

- md:is(4109981804714328064, md:native(`add(2054990902357164032, 2054990902357164032)`, \[2054990902357164032\]))

### md:eval(md:native(`add(2054990902357164032, 2054990902357164032)`, \[2054990902357164032\]), ?Y22)

- md:eval(md:native(`add(2054990902357164032, 2054990902357164032)`, \[2054990902357164032\]), 4109981804714328064)

### md:all\_native(\[2054990902357164032\])

Yes.

### md:is(?V1, md:native(`add(714806710970060902, mul(mod(255, 2), 2054990902357164032))`, \[714806710970060902, 255, 2054990902357164032\]))

- md:is(2769797613327224934, md:native(`add(714806710970060902, mul(mod(255, 2), 2054990902357164032))`, \[714806710970060902, 255, 2054990902357164032\]))

### md:eval(md:native(`add(714806710970060902, mul(mod(255, 2), 2054990902357164032))`, \[714806710970060902, 255, 2054990902357164032\]), ?Z22)

- md:eval(md:native(`add(714806710970060902, mul(mod(255, 2), 2054990902357164032))`, \[714806710970060902, 255, 2054990902357164032\]), 2769797613327224934)

### md:all\_native(\[714806710970060902, 255, 2054990902357164032\])

Yes.

### md:ordered(127)

Yes.

### md:number(127)

Yes.

### md:compare(gt, 127, 0)

Yes.

### md:order(127, 0, ?A23)

- md:order(127, 0, "\>")

### md:srl\_compare(127, 0, ?B23)

- md:srl\_compare(127, 0, "\>")

### md:number(16)

Yes.

### md:is(?T, md:native(`add(16, 1)`, \[16\]))

- md:is(17, md:native(`add(16, 1)`, \[16\]))

### md:eval(md:native(`add(16, 1)`, \[16\]), ?C23)

- md:eval(md:native(`add(16, 1)`, \[16\]), 17)

### md:all\_native(\[16\])

Yes.

### md:compare(le, 17, 30)

Yes.

### md:order(17, 30, ?D23)

- md:order(17, 30, "\<")

### md:srl\_compare(17, 30, ?E23)

- md:srl\_compare(17, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(127, mod(127, 2)), [127]), 2)`)

- md:is(63, `div(struct('md:native', sub(127, mod(127, 2)), [127]), 2)`)

### md:eval(`div(struct('md:native', sub(127, mod(127, 2)), [127]), 2)`, ?F23)

- md:eval(`div(struct('md:native', sub(127, mod(127, 2)), [127]), 2)`, 63)

### md:eval\_args(\[md:native(`sub(127, mod(127, 2))`, \[127\]), 2\], ?G23)

- md:eval\_args(\[md:native(`sub(127, mod(127, 2))`, \[127\]), 2\], \[126, 2\])

### md:eval(md:native(`sub(127, mod(127, 2))`, \[127\]), ?H23)

- md:eval(md:native(`sub(127, mod(127, 2))`, \[127\]), 126)

### md:all\_native(\[127\])

Yes.

### md:apply(div, \[126, 2\], ?I23)

- md:apply(div, \[126, 2\], 63)

### md:calculate(div, \[126, 2\], ?J23)

- md:calculate(div, \[126, 2\], 63)

### md:srl\_calculate(div, `decimal(126, 0)`, `decimal(2, 0)`, `decimal(K23, L23)`)

- md:srl\_calculate(div, `decimal(126, 0)`, `decimal(2, 0)`, `decimal(63, 0)`)

### md:srl\_decimal\_places(1, 63, ?M23)

- md:srl\_decimal\_places(1, 63, 0)

### md:srl\_decimal\_precision(1, 63, 1, 0, 0, ?N23)

- md:srl\_decimal\_precision(1, 63, 1, 0, 0, 0)

### md:srl\_decimal\_round(63, 0, 1, ?O23)

- md:srl\_decimal\_round(63, 0, 1, 63)

### md:srl\_decimal\_round\_(-1, 63, ?P23)

- md:srl\_decimal\_round\_(-1, 63, 63)

### md:srl\_decimal\_quotient\_sign(126, 2, 63, ?Q23)

- md:srl\_decimal\_quotient\_sign(126, 2, 63, 63)

### md:srl\_float\_operand(`decimal(126, 0)`)

No.

### md:shortest(63, 0, ?R23)

- md:shortest(63, 0, 63)

### md:number(4109981804714328064)

Yes.

### md:is(?T1, md:native(`add(4109981804714328064, 4109981804714328064)`, \[4109981804714328064\]))

- md:is(8219963609428656128, md:native(`add(4109981804714328064, 4109981804714328064)`, \[4109981804714328064\]))

### md:eval(md:native(`add(4109981804714328064, 4109981804714328064)`, \[4109981804714328064\]), ?S23)

- md:eval(md:native(`add(4109981804714328064, 4109981804714328064)`, \[4109981804714328064\]), 8219963609428656128)

### md:all\_native(\[4109981804714328064\])

Yes.

### md:number(2769797613327224934)

Yes.

### md:is(?V1, md:native(`add(2769797613327224934, mul(mod(127, 2), 4109981804714328064))`, \[2769797613327224934, 127, 4109981804714328064\]))

- md:is(6879779418041552998, md:native(`add(2769797613327224934, mul(mod(127, 2), 4109981804714328064))`, \[2769797613327224934, 127, 4109981804714328064\]))

### md:eval(md:native(`add(2769797613327224934, mul(mod(127, 2), 4109981804714328064))`, \[2769797613327224934, 127, 4109981804714328064\]), ?T23)

- md:eval(md:native(`add(2769797613327224934, mul(mod(127, 2), 4109981804714328064))`, \[2769797613327224934, 127, 4109981804714328064\]), 6879779418041552998)

### md:all\_native(\[2769797613327224934, 127, 4109981804714328064\])

Yes.

### md:ordered(63)

Yes.

### md:number(63)

Yes.

### md:compare(gt, 63, 0)

Yes.

### md:order(63, 0, ?U23)

- md:order(63, 0, "\>")

### md:srl\_compare(63, 0, ?V23)

- md:srl\_compare(63, 0, "\>")

### md:number(17)

Yes.

### md:is(?T, md:native(`add(17, 1)`, \[17\]))

- md:is(18, md:native(`add(17, 1)`, \[17\]))

### md:eval(md:native(`add(17, 1)`, \[17\]), ?W23)

- md:eval(md:native(`add(17, 1)`, \[17\]), 18)

### md:all\_native(\[17\])

Yes.

### md:compare(le, 18, 30)

Yes.

### md:order(18, 30, ?X23)

- md:order(18, 30, "\<")

### md:srl\_compare(18, 30, ?Y23)

- md:srl\_compare(18, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(63, mod(63, 2)), [63]), 2)`)

- md:is(31, `div(struct('md:native', sub(63, mod(63, 2)), [63]), 2)`)

### md:eval(`div(struct('md:native', sub(63, mod(63, 2)), [63]), 2)`, ?Z23)

- md:eval(`div(struct('md:native', sub(63, mod(63, 2)), [63]), 2)`, 31)

### md:eval\_args(\[md:native(`sub(63, mod(63, 2))`, \[63\]), 2\], ?A24)

- md:eval\_args(\[md:native(`sub(63, mod(63, 2))`, \[63\]), 2\], \[62, 2\])

### md:eval(md:native(`sub(63, mod(63, 2))`, \[63\]), ?B24)

- md:eval(md:native(`sub(63, mod(63, 2))`, \[63\]), 62)

### md:all\_native(\[63\])

Yes.

### md:apply(div, \[62, 2\], ?C24)

- md:apply(div, \[62, 2\], 31)

### md:calculate(div, \[62, 2\], ?D24)

- md:calculate(div, \[62, 2\], 31)

### md:srl\_calculate(div, `decimal(62, 0)`, `decimal(2, 0)`, `decimal(E24, F24)`)

- md:srl\_calculate(div, `decimal(62, 0)`, `decimal(2, 0)`, `decimal(31, 0)`)

### md:srl\_decimal\_places(1, 31, ?G24)

- md:srl\_decimal\_places(1, 31, 0)

### md:srl\_decimal\_precision(1, 31, 1, 0, 0, ?H24)

- md:srl\_decimal\_precision(1, 31, 1, 0, 0, 0)

### md:srl\_decimal\_round(31, 0, 1, ?I24)

- md:srl\_decimal\_round(31, 0, 1, 31)

### md:srl\_decimal\_round\_(-1, 31, ?J24)

- md:srl\_decimal\_round\_(-1, 31, 31)

### md:srl\_decimal\_quotient\_sign(62, 2, 31, ?K24)

- md:srl\_decimal\_quotient\_sign(62, 2, 31, 31)

### md:srl\_float\_operand(`decimal(62, 0)`)

No.

### md:shortest(31, 0, ?L24)

- md:shortest(31, 0, 31)

### md:number(8219963609428656128)

Yes.

### md:is(?T1, md:native(`add(8219963609428656128, 8219963609428656128)`, \[8219963609428656128\]))

- md:is(16439927218857312256, md:native(`add(8219963609428656128, 8219963609428656128)`, \[8219963609428656128\]))

### md:eval(md:native(`add(8219963609428656128, 8219963609428656128)`, \[8219963609428656128\]), ?M24)

- md:eval(md:native(`add(8219963609428656128, 8219963609428656128)`, \[8219963609428656128\]), 16439927218857312256)

### md:all\_native(\[8219963609428656128\])

Yes.

### md:number(6879779418041552998)

Yes.

### md:is(?V1, md:native(`add(6879779418041552998, mul(mod(63, 2), 8219963609428656128))`, \[6879779418041552998, 63, 8219963609428656128\]))

- md:is(15099743027470209126, md:native(`add(6879779418041552998, mul(mod(63, 2), 8219963609428656128))`, \[6879779418041552998, 63, 8219963609428656128\]))

### md:eval(md:native(`add(6879779418041552998, mul(mod(63, 2), 8219963609428656128))`, \[6879779418041552998, 63, 8219963609428656128\]), ?N24)

- md:eval(md:native(`add(6879779418041552998, mul(mod(63, 2), 8219963609428656128))`, \[6879779418041552998, 63, 8219963609428656128\]), 15099743027470209126)

### md:all\_native(\[6879779418041552998, 63, 8219963609428656128\])

Yes.

### md:ordered(31)

Yes.

### md:number(31)

Yes.

### md:compare(gt, 31, 0)

Yes.

### md:order(31, 0, ?O24)

- md:order(31, 0, "\>")

### md:srl\_compare(31, 0, ?P24)

- md:srl\_compare(31, 0, "\>")

### md:number(18)

Yes.

### md:is(?T, md:native(`add(18, 1)`, \[18\]))

- md:is(19, md:native(`add(18, 1)`, \[18\]))

### md:eval(md:native(`add(18, 1)`, \[18\]), ?Q24)

- md:eval(md:native(`add(18, 1)`, \[18\]), 19)

### md:all\_native(\[18\])

Yes.

### md:compare(le, 19, 30)

Yes.

### md:order(19, 30, ?R24)

- md:order(19, 30, "\<")

### md:srl\_compare(19, 30, ?S24)

- md:srl\_compare(19, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`)

- md:is(15, `div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`)

### md:eval(`div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`, ?T24)

- md:eval(`div(struct('md:native', sub(31, mod(31, 2)), [31]), 2)`, 15)

### md:eval\_args(\[md:native(`sub(31, mod(31, 2))`, \[31\]), 2\], ?U24)

- md:eval\_args(\[md:native(`sub(31, mod(31, 2))`, \[31\]), 2\], \[30, 2\])

### md:eval(md:native(`sub(31, mod(31, 2))`, \[31\]), ?V24)

- md:eval(md:native(`sub(31, mod(31, 2))`, \[31\]), 30)

### md:all\_native(\[31\])

Yes.

### md:apply(div, \[30, 2\], ?W24)

- md:apply(div, \[30, 2\], 15)

### md:calculate(div, \[30, 2\], ?X24)

- md:calculate(div, \[30, 2\], 15)

### md:srl\_calculate(div, `decimal(30, 0)`, `decimal(2, 0)`, `decimal(Y24, Z24)`)

- md:srl\_calculate(div, `decimal(30, 0)`, `decimal(2, 0)`, `decimal(15, 0)`)

### md:srl\_decimal\_places(1, 15, ?A25)

- md:srl\_decimal\_places(1, 15, 0)

### md:srl\_decimal\_precision(1, 15, 1, 0, 0, ?B25)

- md:srl\_decimal\_precision(1, 15, 1, 0, 0, 0)

### md:srl\_decimal\_round(15, 0, 1, ?C25)

- md:srl\_decimal\_round(15, 0, 1, 15)

### md:srl\_decimal\_round\_(-1, 15, ?D25)

- md:srl\_decimal\_round\_(-1, 15, 15)

### md:srl\_decimal\_quotient\_sign(30, 2, 15, ?E25)

- md:srl\_decimal\_quotient\_sign(30, 2, 15, 15)

### md:srl\_float\_operand(`decimal(30, 0)`)

No.

### md:shortest(15, 0, ?F25)

- md:shortest(15, 0, 15)

### md:number(16439927218857312256)

Yes.

### md:is(?T1, md:native(`add(16439927218857312256, 16439927218857312256)`, \[16439927218857312256\]))

- md:is(32879854437714624512, md:native(`add(16439927218857312256, 16439927218857312256)`, \[16439927218857312256\]))

### md:eval(md:native(`add(16439927218857312256, 16439927218857312256)`, \[16439927218857312256\]), ?G25)

- md:eval(md:native(`add(16439927218857312256, 16439927218857312256)`, \[16439927218857312256\]), 32879854437714624512)

### md:all\_native(\[16439927218857312256\])

Yes.

### md:number(15099743027470209126)

Yes.

### md:is(?V1, md:native(`add(15099743027470209126, mul(mod(31, 2), 16439927218857312256))`, \[15099743027470209126, 31, 16439927218857312256\]))

- md:is(31539670246327521382, md:native(`add(15099743027470209126, mul(mod(31, 2), 16439927218857312256))`, \[15099743027470209126, 31, 16439927218857312256\]))

### md:eval(md:native(`add(15099743027470209126, mul(mod(31, 2), 16439927218857312256))`, \[15099743027470209126, 31, 16439927218857312256\]), ?H25)

- md:eval(md:native(`add(15099743027470209126, mul(mod(31, 2), 16439927218857312256))`, \[15099743027470209126, 31, 16439927218857312256\]), 31539670246327521382)

### md:all\_native(\[15099743027470209126, 31, 16439927218857312256\])

Yes.

### md:ordered(15)

Yes.

### md:compare(gt, 15, 0)

Yes.

### md:order(15, 0, ?I25)

- md:order(15, 0, "\>")

### md:srl\_compare(15, 0, ?J25)

- md:srl\_compare(15, 0, "\>")

### md:number(19)

Yes.

### md:is(?T, md:native(`add(19, 1)`, \[19\]))

- md:is(20, md:native(`add(19, 1)`, \[19\]))

### md:eval(md:native(`add(19, 1)`, \[19\]), ?K25)

- md:eval(md:native(`add(19, 1)`, \[19\]), 20)

### md:all\_native(\[19\])

Yes.

### md:compare(le, 20, 30)

Yes.

### md:order(20, 30, ?L25)

- md:order(20, 30, "\<")

### md:srl\_compare(20, 30, ?M25)

- md:srl\_compare(20, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`)

- md:is(7, `div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`)

### md:eval(`div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`, ?N25)

- md:eval(`div(struct('md:native', sub(15, mod(15, 2)), [15]), 2)`, 7)

### md:eval\_args(\[md:native(`sub(15, mod(15, 2))`, \[15\]), 2\], ?O25)

- md:eval\_args(\[md:native(`sub(15, mod(15, 2))`, \[15\]), 2\], \[14, 2\])

### md:eval(md:native(`sub(15, mod(15, 2))`, \[15\]), ?P25)

- md:eval(md:native(`sub(15, mod(15, 2))`, \[15\]), 14)

### md:apply(div, \[14, 2\], ?Q25)

- md:apply(div, \[14, 2\], 7)

### md:calculate(div, \[14, 2\], ?R25)

- md:calculate(div, \[14, 2\], 7)

### md:srl\_calculate(div, `decimal(14, 0)`, `decimal(2, 0)`, `decimal(S25, T25)`)

- md:srl\_calculate(div, `decimal(14, 0)`, `decimal(2, 0)`, `decimal(7, 0)`)

### md:srl\_decimal\_places(1, 7, ?U25)

- md:srl\_decimal\_places(1, 7, 0)

### md:srl\_decimal\_precision(1, 7, 1, 0, 0, ?V25)

- md:srl\_decimal\_precision(1, 7, 1, 0, 0, 0)

### md:srl\_decimal\_round(7, 0, 1, ?W25)

- md:srl\_decimal\_round(7, 0, 1, 7)

### md:srl\_decimal\_round\_(-1, 7, ?X25)

- md:srl\_decimal\_round\_(-1, 7, 7)

### md:srl\_decimal\_quotient\_sign(14, 2, 7, ?Y25)

- md:srl\_decimal\_quotient\_sign(14, 2, 7, 7)

### md:srl\_float\_operand(`decimal(14, 0)`)

No.

### md:shortest(7, 0, ?Z25)

- md:shortest(7, 0, 7)

### md:number(32879854437714624512)

Yes.

### md:is(?T1, md:native(`add(32879854437714624512, 32879854437714624512)`, \[32879854437714624512\]))

- md:is(65759708875429249024, md:native(`add(32879854437714624512, 32879854437714624512)`, \[32879854437714624512\]))

### md:eval(md:native(`add(32879854437714624512, 32879854437714624512)`, \[32879854437714624512\]), ?A26)

- md:eval(md:native(`add(32879854437714624512, 32879854437714624512)`, \[32879854437714624512\]), 65759708875429249024)

### md:all\_native(\[32879854437714624512\])

Yes.

### md:number(31539670246327521382)

Yes.

### md:is(?V1, md:native(`add(31539670246327521382, mul(mod(15, 2), 32879854437714624512))`, \[31539670246327521382, 15, 32879854437714624512\]))

- md:is(64419524684042145894, md:native(`add(31539670246327521382, mul(mod(15, 2), 32879854437714624512))`, \[31539670246327521382, 15, 32879854437714624512\]))

### md:eval(md:native(`add(31539670246327521382, mul(mod(15, 2), 32879854437714624512))`, \[31539670246327521382, 15, 32879854437714624512\]), ?B26)

- md:eval(md:native(`add(31539670246327521382, mul(mod(15, 2), 32879854437714624512))`, \[31539670246327521382, 15, 32879854437714624512\]), 64419524684042145894)

### md:all\_native(\[31539670246327521382, 15, 32879854437714624512\])

Yes.

### md:ordered(7)

Yes.

### md:compare(gt, 7, 0)

Yes.

### md:order(7, 0, ?C26)

- md:order(7, 0, "\>")

### md:srl\_compare(7, 0, ?D26)

- md:srl\_compare(7, 0, "\>")

### md:number(20)

Yes.

### md:is(?T, md:native(`add(20, 1)`, \[20\]))

- md:is(21, md:native(`add(20, 1)`, \[20\]))

### md:eval(md:native(`add(20, 1)`, \[20\]), ?E26)

- md:eval(md:native(`add(20, 1)`, \[20\]), 21)

### md:all\_native(\[20\])

Yes.

### md:compare(le, 21, 30)

Yes.

### md:order(21, 30, ?F26)

- md:order(21, 30, "\<")

### md:srl\_compare(21, 30, ?G26)

- md:srl\_compare(21, 30, "\<")

### md:is(?X, `div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`)

- md:is(3, `div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`)

### md:eval(`div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`, ?H26)

- md:eval(`div(struct('md:native', sub(7, mod(7, 2)), [7]), 2)`, 3)

### md:eval\_args(\[md:native(`sub(7, mod(7, 2))`, \[7\]), 2\], ?I26)

- md:eval\_args(\[md:native(`sub(7, mod(7, 2))`, \[7\]), 2\], \[6, 2\])

### md:eval(md:native(`sub(7, mod(7, 2))`, \[7\]), ?J26)

- md:eval(md:native(`sub(7, mod(7, 2))`, \[7\]), 6)

### md:number(65759708875429249024)

Yes.

### md:is(?T1, md:native(`add(65759708875429249024, 65759708875429249024)`, \[65759708875429249024\]))

- md:is(131519417750858498048, md:native(`add(65759708875429249024, 65759708875429249024)`, \[65759708875429249024\]))

### md:eval(md:native(`add(65759708875429249024, 65759708875429249024)`, \[65759708875429249024\]), ?K26)

- md:eval(md:native(`add(65759708875429249024, 65759708875429249024)`, \[65759708875429249024\]), 131519417750858498048)

### md:all\_native(\[65759708875429249024\])

Yes.

### md:number(64419524684042145894)

Yes.

### md:is(?V1, md:native(`add(64419524684042145894, mul(mod(7, 2), 65759708875429249024))`, \[64419524684042145894, 7, 65759708875429249024\]))

- md:is(130179233559471394918, md:native(`add(64419524684042145894, mul(mod(7, 2), 65759708875429249024))`, \[64419524684042145894, 7, 65759708875429249024\]))

### md:eval(md:native(`add(64419524684042145894, mul(mod(7, 2), 65759708875429249024))`, \[64419524684042145894, 7, 65759708875429249024\]), ?L26)

- md:eval(md:native(`add(64419524684042145894, mul(mod(7, 2), 65759708875429249024))`, \[64419524684042145894, 7, 65759708875429249024\]), 130179233559471394918)

### md:all\_native(\[64419524684042145894, 7, 65759708875429249024\])

Yes.

### md:is(?T, md:native(`add(21, 1)`, \[21\]))

- md:is(22, md:native(`add(21, 1)`, \[21\]))

### md:eval(md:native(`add(21, 1)`, \[21\]), ?M26)

- md:eval(md:native(`add(21, 1)`, \[21\]), 22)

### md:compare(le, 22, 30)

Yes.

### md:order(22, 30, ?N26)

- md:order(22, 30, "\<")

### md:srl\_compare(22, 30, ?O26)

- md:srl\_compare(22, 30, "\<")

### md:number(131519417750858498048)

Yes.

### md:is(?T1, md:native(`add(131519417750858498048, 131519417750858498048)`, \[131519417750858498048\]))

- md:is(263038835501716996096, md:native(`add(131519417750858498048, 131519417750858498048)`, \[131519417750858498048\]))

### md:eval(md:native(`add(131519417750858498048, 131519417750858498048)`, \[131519417750858498048\]), ?P26)

- md:eval(md:native(`add(131519417750858498048, 131519417750858498048)`, \[131519417750858498048\]), 263038835501716996096)

### md:all\_native(\[131519417750858498048\])

Yes.

### md:number(130179233559471394918)

Yes.

### md:is(?V1, md:native(`add(130179233559471394918, mul(mod(3, 2), 131519417750858498048))`, \[130179233559471394918, 3, 131519417750858498048\]))

- md:is(261698651310329892966, md:native(`add(130179233559471394918, mul(mod(3, 2), 131519417750858498048))`, \[130179233559471394918, 3, 131519417750858498048\]))

### md:eval(md:native(`add(130179233559471394918, mul(mod(3, 2), 131519417750858498048))`, \[130179233559471394918, 3, 131519417750858498048\]), ?Q26)

- md:eval(md:native(`add(130179233559471394918, mul(mod(3, 2), 131519417750858498048))`, \[130179233559471394918, 3, 131519417750858498048\]), 261698651310329892966)

### md:all\_native(\[130179233559471394918, 3, 131519417750858498048\])

Yes.

### md:number(22)

Yes.

### md:is(?T, md:native(`add(22, 1)`, \[22\]))

- md:is(23, md:native(`add(22, 1)`, \[22\]))

### md:eval(md:native(`add(22, 1)`, \[22\]), ?R26)

- md:eval(md:native(`add(22, 1)`, \[22\]), 23)

### md:all\_native(\[22\])

Yes.

### md:compare(le, 23, 30)

Yes.

### md:order(23, 30, ?S26)

- md:order(23, 30, "\<")

### md:srl\_compare(23, 30, ?T26)

- md:srl\_compare(23, 30, "\<")

### md:number(263038835501716996096)

Yes.

### md:is(?T1, md:native(`add(263038835501716996096, 263038835501716996096)`, \[263038835501716996096\]))

- md:is(526077671003433992192, md:native(`add(263038835501716996096, 263038835501716996096)`, \[263038835501716996096\]))

### md:eval(md:native(`add(263038835501716996096, 263038835501716996096)`, \[263038835501716996096\]), ?U26)

- md:eval(md:native(`add(263038835501716996096, 263038835501716996096)`, \[263038835501716996096\]), 526077671003433992192)

### md:all\_native(\[263038835501716996096\])

Yes.

### md:number(261698651310329892966)

Yes.

### md:is(?V1, md:native(`add(261698651310329892966, mul(mod(1, 2), 263038835501716996096))`, \[261698651310329892966, 1, 263038835501716996096\]))

- md:is(524737486812046889062, md:native(`add(261698651310329892966, mul(mod(1, 2), 263038835501716996096))`, \[261698651310329892966, 1, 263038835501716996096\]))

### md:eval(md:native(`add(261698651310329892966, mul(mod(1, 2), 263038835501716996096))`, \[261698651310329892966, 1, 263038835501716996096\]), ?V26)

- md:eval(md:native(`add(261698651310329892966, mul(mod(1, 2), 263038835501716996096))`, \[261698651310329892966, 1, 263038835501716996096\]), 524737486812046889062)

### md:all\_native(\[261698651310329892966, 1, 263038835501716996096\])

Yes.

### question 2(?W26, ?X26, ?Y26)

- question 2(238, 13, 7861409907565911395902147452928)
- question 2(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### raised(?Z26, ?A27, ?B27)

- raised(238, 13, 7861409907565911395902147452928)
- raised(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### square(?C27, ?D27, ?E27, 0, ?F27, ?G27)

- square(238, 13, 4, 0, 105981805267390909456056535197029564416, 7861409907565911395902147452928)
- square(8367238, 27, 5, 0, 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### square(?H27, ?I27, ?J27, ?K27, ?L27, ?M27)

- square(238, 13, 0, 13, 238, 1)
- square(8367238, 27, 0, 27, 8367238, 1)
- square(238, 13, 1, 6, 56644, 238)
- square(8367238, 27, 1, 13, 70010671748644, 8367238)
- square(238, 13, 2, 3, 3208542736, 238)
- square(8367238, 27, 2, 6, 4901494158696379120715838736, 585795953060780525272)
- square(238, 13, 3, 1, 10294746488738365696, 763633171168)
- square(8367238, 27, 3, 3, 24024644987734725348368664564917173274587609735958077696, 585795953060780525272)
- square(238, 13, 4, 0, 105981805267390909456056535197029564416, 7861409907565911395902147452928)
- square(8367238, 27, 4, 1, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 14073539807536967288468717458211486505014018662070515700910837476534267533312)
- square(8367238, 27, 5, 0, 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:compare(le, 1, 6)

Yes.

### md:order(1, 6, ?N27)

- md:order(1, 6, "\<")

### md:srl\_compare(1, 6, ?O27)

- md:srl\_compare(1, 6, "\<")

### md:is(?P27, md:native(`mul(238, 238)`, \[238\]))

- md:is(56644, md:native(`mul(238, 238)`, \[238\]))

### md:eval(md:native(`mul(238, 238)`, \[238\]), ?Q27)

- md:eval(md:native(`mul(238, 238)`, \[238\]), 56644)

### md:is(?R27, `mul(1, pow(238, struct('md:native', mod(13, 2), [13])))`)

- md:is(238, `mul(1, pow(238, struct('md:native', mod(13, 2), [13])))`)

### md:eval(`mul(1, pow(238, struct('md:native', mod(13, 2), [13])))`, ?S27)

- md:eval(`mul(1, pow(238, struct('md:native', mod(13, 2), [13])))`, 238)

### md:eval\_args(\[1, `pow(238, struct('md:native', mod(13, 2), [13]))`\], ?T27)

- md:eval\_args(\[1, `pow(238, struct('md:native', mod(13, 2), [13]))`\], \[1, 238\])

### md:eval(`pow(238, struct('md:native', mod(13, 2), [13]))`, ?U27)

- md:eval(`pow(238, struct('md:native', mod(13, 2), [13]))`, 238)

### md:eval\_args(\[238, md:native(`mod(13, 2)`, \[13\])\], ?V27)

- md:eval\_args(\[238, md:native(`mod(13, 2)`, \[13\])\], \[238, 1\])

### md:eval(md:native(`mod(13, 2)`, \[13\]), ?W27)

- md:eval(md:native(`mod(13, 2)`, \[13\]), 1)

### md:apply(pow, \[238, 1\], ?X27)

- md:apply(pow, \[238, 1\], 238)

### md:calculate(pow, \[238, 1\], ?Y27)

- md:calculate(pow, \[238, 1\], 238)

### md:shortest(238, 0, ?Z27)

- md:shortest(238, 0, 238)

### md:apply(mul, \[1, 238\], ?A28)

- md:apply(mul, \[1, 238\], 238)

### md:calculate(mul, \[1, 238\], ?B28)

- md:calculate(mul, \[1, 238\], 238)

### md:ordered(27)

Yes.

### md:number(27)

Yes.

### md:compare(gt, 27, 0)

Yes.

### md:order(27, 0, ?C28)

- md:order(27, 0, "\>")

### md:srl\_compare(27, 0, ?D28)

- md:srl\_compare(27, 0, "\>")

### md:is(?E28, `div(struct('md:native', sub(27, mod(27, 2)), [27]), 2)`)

- md:is(13, `div(struct('md:native', sub(27, mod(27, 2)), [27]), 2)`)

### md:eval(`div(struct('md:native', sub(27, mod(27, 2)), [27]), 2)`, ?F28)

- md:eval(`div(struct('md:native', sub(27, mod(27, 2)), [27]), 2)`, 13)

### md:eval\_args(\[md:native(`sub(27, mod(27, 2))`, \[27\]), 2\], ?G28)

- md:eval\_args(\[md:native(`sub(27, mod(27, 2))`, \[27\]), 2\], \[26, 2\])

### md:eval(md:native(`sub(27, mod(27, 2))`, \[27\]), ?H28)

- md:eval(md:native(`sub(27, mod(27, 2))`, \[27\]), 26)

### md:all\_native(\[27\])

Yes.

### md:apply(div, \[26, 2\], ?I28)

- md:apply(div, \[26, 2\], 13)

### md:calculate(div, \[26, 2\], ?J28)

- md:calculate(div, \[26, 2\], 13)

### md:srl\_calculate(div, `decimal(26, 0)`, `decimal(2, 0)`, `decimal(K28, L28)`)

- md:srl\_calculate(div, `decimal(26, 0)`, `decimal(2, 0)`, `decimal(13, 0)`)

### md:srl\_decimal\_places(1, 13, ?M28)

- md:srl\_decimal\_places(1, 13, 0)

### md:srl\_decimal\_precision(1, 13, 1, 0, 0, ?N28)

- md:srl\_decimal\_precision(1, 13, 1, 0, 0, 0)

### md:srl\_decimal\_round(13, 0, 1, ?O28)

- md:srl\_decimal\_round(13, 0, 1, 13)

### md:srl\_decimal\_round\_(-1, 13, ?P28)

- md:srl\_decimal\_round\_(-1, 13, 13)

### md:srl\_decimal\_quotient\_sign(26, 2, 13, ?Q28)

- md:srl\_decimal\_quotient\_sign(26, 2, 13, 13)

### md:srl\_float\_operand(`decimal(26, 0)`)

No.

### md:shortest(13, 0, ?R28)

- md:shortest(13, 0, 13)

### md:is(?P27, md:native(`mul(8367238, 8367238)`, \[8367238\]))

- md:is(70010671748644, md:native(`mul(8367238, 8367238)`, \[8367238\]))

### md:eval(md:native(`mul(8367238, 8367238)`, \[8367238\]), ?S28)

- md:eval(md:native(`mul(8367238, 8367238)`, \[8367238\]), 70010671748644)

### md:is(?R27, `mul(1, pow(8367238, struct('md:native', mod(27, 2), [27])))`)

- md:is(8367238, `mul(1, pow(8367238, struct('md:native', mod(27, 2), [27])))`)

### md:eval(`mul(1, pow(8367238, struct('md:native', mod(27, 2), [27])))`, ?T28)

- md:eval(`mul(1, pow(8367238, struct('md:native', mod(27, 2), [27])))`, 8367238)

### md:eval\_args(\[1, `pow(8367238, struct('md:native', mod(27, 2), [27]))`\], ?U28)

- md:eval\_args(\[1, `pow(8367238, struct('md:native', mod(27, 2), [27]))`\], \[1, 8367238\])

### md:eval(`pow(8367238, struct('md:native', mod(27, 2), [27]))`, ?V28)

- md:eval(`pow(8367238, struct('md:native', mod(27, 2), [27]))`, 8367238)

### md:eval\_args(\[8367238, md:native(`mod(27, 2)`, \[27\])\], ?W28)

- md:eval\_args(\[8367238, md:native(`mod(27, 2)`, \[27\])\], \[8367238, 1\])

### md:eval(md:native(`mod(27, 2)`, \[27\]), ?X28)

- md:eval(md:native(`mod(27, 2)`, \[27\]), 1)

### md:apply(pow, \[8367238, 1\], ?Y28)

- md:apply(pow, \[8367238, 1\], 8367238)

### md:calculate(pow, \[8367238, 1\], ?Z28)

- md:calculate(pow, \[8367238, 1\], 8367238)

### md:shortest(8367238, 0, ?A29)

- md:shortest(8367238, 0, 8367238)

### md:apply(mul, \[1, 8367238\], ?B29)

- md:apply(mul, \[1, 8367238\], 8367238)

### md:calculate(mul, \[1, 8367238\], ?C29)

- md:calculate(mul, \[1, 8367238\], 8367238)

### md:compare(le, 2, 6)

Yes.

### md:order(2, 6, ?D29)

- md:order(2, 6, "\<")

### md:srl\_compare(2, 6, ?E29)

- md:srl\_compare(2, 6, "\<")

### md:number(56644)

Yes.

### md:is(?P27, md:native(`mul(56644, 56644)`, \[56644\]))

- md:is(3208542736, md:native(`mul(56644, 56644)`, \[56644\]))

### md:eval(md:native(`mul(56644, 56644)`, \[56644\]), ?F29)

- md:eval(md:native(`mul(56644, 56644)`, \[56644\]), 3208542736)

### md:all\_native(\[56644\])

Yes.

### md:is(?R27, `mul(238, pow(56644, struct('md:native', mod(6, 2), [6])))`)

- md:is(238, `mul(238, pow(56644, struct('md:native', mod(6, 2), [6])))`)

### md:eval(`mul(238, pow(56644, struct('md:native', mod(6, 2), [6])))`, ?G29)

- md:eval(`mul(238, pow(56644, struct('md:native', mod(6, 2), [6])))`, 238)

### md:eval\_args(\[238, `pow(56644, struct('md:native', mod(6, 2), [6]))`\], ?H29)

- md:eval\_args(\[238, `pow(56644, struct('md:native', mod(6, 2), [6]))`\], \[238, 1\])

### md:eval(`pow(56644, struct('md:native', mod(6, 2), [6]))`, ?I29)

- md:eval(`pow(56644, struct('md:native', mod(6, 2), [6]))`, 1)

### md:eval\_args(\[56644, md:native(`mod(6, 2)`, \[6\])\], ?J29)

- md:eval\_args(\[56644, md:native(`mod(6, 2)`, \[6\])\], \[56644, 0\])

### md:eval(md:native(`mod(6, 2)`, \[6\]), ?K29)

- md:eval(md:native(`mod(6, 2)`, \[6\]), 0)

### md:apply(pow, \[56644, 0\], ?L29)

- md:apply(pow, \[56644, 0\], 1)

### md:calculate(pow, \[56644, 0\], ?M29)

- md:calculate(pow, \[56644, 0\], 1)

### md:apply(mul, \[238, 1\], ?N29)

- md:apply(mul, \[238, 1\], 238)

### md:calculate(mul, \[238, 1\], ?O29)

- md:calculate(mul, \[238, 1\], 238)

### md:number(70010671748644)

Yes.

### md:is(?P27, md:native(`mul(70010671748644, 70010671748644)`, \[70010671748644\]))

- md:is(4901494158696379120715838736, md:native(`mul(70010671748644, 70010671748644)`, \[70010671748644\]))

### md:eval(md:native(`mul(70010671748644, 70010671748644)`, \[70010671748644\]), ?P29)

- md:eval(md:native(`mul(70010671748644, 70010671748644)`, \[70010671748644\]), 4901494158696379120715838736)

### md:all\_native(\[70010671748644\])

Yes.

### md:is(?R27, `mul(8367238, pow(70010671748644, struct('md:native', mod(13, 2), [13])))`)

- md:is(585795953060780525272, `mul(8367238, pow(70010671748644, struct('md:native', mod(13, 2), [13])))`)

### md:eval(`mul(8367238, pow(70010671748644, struct('md:native', mod(13, 2), [13])))`, ?Q29)

- md:eval(`mul(8367238, pow(70010671748644, struct('md:native', mod(13, 2), [13])))`, 585795953060780525272)

### md:eval\_args(\[8367238, `pow(70010671748644, struct('md:native', mod(13, 2), [13]))`\], ?R29)

- md:eval\_args(\[8367238, `pow(70010671748644, struct('md:native', mod(13, 2), [13]))`\], \[8367238, 70010671748644\])

### md:eval(`pow(70010671748644, struct('md:native', mod(13, 2), [13]))`, ?S29)

- md:eval(`pow(70010671748644, struct('md:native', mod(13, 2), [13]))`, 70010671748644)

### md:eval\_args(\[70010671748644, md:native(`mod(13, 2)`, \[13\])\], ?T29)

- md:eval\_args(\[70010671748644, md:native(`mod(13, 2)`, \[13\])\], \[70010671748644, 1\])

### md:apply(pow, \[70010671748644, 1\], ?U29)

- md:apply(pow, \[70010671748644, 1\], 70010671748644)

### md:calculate(pow, \[70010671748644, 1\], ?V29)

- md:calculate(pow, \[70010671748644, 1\], 70010671748644)

### md:shortest(70010671748644, 0, ?W29)

- md:shortest(70010671748644, 0, 70010671748644)

### md:apply(mul, \[8367238, 70010671748644\], ?X29)

- md:apply(mul, \[8367238, 70010671748644\], 585795953060780525272)

### md:calculate(mul, \[8367238, 70010671748644\], ?Y29)

- md:calculate(mul, \[8367238, 70010671748644\], 585795953060780525272)

### md:shortest(585795953060780525272, 0, ?Z29)

- md:shortest(585795953060780525272, 0, 585795953060780525272)

### md:compare(le, 3, 6)

Yes.

### md:order(3, 6, ?A30)

- md:order(3, 6, "\<")

### md:srl\_compare(3, 6, ?B30)

- md:srl\_compare(3, 6, "\<")

### md:number(3208542736)

Yes.

### md:is(?P27, md:native(`mul(3208542736, 3208542736)`, \[3208542736\]))

- md:is(10294746488738365696, md:native(`mul(3208542736, 3208542736)`, \[3208542736\]))

### md:eval(md:native(`mul(3208542736, 3208542736)`, \[3208542736\]), ?C30)

- md:eval(md:native(`mul(3208542736, 3208542736)`, \[3208542736\]), 10294746488738365696)

### md:all\_native(\[3208542736\])

Yes.

### md:is(?R27, `mul(238, pow(3208542736, struct('md:native', mod(3, 2), [3])))`)

- md:is(763633171168, `mul(238, pow(3208542736, struct('md:native', mod(3, 2), [3])))`)

### md:eval(`mul(238, pow(3208542736, struct('md:native', mod(3, 2), [3])))`, ?D30)

- md:eval(`mul(238, pow(3208542736, struct('md:native', mod(3, 2), [3])))`, 763633171168)

### md:eval\_args(\[238, `pow(3208542736, struct('md:native', mod(3, 2), [3]))`\], ?E30)

- md:eval\_args(\[238, `pow(3208542736, struct('md:native', mod(3, 2), [3]))`\], \[238, 3208542736\])

### md:eval(`pow(3208542736, struct('md:native', mod(3, 2), [3]))`, ?F30)

- md:eval(`pow(3208542736, struct('md:native', mod(3, 2), [3]))`, 3208542736)

### md:eval\_args(\[3208542736, md:native(`mod(3, 2)`, \[3\])\], ?G30)

- md:eval\_args(\[3208542736, md:native(`mod(3, 2)`, \[3\])\], \[3208542736, 1\])

### md:eval(md:native(`mod(3, 2)`, \[3\]), ?H30)

- md:eval(md:native(`mod(3, 2)`, \[3\]), 1)

### md:apply(pow, \[3208542736, 1\], ?I30)

- md:apply(pow, \[3208542736, 1\], 3208542736)

### md:calculate(pow, \[3208542736, 1\], ?J30)

- md:calculate(pow, \[3208542736, 1\], 3208542736)

### md:shortest(3208542736, 0, ?K30)

- md:shortest(3208542736, 0, 3208542736)

### md:apply(mul, \[238, 3208542736\], ?L30)

- md:apply(mul, \[238, 3208542736\], 763633171168)

### md:calculate(mul, \[238, 3208542736\], ?M30)

- md:calculate(mul, \[238, 3208542736\], 763633171168)

### md:shortest(763633171168, 0, ?N30)

- md:shortest(763633171168, 0, 763633171168)

### md:number(4901494158696379120715838736)

Yes.

### md:is(?P27, md:native(`mul(4901494158696379120715838736, 4901494158696379120715838736)`, \[4901494158696379120715838736\]))

- md:is(24024644987734725348368664564917173274587609735958077696, md:native(`mul(4901494158696379120715838736, 4901494158696379120715838736)`, \[4901494158696379120715838736\]))

### md:eval(md:native(`mul(4901494158696379120715838736, 4901494158696379120715838736)`, \[4901494158696379120715838736\]), ?O30)

- md:eval(md:native(`mul(4901494158696379120715838736, 4901494158696379120715838736)`, \[4901494158696379120715838736\]), 24024644987734725348368664564917173274587609735958077696)

### md:all\_native(\[4901494158696379120715838736\])

Yes.

### md:number(585795953060780525272)

Yes.

### md:is(?R27, `mul(585795953060780525272, pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6])))`)

- md:is(585795953060780525272, `mul(585795953060780525272, pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6])))`)

### md:eval(`mul(585795953060780525272, pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6])))`, ?P30)

- md:eval(`mul(585795953060780525272, pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6])))`, 585795953060780525272)

### md:eval\_args(\[585795953060780525272, `pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6]))`\], ?Q30)

- md:eval\_args(\[585795953060780525272, `pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6]))`\], \[585795953060780525272, 1\])

### md:eval(`pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6]))`, ?R30)

- md:eval(`pow(4901494158696379120715838736, struct('md:native', mod(6, 2), [6]))`, 1)

### md:eval\_args(\[4901494158696379120715838736, md:native(`mod(6, 2)`, \[6\])\], ?S30)

- md:eval\_args(\[4901494158696379120715838736, md:native(`mod(6, 2)`, \[6\])\], \[4901494158696379120715838736, 0\])

### md:apply(pow, \[4901494158696379120715838736, 0\], ?T30)

- md:apply(pow, \[4901494158696379120715838736, 0\], 1)

### md:calculate(pow, \[4901494158696379120715838736, 0\], ?U30)

- md:calculate(pow, \[4901494158696379120715838736, 0\], 1)

### md:apply(mul, \[585795953060780525272, 1\], ?V30)

- md:apply(mul, \[585795953060780525272, 1\], 585795953060780525272)

### md:calculate(mul, \[585795953060780525272, 1\], ?W30)

- md:calculate(mul, \[585795953060780525272, 1\], 585795953060780525272)

### md:compare(le, 4, 6)

Yes.

### md:order(4, 6, ?X30)

- md:order(4, 6, "\<")

### md:srl\_compare(4, 6, ?Y30)

- md:srl\_compare(4, 6, "\<")

### md:number(10294746488738365696)

Yes.

### md:is(?P27, md:native(`mul(10294746488738365696, 10294746488738365696)`, \[10294746488738365696\]))

- md:is(105981805267390909456056535197029564416, md:native(`mul(10294746488738365696, 10294746488738365696)`, \[10294746488738365696\]))

### md:eval(md:native(`mul(10294746488738365696, 10294746488738365696)`, \[10294746488738365696\]), ?Z30)

- md:eval(md:native(`mul(10294746488738365696, 10294746488738365696)`, \[10294746488738365696\]), 105981805267390909456056535197029564416)

### md:all\_native(\[10294746488738365696\])

Yes.

### md:number(763633171168)

Yes.

### md:is(?R27, `mul(763633171168, pow(10294746488738365696, struct('md:native', mod(1, 2), [1])))`)

- md:is(7861409907565911395902147452928, `mul(763633171168, pow(10294746488738365696, struct('md:native', mod(1, 2), [1])))`)

### md:eval(`mul(763633171168, pow(10294746488738365696, struct('md:native', mod(1, 2), [1])))`, ?A31)

- md:eval(`mul(763633171168, pow(10294746488738365696, struct('md:native', mod(1, 2), [1])))`, 7861409907565911395902147452928)

### md:eval\_args(\[763633171168, `pow(10294746488738365696, struct('md:native', mod(1, 2), [1]))`\], ?B31)

- md:eval\_args(\[763633171168, `pow(10294746488738365696, struct('md:native', mod(1, 2), [1]))`\], \[763633171168, 10294746488738365696\])

### md:eval(`pow(10294746488738365696, struct('md:native', mod(1, 2), [1]))`, ?C31)

- md:eval(`pow(10294746488738365696, struct('md:native', mod(1, 2), [1]))`, 10294746488738365696)

### md:eval\_args(\[10294746488738365696, md:native(`mod(1, 2)`, \[1\])\], ?D31)

- md:eval\_args(\[10294746488738365696, md:native(`mod(1, 2)`, \[1\])\], \[10294746488738365696, 1\])

### md:eval(md:native(`mod(1, 2)`, \[1\]), ?E31)

- md:eval(md:native(`mod(1, 2)`, \[1\]), 1)

### md:apply(pow, \[10294746488738365696, 1\], ?F31)

- md:apply(pow, \[10294746488738365696, 1\], 10294746488738365696)

### md:calculate(pow, \[10294746488738365696, 1\], ?G31)

- md:calculate(pow, \[10294746488738365696, 1\], 10294746488738365696)

### md:shortest(10294746488738365696, 0, ?H31)

- md:shortest(10294746488738365696, 0, 10294746488738365696)

### md:apply(mul, \[763633171168, 10294746488738365696\], ?I31)

- md:apply(mul, \[763633171168, 10294746488738365696\], 7861409907565911395902147452928)

### md:calculate(mul, \[763633171168, 10294746488738365696\], ?J31)

- md:calculate(mul, \[763633171168, 10294746488738365696\], 7861409907565911395902147452928)

### md:shortest(7861409907565911395902147452928, 0, ?K31)

- md:shortest(7861409907565911395902147452928, 0, 7861409907565911395902147452928)

### md:number(24024644987734725348368664564917173274587609735958077696)

Yes.

### md:is(?P27, md:native(`mul(24024644987734725348368664564917173274587609735958077696, 24024644987734725348368664564917173274587609735958077696)`, \[24024644987734725348368664564917173274587609735958077696\]))

- md:is(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, md:native(`mul(24024644987734725348368664564917173274587609735958077696, 24024644987734725348368664564917173274587609735958077696)`, \[24024644987734725348368664564917173274587609735958077696\]))

### md:eval(md:native(`mul(24024644987734725348368664564917173274587609735958077696, 24024644987734725348368664564917173274587609735958077696)`, \[24024644987734725348368664564917173274587609735958077696\]), ?L31)

- md:eval(md:native(`mul(24024644987734725348368664564917173274587609735958077696, 24024644987734725348368664564917173274587609735958077696)`, \[24024644987734725348368664564917173274587609735958077696\]), 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)

### md:all\_native(\[24024644987734725348368664564917173274587609735958077696\])

Yes.

### md:is(?R27, `mul(585795953060780525272, pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3])))`)

- md:is(14073539807536967288468717458211486505014018662070515700910837476534267533312, `mul(585795953060780525272, pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3])))`)

### md:eval(`mul(585795953060780525272, pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3])))`, ?M31)

- md:eval(`mul(585795953060780525272, pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3])))`, 14073539807536967288468717458211486505014018662070515700910837476534267533312)

### md:eval\_args(\[585795953060780525272, `pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3]))`\], ?N31)

- md:eval\_args(\[585795953060780525272, `pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3]))`\], \[585795953060780525272, 24024644987734725348368664564917173274587609735958077696\])

### md:eval(`pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3]))`, ?O31)

- md:eval(`pow(24024644987734725348368664564917173274587609735958077696, struct('md:native', mod(3, 2), [3]))`, 24024644987734725348368664564917173274587609735958077696)

### md:eval\_args(\[24024644987734725348368664564917173274587609735958077696, md:native(`mod(3, 2)`, \[3\])\], ?P31)

- md:eval\_args(\[24024644987734725348368664564917173274587609735958077696, md:native(`mod(3, 2)`, \[3\])\], \[24024644987734725348368664564917173274587609735958077696, 1\])

### md:apply(pow, \[24024644987734725348368664564917173274587609735958077696, 1\], ?Q31)

- md:apply(pow, \[24024644987734725348368664564917173274587609735958077696, 1\], 24024644987734725348368664564917173274587609735958077696)

### md:calculate(pow, \[24024644987734725348368664564917173274587609735958077696, 1\], ?R31)

- md:calculate(pow, \[24024644987734725348368664564917173274587609735958077696, 1\], 24024644987734725348368664564917173274587609735958077696)

### md:shortest(24024644987734725348368664564917173274587609735958077696, 0, ?S31)

- md:shortest(24024644987734725348368664564917173274587609735958077696, 0, 24024644987734725348368664564917173274587609735958077696)

### md:apply(mul, \[585795953060780525272, 24024644987734725348368664564917173274587609735958077696\], ?T31)

- md:apply(mul, \[585795953060780525272, 24024644987734725348368664564917173274587609735958077696\], 14073539807536967288468717458211486505014018662070515700910837476534267533312)

### md:calculate(mul, \[585795953060780525272, 24024644987734725348368664564917173274587609735958077696\], ?U31)

- md:calculate(mul, \[585795953060780525272, 24024644987734725348368664564917173274587609735958077696\], 14073539807536967288468717458211486505014018662070515700910837476534267533312)

### md:shortest(14073539807536967288468717458211486505014018662070515700910837476534267533312, 0, ?V31)

- md:shortest(14073539807536967288468717458211486505014018662070515700910837476534267533312, 0, 14073539807536967288468717458211486505014018662070515700910837476534267533312)

### md:compare(le, 5, 6)

Yes.

### md:order(5, 6, ?W31)

- md:order(5, 6, "\<")

### md:srl\_compare(5, 6, ?X31)

- md:srl\_compare(5, 6, "\<")

### md:number(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)

Yes.

### md:is(?P27, md:native(`mul(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)`, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\]))

- md:is(333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056, md:native(`mul(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)`, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\]))

### md:eval(md:native(`mul(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)`, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\]), ?Y31)

- md:eval(md:native(`mul(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)`, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\]), 333140869768602274439735456258618575296492391824459039327032395770319305107312783629100935364736600367926407650996555810478227549891993526976661191477504120337803947012255159966404163762775913473146520028802445626683949056)

### md:all\_native(\[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\])

Yes.

### md:number(14073539807536967288468717458211486505014018662070515700910837476534267533312)

Yes.

### md:is(?R27, `mul(14073539807536967288468717458211486505014018662070515700910837476534267533312, pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1])))`)

- md:is(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, `mul(14073539807536967288468717458211486505014018662070515700910837476534267533312, pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1])))`)

### md:eval(`mul(14073539807536967288468717458211486505014018662070515700910837476534267533312, pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1])))`, ?Z31)

- md:eval(`mul(14073539807536967288468717458211486505014018662070515700910837476534267533312, pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1])))`, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:eval\_args(\[14073539807536967288468717458211486505014018662070515700910837476534267533312, `pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1]))`\], ?A32)

- md:eval\_args(\[14073539807536967288468717458211486505014018662070515700910837476534267533312, `pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1]))`\], \[14073539807536967288468717458211486505014018662070515700910837476534267533312, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\])

### md:eval(`pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1]))`, ?B32)

- md:eval(`pow(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, struct('md:native', mod(1, 2), [1]))`, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)

### md:eval\_args(\[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, md:native(`mod(1, 2)`, \[1\])\], ?C32)

- md:eval\_args(\[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, md:native(`mod(1, 2)`, \[1\])\], \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 1\])

### md:apply(pow, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 1\], ?D32)

- md:apply(pow, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 1\], 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)

### md:calculate(pow, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 1\], ?E32)

- md:calculate(pow, \[577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 1\], 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)

### md:shortest(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 0, ?F32)

- md:shortest(577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416, 0, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416)

### md:apply(mul, \[14073539807536967288468717458211486505014018662070515700910837476534267533312, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\], ?G32)

- md:apply(mul, \[14073539807536967288468717458211486505014018662070515700910837476534267533312, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\], 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:calculate(mul, \[14073539807536967288468717458211486505014018662070515700910837476534267533312, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\], ?H32)

- md:calculate(mul, \[14073539807536967288468717458211486505014018662070515700910837476534267533312, 577183566786687261484553952872379261468707176482716180829823587063045315055219105584166115196029853991572668416\], 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:shortest(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, 0, ?I32)

- md:shortest(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, 0, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### check 1 holds(?J32, ?K32, ?L32)

- check 1 holds(0, 7, 0)
- check 1 holds(13, 238, 3094)
- check 1 holds(2713, 8367238, 22700316694)
- check 1 holds(8367238, 62713345408849, 524737486812046889062)

### md:compare(eq, 0, md:native(`mul(0, 7)`, \[0, 7\]))

Yes.

### md:eval(md:native(`mul(0, 7)`, \[0, 7\]), ?M32)

- md:eval(md:native(`mul(0, 7)`, \[0, 7\]), 0)

### md:all\_native(\[0, 7\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:number(3094)

Yes.

### md:compare(eq, 3094, md:native(`mul(13, 238)`, \[13, 238\]))

Yes.

### md:eval(md:native(`mul(13, 238)`, \[13, 238\]), ?N32)

- md:eval(md:native(`mul(13, 238)`, \[13, 238\]), 3094)

### md:all\_native(\[13, 238\])

Yes.

### md:order(3094, 3094, ?O32)

- md:order(3094, 3094, "=")

### md:srl\_compare(3094, 3094, ?P32)

- md:srl\_compare(3094, 3094, "=")

### md:number(22700316694)

Yes.

### md:compare(eq, 22700316694, md:native(`mul(2713, 8367238)`, \[2713, 8367238\]))

Yes.

### md:eval(md:native(`mul(2713, 8367238)`, \[2713, 8367238\]), ?Q32)

- md:eval(md:native(`mul(2713, 8367238)`, \[2713, 8367238\]), 22700316694)

### md:all\_native(\[2713, 8367238\])

Yes.

### md:order(22700316694, 22700316694, ?R32)

- md:order(22700316694, 22700316694, "=")

### md:srl\_compare(22700316694, 22700316694, ?S32)

- md:srl\_compare(22700316694, 22700316694, "=")

### md:number(524737486812046889062)

Yes.

### md:compare(eq, 524737486812046889062, md:native(`mul(8367238, 62713345408849)`, \[8367238, 62713345408849\]))

Yes.

### md:eval(md:native(`mul(8367238, 62713345408849)`, \[8367238, 62713345408849\]), ?T32)

- md:eval(md:native(`mul(8367238, 62713345408849)`, \[8367238, 62713345408849\]), 524737486812046889062)

### md:all\_native(\[8367238, 62713345408849\])

Yes.

### md:order(524737486812046889062, 524737486812046889062, ?U32)

- md:order(524737486812046889062, 524737486812046889062, "=")

### md:srl\_compare(524737486812046889062, 524737486812046889062, ?V32)

- md:srl\_compare(524737486812046889062, 524737486812046889062, "=")

### check 1 fails(?W32, ?X32, ?Y32)

No answers.

### check 1 holds(0, 7, 0)

Yes.

### check 1 holds(13, 238, 3094)

Yes.

### check 1 holds(2713, 8367238, 22700316694)

Yes.

### check 1 holds(8367238, 62713345408849, 524737486812046889062)

Yes.

### check 2 holds(?Z32, ?A33, ?B33)

- check 2 holds(238, 13, 7861409907565911395902147452928)
- check 2 holds(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:number(7861409907565911395902147452928)

Yes.

### md:compare(eq, 7861409907565911395902147452928, `pow(238, 13)`)

Yes.

### md:eval(`pow(238, 13)`, ?C33)

- md:eval(`pow(238, 13)`, 7861409907565911395902147452928)

### md:eval\_args(\[238, 13\], ?D33)

- md:eval\_args(\[238, 13\], \[238, 13\])

### md:apply(pow, \[238, 13\], ?E33)

- md:apply(pow, \[238, 13\], 7861409907565911395902147452928)

### md:calculate(pow, \[238, 13\], ?F33)

- md:calculate(pow, \[238, 13\], 7861409907565911395902147452928)

### md:order(7861409907565911395902147452928, 7861409907565911395902147452928, ?G33)

- md:order(7861409907565911395902147452928, 7861409907565911395902147452928, "=")

### md:srl\_compare(7861409907565911395902147452928, 7861409907565911395902147452928, ?H33)

- md:srl\_compare(7861409907565911395902147452928, 7861409907565911395902147452928, "=")

### md:number(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

Yes.

### md:compare(eq, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, `pow(8367238, 27)`)

Yes.

### md:eval(`pow(8367238, 27)`, ?I33)

- md:eval(`pow(8367238, 27)`, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:eval\_args(\[8367238, 27\], ?J33)

- md:eval\_args(\[8367238, 27\], \[8367238, 27\])

### md:apply(pow, \[8367238, 27\], ?K33)

- md:apply(pow, \[8367238, 27\], 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:calculate(pow, \[8367238, 27\], ?L33)

- md:calculate(pow, \[8367238, 27\], 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

### md:order(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, ?M33)

- md:order(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, "=")

### md:srl\_compare(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, ?N33)

- md:srl\_compare(8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792, "=")

### check 2 fails(?O33, ?P33, ?Q33)

No answers.

### check 2 holds(238, 13, 7861409907565911395902147452928)

Yes.

### check 2 holds(8367238, 27, 8123015903428614946968838319037835133779936381083395339222676013642822849299119706164744382335500098820439877073471290423015302013799464281858795084099912806791215198203404806214010273792)

Yes.

### product(13, 238, 3094)

Yes.

### raised(238, 13, 7861409907565911395902147452928)

Yes.
