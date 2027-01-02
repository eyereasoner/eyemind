# Proof in Logic Markdown

## Answers

### goldbach(?number, ?p, ?rest)

- goldbach(8, 3, 5)
- goldbach(16, 3, 13)
- goldbach(32, 3, 29)
- goldbach(64, 3, 61)
- goldbach(128, 19, 109)
- goldbach(256, 5, 251)
- goldbach(512, 3, 509)
- goldbach(1024, 3, 1021)
- goldbach(2048, 19, 2029)
- goldbach(4096, 3, 4093)
- goldbach(8192, 13, 8179)
- goldbach(16384, 3, 16381)
- goldbach(32768, 19, 32749)
- goldbach(65536, 17, 65519)
- goldbach(4, 2, 2)

## Check results

### goldbach(?number, ?p, ?rest)

- [x] goldbach(8, 3, 5)
- [x] goldbach(16, 3, 13)
- [x] goldbach(32, 3, 29)
- [x] goldbach(64, 3, 61)
- [x] goldbach(128, 19, 109)
- [x] goldbach(256, 5, 251)
- [x] goldbach(512, 3, 509)
- [x] goldbach(1024, 3, 1021)
- [x] goldbach(2048, 19, 2029)
- [x] goldbach(4096, 3, 4093)
- [x] goldbach(8192, 13, 8179)
- [x] goldbach(16384, 3, 16381)
- [x] goldbach(32768, 19, 32749)
- [x] goldbach(65536, 17, 65519)
- [x] goldbach(4, 2, 2)

### power(?n, ?number)

- [x] power(3, 8)
- [x] power(4, 16)
- [x] power(5, 32)
- [x] power(6, 64)
- [x] power(7, 128)
- [x] power(8, 256)
- [x] power(9, 512)
- [x] power(10, 1024)
- [x] power(11, 2048)
- [x] power(12, 4096)
- [x] power(13, 8192)
- [x] power(14, 16384)
- [x] power(15, 32768)
- [x] power(16, 65536)
- [x] power(2, 4)

## Steps

### question 1(8, 3, 5)

Clause 13, line 92:

?number = 8, ?p = 3, ?rest = 5

- goldbach(8, 3, 5)

### goldbach(8, 3, 5)

Clause 11, line 76:

?number = 8, ?p = 3, ?rest = 5

- split(8, 3, 5)
- not beaten(8, 3)

### split(8, 3, 5)

Clause 9, line 65:

?number = 8, ?p = 3, ?rest = 5

- tried(8, 3, 5)
- not divisible(5)

### tried(8, 3, 5)

Clause 7, line 50:

?n = 3, ?number = 8, ?p = 3, ?rest = 5

- power(3, 8)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 5 = 8 - 3
- 5 \>= 3

### power(3, 8)

Clause 2, line 16:

?n = 2, ?number = 4, ?next = 3, ?double = 8

- power(2, 4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 16
- ?number must be a number
- 8 = 2 \* 4

### power(2, 4)

Clause 1, line 10.

### prime(3)

Clause 6, line 43:

?n = 3

- number(3)
- not composite(3)

### number(3)

Clause 4, line 27:

?n = 2, ?next = 3

- number(2)
- ?n must be a whole number, because it counts
- ?n must be a number
- 3 = 2 + 1
- 3 \<= 255

### number(2)

Clause 3, line 23:

- power(2, 4)

### question 1(16, 3, 13)

Clause 13, line 92:

?number = 16, ?p = 3, ?rest = 13

- goldbach(16, 3, 13)

### goldbach(16, 3, 13)

Clause 11, line 76:

?number = 16, ?p = 3, ?rest = 13

- split(16, 3, 13)
- not beaten(16, 3)

### split(16, 3, 13)

Clause 9, line 65:

?number = 16, ?p = 3, ?rest = 13

- tried(16, 3, 13)
- not divisible(13)

### tried(16, 3, 13)

Clause 7, line 50:

?n = 4, ?number = 16, ?p = 3, ?rest = 13

- power(4, 16)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 13 = 16 - 3
- 13 \>= 3

### power(4, 16)

Clause 2, line 16:

?n = 3, ?number = 8, ?next = 4, ?double = 16

- power(3, 8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 16
- ?number must be a number
- 16 = 2 \* 8

### question 1(32, 3, 29)

Clause 13, line 92:

?number = 32, ?p = 3, ?rest = 29

- goldbach(32, 3, 29)

### goldbach(32, 3, 29)

Clause 11, line 76:

?number = 32, ?p = 3, ?rest = 29

- split(32, 3, 29)
- not beaten(32, 3)

### split(32, 3, 29)

Clause 9, line 65:

?number = 32, ?p = 3, ?rest = 29

- tried(32, 3, 29)
- not divisible(29)

### tried(32, 3, 29)

Clause 7, line 50:

?n = 5, ?number = 32, ?p = 3, ?rest = 29

- power(5, 32)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 29 = 32 - 3
- 29 \>= 3

### power(5, 32)

Clause 2, line 16:

?n = 4, ?number = 16, ?next = 5, ?double = 32

- power(4, 16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 16
- ?number must be a number
- 32 = 2 \* 16

### question 1(64, 3, 61)

Clause 13, line 92:

?number = 64, ?p = 3, ?rest = 61

- goldbach(64, 3, 61)

### goldbach(64, 3, 61)

Clause 11, line 76:

?number = 64, ?p = 3, ?rest = 61

- split(64, 3, 61)
- not beaten(64, 3)

### split(64, 3, 61)

Clause 9, line 65:

?number = 64, ?p = 3, ?rest = 61

- tried(64, 3, 61)
- not divisible(61)

### tried(64, 3, 61)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 3, ?rest = 61

- power(6, 64)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 61 = 64 - 3
- 61 \>= 3

### power(6, 64)

Clause 2, line 16:

?n = 5, ?number = 32, ?next = 6, ?double = 64

- power(5, 32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 16
- ?number must be a number
- 64 = 2 \* 32

### question 1(128, 19, 109)

Clause 13, line 92:

?number = 128, ?p = 19, ?rest = 109

- goldbach(128, 19, 109)

### goldbach(128, 19, 109)

Clause 11, line 76:

?number = 128, ?p = 19, ?rest = 109

- split(128, 19, 109)
- not beaten(128, 19)

### split(128, 19, 109)

Clause 9, line 65:

?number = 128, ?p = 19, ?rest = 109

- tried(128, 19, 109)
- not divisible(109)

### tried(128, 19, 109)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 19, ?rest = 109

- power(7, 128)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 109 = 128 - 19
- 109 \>= 19

### power(7, 128)

Clause 2, line 16:

?n = 6, ?number = 64, ?next = 7, ?double = 128

- power(6, 64)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 16
- ?number must be a number
- 128 = 2 \* 64

### prime(19)

Clause 6, line 43:

?n = 19

- number(19)
- not composite(19)

### number(19)

Clause 4, line 27:

?n = 18, ?next = 19

- number(18)
- ?n must be a whole number, because it counts
- ?n must be a number
- 19 = 18 + 1
- 19 \<= 255

### number(18)

Clause 4, line 27:

?n = 17, ?next = 18

- number(17)
- ?n must be a whole number, because it counts
- ?n must be a number
- 18 = 17 + 1
- 18 \<= 255

### number(17)

Clause 4, line 27:

?n = 16, ?next = 17

- number(16)
- ?n must be a whole number, because it counts
- ?n must be a number
- 17 = 16 + 1
- 17 \<= 255

### number(16)

Clause 4, line 27:

?n = 15, ?next = 16

- number(15)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 255

### number(15)

Clause 4, line 27:

?n = 14, ?next = 15

- number(14)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 255

### number(14)

Clause 4, line 27:

?n = 13, ?next = 14

- number(13)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 255

### number(13)

Clause 4, line 27:

?n = 12, ?next = 13

- number(12)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 255

### number(12)

Clause 4, line 27:

?n = 11, ?next = 12

- number(11)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 255

### number(11)

Clause 4, line 27:

?n = 10, ?next = 11

- number(10)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 255

### number(10)

Clause 4, line 27:

?n = 9, ?next = 10

- number(9)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 255

### number(9)

Clause 4, line 27:

?n = 8, ?next = 9

- number(8)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 255

### number(8)

Clause 4, line 27:

?n = 7, ?next = 8

- number(7)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 255

### number(7)

Clause 4, line 27:

?n = 6, ?next = 7

- number(6)
- ?n must be a whole number, because it counts
- ?n must be a number
- 7 = 6 + 1
- 7 \<= 255

### number(6)

Clause 4, line 27:

?n = 5, ?next = 6

- number(5)
- ?n must be a whole number, because it counts
- ?n must be a number
- 6 = 5 + 1
- 6 \<= 255

### number(5)

Clause 4, line 27:

?n = 4, ?next = 5

- number(4)
- ?n must be a whole number, because it counts
- ?n must be a number
- 5 = 4 + 1
- 5 \<= 255

### number(4)

Clause 4, line 27:

?n = 3, ?next = 4

- number(3)
- ?n must be a whole number, because it counts
- ?n must be a number
- 4 = 3 + 1
- 4 \<= 255

### question 1(256, 5, 251)

Clause 13, line 92:

?number = 256, ?p = 5, ?rest = 251

- goldbach(256, 5, 251)

### goldbach(256, 5, 251)

Clause 11, line 76:

?number = 256, ?p = 5, ?rest = 251

- split(256, 5, 251)
- not beaten(256, 5)

### split(256, 5, 251)

Clause 9, line 65:

?number = 256, ?p = 5, ?rest = 251

- tried(256, 5, 251)
- not divisible(251)

### tried(256, 5, 251)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 5, ?rest = 251

- power(8, 256)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 251 = 256 - 5
- 251 \>= 5

### power(8, 256)

Clause 2, line 16:

?n = 7, ?number = 128, ?next = 8, ?double = 256

- power(7, 128)
- ?n must be a whole number, because it counts
- ?n must be a number
- 8 = 7 + 1
- 8 \<= 16
- ?number must be a number
- 256 = 2 \* 128

### prime(5)

Clause 6, line 43:

?n = 5

- number(5)
- not composite(5)

### question 1(512, 3, 509)

Clause 13, line 92:

?number = 512, ?p = 3, ?rest = 509

- goldbach(512, 3, 509)

### goldbach(512, 3, 509)

Clause 11, line 76:

?number = 512, ?p = 3, ?rest = 509

- split(512, 3, 509)
- not beaten(512, 3)

### split(512, 3, 509)

Clause 9, line 65:

?number = 512, ?p = 3, ?rest = 509

- tried(512, 3, 509)
- not divisible(509)

### tried(512, 3, 509)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 3, ?rest = 509

- power(9, 512)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 509 = 512 - 3
- 509 \>= 3

### power(9, 512)

Clause 2, line 16:

?n = 8, ?number = 256, ?next = 9, ?double = 512

- power(8, 256)
- ?n must be a whole number, because it counts
- ?n must be a number
- 9 = 8 + 1
- 9 \<= 16
- ?number must be a number
- 512 = 2 \* 256

### question 1(1024, 3, 1021)

Clause 13, line 92:

?number = 1024, ?p = 3, ?rest = 1021

- goldbach(1024, 3, 1021)

### goldbach(1024, 3, 1021)

Clause 11, line 76:

?number = 1024, ?p = 3, ?rest = 1021

- split(1024, 3, 1021)
- not beaten(1024, 3)

### split(1024, 3, 1021)

Clause 9, line 65:

?number = 1024, ?p = 3, ?rest = 1021

- tried(1024, 3, 1021)
- not divisible(1021)

### tried(1024, 3, 1021)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 3, ?rest = 1021

- power(10, 1024)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 1021 = 1024 - 3
- 1021 \>= 3

### power(10, 1024)

Clause 2, line 16:

?n = 9, ?number = 512, ?next = 10, ?double = 1024

- power(9, 512)
- ?n must be a whole number, because it counts
- ?n must be a number
- 10 = 9 + 1
- 10 \<= 16
- ?number must be a number
- 1024 = 2 \* 512

### question 1(2048, 19, 2029)

Clause 13, line 92:

?number = 2048, ?p = 19, ?rest = 2029

- goldbach(2048, 19, 2029)

### goldbach(2048, 19, 2029)

Clause 11, line 76:

?number = 2048, ?p = 19, ?rest = 2029

- split(2048, 19, 2029)
- not beaten(2048, 19)

### split(2048, 19, 2029)

Clause 9, line 65:

?number = 2048, ?p = 19, ?rest = 2029

- tried(2048, 19, 2029)
- not divisible(2029)

### tried(2048, 19, 2029)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 19, ?rest = 2029

- power(11, 2048)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 2029 = 2048 - 19
- 2029 \>= 19

### power(11, 2048)

Clause 2, line 16:

?n = 10, ?number = 1024, ?next = 11, ?double = 2048

- power(10, 1024)
- ?n must be a whole number, because it counts
- ?n must be a number
- 11 = 10 + 1
- 11 \<= 16
- ?number must be a number
- 2048 = 2 \* 1024

### question 1(4096, 3, 4093)

Clause 13, line 92:

?number = 4096, ?p = 3, ?rest = 4093

- goldbach(4096, 3, 4093)

### goldbach(4096, 3, 4093)

Clause 11, line 76:

?number = 4096, ?p = 3, ?rest = 4093

- split(4096, 3, 4093)
- not beaten(4096, 3)

### split(4096, 3, 4093)

Clause 9, line 65:

?number = 4096, ?p = 3, ?rest = 4093

- tried(4096, 3, 4093)
- not divisible(4093)

### tried(4096, 3, 4093)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 3, ?rest = 4093

- power(12, 4096)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 4093 = 4096 - 3
- 4093 \>= 3

### power(12, 4096)

Clause 2, line 16:

?n = 11, ?number = 2048, ?next = 12, ?double = 4096

- power(11, 2048)
- ?n must be a whole number, because it counts
- ?n must be a number
- 12 = 11 + 1
- 12 \<= 16
- ?number must be a number
- 4096 = 2 \* 2048

### question 1(8192, 13, 8179)

Clause 13, line 92:

?number = 8192, ?p = 13, ?rest = 8179

- goldbach(8192, 13, 8179)

### goldbach(8192, 13, 8179)

Clause 11, line 76:

?number = 8192, ?p = 13, ?rest = 8179

- split(8192, 13, 8179)
- not beaten(8192, 13)

### split(8192, 13, 8179)

Clause 9, line 65:

?number = 8192, ?p = 13, ?rest = 8179

- tried(8192, 13, 8179)
- not divisible(8179)

### tried(8192, 13, 8179)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 13, ?rest = 8179

- power(13, 8192)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 8179 = 8192 - 13
- 8179 \>= 13

### power(13, 8192)

Clause 2, line 16:

?n = 12, ?number = 4096, ?next = 13, ?double = 8192

- power(12, 4096)
- ?n must be a whole number, because it counts
- ?n must be a number
- 13 = 12 + 1
- 13 \<= 16
- ?number must be a number
- 8192 = 2 \* 4096

### prime(13)

Clause 6, line 43:

?n = 13

- number(13)
- not composite(13)

### question 1(16384, 3, 16381)

Clause 13, line 92:

?number = 16384, ?p = 3, ?rest = 16381

- goldbach(16384, 3, 16381)

### goldbach(16384, 3, 16381)

Clause 11, line 76:

?number = 16384, ?p = 3, ?rest = 16381

- split(16384, 3, 16381)
- not beaten(16384, 3)

### split(16384, 3, 16381)

Clause 9, line 65:

?number = 16384, ?p = 3, ?rest = 16381

- tried(16384, 3, 16381)
- not divisible(16381)

### tried(16384, 3, 16381)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 3, ?rest = 16381

- power(14, 16384)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 16381 = 16384 - 3
- 16381 \>= 3

### power(14, 16384)

Clause 2, line 16:

?n = 13, ?number = 8192, ?next = 14, ?double = 16384

- power(13, 8192)
- ?n must be a whole number, because it counts
- ?n must be a number
- 14 = 13 + 1
- 14 \<= 16
- ?number must be a number
- 16384 = 2 \* 8192

### question 1(32768, 19, 32749)

Clause 13, line 92:

?number = 32768, ?p = 19, ?rest = 32749

- goldbach(32768, 19, 32749)

### goldbach(32768, 19, 32749)

Clause 11, line 76:

?number = 32768, ?p = 19, ?rest = 32749

- split(32768, 19, 32749)
- not beaten(32768, 19)

### split(32768, 19, 32749)

Clause 9, line 65:

?number = 32768, ?p = 19, ?rest = 32749

- tried(32768, 19, 32749)
- not divisible(32749)

### tried(32768, 19, 32749)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 19, ?rest = 32749

- power(15, 32768)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 32749 = 32768 - 19
- 32749 \>= 19

### power(15, 32768)

Clause 2, line 16:

?n = 14, ?number = 16384, ?next = 15, ?double = 32768

- power(14, 16384)
- ?n must be a whole number, because it counts
- ?n must be a number
- 15 = 14 + 1
- 15 \<= 16
- ?number must be a number
- 32768 = 2 \* 16384

### question 1(65536, 17, 65519)

Clause 13, line 92:

?number = 65536, ?p = 17, ?rest = 65519

- goldbach(65536, 17, 65519)

### goldbach(65536, 17, 65519)

Clause 11, line 76:

?number = 65536, ?p = 17, ?rest = 65519

- split(65536, 17, 65519)
- not beaten(65536, 17)

### split(65536, 17, 65519)

Clause 9, line 65:

?number = 65536, ?p = 17, ?rest = 65519

- tried(65536, 17, 65519)
- not divisible(65519)

### tried(65536, 17, 65519)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 17, ?rest = 65519

- power(16, 65536)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 65519 = 65536 - 17
- 65519 \>= 17

### power(16, 65536)

Clause 2, line 16:

?n = 15, ?number = 32768, ?next = 16, ?double = 65536

- power(15, 32768)
- ?n must be a whole number, because it counts
- ?n must be a number
- 16 = 15 + 1
- 16 \<= 16
- ?number must be a number
- 65536 = 2 \* 32768

### prime(17)

Clause 6, line 43:

?n = 17

- number(17)
- not composite(17)

### question 1(4, 2, 2)

Clause 13, line 92:

?number = 4, ?p = 2, ?rest = 2

- goldbach(4, 2, 2)

### goldbach(4, 2, 2)

Clause 11, line 76:

?number = 4, ?p = 2, ?rest = 2

- split(4, 2, 2)
- not beaten(4, 2)

### split(4, 2, 2)

Clause 9, line 65:

?number = 4, ?p = 2, ?rest = 2

- tried(4, 2, 2)
- not divisible(2)

### tried(4, 2, 2)

Clause 7, line 50:

?n = 2, ?number = 4, ?p = 2, ?rest = 2

- power(2, 4)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 2 = 4 - 2
- 2 \>= 2

### prime(2)

Clause 6, line 43:

?n = 2

- number(2)
- not composite(2)

### split(16, 5, 11)

Clause 9, line 65:

?number = 16, ?p = 5, ?rest = 11

- tried(16, 5, 11)
- not divisible(11)

### tried(16, 5, 11)

Clause 7, line 50:

?n = 4, ?number = 16, ?p = 5, ?rest = 11

- power(4, 16)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 11 = 16 - 5
- 11 \>= 5

### split(32, 13, 19)

Clause 9, line 65:

?number = 32, ?p = 13, ?rest = 19

- tried(32, 13, 19)
- not divisible(19)

### tried(32, 13, 19)

Clause 7, line 50:

?n = 5, ?number = 32, ?p = 13, ?rest = 19

- power(5, 32)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 19 = 32 - 13
- 19 \>= 13

### split(64, 5, 59)

Clause 9, line 65:

?number = 64, ?p = 5, ?rest = 59

- tried(64, 5, 59)
- not divisible(59)

### tried(64, 5, 59)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 5, ?rest = 59

- power(6, 64)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 59 = 64 - 5
- 59 \>= 5

### split(64, 11, 53)

Clause 9, line 65:

?number = 64, ?p = 11, ?rest = 53

- tried(64, 11, 53)
- not divisible(53)

### tried(64, 11, 53)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 11, ?rest = 53

- power(6, 64)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 53 = 64 - 11
- 53 \>= 11

### prime(11)

Clause 6, line 43:

?n = 11

- number(11)
- not composite(11)

### split(64, 17, 47)

Clause 9, line 65:

?number = 64, ?p = 17, ?rest = 47

- tried(64, 17, 47)
- not divisible(47)

### tried(64, 17, 47)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 17, ?rest = 47

- power(6, 64)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 47 = 64 - 17
- 47 \>= 17

### split(256, 17, 239)

Clause 9, line 65:

?number = 256, ?p = 17, ?rest = 239

- tried(256, 17, 239)
- not divisible(239)

### tried(256, 17, 239)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 17, ?rest = 239

- power(8, 256)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 239 = 256 - 17
- 239 \>= 17

### split(512, 13, 499)

Clause 9, line 65:

?number = 512, ?p = 13, ?rest = 499

- tried(512, 13, 499)
- not divisible(499)

### tried(512, 13, 499)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 13, ?rest = 499

- power(9, 512)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 499 = 512 - 13
- 499 \>= 13

### split(1024, 5, 1019)

Clause 9, line 65:

?number = 1024, ?p = 5, ?rest = 1019

- tried(1024, 5, 1019)
- not divisible(1019)

### tried(1024, 5, 1019)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 5, ?rest = 1019

- power(10, 1024)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 1019 = 1024 - 5
- 1019 \>= 5

### split(1024, 11, 1013)

Clause 9, line 65:

?number = 1024, ?p = 11, ?rest = 1013

- tried(1024, 11, 1013)
- not divisible(1013)

### tried(1024, 11, 1013)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 11, ?rest = 1013

- power(10, 1024)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 1013 = 1024 - 11
- 1013 \>= 11

### split(4096, 5, 4091)

Clause 9, line 65:

?number = 4096, ?p = 5, ?rest = 4091

- tried(4096, 5, 4091)
- not divisible(4091)

### tried(4096, 5, 4091)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 5, ?rest = 4091

- power(12, 4096)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 4091 = 4096 - 5
- 4091 \>= 5

### split(4096, 17, 4079)

Clause 9, line 65:

?number = 4096, ?p = 17, ?rest = 4079

- tried(4096, 17, 4079)
- not divisible(4079)

### tried(4096, 17, 4079)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 17, ?rest = 4079

- power(12, 4096)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 4079 = 4096 - 17
- 4079 \>= 17

### beaten(16, 5)

Clause 10, line 70:

?number = 16, ?p = 5, ?rest = 11, ?smaller = 3, ?other = 13

- split(16, 5, 11)
- split(16, 3, 13)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 5

### beaten(32, 13)

Clause 10, line 70:

?number = 32, ?p = 13, ?rest = 19, ?smaller = 3, ?other = 29

- split(32, 13, 19)
- split(32, 3, 29)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 13

### beaten(64, 5)

Clause 10, line 70:

?number = 64, ?p = 5, ?rest = 59, ?smaller = 3, ?other = 61

- split(64, 5, 59)
- split(64, 3, 61)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 5

### beaten(64, 11)

Clause 10, line 70:

?number = 64, ?p = 11, ?rest = 53, ?smaller = 3, ?other = 61

- split(64, 11, 53)
- split(64, 3, 61)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 11

### beaten(64, 17)

Clause 10, line 70:

?number = 64, ?p = 17, ?rest = 47, ?smaller = 3, ?other = 61

- split(64, 17, 47)
- split(64, 3, 61)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 17

### beaten(256, 17)

Clause 10, line 70:

?number = 256, ?p = 17, ?rest = 239, ?smaller = 5, ?other = 251

- split(256, 17, 239)
- split(256, 5, 251)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 5 \< 17

### beaten(512, 13)

Clause 10, line 70:

?number = 512, ?p = 13, ?rest = 499, ?smaller = 3, ?other = 509

- split(512, 13, 499)
- split(512, 3, 509)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 13

### beaten(1024, 5)

Clause 10, line 70:

?number = 1024, ?p = 5, ?rest = 1019, ?smaller = 3, ?other = 1021

- split(1024, 5, 1019)
- split(1024, 3, 1021)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 5

### beaten(1024, 11)

Clause 10, line 70:

?number = 1024, ?p = 11, ?rest = 1013, ?smaller = 3, ?other = 1021

- split(1024, 11, 1013)
- split(1024, 3, 1021)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 11

### beaten(4096, 5)

Clause 10, line 70:

?number = 4096, ?p = 5, ?rest = 4091, ?smaller = 3, ?other = 4093

- split(4096, 5, 4091)
- split(4096, 3, 4093)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 5

### beaten(4096, 17)

Clause 10, line 70:

?number = 4096, ?p = 17, ?rest = 4079, ?smaller = 3, ?other = 4093

- split(4096, 17, 4079)
- split(4096, 3, 4093)
- ?smaller must be a number or a date
- ?p must be a number or a date
- 3 \< 17

### tried(8, 2, 6)

Clause 7, line 50:

?n = 3, ?number = 8, ?p = 2, ?rest = 6

- power(3, 8)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 6 = 8 - 2
- 6 \>= 2

### tried(16, 2, 14)

Clause 7, line 50:

?n = 4, ?number = 16, ?p = 2, ?rest = 14

- power(4, 16)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 14 = 16 - 2
- 14 \>= 2

### tried(16, 7, 9)

Clause 7, line 50:

?n = 4, ?number = 16, ?p = 7, ?rest = 9

- power(4, 16)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 9 = 16 - 7
- 9 \>= 7

### prime(7)

Clause 6, line 43:

?n = 7

- number(7)
- not composite(7)

### tried(32, 2, 30)

Clause 7, line 50:

?n = 5, ?number = 32, ?p = 2, ?rest = 30

- power(5, 32)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 30 = 32 - 2
- 30 \>= 2

### tried(32, 5, 27)

Clause 7, line 50:

?n = 5, ?number = 32, ?p = 5, ?rest = 27

- power(5, 32)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 27 = 32 - 5
- 27 \>= 5

### tried(32, 7, 25)

Clause 7, line 50:

?n = 5, ?number = 32, ?p = 7, ?rest = 25

- power(5, 32)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 25 = 32 - 7
- 25 \>= 7

### tried(32, 11, 21)

Clause 7, line 50:

?n = 5, ?number = 32, ?p = 11, ?rest = 21

- power(5, 32)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 21 = 32 - 11
- 21 \>= 11

### tried(64, 2, 62)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 2, ?rest = 62

- power(6, 64)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 62 = 64 - 2
- 62 \>= 2

### tried(64, 7, 57)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 7, ?rest = 57

- power(6, 64)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 57 = 64 - 7
- 57 \>= 7

### tried(64, 13, 51)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 13, ?rest = 51

- power(6, 64)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 51 = 64 - 13
- 51 \>= 13

### tried(64, 19, 45)

Clause 7, line 50:

?n = 6, ?number = 64, ?p = 19, ?rest = 45

- power(6, 64)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 45 = 64 - 19
- 45 \>= 19

### tried(128, 2, 126)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 2, ?rest = 126

- power(7, 128)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 126 = 128 - 2
- 126 \>= 2

### tried(128, 3, 125)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 3, ?rest = 125

- power(7, 128)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 125 = 128 - 3
- 125 \>= 3

### tried(128, 5, 123)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 5, ?rest = 123

- power(7, 128)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 123 = 128 - 5
- 123 \>= 5

### tried(128, 7, 121)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 7, ?rest = 121

- power(7, 128)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 121 = 128 - 7
- 121 \>= 7

### tried(128, 11, 117)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 11, ?rest = 117

- power(7, 128)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 117 = 128 - 11
- 117 \>= 11

### tried(128, 13, 115)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 13, ?rest = 115

- power(7, 128)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 115 = 128 - 13
- 115 \>= 13

### tried(128, 17, 111)

Clause 7, line 50:

?n = 7, ?number = 128, ?p = 17, ?rest = 111

- power(7, 128)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 111 = 128 - 17
- 111 \>= 17

### tried(256, 2, 254)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 2, ?rest = 254

- power(8, 256)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 254 = 256 - 2
- 254 \>= 2

### tried(256, 3, 253)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 3, ?rest = 253

- power(8, 256)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 253 = 256 - 3
- 253 \>= 3

### tried(256, 7, 249)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 7, ?rest = 249

- power(8, 256)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 249 = 256 - 7
- 249 \>= 7

### tried(256, 11, 245)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 11, ?rest = 245

- power(8, 256)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 245 = 256 - 11
- 245 \>= 11

### tried(256, 13, 243)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 13, ?rest = 243

- power(8, 256)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 243 = 256 - 13
- 243 \>= 13

### tried(256, 19, 237)

Clause 7, line 50:

?n = 8, ?number = 256, ?p = 19, ?rest = 237

- power(8, 256)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 237 = 256 - 19
- 237 \>= 19

### tried(512, 2, 510)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 2, ?rest = 510

- power(9, 512)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 510 = 512 - 2
- 510 \>= 2

### tried(512, 5, 507)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 5, ?rest = 507

- power(9, 512)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 507 = 512 - 5
- 507 \>= 5

### tried(512, 7, 505)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 7, ?rest = 505

- power(9, 512)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 505 = 512 - 7
- 505 \>= 7

### tried(512, 11, 501)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 11, ?rest = 501

- power(9, 512)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 501 = 512 - 11
- 501 \>= 11

### tried(512, 17, 495)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 17, ?rest = 495

- power(9, 512)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 495 = 512 - 17
- 495 \>= 17

### tried(512, 19, 493)

Clause 7, line 50:

?n = 9, ?number = 512, ?p = 19, ?rest = 493

- power(9, 512)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 493 = 512 - 19
- 493 \>= 19

### tried(1024, 2, 1022)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 2, ?rest = 1022

- power(10, 1024)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 1022 = 1024 - 2
- 1022 \>= 2

### tried(1024, 7, 1017)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 7, ?rest = 1017

- power(10, 1024)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 1017 = 1024 - 7
- 1017 \>= 7

### tried(1024, 13, 1011)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 13, ?rest = 1011

- power(10, 1024)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 1011 = 1024 - 13
- 1011 \>= 13

### tried(1024, 17, 1007)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 17, ?rest = 1007

- power(10, 1024)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 1007 = 1024 - 17
- 1007 \>= 17

### tried(1024, 19, 1005)

Clause 7, line 50:

?n = 10, ?number = 1024, ?p = 19, ?rest = 1005

- power(10, 1024)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 1005 = 1024 - 19
- 1005 \>= 19

### tried(2048, 2, 2046)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 2, ?rest = 2046

- power(11, 2048)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 2046 = 2048 - 2
- 2046 \>= 2

### tried(2048, 3, 2045)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 3, ?rest = 2045

- power(11, 2048)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 2045 = 2048 - 3
- 2045 \>= 3

### tried(2048, 5, 2043)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 5, ?rest = 2043

- power(11, 2048)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 2043 = 2048 - 5
- 2043 \>= 5

### tried(2048, 7, 2041)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 7, ?rest = 2041

- power(11, 2048)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 2041 = 2048 - 7
- 2041 \>= 7

### tried(2048, 11, 2037)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 11, ?rest = 2037

- power(11, 2048)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 2037 = 2048 - 11
- 2037 \>= 11

### tried(2048, 13, 2035)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 13, ?rest = 2035

- power(11, 2048)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 2035 = 2048 - 13
- 2035 \>= 13

### tried(2048, 17, 2031)

Clause 7, line 50:

?n = 11, ?number = 2048, ?p = 17, ?rest = 2031

- power(11, 2048)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 2031 = 2048 - 17
- 2031 \>= 17

### tried(4096, 2, 4094)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 2, ?rest = 4094

- power(12, 4096)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 4094 = 4096 - 2
- 4094 \>= 2

### tried(4096, 7, 4089)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 7, ?rest = 4089

- power(12, 4096)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 4089 = 4096 - 7
- 4089 \>= 7

### tried(4096, 11, 4085)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 11, ?rest = 4085

- power(12, 4096)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 4085 = 4096 - 11
- 4085 \>= 11

### tried(4096, 13, 4083)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 13, ?rest = 4083

- power(12, 4096)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 4083 = 4096 - 13
- 4083 \>= 13

### tried(4096, 19, 4077)

Clause 7, line 50:

?n = 12, ?number = 4096, ?p = 19, ?rest = 4077

- power(12, 4096)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 4077 = 4096 - 19
- 4077 \>= 19

### tried(8192, 2, 8190)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 2, ?rest = 8190

- power(13, 8192)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 8190 = 8192 - 2
- 8190 \>= 2

### tried(8192, 3, 8189)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 3, ?rest = 8189

- power(13, 8192)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 8189 = 8192 - 3
- 8189 \>= 3

### tried(8192, 5, 8187)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 5, ?rest = 8187

- power(13, 8192)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 8187 = 8192 - 5
- 8187 \>= 5

### tried(8192, 7, 8185)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 7, ?rest = 8185

- power(13, 8192)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 8185 = 8192 - 7
- 8185 \>= 7

### tried(8192, 11, 8181)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 11, ?rest = 8181

- power(13, 8192)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 8181 = 8192 - 11
- 8181 \>= 11

### tried(8192, 17, 8175)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 17, ?rest = 8175

- power(13, 8192)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 8175 = 8192 - 17
- 8175 \>= 17

### tried(8192, 19, 8173)

Clause 7, line 50:

?n = 13, ?number = 8192, ?p = 19, ?rest = 8173

- power(13, 8192)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 8173 = 8192 - 19
- 8173 \>= 19

### tried(16384, 2, 16382)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 2, ?rest = 16382

- power(14, 16384)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 16382 = 16384 - 2
- 16382 \>= 2

### tried(16384, 5, 16379)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 5, ?rest = 16379

- power(14, 16384)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 16379 = 16384 - 5
- 16379 \>= 5

### tried(16384, 7, 16377)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 7, ?rest = 16377

- power(14, 16384)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 16377 = 16384 - 7
- 16377 \>= 7

### tried(16384, 11, 16373)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 11, ?rest = 16373

- power(14, 16384)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 16373 = 16384 - 11
- 16373 \>= 11

### tried(16384, 13, 16371)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 13, ?rest = 16371

- power(14, 16384)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 16371 = 16384 - 13
- 16371 \>= 13

### tried(16384, 17, 16367)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 17, ?rest = 16367

- power(14, 16384)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 16367 = 16384 - 17
- 16367 \>= 17

### tried(16384, 19, 16365)

Clause 7, line 50:

?n = 14, ?number = 16384, ?p = 19, ?rest = 16365

- power(14, 16384)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 16365 = 16384 - 19
- 16365 \>= 19

### tried(32768, 2, 32766)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 2, ?rest = 32766

- power(15, 32768)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 32766 = 32768 - 2
- 32766 \>= 2

### tried(32768, 3, 32765)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 3, ?rest = 32765

- power(15, 32768)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 32765 = 32768 - 3
- 32765 \>= 3

### tried(32768, 5, 32763)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 5, ?rest = 32763

- power(15, 32768)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 32763 = 32768 - 5
- 32763 \>= 5

### tried(32768, 7, 32761)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 7, ?rest = 32761

- power(15, 32768)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 32761 = 32768 - 7
- 32761 \>= 7

### tried(32768, 11, 32757)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 11, ?rest = 32757

- power(15, 32768)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 32757 = 32768 - 11
- 32757 \>= 11

### tried(32768, 13, 32755)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 13, ?rest = 32755

- power(15, 32768)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 32755 = 32768 - 13
- 32755 \>= 13

### tried(32768, 17, 32751)

Clause 7, line 50:

?n = 15, ?number = 32768, ?p = 17, ?rest = 32751

- power(15, 32768)
- prime(17)
- ?p must be a number or a date
- 17 \<= 19
- ?number must be a number
- 32751 = 32768 - 17
- 32751 \>= 17

### tried(65536, 2, 65534)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 2, ?rest = 65534

- power(16, 65536)
- prime(2)
- ?p must be a number or a date
- 2 \<= 19
- ?number must be a number
- 65534 = 65536 - 2
- 65534 \>= 2

### tried(65536, 3, 65533)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 3, ?rest = 65533

- power(16, 65536)
- prime(3)
- ?p must be a number or a date
- 3 \<= 19
- ?number must be a number
- 65533 = 65536 - 3
- 65533 \>= 3

### tried(65536, 5, 65531)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 5, ?rest = 65531

- power(16, 65536)
- prime(5)
- ?p must be a number or a date
- 5 \<= 19
- ?number must be a number
- 65531 = 65536 - 5
- 65531 \>= 5

### tried(65536, 7, 65529)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 7, ?rest = 65529

- power(16, 65536)
- prime(7)
- ?p must be a number or a date
- 7 \<= 19
- ?number must be a number
- 65529 = 65536 - 7
- 65529 \>= 7

### tried(65536, 11, 65525)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 11, ?rest = 65525

- power(16, 65536)
- prime(11)
- ?p must be a number or a date
- 11 \<= 19
- ?number must be a number
- 65525 = 65536 - 11
- 65525 \>= 11

### tried(65536, 13, 65523)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 13, ?rest = 65523

- power(16, 65536)
- prime(13)
- ?p must be a number or a date
- 13 \<= 19
- ?number must be a number
- 65523 = 65536 - 13
- 65523 \>= 13

### tried(65536, 19, 65517)

Clause 7, line 50:

?n = 16, ?number = 65536, ?p = 19, ?rest = 65517

- power(16, 65536)
- prime(19)
- ?p must be a number or a date
- 19 \<= 19
- ?number must be a number
- 65517 = 65536 - 19
- 65517 \>= 19

### divisible(6)

Clause 8, line 58:

?number = 8, ?p = 2, ?rest = 6, ?d = 2

- tried(8, 2, 6)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 6
- mod(6, 2) = 0

### divisible(14)

Clause 8, line 58:

?number = 16, ?p = 2, ?rest = 14, ?d = 2

- tried(16, 2, 14)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 14
- mod(14, 2) = 0

### divisible(9)

Clause 8, line 58:

?number = 16, ?p = 7, ?rest = 9, ?d = 3

- tried(16, 7, 9)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 9
- mod(9, 3) = 0

### divisible(30)

Clause 8, line 58:

?number = 32, ?p = 2, ?rest = 30, ?d = 2

- tried(32, 2, 30)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 30
- mod(30, 2) = 0

### divisible(27)

Clause 8, line 58:

?number = 32, ?p = 5, ?rest = 27, ?d = 3

- tried(32, 5, 27)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 27
- mod(27, 3) = 0

### divisible(25)

Clause 8, line 58:

?number = 32, ?p = 7, ?rest = 25, ?d = 5

- tried(32, 7, 25)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 25
- mod(25, 5) = 0

### divisible(21)

Clause 8, line 58:

?number = 32, ?p = 11, ?rest = 21, ?d = 3

- tried(32, 11, 21)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 21
- mod(21, 3) = 0

### divisible(62)

Clause 8, line 58:

?number = 64, ?p = 2, ?rest = 62, ?d = 2

- tried(64, 2, 62)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 62
- mod(62, 2) = 0

### divisible(57)

Clause 8, line 58:

?number = 64, ?p = 7, ?rest = 57, ?d = 3

- tried(64, 7, 57)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 57
- mod(57, 3) = 0

### divisible(51)

Clause 8, line 58:

?number = 64, ?p = 13, ?rest = 51, ?d = 3

- tried(64, 13, 51)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 51
- mod(51, 3) = 0

### divisible(45)

Clause 8, line 58:

?number = 64, ?p = 19, ?rest = 45, ?d = 3

- tried(64, 19, 45)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 45
- mod(45, 3) = 0

### divisible(126)

Clause 8, line 58:

?number = 128, ?p = 2, ?rest = 126, ?d = 2

- tried(128, 2, 126)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 126
- mod(126, 2) = 0

### divisible(125)

Clause 8, line 58:

?number = 128, ?p = 3, ?rest = 125, ?d = 5

- tried(128, 3, 125)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 125
- mod(125, 5) = 0

### divisible(123)

Clause 8, line 58:

?number = 128, ?p = 5, ?rest = 123, ?d = 3

- tried(128, 5, 123)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 123
- mod(123, 3) = 0

### divisible(121)

Clause 8, line 58:

?number = 128, ?p = 7, ?rest = 121, ?d = 11

- tried(128, 7, 121)
- prime(11)
- ?d must be a number
- ?rest must be a number
- 11 \* 11 \<= 121
- mod(121, 11) = 0

### divisible(117)

Clause 8, line 58:

?number = 128, ?p = 11, ?rest = 117, ?d = 3

- tried(128, 11, 117)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 117
- mod(117, 3) = 0

### divisible(115)

Clause 8, line 58:

?number = 128, ?p = 13, ?rest = 115, ?d = 5

- tried(128, 13, 115)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 115
- mod(115, 5) = 0

### divisible(111)

Clause 8, line 58:

?number = 128, ?p = 17, ?rest = 111, ?d = 3

- tried(128, 17, 111)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 111
- mod(111, 3) = 0

### divisible(254)

Clause 8, line 58:

?number = 256, ?p = 2, ?rest = 254, ?d = 2

- tried(256, 2, 254)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 254
- mod(254, 2) = 0

### divisible(253)

Clause 8, line 58:

?number = 256, ?p = 3, ?rest = 253, ?d = 11

- tried(256, 3, 253)
- prime(11)
- ?d must be a number
- ?rest must be a number
- 11 \* 11 \<= 253
- mod(253, 11) = 0

### divisible(249)

Clause 8, line 58:

?number = 256, ?p = 7, ?rest = 249, ?d = 3

- tried(256, 7, 249)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 249
- mod(249, 3) = 0

### divisible(245)

Clause 8, line 58:

?number = 256, ?p = 11, ?rest = 245, ?d = 5

- tried(256, 11, 245)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 245
- mod(245, 5) = 0

### divisible(243)

Clause 8, line 58:

?number = 256, ?p = 13, ?rest = 243, ?d = 3

- tried(256, 13, 243)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 243
- mod(243, 3) = 0

### divisible(237)

Clause 8, line 58:

?number = 256, ?p = 19, ?rest = 237, ?d = 3

- tried(256, 19, 237)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 237
- mod(237, 3) = 0

### divisible(510)

Clause 8, line 58:

?number = 512, ?p = 2, ?rest = 510, ?d = 2

- tried(512, 2, 510)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 510
- mod(510, 2) = 0

### divisible(507)

Clause 8, line 58:

?number = 512, ?p = 5, ?rest = 507, ?d = 3

- tried(512, 5, 507)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 507
- mod(507, 3) = 0

### divisible(505)

Clause 8, line 58:

?number = 512, ?p = 7, ?rest = 505, ?d = 5

- tried(512, 7, 505)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 505
- mod(505, 5) = 0

### divisible(501)

Clause 8, line 58:

?number = 512, ?p = 11, ?rest = 501, ?d = 3

- tried(512, 11, 501)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 501
- mod(501, 3) = 0

### divisible(495)

Clause 8, line 58:

?number = 512, ?p = 17, ?rest = 495, ?d = 3

- tried(512, 17, 495)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 495
- mod(495, 3) = 0

### divisible(493)

Clause 8, line 58:

?number = 512, ?p = 19, ?rest = 493, ?d = 17

- tried(512, 19, 493)
- prime(17)
- ?d must be a number
- ?rest must be a number
- 17 \* 17 \<= 493
- mod(493, 17) = 0

### divisible(1022)

Clause 8, line 58:

?number = 1024, ?p = 2, ?rest = 1022, ?d = 2

- tried(1024, 2, 1022)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 1022
- mod(1022, 2) = 0

### divisible(1017)

Clause 8, line 58:

?number = 1024, ?p = 7, ?rest = 1017, ?d = 3

- tried(1024, 7, 1017)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 1017
- mod(1017, 3) = 0

### divisible(1011)

Clause 8, line 58:

?number = 1024, ?p = 13, ?rest = 1011, ?d = 3

- tried(1024, 13, 1011)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 1011
- mod(1011, 3) = 0

### divisible(1007)

Clause 8, line 58:

?number = 1024, ?p = 17, ?rest = 1007, ?d = 19

- tried(1024, 17, 1007)
- prime(19)
- ?d must be a number
- ?rest must be a number
- 19 \* 19 \<= 1007
- mod(1007, 19) = 0

### divisible(1005)

Clause 8, line 58:

?number = 1024, ?p = 19, ?rest = 1005, ?d = 3

- tried(1024, 19, 1005)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 1005
- mod(1005, 3) = 0

### divisible(2046)

Clause 8, line 58:

?number = 2048, ?p = 2, ?rest = 2046, ?d = 2

- tried(2048, 2, 2046)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 2046
- mod(2046, 2) = 0

### divisible(2045)

Clause 8, line 58:

?number = 2048, ?p = 3, ?rest = 2045, ?d = 5

- tried(2048, 3, 2045)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 2045
- mod(2045, 5) = 0

### divisible(2043)

Clause 8, line 58:

?number = 2048, ?p = 5, ?rest = 2043, ?d = 3

- tried(2048, 5, 2043)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 2043
- mod(2043, 3) = 0

### divisible(2041)

Clause 8, line 58:

?number = 2048, ?p = 7, ?rest = 2041, ?d = 13

- tried(2048, 7, 2041)
- prime(13)
- ?d must be a number
- ?rest must be a number
- 13 \* 13 \<= 2041
- mod(2041, 13) = 0

### divisible(2037)

Clause 8, line 58:

?number = 2048, ?p = 11, ?rest = 2037, ?d = 3

- tried(2048, 11, 2037)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 2037
- mod(2037, 3) = 0

### divisible(2035)

Clause 8, line 58:

?number = 2048, ?p = 13, ?rest = 2035, ?d = 5

- tried(2048, 13, 2035)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 2035
- mod(2035, 5) = 0

### divisible(2031)

Clause 8, line 58:

?number = 2048, ?p = 17, ?rest = 2031, ?d = 3

- tried(2048, 17, 2031)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 2031
- mod(2031, 3) = 0

### divisible(4094)

Clause 8, line 58:

?number = 4096, ?p = 2, ?rest = 4094, ?d = 2

- tried(4096, 2, 4094)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 4094
- mod(4094, 2) = 0

### divisible(4089)

Clause 8, line 58:

?number = 4096, ?p = 7, ?rest = 4089, ?d = 3

- tried(4096, 7, 4089)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 4089
- mod(4089, 3) = 0

### divisible(4085)

Clause 8, line 58:

?number = 4096, ?p = 11, ?rest = 4085, ?d = 5

- tried(4096, 11, 4085)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 4085
- mod(4085, 5) = 0

### divisible(4083)

Clause 8, line 58:

?number = 4096, ?p = 13, ?rest = 4083, ?d = 3

- tried(4096, 13, 4083)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 4083
- mod(4083, 3) = 0

### divisible(4077)

Clause 8, line 58:

?number = 4096, ?p = 19, ?rest = 4077, ?d = 3

- tried(4096, 19, 4077)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 4077
- mod(4077, 3) = 0

### divisible(8190)

Clause 8, line 58:

?number = 8192, ?p = 2, ?rest = 8190, ?d = 2

- tried(8192, 2, 8190)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 8190
- mod(8190, 2) = 0

### divisible(8189)

Clause 8, line 58:

?number = 8192, ?p = 3, ?rest = 8189, ?d = 19

- tried(8192, 3, 8189)
- prime(19)
- ?d must be a number
- ?rest must be a number
- 19 \* 19 \<= 8189
- mod(8189, 19) = 0

### divisible(8187)

Clause 8, line 58:

?number = 8192, ?p = 5, ?rest = 8187, ?d = 3

- tried(8192, 5, 8187)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 8187
- mod(8187, 3) = 0

### divisible(8185)

Clause 8, line 58:

?number = 8192, ?p = 7, ?rest = 8185, ?d = 5

- tried(8192, 7, 8185)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 8185
- mod(8185, 5) = 0

### divisible(8181)

Clause 8, line 58:

?number = 8192, ?p = 11, ?rest = 8181, ?d = 3

- tried(8192, 11, 8181)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 8181
- mod(8181, 3) = 0

### divisible(8175)

Clause 8, line 58:

?number = 8192, ?p = 17, ?rest = 8175, ?d = 3

- tried(8192, 17, 8175)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 8175
- mod(8175, 3) = 0

### divisible(8173)

Clause 8, line 58:

?number = 8192, ?p = 19, ?rest = 8173, ?d = 11

- tried(8192, 19, 8173)
- prime(11)
- ?d must be a number
- ?rest must be a number
- 11 \* 11 \<= 8173
- mod(8173, 11) = 0

### divisible(16382)

Clause 8, line 58:

?number = 16384, ?p = 2, ?rest = 16382, ?d = 2

- tried(16384, 2, 16382)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 16382
- mod(16382, 2) = 0

### divisible(16379)

Clause 8, line 58:

?number = 16384, ?p = 5, ?rest = 16379, ?d = 11

- tried(16384, 5, 16379)
- prime(11)
- ?d must be a number
- ?rest must be a number
- 11 \* 11 \<= 16379
- mod(16379, 11) = 0

### divisible(16377)

Clause 8, line 58:

?number = 16384, ?p = 7, ?rest = 16377, ?d = 3

- tried(16384, 7, 16377)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 16377
- mod(16377, 3) = 0

### divisible(16373)

Clause 8, line 58:

?number = 16384, ?p = 11, ?rest = 16373, ?d = 7

- tried(16384, 11, 16373)
- prime(7)
- ?d must be a number
- ?rest must be a number
- 7 \* 7 \<= 16373
- mod(16373, 7) = 0

### divisible(16371)

Clause 8, line 58:

?number = 16384, ?p = 13, ?rest = 16371, ?d = 3

- tried(16384, 13, 16371)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 16371
- mod(16371, 3) = 0

### divisible(16367)

Clause 8, line 58:

?number = 16384, ?p = 17, ?rest = 16367, ?d = 13

- tried(16384, 17, 16367)
- prime(13)
- ?d must be a number
- ?rest must be a number
- 13 \* 13 \<= 16367
- mod(16367, 13) = 0

### divisible(16365)

Clause 8, line 58:

?number = 16384, ?p = 19, ?rest = 16365, ?d = 3

- tried(16384, 19, 16365)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 16365
- mod(16365, 3) = 0

### divisible(32766)

Clause 8, line 58:

?number = 32768, ?p = 2, ?rest = 32766, ?d = 2

- tried(32768, 2, 32766)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 32766
- mod(32766, 2) = 0

### divisible(32765)

Clause 8, line 58:

?number = 32768, ?p = 3, ?rest = 32765, ?d = 5

- tried(32768, 3, 32765)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 32765
- mod(32765, 5) = 0

### divisible(32763)

Clause 8, line 58:

?number = 32768, ?p = 5, ?rest = 32763, ?d = 3

- tried(32768, 5, 32763)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 32763
- mod(32763, 3) = 0

### divisible(32761)

Clause 8, line 58:

?number = 32768, ?p = 7, ?rest = 32761, ?d = 181

- tried(32768, 7, 32761)
- prime(181)
- ?d must be a number
- ?rest must be a number
- 181 \* 181 \<= 32761
- mod(32761, 181) = 0

### prime(181)

Clause 6, line 43:

?n = 181

- number(181)
- not composite(181)

### number(181)

Clause 4, line 27:

?n = 180, ?next = 181

- number(180)
- ?n must be a whole number, because it counts
- ?n must be a number
- 181 = 180 + 1
- 181 \<= 255

### number(180)

Clause 4, line 27:

?n = 179, ?next = 180

- number(179)
- ?n must be a whole number, because it counts
- ?n must be a number
- 180 = 179 + 1
- 180 \<= 255

### number(179)

Clause 4, line 27:

?n = 178, ?next = 179

- number(178)
- ?n must be a whole number, because it counts
- ?n must be a number
- 179 = 178 + 1
- 179 \<= 255

### number(178)

Clause 4, line 27:

?n = 177, ?next = 178

- number(177)
- ?n must be a whole number, because it counts
- ?n must be a number
- 178 = 177 + 1
- 178 \<= 255

### number(177)

Clause 4, line 27:

?n = 176, ?next = 177

- number(176)
- ?n must be a whole number, because it counts
- ?n must be a number
- 177 = 176 + 1
- 177 \<= 255

### number(176)

Clause 4, line 27:

?n = 175, ?next = 176

- number(175)
- ?n must be a whole number, because it counts
- ?n must be a number
- 176 = 175 + 1
- 176 \<= 255

### number(175)

Clause 4, line 27:

?n = 174, ?next = 175

- number(174)
- ?n must be a whole number, because it counts
- ?n must be a number
- 175 = 174 + 1
- 175 \<= 255

### number(174)

Clause 4, line 27:

?n = 173, ?next = 174

- number(173)
- ?n must be a whole number, because it counts
- ?n must be a number
- 174 = 173 + 1
- 174 \<= 255

### number(173)

Clause 4, line 27:

?n = 172, ?next = 173

- number(172)
- ?n must be a whole number, because it counts
- ?n must be a number
- 173 = 172 + 1
- 173 \<= 255

### number(172)

Clause 4, line 27:

?n = 171, ?next = 172

- number(171)
- ?n must be a whole number, because it counts
- ?n must be a number
- 172 = 171 + 1
- 172 \<= 255

### number(171)

Clause 4, line 27:

?n = 170, ?next = 171

- number(170)
- ?n must be a whole number, because it counts
- ?n must be a number
- 171 = 170 + 1
- 171 \<= 255

### number(170)

Clause 4, line 27:

?n = 169, ?next = 170

- number(169)
- ?n must be a whole number, because it counts
- ?n must be a number
- 170 = 169 + 1
- 170 \<= 255

### number(169)

Clause 4, line 27:

?n = 168, ?next = 169

- number(168)
- ?n must be a whole number, because it counts
- ?n must be a number
- 169 = 168 + 1
- 169 \<= 255

### number(168)

Clause 4, line 27:

?n = 167, ?next = 168

- number(167)
- ?n must be a whole number, because it counts
- ?n must be a number
- 168 = 167 + 1
- 168 \<= 255

### number(167)

Clause 4, line 27:

?n = 166, ?next = 167

- number(166)
- ?n must be a whole number, because it counts
- ?n must be a number
- 167 = 166 + 1
- 167 \<= 255

### number(166)

Clause 4, line 27:

?n = 165, ?next = 166

- number(165)
- ?n must be a whole number, because it counts
- ?n must be a number
- 166 = 165 + 1
- 166 \<= 255

### number(165)

Clause 4, line 27:

?n = 164, ?next = 165

- number(164)
- ?n must be a whole number, because it counts
- ?n must be a number
- 165 = 164 + 1
- 165 \<= 255

### number(164)

Clause 4, line 27:

?n = 163, ?next = 164

- number(163)
- ?n must be a whole number, because it counts
- ?n must be a number
- 164 = 163 + 1
- 164 \<= 255

### number(163)

Clause 4, line 27:

?n = 162, ?next = 163

- number(162)
- ?n must be a whole number, because it counts
- ?n must be a number
- 163 = 162 + 1
- 163 \<= 255

### number(162)

Clause 4, line 27:

?n = 161, ?next = 162

- number(161)
- ?n must be a whole number, because it counts
- ?n must be a number
- 162 = 161 + 1
- 162 \<= 255

### number(161)

Clause 4, line 27:

?n = 160, ?next = 161

- number(160)
- ?n must be a whole number, because it counts
- ?n must be a number
- 161 = 160 + 1
- 161 \<= 255

### number(160)

Clause 4, line 27:

?n = 159, ?next = 160

- number(159)
- ?n must be a whole number, because it counts
- ?n must be a number
- 160 = 159 + 1
- 160 \<= 255

### number(159)

Clause 4, line 27:

?n = 158, ?next = 159

- number(158)
- ?n must be a whole number, because it counts
- ?n must be a number
- 159 = 158 + 1
- 159 \<= 255

### number(158)

Clause 4, line 27:

?n = 157, ?next = 158

- number(157)
- ?n must be a whole number, because it counts
- ?n must be a number
- 158 = 157 + 1
- 158 \<= 255

### number(157)

Clause 4, line 27:

?n = 156, ?next = 157

- number(156)
- ?n must be a whole number, because it counts
- ?n must be a number
- 157 = 156 + 1
- 157 \<= 255

### number(156)

Clause 4, line 27:

?n = 155, ?next = 156

- number(155)
- ?n must be a whole number, because it counts
- ?n must be a number
- 156 = 155 + 1
- 156 \<= 255

### number(155)

Clause 4, line 27:

?n = 154, ?next = 155

- number(154)
- ?n must be a whole number, because it counts
- ?n must be a number
- 155 = 154 + 1
- 155 \<= 255

### number(154)

Clause 4, line 27:

?n = 153, ?next = 154

- number(153)
- ?n must be a whole number, because it counts
- ?n must be a number
- 154 = 153 + 1
- 154 \<= 255

### number(153)

Clause 4, line 27:

?n = 152, ?next = 153

- number(152)
- ?n must be a whole number, because it counts
- ?n must be a number
- 153 = 152 + 1
- 153 \<= 255

### number(152)

Clause 4, line 27:

?n = 151, ?next = 152

- number(151)
- ?n must be a whole number, because it counts
- ?n must be a number
- 152 = 151 + 1
- 152 \<= 255

### number(151)

Clause 4, line 27:

?n = 150, ?next = 151

- number(150)
- ?n must be a whole number, because it counts
- ?n must be a number
- 151 = 150 + 1
- 151 \<= 255

### number(150)

Clause 4, line 27:

?n = 149, ?next = 150

- number(149)
- ?n must be a whole number, because it counts
- ?n must be a number
- 150 = 149 + 1
- 150 \<= 255

### number(149)

Clause 4, line 27:

?n = 148, ?next = 149

- number(148)
- ?n must be a whole number, because it counts
- ?n must be a number
- 149 = 148 + 1
- 149 \<= 255

### number(148)

Clause 4, line 27:

?n = 147, ?next = 148

- number(147)
- ?n must be a whole number, because it counts
- ?n must be a number
- 148 = 147 + 1
- 148 \<= 255

### number(147)

Clause 4, line 27:

?n = 146, ?next = 147

- number(146)
- ?n must be a whole number, because it counts
- ?n must be a number
- 147 = 146 + 1
- 147 \<= 255

### number(146)

Clause 4, line 27:

?n = 145, ?next = 146

- number(145)
- ?n must be a whole number, because it counts
- ?n must be a number
- 146 = 145 + 1
- 146 \<= 255

### number(145)

Clause 4, line 27:

?n = 144, ?next = 145

- number(144)
- ?n must be a whole number, because it counts
- ?n must be a number
- 145 = 144 + 1
- 145 \<= 255

### number(144)

Clause 4, line 27:

?n = 143, ?next = 144

- number(143)
- ?n must be a whole number, because it counts
- ?n must be a number
- 144 = 143 + 1
- 144 \<= 255

### number(143)

Clause 4, line 27:

?n = 142, ?next = 143

- number(142)
- ?n must be a whole number, because it counts
- ?n must be a number
- 143 = 142 + 1
- 143 \<= 255

### number(142)

Clause 4, line 27:

?n = 141, ?next = 142

- number(141)
- ?n must be a whole number, because it counts
- ?n must be a number
- 142 = 141 + 1
- 142 \<= 255

### number(141)

Clause 4, line 27:

?n = 140, ?next = 141

- number(140)
- ?n must be a whole number, because it counts
- ?n must be a number
- 141 = 140 + 1
- 141 \<= 255

### number(140)

Clause 4, line 27:

?n = 139, ?next = 140

- number(139)
- ?n must be a whole number, because it counts
- ?n must be a number
- 140 = 139 + 1
- 140 \<= 255

### number(139)

Clause 4, line 27:

?n = 138, ?next = 139

- number(138)
- ?n must be a whole number, because it counts
- ?n must be a number
- 139 = 138 + 1
- 139 \<= 255

### number(138)

Clause 4, line 27:

?n = 137, ?next = 138

- number(137)
- ?n must be a whole number, because it counts
- ?n must be a number
- 138 = 137 + 1
- 138 \<= 255

### number(137)

Clause 4, line 27:

?n = 136, ?next = 137

- number(136)
- ?n must be a whole number, because it counts
- ?n must be a number
- 137 = 136 + 1
- 137 \<= 255

### number(136)

Clause 4, line 27:

?n = 135, ?next = 136

- number(135)
- ?n must be a whole number, because it counts
- ?n must be a number
- 136 = 135 + 1
- 136 \<= 255

### number(135)

Clause 4, line 27:

?n = 134, ?next = 135

- number(134)
- ?n must be a whole number, because it counts
- ?n must be a number
- 135 = 134 + 1
- 135 \<= 255

### number(134)

Clause 4, line 27:

?n = 133, ?next = 134

- number(133)
- ?n must be a whole number, because it counts
- ?n must be a number
- 134 = 133 + 1
- 134 \<= 255

### number(133)

Clause 4, line 27:

?n = 132, ?next = 133

- number(132)
- ?n must be a whole number, because it counts
- ?n must be a number
- 133 = 132 + 1
- 133 \<= 255

### number(132)

Clause 4, line 27:

?n = 131, ?next = 132

- number(131)
- ?n must be a whole number, because it counts
- ?n must be a number
- 132 = 131 + 1
- 132 \<= 255

### number(131)

Clause 4, line 27:

?n = 130, ?next = 131

- number(130)
- ?n must be a whole number, because it counts
- ?n must be a number
- 131 = 130 + 1
- 131 \<= 255

### number(130)

Clause 4, line 27:

?n = 129, ?next = 130

- number(129)
- ?n must be a whole number, because it counts
- ?n must be a number
- 130 = 129 + 1
- 130 \<= 255

### number(129)

Clause 4, line 27:

?n = 128, ?next = 129

- number(128)
- ?n must be a whole number, because it counts
- ?n must be a number
- 129 = 128 + 1
- 129 \<= 255

### number(128)

Clause 4, line 27:

?n = 127, ?next = 128

- number(127)
- ?n must be a whole number, because it counts
- ?n must be a number
- 128 = 127 + 1
- 128 \<= 255

### number(127)

Clause 4, line 27:

?n = 126, ?next = 127

- number(126)
- ?n must be a whole number, because it counts
- ?n must be a number
- 127 = 126 + 1
- 127 \<= 255

### number(126)

Clause 4, line 27:

?n = 125, ?next = 126

- number(125)
- ?n must be a whole number, because it counts
- ?n must be a number
- 126 = 125 + 1
- 126 \<= 255

### number(125)

Clause 4, line 27:

?n = 124, ?next = 125

- number(124)
- ?n must be a whole number, because it counts
- ?n must be a number
- 125 = 124 + 1
- 125 \<= 255

### number(124)

Clause 4, line 27:

?n = 123, ?next = 124

- number(123)
- ?n must be a whole number, because it counts
- ?n must be a number
- 124 = 123 + 1
- 124 \<= 255

### number(123)

Clause 4, line 27:

?n = 122, ?next = 123

- number(122)
- ?n must be a whole number, because it counts
- ?n must be a number
- 123 = 122 + 1
- 123 \<= 255

### number(122)

Clause 4, line 27:

?n = 121, ?next = 122

- number(121)
- ?n must be a whole number, because it counts
- ?n must be a number
- 122 = 121 + 1
- 122 \<= 255

### number(121)

Clause 4, line 27:

?n = 120, ?next = 121

- number(120)
- ?n must be a whole number, because it counts
- ?n must be a number
- 121 = 120 + 1
- 121 \<= 255

### number(120)

Clause 4, line 27:

?n = 119, ?next = 120

- number(119)
- ?n must be a whole number, because it counts
- ?n must be a number
- 120 = 119 + 1
- 120 \<= 255

### number(119)

Clause 4, line 27:

?n = 118, ?next = 119

- number(118)
- ?n must be a whole number, because it counts
- ?n must be a number
- 119 = 118 + 1
- 119 \<= 255

### number(118)

Clause 4, line 27:

?n = 117, ?next = 118

- number(117)
- ?n must be a whole number, because it counts
- ?n must be a number
- 118 = 117 + 1
- 118 \<= 255

### number(117)

Clause 4, line 27:

?n = 116, ?next = 117

- number(116)
- ?n must be a whole number, because it counts
- ?n must be a number
- 117 = 116 + 1
- 117 \<= 255

### number(116)

Clause 4, line 27:

?n = 115, ?next = 116

- number(115)
- ?n must be a whole number, because it counts
- ?n must be a number
- 116 = 115 + 1
- 116 \<= 255

### number(115)

Clause 4, line 27:

?n = 114, ?next = 115

- number(114)
- ?n must be a whole number, because it counts
- ?n must be a number
- 115 = 114 + 1
- 115 \<= 255

### number(114)

Clause 4, line 27:

?n = 113, ?next = 114

- number(113)
- ?n must be a whole number, because it counts
- ?n must be a number
- 114 = 113 + 1
- 114 \<= 255

### number(113)

Clause 4, line 27:

?n = 112, ?next = 113

- number(112)
- ?n must be a whole number, because it counts
- ?n must be a number
- 113 = 112 + 1
- 113 \<= 255

### number(112)

Clause 4, line 27:

?n = 111, ?next = 112

- number(111)
- ?n must be a whole number, because it counts
- ?n must be a number
- 112 = 111 + 1
- 112 \<= 255

### number(111)

Clause 4, line 27:

?n = 110, ?next = 111

- number(110)
- ?n must be a whole number, because it counts
- ?n must be a number
- 111 = 110 + 1
- 111 \<= 255

### number(110)

Clause 4, line 27:

?n = 109, ?next = 110

- number(109)
- ?n must be a whole number, because it counts
- ?n must be a number
- 110 = 109 + 1
- 110 \<= 255

### number(109)

Clause 4, line 27:

?n = 108, ?next = 109

- number(108)
- ?n must be a whole number, because it counts
- ?n must be a number
- 109 = 108 + 1
- 109 \<= 255

### number(108)

Clause 4, line 27:

?n = 107, ?next = 108

- number(107)
- ?n must be a whole number, because it counts
- ?n must be a number
- 108 = 107 + 1
- 108 \<= 255

### number(107)

Clause 4, line 27:

?n = 106, ?next = 107

- number(106)
- ?n must be a whole number, because it counts
- ?n must be a number
- 107 = 106 + 1
- 107 \<= 255

### number(106)

Clause 4, line 27:

?n = 105, ?next = 106

- number(105)
- ?n must be a whole number, because it counts
- ?n must be a number
- 106 = 105 + 1
- 106 \<= 255

### number(105)

Clause 4, line 27:

?n = 104, ?next = 105

- number(104)
- ?n must be a whole number, because it counts
- ?n must be a number
- 105 = 104 + 1
- 105 \<= 255

### number(104)

Clause 4, line 27:

?n = 103, ?next = 104

- number(103)
- ?n must be a whole number, because it counts
- ?n must be a number
- 104 = 103 + 1
- 104 \<= 255

### number(103)

Clause 4, line 27:

?n = 102, ?next = 103

- number(102)
- ?n must be a whole number, because it counts
- ?n must be a number
- 103 = 102 + 1
- 103 \<= 255

### number(102)

Clause 4, line 27:

?n = 101, ?next = 102

- number(101)
- ?n must be a whole number, because it counts
- ?n must be a number
- 102 = 101 + 1
- 102 \<= 255

### number(101)

Clause 4, line 27:

?n = 100, ?next = 101

- number(100)
- ?n must be a whole number, because it counts
- ?n must be a number
- 101 = 100 + 1
- 101 \<= 255

### number(100)

Clause 4, line 27:

?n = 99, ?next = 100

- number(99)
- ?n must be a whole number, because it counts
- ?n must be a number
- 100 = 99 + 1
- 100 \<= 255

### number(99)

Clause 4, line 27:

?n = 98, ?next = 99

- number(98)
- ?n must be a whole number, because it counts
- ?n must be a number
- 99 = 98 + 1
- 99 \<= 255

### number(98)

Clause 4, line 27:

?n = 97, ?next = 98

- number(97)
- ?n must be a whole number, because it counts
- ?n must be a number
- 98 = 97 + 1
- 98 \<= 255

### number(97)

Clause 4, line 27:

?n = 96, ?next = 97

- number(96)
- ?n must be a whole number, because it counts
- ?n must be a number
- 97 = 96 + 1
- 97 \<= 255

### number(96)

Clause 4, line 27:

?n = 95, ?next = 96

- number(95)
- ?n must be a whole number, because it counts
- ?n must be a number
- 96 = 95 + 1
- 96 \<= 255

### number(95)

Clause 4, line 27:

?n = 94, ?next = 95

- number(94)
- ?n must be a whole number, because it counts
- ?n must be a number
- 95 = 94 + 1
- 95 \<= 255

### number(94)

Clause 4, line 27:

?n = 93, ?next = 94

- number(93)
- ?n must be a whole number, because it counts
- ?n must be a number
- 94 = 93 + 1
- 94 \<= 255

### number(93)

Clause 4, line 27:

?n = 92, ?next = 93

- number(92)
- ?n must be a whole number, because it counts
- ?n must be a number
- 93 = 92 + 1
- 93 \<= 255

### number(92)

Clause 4, line 27:

?n = 91, ?next = 92

- number(91)
- ?n must be a whole number, because it counts
- ?n must be a number
- 92 = 91 + 1
- 92 \<= 255

### number(91)

Clause 4, line 27:

?n = 90, ?next = 91

- number(90)
- ?n must be a whole number, because it counts
- ?n must be a number
- 91 = 90 + 1
- 91 \<= 255

### number(90)

Clause 4, line 27:

?n = 89, ?next = 90

- number(89)
- ?n must be a whole number, because it counts
- ?n must be a number
- 90 = 89 + 1
- 90 \<= 255

### number(89)

Clause 4, line 27:

?n = 88, ?next = 89

- number(88)
- ?n must be a whole number, because it counts
- ?n must be a number
- 89 = 88 + 1
- 89 \<= 255

### number(88)

Clause 4, line 27:

?n = 87, ?next = 88

- number(87)
- ?n must be a whole number, because it counts
- ?n must be a number
- 88 = 87 + 1
- 88 \<= 255

### number(87)

Clause 4, line 27:

?n = 86, ?next = 87

- number(86)
- ?n must be a whole number, because it counts
- ?n must be a number
- 87 = 86 + 1
- 87 \<= 255

### number(86)

Clause 4, line 27:

?n = 85, ?next = 86

- number(85)
- ?n must be a whole number, because it counts
- ?n must be a number
- 86 = 85 + 1
- 86 \<= 255

### number(85)

Clause 4, line 27:

?n = 84, ?next = 85

- number(84)
- ?n must be a whole number, because it counts
- ?n must be a number
- 85 = 84 + 1
- 85 \<= 255

### number(84)

Clause 4, line 27:

?n = 83, ?next = 84

- number(83)
- ?n must be a whole number, because it counts
- ?n must be a number
- 84 = 83 + 1
- 84 \<= 255

### number(83)

Clause 4, line 27:

?n = 82, ?next = 83

- number(82)
- ?n must be a whole number, because it counts
- ?n must be a number
- 83 = 82 + 1
- 83 \<= 255

### number(82)

Clause 4, line 27:

?n = 81, ?next = 82

- number(81)
- ?n must be a whole number, because it counts
- ?n must be a number
- 82 = 81 + 1
- 82 \<= 255

### number(81)

Clause 4, line 27:

?n = 80, ?next = 81

- number(80)
- ?n must be a whole number, because it counts
- ?n must be a number
- 81 = 80 + 1
- 81 \<= 255

### number(80)

Clause 4, line 27:

?n = 79, ?next = 80

- number(79)
- ?n must be a whole number, because it counts
- ?n must be a number
- 80 = 79 + 1
- 80 \<= 255

### number(79)

Clause 4, line 27:

?n = 78, ?next = 79

- number(78)
- ?n must be a whole number, because it counts
- ?n must be a number
- 79 = 78 + 1
- 79 \<= 255

### number(78)

Clause 4, line 27:

?n = 77, ?next = 78

- number(77)
- ?n must be a whole number, because it counts
- ?n must be a number
- 78 = 77 + 1
- 78 \<= 255

### number(77)

Clause 4, line 27:

?n = 76, ?next = 77

- number(76)
- ?n must be a whole number, because it counts
- ?n must be a number
- 77 = 76 + 1
- 77 \<= 255

### number(76)

Clause 4, line 27:

?n = 75, ?next = 76

- number(75)
- ?n must be a whole number, because it counts
- ?n must be a number
- 76 = 75 + 1
- 76 \<= 255

### number(75)

Clause 4, line 27:

?n = 74, ?next = 75

- number(74)
- ?n must be a whole number, because it counts
- ?n must be a number
- 75 = 74 + 1
- 75 \<= 255

### number(74)

Clause 4, line 27:

?n = 73, ?next = 74

- number(73)
- ?n must be a whole number, because it counts
- ?n must be a number
- 74 = 73 + 1
- 74 \<= 255

### number(73)

Clause 4, line 27:

?n = 72, ?next = 73

- number(72)
- ?n must be a whole number, because it counts
- ?n must be a number
- 73 = 72 + 1
- 73 \<= 255

### number(72)

Clause 4, line 27:

?n = 71, ?next = 72

- number(71)
- ?n must be a whole number, because it counts
- ?n must be a number
- 72 = 71 + 1
- 72 \<= 255

### number(71)

Clause 4, line 27:

?n = 70, ?next = 71

- number(70)
- ?n must be a whole number, because it counts
- ?n must be a number
- 71 = 70 + 1
- 71 \<= 255

### number(70)

Clause 4, line 27:

?n = 69, ?next = 70

- number(69)
- ?n must be a whole number, because it counts
- ?n must be a number
- 70 = 69 + 1
- 70 \<= 255

### number(69)

Clause 4, line 27:

?n = 68, ?next = 69

- number(68)
- ?n must be a whole number, because it counts
- ?n must be a number
- 69 = 68 + 1
- 69 \<= 255

### number(68)

Clause 4, line 27:

?n = 67, ?next = 68

- number(67)
- ?n must be a whole number, because it counts
- ?n must be a number
- 68 = 67 + 1
- 68 \<= 255

### number(67)

Clause 4, line 27:

?n = 66, ?next = 67

- number(66)
- ?n must be a whole number, because it counts
- ?n must be a number
- 67 = 66 + 1
- 67 \<= 255

### number(66)

Clause 4, line 27:

?n = 65, ?next = 66

- number(65)
- ?n must be a whole number, because it counts
- ?n must be a number
- 66 = 65 + 1
- 66 \<= 255

### number(65)

Clause 4, line 27:

?n = 64, ?next = 65

- number(64)
- ?n must be a whole number, because it counts
- ?n must be a number
- 65 = 64 + 1
- 65 \<= 255

### number(64)

Clause 4, line 27:

?n = 63, ?next = 64

- number(63)
- ?n must be a whole number, because it counts
- ?n must be a number
- 64 = 63 + 1
- 64 \<= 255

### number(63)

Clause 4, line 27:

?n = 62, ?next = 63

- number(62)
- ?n must be a whole number, because it counts
- ?n must be a number
- 63 = 62 + 1
- 63 \<= 255

### number(62)

Clause 4, line 27:

?n = 61, ?next = 62

- number(61)
- ?n must be a whole number, because it counts
- ?n must be a number
- 62 = 61 + 1
- 62 \<= 255

### number(61)

Clause 4, line 27:

?n = 60, ?next = 61

- number(60)
- ?n must be a whole number, because it counts
- ?n must be a number
- 61 = 60 + 1
- 61 \<= 255

### number(60)

Clause 4, line 27:

?n = 59, ?next = 60

- number(59)
- ?n must be a whole number, because it counts
- ?n must be a number
- 60 = 59 + 1
- 60 \<= 255

### number(59)

Clause 4, line 27:

?n = 58, ?next = 59

- number(58)
- ?n must be a whole number, because it counts
- ?n must be a number
- 59 = 58 + 1
- 59 \<= 255

### number(58)

Clause 4, line 27:

?n = 57, ?next = 58

- number(57)
- ?n must be a whole number, because it counts
- ?n must be a number
- 58 = 57 + 1
- 58 \<= 255

### number(57)

Clause 4, line 27:

?n = 56, ?next = 57

- number(56)
- ?n must be a whole number, because it counts
- ?n must be a number
- 57 = 56 + 1
- 57 \<= 255

### number(56)

Clause 4, line 27:

?n = 55, ?next = 56

- number(55)
- ?n must be a whole number, because it counts
- ?n must be a number
- 56 = 55 + 1
- 56 \<= 255

### number(55)

Clause 4, line 27:

?n = 54, ?next = 55

- number(54)
- ?n must be a whole number, because it counts
- ?n must be a number
- 55 = 54 + 1
- 55 \<= 255

### number(54)

Clause 4, line 27:

?n = 53, ?next = 54

- number(53)
- ?n must be a whole number, because it counts
- ?n must be a number
- 54 = 53 + 1
- 54 \<= 255

### number(53)

Clause 4, line 27:

?n = 52, ?next = 53

- number(52)
- ?n must be a whole number, because it counts
- ?n must be a number
- 53 = 52 + 1
- 53 \<= 255

### number(52)

Clause 4, line 27:

?n = 51, ?next = 52

- number(51)
- ?n must be a whole number, because it counts
- ?n must be a number
- 52 = 51 + 1
- 52 \<= 255

### number(51)

Clause 4, line 27:

?n = 50, ?next = 51

- number(50)
- ?n must be a whole number, because it counts
- ?n must be a number
- 51 = 50 + 1
- 51 \<= 255

### number(50)

Clause 4, line 27:

?n = 49, ?next = 50

- number(49)
- ?n must be a whole number, because it counts
- ?n must be a number
- 50 = 49 + 1
- 50 \<= 255

### number(49)

Clause 4, line 27:

?n = 48, ?next = 49

- number(48)
- ?n must be a whole number, because it counts
- ?n must be a number
- 49 = 48 + 1
- 49 \<= 255

### number(48)

Clause 4, line 27:

?n = 47, ?next = 48

- number(47)
- ?n must be a whole number, because it counts
- ?n must be a number
- 48 = 47 + 1
- 48 \<= 255

### number(47)

Clause 4, line 27:

?n = 46, ?next = 47

- number(46)
- ?n must be a whole number, because it counts
- ?n must be a number
- 47 = 46 + 1
- 47 \<= 255

### number(46)

Clause 4, line 27:

?n = 45, ?next = 46

- number(45)
- ?n must be a whole number, because it counts
- ?n must be a number
- 46 = 45 + 1
- 46 \<= 255

### number(45)

Clause 4, line 27:

?n = 44, ?next = 45

- number(44)
- ?n must be a whole number, because it counts
- ?n must be a number
- 45 = 44 + 1
- 45 \<= 255

### number(44)

Clause 4, line 27:

?n = 43, ?next = 44

- number(43)
- ?n must be a whole number, because it counts
- ?n must be a number
- 44 = 43 + 1
- 44 \<= 255

### number(43)

Clause 4, line 27:

?n = 42, ?next = 43

- number(42)
- ?n must be a whole number, because it counts
- ?n must be a number
- 43 = 42 + 1
- 43 \<= 255

### number(42)

Clause 4, line 27:

?n = 41, ?next = 42

- number(41)
- ?n must be a whole number, because it counts
- ?n must be a number
- 42 = 41 + 1
- 42 \<= 255

### number(41)

Clause 4, line 27:

?n = 40, ?next = 41

- number(40)
- ?n must be a whole number, because it counts
- ?n must be a number
- 41 = 40 + 1
- 41 \<= 255

### number(40)

Clause 4, line 27:

?n = 39, ?next = 40

- number(39)
- ?n must be a whole number, because it counts
- ?n must be a number
- 40 = 39 + 1
- 40 \<= 255

### number(39)

Clause 4, line 27:

?n = 38, ?next = 39

- number(38)
- ?n must be a whole number, because it counts
- ?n must be a number
- 39 = 38 + 1
- 39 \<= 255

### number(38)

Clause 4, line 27:

?n = 37, ?next = 38

- number(37)
- ?n must be a whole number, because it counts
- ?n must be a number
- 38 = 37 + 1
- 38 \<= 255

### number(37)

Clause 4, line 27:

?n = 36, ?next = 37

- number(36)
- ?n must be a whole number, because it counts
- ?n must be a number
- 37 = 36 + 1
- 37 \<= 255

### number(36)

Clause 4, line 27:

?n = 35, ?next = 36

- number(35)
- ?n must be a whole number, because it counts
- ?n must be a number
- 36 = 35 + 1
- 36 \<= 255

### number(35)

Clause 4, line 27:

?n = 34, ?next = 35

- number(34)
- ?n must be a whole number, because it counts
- ?n must be a number
- 35 = 34 + 1
- 35 \<= 255

### number(34)

Clause 4, line 27:

?n = 33, ?next = 34

- number(33)
- ?n must be a whole number, because it counts
- ?n must be a number
- 34 = 33 + 1
- 34 \<= 255

### number(33)

Clause 4, line 27:

?n = 32, ?next = 33

- number(32)
- ?n must be a whole number, because it counts
- ?n must be a number
- 33 = 32 + 1
- 33 \<= 255

### number(32)

Clause 4, line 27:

?n = 31, ?next = 32

- number(31)
- ?n must be a whole number, because it counts
- ?n must be a number
- 32 = 31 + 1
- 32 \<= 255

### number(31)

Clause 4, line 27:

?n = 30, ?next = 31

- number(30)
- ?n must be a whole number, because it counts
- ?n must be a number
- 31 = 30 + 1
- 31 \<= 255

### number(30)

Clause 4, line 27:

?n = 29, ?next = 30

- number(29)
- ?n must be a whole number, because it counts
- ?n must be a number
- 30 = 29 + 1
- 30 \<= 255

### number(29)

Clause 4, line 27:

?n = 28, ?next = 29

- number(28)
- ?n must be a whole number, because it counts
- ?n must be a number
- 29 = 28 + 1
- 29 \<= 255

### number(28)

Clause 4, line 27:

?n = 27, ?next = 28

- number(27)
- ?n must be a whole number, because it counts
- ?n must be a number
- 28 = 27 + 1
- 28 \<= 255

### number(27)

Clause 4, line 27:

?n = 26, ?next = 27

- number(26)
- ?n must be a whole number, because it counts
- ?n must be a number
- 27 = 26 + 1
- 27 \<= 255

### number(26)

Clause 4, line 27:

?n = 25, ?next = 26

- number(25)
- ?n must be a whole number, because it counts
- ?n must be a number
- 26 = 25 + 1
- 26 \<= 255

### number(25)

Clause 4, line 27:

?n = 24, ?next = 25

- number(24)
- ?n must be a whole number, because it counts
- ?n must be a number
- 25 = 24 + 1
- 25 \<= 255

### number(24)

Clause 4, line 27:

?n = 23, ?next = 24

- number(23)
- ?n must be a whole number, because it counts
- ?n must be a number
- 24 = 23 + 1
- 24 \<= 255

### number(23)

Clause 4, line 27:

?n = 22, ?next = 23

- number(22)
- ?n must be a whole number, because it counts
- ?n must be a number
- 23 = 22 + 1
- 23 \<= 255

### number(22)

Clause 4, line 27:

?n = 21, ?next = 22

- number(21)
- ?n must be a whole number, because it counts
- ?n must be a number
- 22 = 21 + 1
- 22 \<= 255

### number(21)

Clause 4, line 27:

?n = 20, ?next = 21

- number(20)
- ?n must be a whole number, because it counts
- ?n must be a number
- 21 = 20 + 1
- 21 \<= 255

### number(20)

Clause 4, line 27:

?n = 19, ?next = 20

- number(19)
- ?n must be a whole number, because it counts
- ?n must be a number
- 20 = 19 + 1
- 20 \<= 255

### divisible(32757)

Clause 8, line 58:

?number = 32768, ?p = 11, ?rest = 32757, ?d = 3

- tried(32768, 11, 32757)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 32757
- mod(32757, 3) = 0

### divisible(32755)

Clause 8, line 58:

?number = 32768, ?p = 13, ?rest = 32755, ?d = 5

- tried(32768, 13, 32755)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 32755
- mod(32755, 5) = 0

### divisible(32751)

Clause 8, line 58:

?number = 32768, ?p = 17, ?rest = 32751, ?d = 3

- tried(32768, 17, 32751)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 32751
- mod(32751, 3) = 0

### divisible(65534)

Clause 8, line 58:

?number = 65536, ?p = 2, ?rest = 65534, ?d = 2

- tried(65536, 2, 65534)
- prime(2)
- ?d must be a number
- ?rest must be a number
- 2 \* 2 \<= 65534
- mod(65534, 2) = 0

### divisible(65533)

Clause 8, line 58:

?number = 65536, ?p = 3, ?rest = 65533, ?d = 13

- tried(65536, 3, 65533)
- prime(13)
- ?d must be a number
- ?rest must be a number
- 13 \* 13 \<= 65533
- mod(65533, 13) = 0

### divisible(65531)

Clause 8, line 58:

?number = 65536, ?p = 5, ?rest = 65531, ?d = 19

- tried(65536, 5, 65531)
- prime(19)
- ?d must be a number
- ?rest must be a number
- 19 \* 19 \<= 65531
- mod(65531, 19) = 0

### divisible(65529)

Clause 8, line 58:

?number = 65536, ?p = 7, ?rest = 65529, ?d = 3

- tried(65536, 7, 65529)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 65529
- mod(65529, 3) = 0

### divisible(65525)

Clause 8, line 58:

?number = 65536, ?p = 11, ?rest = 65525, ?d = 5

- tried(65536, 11, 65525)
- prime(5)
- ?d must be a number
- ?rest must be a number
- 5 \* 5 \<= 65525
- mod(65525, 5) = 0

### divisible(65523)

Clause 8, line 58:

?number = 65536, ?p = 13, ?rest = 65523, ?d = 3

- tried(65536, 13, 65523)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 65523
- mod(65523, 3) = 0

### divisible(65517)

Clause 8, line 58:

?number = 65536, ?p = 19, ?rest = 65517, ?d = 3

- tried(65536, 19, 65517)
- prime(3)
- ?d must be a number
- ?rest must be a number
- 3 \* 3 \<= 65517
- mod(65517, 3) = 0

### prime(23)

Clause 6, line 43:

?n = 23

- number(23)
- not composite(23)

### prime(29)

Clause 6, line 43:

?n = 29

- number(29)
- not composite(29)

### prime(31)

Clause 6, line 43:

?n = 31

- number(31)
- not composite(31)

### prime(37)

Clause 6, line 43:

?n = 37

- number(37)
- not composite(37)

### prime(41)

Clause 6, line 43:

?n = 41

- number(41)
- not composite(41)

### prime(43)

Clause 6, line 43:

?n = 43

- number(43)
- not composite(43)

### prime(47)

Clause 6, line 43:

?n = 47

- number(47)
- not composite(47)

### prime(53)

Clause 6, line 43:

?n = 53

- number(53)
- not composite(53)

### prime(59)

Clause 6, line 43:

?n = 59

- number(59)
- not composite(59)

### prime(61)

Clause 6, line 43:

?n = 61

- number(61)
- not composite(61)

### prime(67)

Clause 6, line 43:

?n = 67

- number(67)
- not composite(67)

### prime(71)

Clause 6, line 43:

?n = 71

- number(71)
- not composite(71)

### prime(73)

Clause 6, line 43:

?n = 73

- number(73)
- not composite(73)

### prime(79)

Clause 6, line 43:

?n = 79

- number(79)
- not composite(79)

### prime(83)

Clause 6, line 43:

?n = 83

- number(83)
- not composite(83)

### prime(89)

Clause 6, line 43:

?n = 89

- number(89)
- not composite(89)

### prime(97)

Clause 6, line 43:

?n = 97

- number(97)
- not composite(97)

### prime(101)

Clause 6, line 43:

?n = 101

- number(101)
- not composite(101)

### prime(103)

Clause 6, line 43:

?n = 103

- number(103)
- not composite(103)

### prime(107)

Clause 6, line 43:

?n = 107

- number(107)
- not composite(107)

### prime(109)

Clause 6, line 43:

?n = 109

- number(109)
- not composite(109)

### prime(113)

Clause 6, line 43:

?n = 113

- number(113)
- not composite(113)

### prime(127)

Clause 6, line 43:

?n = 127

- number(127)
- not composite(127)

### prime(131)

Clause 6, line 43:

?n = 131

- number(131)
- not composite(131)

### prime(137)

Clause 6, line 43:

?n = 137

- number(137)
- not composite(137)

### prime(139)

Clause 6, line 43:

?n = 139

- number(139)
- not composite(139)

### prime(149)

Clause 6, line 43:

?n = 149

- number(149)
- not composite(149)

### prime(151)

Clause 6, line 43:

?n = 151

- number(151)
- not composite(151)

### prime(157)

Clause 6, line 43:

?n = 157

- number(157)
- not composite(157)

### prime(163)

Clause 6, line 43:

?n = 163

- number(163)
- not composite(163)

### prime(167)

Clause 6, line 43:

?n = 167

- number(167)
- not composite(167)

### prime(173)

Clause 6, line 43:

?n = 173

- number(173)
- not composite(173)

### prime(179)

Clause 6, line 43:

?n = 179

- number(179)
- not composite(179)

### prime(191)

Clause 6, line 43:

?n = 191

- number(191)
- not composite(191)

### number(191)

Clause 4, line 27:

?n = 190, ?next = 191

- number(190)
- ?n must be a whole number, because it counts
- ?n must be a number
- 191 = 190 + 1
- 191 \<= 255

### number(190)

Clause 4, line 27:

?n = 189, ?next = 190

- number(189)
- ?n must be a whole number, because it counts
- ?n must be a number
- 190 = 189 + 1
- 190 \<= 255

### number(189)

Clause 4, line 27:

?n = 188, ?next = 189

- number(188)
- ?n must be a whole number, because it counts
- ?n must be a number
- 189 = 188 + 1
- 189 \<= 255

### number(188)

Clause 4, line 27:

?n = 187, ?next = 188

- number(187)
- ?n must be a whole number, because it counts
- ?n must be a number
- 188 = 187 + 1
- 188 \<= 255

### number(187)

Clause 4, line 27:

?n = 186, ?next = 187

- number(186)
- ?n must be a whole number, because it counts
- ?n must be a number
- 187 = 186 + 1
- 187 \<= 255

### number(186)

Clause 4, line 27:

?n = 185, ?next = 186

- number(185)
- ?n must be a whole number, because it counts
- ?n must be a number
- 186 = 185 + 1
- 186 \<= 255

### number(185)

Clause 4, line 27:

?n = 184, ?next = 185

- number(184)
- ?n must be a whole number, because it counts
- ?n must be a number
- 185 = 184 + 1
- 185 \<= 255

### number(184)

Clause 4, line 27:

?n = 183, ?next = 184

- number(183)
- ?n must be a whole number, because it counts
- ?n must be a number
- 184 = 183 + 1
- 184 \<= 255

### number(183)

Clause 4, line 27:

?n = 182, ?next = 183

- number(182)
- ?n must be a whole number, because it counts
- ?n must be a number
- 183 = 182 + 1
- 183 \<= 255

### number(182)

Clause 4, line 27:

?n = 181, ?next = 182

- number(181)
- ?n must be a whole number, because it counts
- ?n must be a number
- 182 = 181 + 1
- 182 \<= 255

### prime(193)

Clause 6, line 43:

?n = 193

- number(193)
- not composite(193)

### number(193)

Clause 4, line 27:

?n = 192, ?next = 193

- number(192)
- ?n must be a whole number, because it counts
- ?n must be a number
- 193 = 192 + 1
- 193 \<= 255

### number(192)

Clause 4, line 27:

?n = 191, ?next = 192

- number(191)
- ?n must be a whole number, because it counts
- ?n must be a number
- 192 = 191 + 1
- 192 \<= 255

### prime(197)

Clause 6, line 43:

?n = 197

- number(197)
- not composite(197)

### number(197)

Clause 4, line 27:

?n = 196, ?next = 197

- number(196)
- ?n must be a whole number, because it counts
- ?n must be a number
- 197 = 196 + 1
- 197 \<= 255

### number(196)

Clause 4, line 27:

?n = 195, ?next = 196

- number(195)
- ?n must be a whole number, because it counts
- ?n must be a number
- 196 = 195 + 1
- 196 \<= 255

### number(195)

Clause 4, line 27:

?n = 194, ?next = 195

- number(194)
- ?n must be a whole number, because it counts
- ?n must be a number
- 195 = 194 + 1
- 195 \<= 255

### number(194)

Clause 4, line 27:

?n = 193, ?next = 194

- number(193)
- ?n must be a whole number, because it counts
- ?n must be a number
- 194 = 193 + 1
- 194 \<= 255

### prime(199)

Clause 6, line 43:

?n = 199

- number(199)
- not composite(199)

### number(199)

Clause 4, line 27:

?n = 198, ?next = 199

- number(198)
- ?n must be a whole number, because it counts
- ?n must be a number
- 199 = 198 + 1
- 199 \<= 255

### number(198)

Clause 4, line 27:

?n = 197, ?next = 198

- number(197)
- ?n must be a whole number, because it counts
- ?n must be a number
- 198 = 197 + 1
- 198 \<= 255

### prime(211)

Clause 6, line 43:

?n = 211

- number(211)
- not composite(211)

### number(211)

Clause 4, line 27:

?n = 210, ?next = 211

- number(210)
- ?n must be a whole number, because it counts
- ?n must be a number
- 211 = 210 + 1
- 211 \<= 255

### number(210)

Clause 4, line 27:

?n = 209, ?next = 210

- number(209)
- ?n must be a whole number, because it counts
- ?n must be a number
- 210 = 209 + 1
- 210 \<= 255

### number(209)

Clause 4, line 27:

?n = 208, ?next = 209

- number(208)
- ?n must be a whole number, because it counts
- ?n must be a number
- 209 = 208 + 1
- 209 \<= 255

### number(208)

Clause 4, line 27:

?n = 207, ?next = 208

- number(207)
- ?n must be a whole number, because it counts
- ?n must be a number
- 208 = 207 + 1
- 208 \<= 255

### number(207)

Clause 4, line 27:

?n = 206, ?next = 207

- number(206)
- ?n must be a whole number, because it counts
- ?n must be a number
- 207 = 206 + 1
- 207 \<= 255

### number(206)

Clause 4, line 27:

?n = 205, ?next = 206

- number(205)
- ?n must be a whole number, because it counts
- ?n must be a number
- 206 = 205 + 1
- 206 \<= 255

### number(205)

Clause 4, line 27:

?n = 204, ?next = 205

- number(204)
- ?n must be a whole number, because it counts
- ?n must be a number
- 205 = 204 + 1
- 205 \<= 255

### number(204)

Clause 4, line 27:

?n = 203, ?next = 204

- number(203)
- ?n must be a whole number, because it counts
- ?n must be a number
- 204 = 203 + 1
- 204 \<= 255

### number(203)

Clause 4, line 27:

?n = 202, ?next = 203

- number(202)
- ?n must be a whole number, because it counts
- ?n must be a number
- 203 = 202 + 1
- 203 \<= 255

### number(202)

Clause 4, line 27:

?n = 201, ?next = 202

- number(201)
- ?n must be a whole number, because it counts
- ?n must be a number
- 202 = 201 + 1
- 202 \<= 255

### number(201)

Clause 4, line 27:

?n = 200, ?next = 201

- number(200)
- ?n must be a whole number, because it counts
- ?n must be a number
- 201 = 200 + 1
- 201 \<= 255

### number(200)

Clause 4, line 27:

?n = 199, ?next = 200

- number(199)
- ?n must be a whole number, because it counts
- ?n must be a number
- 200 = 199 + 1
- 200 \<= 255

### prime(223)

Clause 6, line 43:

?n = 223

- number(223)
- not composite(223)

### number(223)

Clause 4, line 27:

?n = 222, ?next = 223

- number(222)
- ?n must be a whole number, because it counts
- ?n must be a number
- 223 = 222 + 1
- 223 \<= 255

### number(222)

Clause 4, line 27:

?n = 221, ?next = 222

- number(221)
- ?n must be a whole number, because it counts
- ?n must be a number
- 222 = 221 + 1
- 222 \<= 255

### number(221)

Clause 4, line 27:

?n = 220, ?next = 221

- number(220)
- ?n must be a whole number, because it counts
- ?n must be a number
- 221 = 220 + 1
- 221 \<= 255

### number(220)

Clause 4, line 27:

?n = 219, ?next = 220

- number(219)
- ?n must be a whole number, because it counts
- ?n must be a number
- 220 = 219 + 1
- 220 \<= 255

### number(219)

Clause 4, line 27:

?n = 218, ?next = 219

- number(218)
- ?n must be a whole number, because it counts
- ?n must be a number
- 219 = 218 + 1
- 219 \<= 255

### number(218)

Clause 4, line 27:

?n = 217, ?next = 218

- number(217)
- ?n must be a whole number, because it counts
- ?n must be a number
- 218 = 217 + 1
- 218 \<= 255

### number(217)

Clause 4, line 27:

?n = 216, ?next = 217

- number(216)
- ?n must be a whole number, because it counts
- ?n must be a number
- 217 = 216 + 1
- 217 \<= 255

### number(216)

Clause 4, line 27:

?n = 215, ?next = 216

- number(215)
- ?n must be a whole number, because it counts
- ?n must be a number
- 216 = 215 + 1
- 216 \<= 255

### number(215)

Clause 4, line 27:

?n = 214, ?next = 215

- number(214)
- ?n must be a whole number, because it counts
- ?n must be a number
- 215 = 214 + 1
- 215 \<= 255

### number(214)

Clause 4, line 27:

?n = 213, ?next = 214

- number(213)
- ?n must be a whole number, because it counts
- ?n must be a number
- 214 = 213 + 1
- 214 \<= 255

### number(213)

Clause 4, line 27:

?n = 212, ?next = 213

- number(212)
- ?n must be a whole number, because it counts
- ?n must be a number
- 213 = 212 + 1
- 213 \<= 255

### number(212)

Clause 4, line 27:

?n = 211, ?next = 212

- number(211)
- ?n must be a whole number, because it counts
- ?n must be a number
- 212 = 211 + 1
- 212 \<= 255

### prime(227)

Clause 6, line 43:

?n = 227

- number(227)
- not composite(227)

### number(227)

Clause 4, line 27:

?n = 226, ?next = 227

- number(226)
- ?n must be a whole number, because it counts
- ?n must be a number
- 227 = 226 + 1
- 227 \<= 255

### number(226)

Clause 4, line 27:

?n = 225, ?next = 226

- number(225)
- ?n must be a whole number, because it counts
- ?n must be a number
- 226 = 225 + 1
- 226 \<= 255

### number(225)

Clause 4, line 27:

?n = 224, ?next = 225

- number(224)
- ?n must be a whole number, because it counts
- ?n must be a number
- 225 = 224 + 1
- 225 \<= 255

### number(224)

Clause 4, line 27:

?n = 223, ?next = 224

- number(223)
- ?n must be a whole number, because it counts
- ?n must be a number
- 224 = 223 + 1
- 224 \<= 255

### prime(229)

Clause 6, line 43:

?n = 229

- number(229)
- not composite(229)

### number(229)

Clause 4, line 27:

?n = 228, ?next = 229

- number(228)
- ?n must be a whole number, because it counts
- ?n must be a number
- 229 = 228 + 1
- 229 \<= 255

### number(228)

Clause 4, line 27:

?n = 227, ?next = 228

- number(227)
- ?n must be a whole number, because it counts
- ?n must be a number
- 228 = 227 + 1
- 228 \<= 255

### prime(233)

Clause 6, line 43:

?n = 233

- number(233)
- not composite(233)

### number(233)

Clause 4, line 27:

?n = 232, ?next = 233

- number(232)
- ?n must be a whole number, because it counts
- ?n must be a number
- 233 = 232 + 1
- 233 \<= 255

### number(232)

Clause 4, line 27:

?n = 231, ?next = 232

- number(231)
- ?n must be a whole number, because it counts
- ?n must be a number
- 232 = 231 + 1
- 232 \<= 255

### number(231)

Clause 4, line 27:

?n = 230, ?next = 231

- number(230)
- ?n must be a whole number, because it counts
- ?n must be a number
- 231 = 230 + 1
- 231 \<= 255

### number(230)

Clause 4, line 27:

?n = 229, ?next = 230

- number(229)
- ?n must be a whole number, because it counts
- ?n must be a number
- 230 = 229 + 1
- 230 \<= 255

### prime(239)

Clause 6, line 43:

?n = 239

- number(239)
- not composite(239)

### number(239)

Clause 4, line 27:

?n = 238, ?next = 239

- number(238)
- ?n must be a whole number, because it counts
- ?n must be a number
- 239 = 238 + 1
- 239 \<= 255

### number(238)

Clause 4, line 27:

?n = 237, ?next = 238

- number(237)
- ?n must be a whole number, because it counts
- ?n must be a number
- 238 = 237 + 1
- 238 \<= 255

### number(237)

Clause 4, line 27:

?n = 236, ?next = 237

- number(236)
- ?n must be a whole number, because it counts
- ?n must be a number
- 237 = 236 + 1
- 237 \<= 255

### number(236)

Clause 4, line 27:

?n = 235, ?next = 236

- number(235)
- ?n must be a whole number, because it counts
- ?n must be a number
- 236 = 235 + 1
- 236 \<= 255

### number(235)

Clause 4, line 27:

?n = 234, ?next = 235

- number(234)
- ?n must be a whole number, because it counts
- ?n must be a number
- 235 = 234 + 1
- 235 \<= 255

### number(234)

Clause 4, line 27:

?n = 233, ?next = 234

- number(233)
- ?n must be a whole number, because it counts
- ?n must be a number
- 234 = 233 + 1
- 234 \<= 255

### prime(241)

Clause 6, line 43:

?n = 241

- number(241)
- not composite(241)

### number(241)

Clause 4, line 27:

?n = 240, ?next = 241

- number(240)
- ?n must be a whole number, because it counts
- ?n must be a number
- 241 = 240 + 1
- 241 \<= 255

### number(240)

Clause 4, line 27:

?n = 239, ?next = 240

- number(239)
- ?n must be a whole number, because it counts
- ?n must be a number
- 240 = 239 + 1
- 240 \<= 255

### prime(251)

Clause 6, line 43:

?n = 251

- number(251)
- not composite(251)

### number(251)

Clause 4, line 27:

?n = 250, ?next = 251

- number(250)
- ?n must be a whole number, because it counts
- ?n must be a number
- 251 = 250 + 1
- 251 \<= 255

### number(250)

Clause 4, line 27:

?n = 249, ?next = 250

- number(249)
- ?n must be a whole number, because it counts
- ?n must be a number
- 250 = 249 + 1
- 250 \<= 255

### number(249)

Clause 4, line 27:

?n = 248, ?next = 249

- number(248)
- ?n must be a whole number, because it counts
- ?n must be a number
- 249 = 248 + 1
- 249 \<= 255

### number(248)

Clause 4, line 27:

?n = 247, ?next = 248

- number(247)
- ?n must be a whole number, because it counts
- ?n must be a number
- 248 = 247 + 1
- 248 \<= 255

### number(247)

Clause 4, line 27:

?n = 246, ?next = 247

- number(246)
- ?n must be a whole number, because it counts
- ?n must be a number
- 247 = 246 + 1
- 247 \<= 255

### number(246)

Clause 4, line 27:

?n = 245, ?next = 246

- number(245)
- ?n must be a whole number, because it counts
- ?n must be a number
- 246 = 245 + 1
- 246 \<= 255

### number(245)

Clause 4, line 27:

?n = 244, ?next = 245

- number(244)
- ?n must be a whole number, because it counts
- ?n must be a number
- 245 = 244 + 1
- 245 \<= 255

### number(244)

Clause 4, line 27:

?n = 243, ?next = 244

- number(243)
- ?n must be a whole number, because it counts
- ?n must be a number
- 244 = 243 + 1
- 244 \<= 255

### number(243)

Clause 4, line 27:

?n = 242, ?next = 243

- number(242)
- ?n must be a whole number, because it counts
- ?n must be a number
- 243 = 242 + 1
- 243 \<= 255

### number(242)

Clause 4, line 27:

?n = 241, ?next = 242

- number(241)
- ?n must be a whole number, because it counts
- ?n must be a number
- 242 = 241 + 1
- 242 \<= 255

### number(252)

Clause 4, line 27:

?n = 251, ?next = 252

- number(251)
- ?n must be a whole number, because it counts
- ?n must be a number
- 252 = 251 + 1
- 252 \<= 255

### number(253)

Clause 4, line 27:

?n = 252, ?next = 253

- number(252)
- ?n must be a whole number, because it counts
- ?n must be a number
- 253 = 252 + 1
- 253 \<= 255

### number(254)

Clause 4, line 27:

?n = 253, ?next = 254

- number(253)
- ?n must be a whole number, because it counts
- ?n must be a number
- 254 = 253 + 1
- 254 \<= 255

### number(255)

Clause 4, line 27:

?n = 254, ?next = 255

- number(254)
- ?n must be a whole number, because it counts
- ?n must be a number
- 255 = 254 + 1
- 255 \<= 255

### composite(4)

Clause 5, line 35:

?d = 2, ?n = 4

- number(2)
- number(4)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 4 \>= 2 \* 2
- mod(4, 2) = 0

### composite(6)

Clause 5, line 35:

?d = 2, ?n = 6

- number(2)
- number(6)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 6 \>= 2 \* 2
- mod(6, 2) = 0

### composite(8)

Clause 5, line 35:

?d = 2, ?n = 8

- number(2)
- number(8)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 8 \>= 2 \* 2
- mod(8, 2) = 0

### composite(9)

Clause 5, line 35:

?d = 3, ?n = 9

- number(3)
- number(9)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 9 \>= 3 \* 3
- mod(9, 3) = 0

### composite(10)

Clause 5, line 35:

?d = 2, ?n = 10

- number(2)
- number(10)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 10 \>= 2 \* 2
- mod(10, 2) = 0

### composite(12)

Clause 5, line 35:

?d = 2, ?n = 12

- number(2)
- number(12)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 12 \>= 2 \* 2
- mod(12, 2) = 0

### composite(14)

Clause 5, line 35:

?d = 2, ?n = 14

- number(2)
- number(14)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 14 \>= 2 \* 2
- mod(14, 2) = 0

### composite(15)

Clause 5, line 35:

?d = 3, ?n = 15

- number(3)
- number(15)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 15 \>= 3 \* 3
- mod(15, 3) = 0

### composite(16)

Clause 5, line 35:

?d = 2, ?n = 16

- number(2)
- number(16)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 16 \>= 2 \* 2
- mod(16, 2) = 0

### composite(18)

Clause 5, line 35:

?d = 2, ?n = 18

- number(2)
- number(18)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 18 \>= 2 \* 2
- mod(18, 2) = 0

### composite(20)

Clause 5, line 35:

?d = 2, ?n = 20

- number(2)
- number(20)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 20 \>= 2 \* 2
- mod(20, 2) = 0

### composite(21)

Clause 5, line 35:

?d = 3, ?n = 21

- number(3)
- number(21)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 21 \>= 3 \* 3
- mod(21, 3) = 0

### composite(22)

Clause 5, line 35:

?d = 2, ?n = 22

- number(2)
- number(22)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 22 \>= 2 \* 2
- mod(22, 2) = 0

### composite(24)

Clause 5, line 35:

?d = 2, ?n = 24

- number(2)
- number(24)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 24 \>= 2 \* 2
- mod(24, 2) = 0

### composite(25)

Clause 5, line 35:

?d = 5, ?n = 25

- number(5)
- number(25)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 25 \>= 5 \* 5
- mod(25, 5) = 0

### composite(26)

Clause 5, line 35:

?d = 2, ?n = 26

- number(2)
- number(26)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 26 \>= 2 \* 2
- mod(26, 2) = 0

### composite(27)

Clause 5, line 35:

?d = 3, ?n = 27

- number(3)
- number(27)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 27 \>= 3 \* 3
- mod(27, 3) = 0

### composite(28)

Clause 5, line 35:

?d = 2, ?n = 28

- number(2)
- number(28)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 28 \>= 2 \* 2
- mod(28, 2) = 0

### composite(30)

Clause 5, line 35:

?d = 2, ?n = 30

- number(2)
- number(30)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 30 \>= 2 \* 2
- mod(30, 2) = 0

### composite(32)

Clause 5, line 35:

?d = 2, ?n = 32

- number(2)
- number(32)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 32 \>= 2 \* 2
- mod(32, 2) = 0

### composite(33)

Clause 5, line 35:

?d = 3, ?n = 33

- number(3)
- number(33)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 33 \>= 3 \* 3
- mod(33, 3) = 0

### composite(34)

Clause 5, line 35:

?d = 2, ?n = 34

- number(2)
- number(34)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 34 \>= 2 \* 2
- mod(34, 2) = 0

### composite(35)

Clause 5, line 35:

?d = 5, ?n = 35

- number(5)
- number(35)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 35 \>= 5 \* 5
- mod(35, 5) = 0

### composite(36)

Clause 5, line 35:

?d = 2, ?n = 36

- number(2)
- number(36)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 36 \>= 2 \* 2
- mod(36, 2) = 0

### composite(38)

Clause 5, line 35:

?d = 2, ?n = 38

- number(2)
- number(38)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 38 \>= 2 \* 2
- mod(38, 2) = 0

### composite(39)

Clause 5, line 35:

?d = 3, ?n = 39

- number(3)
- number(39)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 39 \>= 3 \* 3
- mod(39, 3) = 0

### composite(40)

Clause 5, line 35:

?d = 2, ?n = 40

- number(2)
- number(40)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 40 \>= 2 \* 2
- mod(40, 2) = 0

### composite(42)

Clause 5, line 35:

?d = 2, ?n = 42

- number(2)
- number(42)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 42 \>= 2 \* 2
- mod(42, 2) = 0

### composite(44)

Clause 5, line 35:

?d = 2, ?n = 44

- number(2)
- number(44)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 44 \>= 2 \* 2
- mod(44, 2) = 0

### composite(45)

Clause 5, line 35:

?d = 3, ?n = 45

- number(3)
- number(45)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 45 \>= 3 \* 3
- mod(45, 3) = 0

### composite(46)

Clause 5, line 35:

?d = 2, ?n = 46

- number(2)
- number(46)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 46 \>= 2 \* 2
- mod(46, 2) = 0

### composite(48)

Clause 5, line 35:

?d = 2, ?n = 48

- number(2)
- number(48)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 48 \>= 2 \* 2
- mod(48, 2) = 0

### composite(49)

Clause 5, line 35:

?d = 7, ?n = 49

- number(7)
- number(49)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 49 \>= 7 \* 7
- mod(49, 7) = 0

### composite(50)

Clause 5, line 35:

?d = 2, ?n = 50

- number(2)
- number(50)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 50 \>= 2 \* 2
- mod(50, 2) = 0

### composite(51)

Clause 5, line 35:

?d = 3, ?n = 51

- number(3)
- number(51)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 51 \>= 3 \* 3
- mod(51, 3) = 0

### composite(52)

Clause 5, line 35:

?d = 2, ?n = 52

- number(2)
- number(52)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 52 \>= 2 \* 2
- mod(52, 2) = 0

### composite(54)

Clause 5, line 35:

?d = 2, ?n = 54

- number(2)
- number(54)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 54 \>= 2 \* 2
- mod(54, 2) = 0

### composite(55)

Clause 5, line 35:

?d = 5, ?n = 55

- number(5)
- number(55)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 55 \>= 5 \* 5
- mod(55, 5) = 0

### composite(56)

Clause 5, line 35:

?d = 2, ?n = 56

- number(2)
- number(56)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 56 \>= 2 \* 2
- mod(56, 2) = 0

### composite(57)

Clause 5, line 35:

?d = 3, ?n = 57

- number(3)
- number(57)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 57 \>= 3 \* 3
- mod(57, 3) = 0

### composite(58)

Clause 5, line 35:

?d = 2, ?n = 58

- number(2)
- number(58)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 58 \>= 2 \* 2
- mod(58, 2) = 0

### composite(60)

Clause 5, line 35:

?d = 2, ?n = 60

- number(2)
- number(60)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 60 \>= 2 \* 2
- mod(60, 2) = 0

### composite(62)

Clause 5, line 35:

?d = 2, ?n = 62

- number(2)
- number(62)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 62 \>= 2 \* 2
- mod(62, 2) = 0

### composite(63)

Clause 5, line 35:

?d = 3, ?n = 63

- number(3)
- number(63)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 63 \>= 3 \* 3
- mod(63, 3) = 0

### composite(64)

Clause 5, line 35:

?d = 2, ?n = 64

- number(2)
- number(64)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 64 \>= 2 \* 2
- mod(64, 2) = 0

### composite(65)

Clause 5, line 35:

?d = 5, ?n = 65

- number(5)
- number(65)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 65 \>= 5 \* 5
- mod(65, 5) = 0

### composite(66)

Clause 5, line 35:

?d = 2, ?n = 66

- number(2)
- number(66)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 66 \>= 2 \* 2
- mod(66, 2) = 0

### composite(68)

Clause 5, line 35:

?d = 2, ?n = 68

- number(2)
- number(68)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 68 \>= 2 \* 2
- mod(68, 2) = 0

### composite(69)

Clause 5, line 35:

?d = 3, ?n = 69

- number(3)
- number(69)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 69 \>= 3 \* 3
- mod(69, 3) = 0

### composite(70)

Clause 5, line 35:

?d = 2, ?n = 70

- number(2)
- number(70)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 70 \>= 2 \* 2
- mod(70, 2) = 0

### composite(72)

Clause 5, line 35:

?d = 2, ?n = 72

- number(2)
- number(72)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 72 \>= 2 \* 2
- mod(72, 2) = 0

### composite(74)

Clause 5, line 35:

?d = 2, ?n = 74

- number(2)
- number(74)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 74 \>= 2 \* 2
- mod(74, 2) = 0

### composite(75)

Clause 5, line 35:

?d = 3, ?n = 75

- number(3)
- number(75)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 75 \>= 3 \* 3
- mod(75, 3) = 0

### composite(76)

Clause 5, line 35:

?d = 2, ?n = 76

- number(2)
- number(76)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 76 \>= 2 \* 2
- mod(76, 2) = 0

### composite(77)

Clause 5, line 35:

?d = 7, ?n = 77

- number(7)
- number(77)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 77 \>= 7 \* 7
- mod(77, 7) = 0

### composite(78)

Clause 5, line 35:

?d = 2, ?n = 78

- number(2)
- number(78)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 78 \>= 2 \* 2
- mod(78, 2) = 0

### composite(80)

Clause 5, line 35:

?d = 2, ?n = 80

- number(2)
- number(80)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 80 \>= 2 \* 2
- mod(80, 2) = 0

### composite(81)

Clause 5, line 35:

?d = 3, ?n = 81

- number(3)
- number(81)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 81 \>= 3 \* 3
- mod(81, 3) = 0

### composite(82)

Clause 5, line 35:

?d = 2, ?n = 82

- number(2)
- number(82)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 82 \>= 2 \* 2
- mod(82, 2) = 0

### composite(84)

Clause 5, line 35:

?d = 2, ?n = 84

- number(2)
- number(84)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 84 \>= 2 \* 2
- mod(84, 2) = 0

### composite(85)

Clause 5, line 35:

?d = 5, ?n = 85

- number(5)
- number(85)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 85 \>= 5 \* 5
- mod(85, 5) = 0

### composite(86)

Clause 5, line 35:

?d = 2, ?n = 86

- number(2)
- number(86)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 86 \>= 2 \* 2
- mod(86, 2) = 0

### composite(87)

Clause 5, line 35:

?d = 3, ?n = 87

- number(3)
- number(87)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 87 \>= 3 \* 3
- mod(87, 3) = 0

### composite(88)

Clause 5, line 35:

?d = 2, ?n = 88

- number(2)
- number(88)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 88 \>= 2 \* 2
- mod(88, 2) = 0

### composite(90)

Clause 5, line 35:

?d = 2, ?n = 90

- number(2)
- number(90)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 90 \>= 2 \* 2
- mod(90, 2) = 0

### composite(91)

Clause 5, line 35:

?d = 7, ?n = 91

- number(7)
- number(91)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 91 \>= 7 \* 7
- mod(91, 7) = 0

### composite(92)

Clause 5, line 35:

?d = 2, ?n = 92

- number(2)
- number(92)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 92 \>= 2 \* 2
- mod(92, 2) = 0

### composite(93)

Clause 5, line 35:

?d = 3, ?n = 93

- number(3)
- number(93)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 93 \>= 3 \* 3
- mod(93, 3) = 0

### composite(94)

Clause 5, line 35:

?d = 2, ?n = 94

- number(2)
- number(94)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 94 \>= 2 \* 2
- mod(94, 2) = 0

### composite(95)

Clause 5, line 35:

?d = 5, ?n = 95

- number(5)
- number(95)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 95 \>= 5 \* 5
- mod(95, 5) = 0

### composite(96)

Clause 5, line 35:

?d = 2, ?n = 96

- number(2)
- number(96)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 96 \>= 2 \* 2
- mod(96, 2) = 0

### composite(98)

Clause 5, line 35:

?d = 2, ?n = 98

- number(2)
- number(98)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 98 \>= 2 \* 2
- mod(98, 2) = 0

### composite(99)

Clause 5, line 35:

?d = 3, ?n = 99

- number(3)
- number(99)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 99 \>= 3 \* 3
- mod(99, 3) = 0

### composite(100)

Clause 5, line 35:

?d = 2, ?n = 100

- number(2)
- number(100)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 100 \>= 2 \* 2
- mod(100, 2) = 0

### composite(102)

Clause 5, line 35:

?d = 2, ?n = 102

- number(2)
- number(102)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 102 \>= 2 \* 2
- mod(102, 2) = 0

### composite(104)

Clause 5, line 35:

?d = 2, ?n = 104

- number(2)
- number(104)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 104 \>= 2 \* 2
- mod(104, 2) = 0

### composite(105)

Clause 5, line 35:

?d = 3, ?n = 105

- number(3)
- number(105)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 105 \>= 3 \* 3
- mod(105, 3) = 0

### composite(106)

Clause 5, line 35:

?d = 2, ?n = 106

- number(2)
- number(106)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 106 \>= 2 \* 2
- mod(106, 2) = 0

### composite(108)

Clause 5, line 35:

?d = 2, ?n = 108

- number(2)
- number(108)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 108 \>= 2 \* 2
- mod(108, 2) = 0

### composite(110)

Clause 5, line 35:

?d = 2, ?n = 110

- number(2)
- number(110)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 110 \>= 2 \* 2
- mod(110, 2) = 0

### composite(111)

Clause 5, line 35:

?d = 3, ?n = 111

- number(3)
- number(111)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 111 \>= 3 \* 3
- mod(111, 3) = 0

### composite(112)

Clause 5, line 35:

?d = 2, ?n = 112

- number(2)
- number(112)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 112 \>= 2 \* 2
- mod(112, 2) = 0

### composite(114)

Clause 5, line 35:

?d = 2, ?n = 114

- number(2)
- number(114)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 114 \>= 2 \* 2
- mod(114, 2) = 0

### composite(115)

Clause 5, line 35:

?d = 5, ?n = 115

- number(5)
- number(115)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 115 \>= 5 \* 5
- mod(115, 5) = 0

### composite(116)

Clause 5, line 35:

?d = 2, ?n = 116

- number(2)
- number(116)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 116 \>= 2 \* 2
- mod(116, 2) = 0

### composite(117)

Clause 5, line 35:

?d = 3, ?n = 117

- number(3)
- number(117)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 117 \>= 3 \* 3
- mod(117, 3) = 0

### composite(118)

Clause 5, line 35:

?d = 2, ?n = 118

- number(2)
- number(118)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 118 \>= 2 \* 2
- mod(118, 2) = 0

### composite(119)

Clause 5, line 35:

?d = 7, ?n = 119

- number(7)
- number(119)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 119 \>= 7 \* 7
- mod(119, 7) = 0

### composite(120)

Clause 5, line 35:

?d = 2, ?n = 120

- number(2)
- number(120)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 120 \>= 2 \* 2
- mod(120, 2) = 0

### composite(121)

Clause 5, line 35:

?d = 11, ?n = 121

- number(11)
- number(121)
- ?d must be a number or a date
- 11 \<= 15
- ?n must be a number
- 121 \>= 11 \* 11
- mod(121, 11) = 0

### composite(122)

Clause 5, line 35:

?d = 2, ?n = 122

- number(2)
- number(122)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 122 \>= 2 \* 2
- mod(122, 2) = 0

### composite(123)

Clause 5, line 35:

?d = 3, ?n = 123

- number(3)
- number(123)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 123 \>= 3 \* 3
- mod(123, 3) = 0

### composite(124)

Clause 5, line 35:

?d = 2, ?n = 124

- number(2)
- number(124)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 124 \>= 2 \* 2
- mod(124, 2) = 0

### composite(125)

Clause 5, line 35:

?d = 5, ?n = 125

- number(5)
- number(125)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 125 \>= 5 \* 5
- mod(125, 5) = 0

### composite(126)

Clause 5, line 35:

?d = 2, ?n = 126

- number(2)
- number(126)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 126 \>= 2 \* 2
- mod(126, 2) = 0

### composite(128)

Clause 5, line 35:

?d = 2, ?n = 128

- number(2)
- number(128)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 128 \>= 2 \* 2
- mod(128, 2) = 0

### composite(129)

Clause 5, line 35:

?d = 3, ?n = 129

- number(3)
- number(129)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 129 \>= 3 \* 3
- mod(129, 3) = 0

### composite(130)

Clause 5, line 35:

?d = 2, ?n = 130

- number(2)
- number(130)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 130 \>= 2 \* 2
- mod(130, 2) = 0

### composite(132)

Clause 5, line 35:

?d = 2, ?n = 132

- number(2)
- number(132)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 132 \>= 2 \* 2
- mod(132, 2) = 0

### composite(133)

Clause 5, line 35:

?d = 7, ?n = 133

- number(7)
- number(133)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 133 \>= 7 \* 7
- mod(133, 7) = 0

### composite(134)

Clause 5, line 35:

?d = 2, ?n = 134

- number(2)
- number(134)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 134 \>= 2 \* 2
- mod(134, 2) = 0

### composite(135)

Clause 5, line 35:

?d = 3, ?n = 135

- number(3)
- number(135)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 135 \>= 3 \* 3
- mod(135, 3) = 0

### composite(136)

Clause 5, line 35:

?d = 2, ?n = 136

- number(2)
- number(136)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 136 \>= 2 \* 2
- mod(136, 2) = 0

### composite(138)

Clause 5, line 35:

?d = 2, ?n = 138

- number(2)
- number(138)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 138 \>= 2 \* 2
- mod(138, 2) = 0

### composite(140)

Clause 5, line 35:

?d = 2, ?n = 140

- number(2)
- number(140)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 140 \>= 2 \* 2
- mod(140, 2) = 0

### composite(141)

Clause 5, line 35:

?d = 3, ?n = 141

- number(3)
- number(141)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 141 \>= 3 \* 3
- mod(141, 3) = 0

### composite(142)

Clause 5, line 35:

?d = 2, ?n = 142

- number(2)
- number(142)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 142 \>= 2 \* 2
- mod(142, 2) = 0

### composite(143)

Clause 5, line 35:

?d = 11, ?n = 143

- number(11)
- number(143)
- ?d must be a number or a date
- 11 \<= 15
- ?n must be a number
- 143 \>= 11 \* 11
- mod(143, 11) = 0

### composite(144)

Clause 5, line 35:

?d = 2, ?n = 144

- number(2)
- number(144)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 144 \>= 2 \* 2
- mod(144, 2) = 0

### composite(145)

Clause 5, line 35:

?d = 5, ?n = 145

- number(5)
- number(145)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 145 \>= 5 \* 5
- mod(145, 5) = 0

### composite(146)

Clause 5, line 35:

?d = 2, ?n = 146

- number(2)
- number(146)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 146 \>= 2 \* 2
- mod(146, 2) = 0

### composite(147)

Clause 5, line 35:

?d = 3, ?n = 147

- number(3)
- number(147)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 147 \>= 3 \* 3
- mod(147, 3) = 0

### composite(148)

Clause 5, line 35:

?d = 2, ?n = 148

- number(2)
- number(148)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 148 \>= 2 \* 2
- mod(148, 2) = 0

### composite(150)

Clause 5, line 35:

?d = 2, ?n = 150

- number(2)
- number(150)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 150 \>= 2 \* 2
- mod(150, 2) = 0

### composite(152)

Clause 5, line 35:

?d = 2, ?n = 152

- number(2)
- number(152)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 152 \>= 2 \* 2
- mod(152, 2) = 0

### composite(153)

Clause 5, line 35:

?d = 3, ?n = 153

- number(3)
- number(153)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 153 \>= 3 \* 3
- mod(153, 3) = 0

### composite(154)

Clause 5, line 35:

?d = 2, ?n = 154

- number(2)
- number(154)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 154 \>= 2 \* 2
- mod(154, 2) = 0

### composite(155)

Clause 5, line 35:

?d = 5, ?n = 155

- number(5)
- number(155)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 155 \>= 5 \* 5
- mod(155, 5) = 0

### composite(156)

Clause 5, line 35:

?d = 2, ?n = 156

- number(2)
- number(156)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 156 \>= 2 \* 2
- mod(156, 2) = 0

### composite(158)

Clause 5, line 35:

?d = 2, ?n = 158

- number(2)
- number(158)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 158 \>= 2 \* 2
- mod(158, 2) = 0

### composite(159)

Clause 5, line 35:

?d = 3, ?n = 159

- number(3)
- number(159)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 159 \>= 3 \* 3
- mod(159, 3) = 0

### composite(160)

Clause 5, line 35:

?d = 2, ?n = 160

- number(2)
- number(160)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 160 \>= 2 \* 2
- mod(160, 2) = 0

### composite(161)

Clause 5, line 35:

?d = 7, ?n = 161

- number(7)
- number(161)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 161 \>= 7 \* 7
- mod(161, 7) = 0

### composite(162)

Clause 5, line 35:

?d = 2, ?n = 162

- number(2)
- number(162)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 162 \>= 2 \* 2
- mod(162, 2) = 0

### composite(164)

Clause 5, line 35:

?d = 2, ?n = 164

- number(2)
- number(164)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 164 \>= 2 \* 2
- mod(164, 2) = 0

### composite(165)

Clause 5, line 35:

?d = 3, ?n = 165

- number(3)
- number(165)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 165 \>= 3 \* 3
- mod(165, 3) = 0

### composite(166)

Clause 5, line 35:

?d = 2, ?n = 166

- number(2)
- number(166)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 166 \>= 2 \* 2
- mod(166, 2) = 0

### composite(168)

Clause 5, line 35:

?d = 2, ?n = 168

- number(2)
- number(168)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 168 \>= 2 \* 2
- mod(168, 2) = 0

### composite(169)

Clause 5, line 35:

?d = 13, ?n = 169

- number(13)
- number(169)
- ?d must be a number or a date
- 13 \<= 15
- ?n must be a number
- 169 \>= 13 \* 13
- mod(169, 13) = 0

### composite(170)

Clause 5, line 35:

?d = 2, ?n = 170

- number(2)
- number(170)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 170 \>= 2 \* 2
- mod(170, 2) = 0

### composite(171)

Clause 5, line 35:

?d = 3, ?n = 171

- number(3)
- number(171)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 171 \>= 3 \* 3
- mod(171, 3) = 0

### composite(172)

Clause 5, line 35:

?d = 2, ?n = 172

- number(2)
- number(172)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 172 \>= 2 \* 2
- mod(172, 2) = 0

### composite(174)

Clause 5, line 35:

?d = 2, ?n = 174

- number(2)
- number(174)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 174 \>= 2 \* 2
- mod(174, 2) = 0

### composite(175)

Clause 5, line 35:

?d = 5, ?n = 175

- number(5)
- number(175)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 175 \>= 5 \* 5
- mod(175, 5) = 0

### composite(176)

Clause 5, line 35:

?d = 2, ?n = 176

- number(2)
- number(176)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 176 \>= 2 \* 2
- mod(176, 2) = 0

### composite(177)

Clause 5, line 35:

?d = 3, ?n = 177

- number(3)
- number(177)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 177 \>= 3 \* 3
- mod(177, 3) = 0

### composite(178)

Clause 5, line 35:

?d = 2, ?n = 178

- number(2)
- number(178)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 178 \>= 2 \* 2
- mod(178, 2) = 0

### composite(180)

Clause 5, line 35:

?d = 2, ?n = 180

- number(2)
- number(180)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 180 \>= 2 \* 2
- mod(180, 2) = 0

### composite(182)

Clause 5, line 35:

?d = 2, ?n = 182

- number(2)
- number(182)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 182 \>= 2 \* 2
- mod(182, 2) = 0

### composite(183)

Clause 5, line 35:

?d = 3, ?n = 183

- number(3)
- number(183)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 183 \>= 3 \* 3
- mod(183, 3) = 0

### composite(184)

Clause 5, line 35:

?d = 2, ?n = 184

- number(2)
- number(184)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 184 \>= 2 \* 2
- mod(184, 2) = 0

### composite(185)

Clause 5, line 35:

?d = 5, ?n = 185

- number(5)
- number(185)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 185 \>= 5 \* 5
- mod(185, 5) = 0

### composite(186)

Clause 5, line 35:

?d = 2, ?n = 186

- number(2)
- number(186)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 186 \>= 2 \* 2
- mod(186, 2) = 0

### composite(187)

Clause 5, line 35:

?d = 11, ?n = 187

- number(11)
- number(187)
- ?d must be a number or a date
- 11 \<= 15
- ?n must be a number
- 187 \>= 11 \* 11
- mod(187, 11) = 0

### composite(188)

Clause 5, line 35:

?d = 2, ?n = 188

- number(2)
- number(188)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 188 \>= 2 \* 2
- mod(188, 2) = 0

### composite(189)

Clause 5, line 35:

?d = 3, ?n = 189

- number(3)
- number(189)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 189 \>= 3 \* 3
- mod(189, 3) = 0

### composite(190)

Clause 5, line 35:

?d = 2, ?n = 190

- number(2)
- number(190)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 190 \>= 2 \* 2
- mod(190, 2) = 0

### composite(192)

Clause 5, line 35:

?d = 2, ?n = 192

- number(2)
- number(192)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 192 \>= 2 \* 2
- mod(192, 2) = 0

### composite(194)

Clause 5, line 35:

?d = 2, ?n = 194

- number(2)
- number(194)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 194 \>= 2 \* 2
- mod(194, 2) = 0

### composite(195)

Clause 5, line 35:

?d = 3, ?n = 195

- number(3)
- number(195)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 195 \>= 3 \* 3
- mod(195, 3) = 0

### composite(196)

Clause 5, line 35:

?d = 2, ?n = 196

- number(2)
- number(196)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 196 \>= 2 \* 2
- mod(196, 2) = 0

### composite(198)

Clause 5, line 35:

?d = 2, ?n = 198

- number(2)
- number(198)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 198 \>= 2 \* 2
- mod(198, 2) = 0

### composite(200)

Clause 5, line 35:

?d = 2, ?n = 200

- number(2)
- number(200)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 200 \>= 2 \* 2
- mod(200, 2) = 0

### composite(201)

Clause 5, line 35:

?d = 3, ?n = 201

- number(3)
- number(201)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 201 \>= 3 \* 3
- mod(201, 3) = 0

### composite(202)

Clause 5, line 35:

?d = 2, ?n = 202

- number(2)
- number(202)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 202 \>= 2 \* 2
- mod(202, 2) = 0

### composite(203)

Clause 5, line 35:

?d = 7, ?n = 203

- number(7)
- number(203)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 203 \>= 7 \* 7
- mod(203, 7) = 0

### composite(204)

Clause 5, line 35:

?d = 2, ?n = 204

- number(2)
- number(204)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 204 \>= 2 \* 2
- mod(204, 2) = 0

### composite(205)

Clause 5, line 35:

?d = 5, ?n = 205

- number(5)
- number(205)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 205 \>= 5 \* 5
- mod(205, 5) = 0

### composite(206)

Clause 5, line 35:

?d = 2, ?n = 206

- number(2)
- number(206)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 206 \>= 2 \* 2
- mod(206, 2) = 0

### composite(207)

Clause 5, line 35:

?d = 3, ?n = 207

- number(3)
- number(207)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 207 \>= 3 \* 3
- mod(207, 3) = 0

### composite(208)

Clause 5, line 35:

?d = 2, ?n = 208

- number(2)
- number(208)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 208 \>= 2 \* 2
- mod(208, 2) = 0

### composite(209)

Clause 5, line 35:

?d = 11, ?n = 209

- number(11)
- number(209)
- ?d must be a number or a date
- 11 \<= 15
- ?n must be a number
- 209 \>= 11 \* 11
- mod(209, 11) = 0

### composite(210)

Clause 5, line 35:

?d = 2, ?n = 210

- number(2)
- number(210)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 210 \>= 2 \* 2
- mod(210, 2) = 0

### composite(212)

Clause 5, line 35:

?d = 2, ?n = 212

- number(2)
- number(212)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 212 \>= 2 \* 2
- mod(212, 2) = 0

### composite(213)

Clause 5, line 35:

?d = 3, ?n = 213

- number(3)
- number(213)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 213 \>= 3 \* 3
- mod(213, 3) = 0

### composite(214)

Clause 5, line 35:

?d = 2, ?n = 214

- number(2)
- number(214)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 214 \>= 2 \* 2
- mod(214, 2) = 0

### composite(215)

Clause 5, line 35:

?d = 5, ?n = 215

- number(5)
- number(215)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 215 \>= 5 \* 5
- mod(215, 5) = 0

### composite(216)

Clause 5, line 35:

?d = 2, ?n = 216

- number(2)
- number(216)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 216 \>= 2 \* 2
- mod(216, 2) = 0

### composite(217)

Clause 5, line 35:

?d = 7, ?n = 217

- number(7)
- number(217)
- ?d must be a number or a date
- 7 \<= 15
- ?n must be a number
- 217 \>= 7 \* 7
- mod(217, 7) = 0

### composite(218)

Clause 5, line 35:

?d = 2, ?n = 218

- number(2)
- number(218)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 218 \>= 2 \* 2
- mod(218, 2) = 0

### composite(219)

Clause 5, line 35:

?d = 3, ?n = 219

- number(3)
- number(219)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 219 \>= 3 \* 3
- mod(219, 3) = 0

### composite(220)

Clause 5, line 35:

?d = 2, ?n = 220

- number(2)
- number(220)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 220 \>= 2 \* 2
- mod(220, 2) = 0

### composite(221)

Clause 5, line 35:

?d = 13, ?n = 221

- number(13)
- number(221)
- ?d must be a number or a date
- 13 \<= 15
- ?n must be a number
- 221 \>= 13 \* 13
- mod(221, 13) = 0

### composite(222)

Clause 5, line 35:

?d = 2, ?n = 222

- number(2)
- number(222)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 222 \>= 2 \* 2
- mod(222, 2) = 0

### composite(224)

Clause 5, line 35:

?d = 2, ?n = 224

- number(2)
- number(224)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 224 \>= 2 \* 2
- mod(224, 2) = 0

### composite(225)

Clause 5, line 35:

?d = 3, ?n = 225

- number(3)
- number(225)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 225 \>= 3 \* 3
- mod(225, 3) = 0

### composite(226)

Clause 5, line 35:

?d = 2, ?n = 226

- number(2)
- number(226)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 226 \>= 2 \* 2
- mod(226, 2) = 0

### composite(228)

Clause 5, line 35:

?d = 2, ?n = 228

- number(2)
- number(228)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 228 \>= 2 \* 2
- mod(228, 2) = 0

### composite(230)

Clause 5, line 35:

?d = 2, ?n = 230

- number(2)
- number(230)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 230 \>= 2 \* 2
- mod(230, 2) = 0

### composite(231)

Clause 5, line 35:

?d = 3, ?n = 231

- number(3)
- number(231)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 231 \>= 3 \* 3
- mod(231, 3) = 0

### composite(232)

Clause 5, line 35:

?d = 2, ?n = 232

- number(2)
- number(232)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 232 \>= 2 \* 2
- mod(232, 2) = 0

### composite(234)

Clause 5, line 35:

?d = 2, ?n = 234

- number(2)
- number(234)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 234 \>= 2 \* 2
- mod(234, 2) = 0

### composite(235)

Clause 5, line 35:

?d = 5, ?n = 235

- number(5)
- number(235)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 235 \>= 5 \* 5
- mod(235, 5) = 0

### composite(236)

Clause 5, line 35:

?d = 2, ?n = 236

- number(2)
- number(236)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 236 \>= 2 \* 2
- mod(236, 2) = 0

### composite(237)

Clause 5, line 35:

?d = 3, ?n = 237

- number(3)
- number(237)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 237 \>= 3 \* 3
- mod(237, 3) = 0

### composite(238)

Clause 5, line 35:

?d = 2, ?n = 238

- number(2)
- number(238)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 238 \>= 2 \* 2
- mod(238, 2) = 0

### composite(240)

Clause 5, line 35:

?d = 2, ?n = 240

- number(2)
- number(240)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 240 \>= 2 \* 2
- mod(240, 2) = 0

### composite(242)

Clause 5, line 35:

?d = 2, ?n = 242

- number(2)
- number(242)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 242 \>= 2 \* 2
- mod(242, 2) = 0

### composite(243)

Clause 5, line 35:

?d = 3, ?n = 243

- number(3)
- number(243)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 243 \>= 3 \* 3
- mod(243, 3) = 0

### composite(244)

Clause 5, line 35:

?d = 2, ?n = 244

- number(2)
- number(244)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 244 \>= 2 \* 2
- mod(244, 2) = 0

### composite(245)

Clause 5, line 35:

?d = 5, ?n = 245

- number(5)
- number(245)
- ?d must be a number or a date
- 5 \<= 15
- ?n must be a number
- 245 \>= 5 \* 5
- mod(245, 5) = 0

### composite(246)

Clause 5, line 35:

?d = 2, ?n = 246

- number(2)
- number(246)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 246 \>= 2 \* 2
- mod(246, 2) = 0

### composite(247)

Clause 5, line 35:

?d = 13, ?n = 247

- number(13)
- number(247)
- ?d must be a number or a date
- 13 \<= 15
- ?n must be a number
- 247 \>= 13 \* 13
- mod(247, 13) = 0

### composite(248)

Clause 5, line 35:

?d = 2, ?n = 248

- number(2)
- number(248)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 248 \>= 2 \* 2
- mod(248, 2) = 0

### composite(249)

Clause 5, line 35:

?d = 3, ?n = 249

- number(3)
- number(249)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 249 \>= 3 \* 3
- mod(249, 3) = 0

### composite(250)

Clause 5, line 35:

?d = 2, ?n = 250

- number(2)
- number(250)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 250 \>= 2 \* 2
- mod(250, 2) = 0

### composite(252)

Clause 5, line 35:

?d = 2, ?n = 252

- number(2)
- number(252)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 252 \>= 2 \* 2
- mod(252, 2) = 0

### composite(253)

Clause 5, line 35:

?d = 11, ?n = 253

- number(11)
- number(253)
- ?d must be a number or a date
- 11 \<= 15
- ?n must be a number
- 253 \>= 11 \* 11
- mod(253, 11) = 0

### composite(254)

Clause 5, line 35:

?d = 2, ?n = 254

- number(2)
- number(254)
- ?d must be a number or a date
- 2 \<= 15
- ?n must be a number
- 254 \>= 2 \* 2
- mod(254, 2) = 0

### composite(255)

Clause 5, line 35:

?d = 3, ?n = 255

- number(3)
- number(255)
- ?d must be a number or a date
- 3 \<= 15
- ?n must be a number
- 255 \>= 3 \* 3
- mod(255, 3) = 0

### check 1 holds(8, 3, 5)

Clause 15, line 98:

?number = 8, ?p = 3, ?rest = 5, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(8, 3, 5)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 5 = 8
- every ?A for divides(?A, 5): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(16, 3, 13)

Clause 15, line 98:

?number = 16, ?p = 3, ?rest = 13, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(16, 3, 13)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 13 = 16
- every ?A for divides(?A, 13): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(32, 3, 29)

Clause 15, line 98:

?number = 32, ?p = 3, ?rest = 29, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(32, 3, 29)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 29 = 32
- every ?A for divides(?A, 29): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(64, 3, 61)

Clause 15, line 98:

?number = 64, ?p = 3, ?rest = 61, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(64, 3, 61)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 61 = 64
- every ?A for divides(?A, 61): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(128, 19, 109)

Clause 15, line 98:

?number = 128, ?p = 19, ?rest = 109, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(128, 19, 109)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 19 + 109 = 128
- every ?A for divides(?A, 109): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(256, 5, 251)

Clause 15, line 98:

?number = 256, ?p = 5, ?rest = 251, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(256, 5, 251)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 5 + 251 = 256
- every ?A for divides(?A, 251): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(512, 3, 509)

Clause 15, line 98:

?number = 512, ?p = 3, ?rest = 509, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(512, 3, 509)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 509 = 512
- every ?A for divides(?A, 509): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(1024, 3, 1021)

Clause 15, line 98:

?number = 1024, ?p = 3, ?rest = 1021, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(1024, 3, 1021)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 1021 = 1024
- every ?A for divides(?A, 1021): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(2048, 19, 2029)

Clause 15, line 98:

?number = 2048, ?p = 19, ?rest = 2029, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(2048, 19, 2029)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 19 + 2029 = 2048
- every ?A for divides(?A, 2029): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(4096, 3, 4093)

Clause 15, line 98:

?number = 4096, ?p = 3, ?rest = 4093, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(4096, 3, 4093)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 4093 = 4096
- every ?A for divides(?A, 4093): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(8192, 13, 8179)

Clause 15, line 98:

?number = 8192, ?p = 13, ?rest = 8179, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(8192, 13, 8179)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 13 + 8179 = 8192
- every ?A for divides(?A, 8179): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(16384, 3, 16381)

Clause 15, line 98:

?number = 16384, ?p = 3, ?rest = 16381, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(16384, 3, 16381)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 3 + 16381 = 16384
- every ?A for divides(?A, 16381): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(32768, 19, 32749)

Clause 15, line 98:

?number = 32768, ?p = 19, ?rest = 32749, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(32768, 19, 32749)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 19 + 32749 = 32768
- every ?A for divides(?A, 32749): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(65536, 17, 65519)

Clause 15, line 98:

?number = 65536, ?p = 17, ?rest = 65519, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(65536, 17, 65519)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 17 + 65519 = 65536
- every ?A for divides(?A, 65519): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds(4, 2, 2)

Clause 15, line 98:

?number = 4, ?p = 2, ?rest = 2, ?d = ?A, `List0` = "\[\]", `Total0` = 0

- goldbach(4, 2, 2)
- ?p must be a number
- ?rest must be a number
- ?number must be a number
- 2 + 2 = 4
- every ?A for divides(?A, 2): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(3, 8)

Clause 19, line 105:

?n = 3, ?number = 8, ?p = 3, ?rest = 5

- power(3, 8)
- goldbach(8, 3, 5)

### check 2 holds(4, 16)

Clause 19, line 105:

?n = 4, ?number = 16, ?p = 3, ?rest = 13

- power(4, 16)
- goldbach(16, 3, 13)

### check 2 holds(5, 32)

Clause 19, line 105:

?n = 5, ?number = 32, ?p = 3, ?rest = 29

- power(5, 32)
- goldbach(32, 3, 29)

### check 2 holds(6, 64)

Clause 19, line 105:

?n = 6, ?number = 64, ?p = 3, ?rest = 61

- power(6, 64)
- goldbach(64, 3, 61)

### check 2 holds(7, 128)

Clause 19, line 105:

?n = 7, ?number = 128, ?p = 19, ?rest = 109

- power(7, 128)
- goldbach(128, 19, 109)

### check 2 holds(8, 256)

Clause 19, line 105:

?n = 8, ?number = 256, ?p = 5, ?rest = 251

- power(8, 256)
- goldbach(256, 5, 251)

### check 2 holds(9, 512)

Clause 19, line 105:

?n = 9, ?number = 512, ?p = 3, ?rest = 509

- power(9, 512)
- goldbach(512, 3, 509)

### check 2 holds(10, 1024)

Clause 19, line 105:

?n = 10, ?number = 1024, ?p = 3, ?rest = 1021

- power(10, 1024)
- goldbach(1024, 3, 1021)

### check 2 holds(11, 2048)

Clause 19, line 105:

?n = 11, ?number = 2048, ?p = 19, ?rest = 2029

- power(11, 2048)
- goldbach(2048, 19, 2029)

### check 2 holds(12, 4096)

Clause 19, line 105:

?n = 12, ?number = 4096, ?p = 3, ?rest = 4093

- power(12, 4096)
- goldbach(4096, 3, 4093)

### check 2 holds(13, 8192)

Clause 19, line 105:

?n = 13, ?number = 8192, ?p = 13, ?rest = 8179

- power(13, 8192)
- goldbach(8192, 13, 8179)

### check 2 holds(14, 16384)

Clause 19, line 105:

?n = 14, ?number = 16384, ?p = 3, ?rest = 16381

- power(14, 16384)
- goldbach(16384, 3, 16381)

### check 2 holds(15, 32768)

Clause 19, line 105:

?n = 15, ?number = 32768, ?p = 19, ?rest = 32749

- power(15, 32768)
- goldbach(32768, 19, 32749)

### check 2 holds(16, 65536)

Clause 19, line 105:

?n = 16, ?number = 65536, ?p = 17, ?rest = 65519

- power(16, 65536)
- goldbach(65536, 17, 65519)

### check 2 holds(2, 4)

Clause 19, line 105:

?n = 2, ?number = 4, ?p = 2, ?rest = 2

- power(2, 4)
- goldbach(4, 2, 2)

## Derived facts

### question 1(?B, ?C, ?D)

- question 1(8, 3, 5)
- question 1(16, 3, 13)
- question 1(32, 3, 29)
- question 1(64, 3, 61)
- question 1(128, 19, 109)
- question 1(256, 5, 251)
- question 1(512, 3, 509)
- question 1(1024, 3, 1021)
- question 1(2048, 19, 2029)
- question 1(4096, 3, 4093)
- question 1(8192, 13, 8179)
- question 1(16384, 3, 16381)
- question 1(32768, 19, 32749)
- question 1(65536, 17, 65519)
- question 1(4, 2, 2)

### goldbach(?B, ?C, ?D)

- goldbach(8, 3, 5)
- goldbach(16, 3, 13)
- goldbach(32, 3, 29)
- goldbach(64, 3, 61)
- goldbach(128, 19, 109)
- goldbach(256, 5, 251)
- goldbach(512, 3, 509)
- goldbach(1024, 3, 1021)
- goldbach(2048, 19, 2029)
- goldbach(4096, 3, 4093)
- goldbach(8192, 13, 8179)
- goldbach(16384, 3, 16381)
- goldbach(32768, 19, 32749)
- goldbach(65536, 17, 65519)
- goldbach(4, 2, 2)

### split(?B, ?C, ?D)

- split(8, 3, 5)
- split(16, 3, 13)
- split(16, 5, 11)
- split(32, 3, 29)
- split(32, 13, 19)
- split(64, 3, 61)
- split(64, 5, 59)
- split(64, 11, 53)
- split(64, 17, 47)
- split(128, 19, 109)
- split(256, 5, 251)
- split(256, 17, 239)
- split(512, 3, 509)
- split(512, 13, 499)
- split(1024, 3, 1021)
- split(1024, 5, 1019)
- split(1024, 11, 1013)
- split(2048, 19, 2029)
- split(4096, 3, 4093)
- split(4096, 5, 4091)
- split(4096, 17, 4079)
- split(8192, 13, 8179)
- split(16384, 3, 16381)
- split(32768, 19, 32749)
- split(65536, 17, 65519)
- split(4, 2, 2)

### beaten(?B, ?C)

- beaten(16, 5)
- beaten(32, 13)
- beaten(64, 5)
- beaten(64, 11)
- beaten(64, 17)
- beaten(256, 17)
- beaten(512, 13)
- beaten(1024, 5)
- beaten(1024, 11)
- beaten(4096, 5)
- beaten(4096, 17)

### tried(?B, ?C, ?D)

- tried(8, 2, 6)
- tried(8, 3, 5)
- tried(16, 2, 14)
- tried(16, 3, 13)
- tried(16, 5, 11)
- tried(16, 7, 9)
- tried(32, 2, 30)
- tried(32, 3, 29)
- tried(32, 5, 27)
- tried(32, 7, 25)
- tried(32, 11, 21)
- tried(32, 13, 19)
- tried(64, 2, 62)
- tried(64, 3, 61)
- tried(64, 5, 59)
- tried(64, 7, 57)
- tried(64, 11, 53)
- tried(64, 13, 51)
- tried(64, 17, 47)
- tried(64, 19, 45)
- tried(128, 2, 126)
- tried(128, 3, 125)
- tried(128, 5, 123)
- tried(128, 7, 121)
- tried(128, 11, 117)
- tried(128, 13, 115)
- tried(128, 17, 111)
- tried(128, 19, 109)
- tried(256, 2, 254)
- tried(256, 3, 253)
- tried(256, 5, 251)
- tried(256, 7, 249)
- tried(256, 11, 245)
- tried(256, 13, 243)
- tried(256, 17, 239)
- tried(256, 19, 237)
- tried(512, 2, 510)
- tried(512, 3, 509)
- tried(512, 5, 507)
- tried(512, 7, 505)
- tried(512, 11, 501)
- tried(512, 13, 499)
- tried(512, 17, 495)
- tried(512, 19, 493)
- tried(1024, 2, 1022)
- tried(1024, 3, 1021)
- tried(1024, 5, 1019)
- tried(1024, 7, 1017)
- tried(1024, 11, 1013)
- tried(1024, 13, 1011)
- tried(1024, 17, 1007)
- tried(1024, 19, 1005)
- tried(2048, 2, 2046)
- tried(2048, 3, 2045)
- tried(2048, 5, 2043)
- tried(2048, 7, 2041)
- tried(2048, 11, 2037)
- tried(2048, 13, 2035)
- tried(2048, 17, 2031)
- tried(2048, 19, 2029)
- tried(4096, 2, 4094)
- tried(4096, 3, 4093)
- tried(4096, 5, 4091)
- tried(4096, 7, 4089)
- tried(4096, 11, 4085)
- tried(4096, 13, 4083)
- tried(4096, 17, 4079)
- tried(4096, 19, 4077)
- tried(8192, 2, 8190)
- tried(8192, 3, 8189)
- tried(8192, 5, 8187)
- tried(8192, 7, 8185)
- tried(8192, 11, 8181)
- tried(8192, 13, 8179)
- tried(8192, 17, 8175)
- tried(8192, 19, 8173)
- tried(16384, 2, 16382)
- tried(16384, 3, 16381)
- tried(16384, 5, 16379)
- tried(16384, 7, 16377)
- tried(16384, 11, 16373)
- tried(16384, 13, 16371)
- tried(16384, 17, 16367)
- tried(16384, 19, 16365)
- tried(32768, 2, 32766)
- tried(32768, 3, 32765)
- tried(32768, 5, 32763)
- tried(32768, 7, 32761)
- tried(32768, 11, 32757)
- tried(32768, 13, 32755)
- tried(32768, 17, 32751)
- tried(32768, 19, 32749)
- tried(65536, 2, 65534)
- tried(65536, 3, 65533)
- tried(65536, 5, 65531)
- tried(65536, 7, 65529)
- tried(65536, 11, 65525)
- tried(65536, 13, 65523)
- tried(65536, 17, 65519)
- tried(65536, 19, 65517)
- tried(4, 2, 2)

### divisible(?B)

- divisible(6)
- divisible(14)
- divisible(9)
- divisible(30)
- divisible(27)
- divisible(25)
- divisible(21)
- divisible(62)
- divisible(57)
- divisible(51)
- divisible(45)
- divisible(126)
- divisible(125)
- divisible(123)
- divisible(121)
- divisible(117)
- divisible(115)
- divisible(111)
- divisible(254)
- divisible(253)
- divisible(249)
- divisible(245)
- divisible(243)
- divisible(237)
- divisible(510)
- divisible(507)
- divisible(505)
- divisible(501)
- divisible(495)
- divisible(493)
- divisible(1022)
- divisible(1017)
- divisible(1011)
- divisible(1007)
- divisible(1005)
- divisible(2046)
- divisible(2045)
- divisible(2043)
- divisible(2041)
- divisible(2037)
- divisible(2035)
- divisible(2031)
- divisible(4094)
- divisible(4089)
- divisible(4085)
- divisible(4083)
- divisible(4077)
- divisible(8190)
- divisible(8189)
- divisible(8187)
- divisible(8185)
- divisible(8181)
- divisible(8175)
- divisible(8173)
- divisible(16382)
- divisible(16379)
- divisible(16377)
- divisible(16373)
- divisible(16371)
- divisible(16367)
- divisible(16365)
- divisible(32766)
- divisible(32765)
- divisible(32763)
- divisible(32761)
- divisible(32757)
- divisible(32755)
- divisible(32751)
- divisible(65534)
- divisible(65533)
- divisible(65531)
- divisible(65529)
- divisible(65525)
- divisible(65523)
- divisible(65517)

### power(?B, ?C)

- power(3, 8)
- power(4, 16)
- power(5, 32)
- power(6, 64)
- power(7, 128)
- power(8, 256)
- power(9, 512)
- power(10, 1024)
- power(11, 2048)
- power(12, 4096)
- power(13, 8192)
- power(14, 16384)
- power(15, 32768)
- power(16, 65536)

### prime(?B)

- prime(2)
- prime(3)
- prime(5)
- prime(7)
- prime(11)
- prime(13)
- prime(17)
- prime(19)
- prime(23)
- prime(29)
- prime(31)
- prime(37)
- prime(41)
- prime(43)
- prime(47)
- prime(53)
- prime(59)
- prime(61)
- prime(67)
- prime(71)
- prime(73)
- prime(79)
- prime(83)
- prime(89)
- prime(97)
- prime(101)
- prime(103)
- prime(107)
- prime(109)
- prime(113)
- prime(127)
- prime(131)
- prime(137)
- prime(139)
- prime(149)
- prime(151)
- prime(157)
- prime(163)
- prime(167)
- prime(173)
- prime(179)
- prime(181)
- prime(191)
- prime(193)
- prime(197)
- prime(199)
- prime(211)
- prime(223)
- prime(227)
- prime(229)
- prime(233)
- prime(239)
- prime(241)
- prime(251)

### number(?B)

- number(2)
- number(3)
- number(4)
- number(5)
- number(6)
- number(7)
- number(8)
- number(9)
- number(10)
- number(11)
- number(12)
- number(13)
- number(14)
- number(15)
- number(16)
- number(17)
- number(18)
- number(19)
- number(20)
- number(21)
- number(22)
- number(23)
- number(24)
- number(25)
- number(26)
- number(27)
- number(28)
- number(29)
- number(30)
- number(31)
- number(32)
- number(33)
- number(34)
- number(35)
- number(36)
- number(37)
- number(38)
- number(39)
- number(40)
- number(41)
- number(42)
- number(43)
- number(44)
- number(45)
- number(46)
- number(47)
- number(48)
- number(49)
- number(50)
- number(51)
- number(52)
- number(53)
- number(54)
- number(55)
- number(56)
- number(57)
- number(58)
- number(59)
- number(60)
- number(61)
- number(62)
- number(63)
- number(64)
- number(65)
- number(66)
- number(67)
- number(68)
- number(69)
- number(70)
- number(71)
- number(72)
- number(73)
- number(74)
- number(75)
- number(76)
- number(77)
- number(78)
- number(79)
- number(80)
- number(81)
- number(82)
- number(83)
- number(84)
- number(85)
- number(86)
- number(87)
- number(88)
- number(89)
- number(90)
- number(91)
- number(92)
- number(93)
- number(94)
- number(95)
- number(96)
- number(97)
- number(98)
- number(99)
- number(100)
- number(101)
- number(102)
- number(103)
- number(104)
- number(105)
- number(106)
- number(107)
- number(108)
- number(109)
- number(110)
- number(111)
- number(112)
- number(113)
- number(114)
- number(115)
- number(116)
- number(117)
- number(118)
- number(119)
- number(120)
- number(121)
- number(122)
- number(123)
- number(124)
- number(125)
- number(126)
- number(127)
- number(128)
- number(129)
- number(130)
- number(131)
- number(132)
- number(133)
- number(134)
- number(135)
- number(136)
- number(137)
- number(138)
- number(139)
- number(140)
- number(141)
- number(142)
- number(143)
- number(144)
- number(145)
- number(146)
- number(147)
- number(148)
- number(149)
- number(150)
- number(151)
- number(152)
- number(153)
- number(154)
- number(155)
- number(156)
- number(157)
- number(158)
- number(159)
- number(160)
- number(161)
- number(162)
- number(163)
- number(164)
- number(165)
- number(166)
- number(167)
- number(168)
- number(169)
- number(170)
- number(171)
- number(172)
- number(173)
- number(174)
- number(175)
- number(176)
- number(177)
- number(178)
- number(179)
- number(180)
- number(181)
- number(182)
- number(183)
- number(184)
- number(185)
- number(186)
- number(187)
- number(188)
- number(189)
- number(190)
- number(191)
- number(192)
- number(193)
- number(194)
- number(195)
- number(196)
- number(197)
- number(198)
- number(199)
- number(200)
- number(201)
- number(202)
- number(203)
- number(204)
- number(205)
- number(206)
- number(207)
- number(208)
- number(209)
- number(210)
- number(211)
- number(212)
- number(213)
- number(214)
- number(215)
- number(216)
- number(217)
- number(218)
- number(219)
- number(220)
- number(221)
- number(222)
- number(223)
- number(224)
- number(225)
- number(226)
- number(227)
- number(228)
- number(229)
- number(230)
- number(231)
- number(232)
- number(233)
- number(234)
- number(235)
- number(236)
- number(237)
- number(238)
- number(239)
- number(240)
- number(241)
- number(242)
- number(243)
- number(244)
- number(245)
- number(246)
- number(247)
- number(248)
- number(249)
- number(250)
- number(251)
- number(252)
- number(253)
- number(254)
- number(255)

### composite(?B)

- composite(4)
- composite(6)
- composite(8)
- composite(9)
- composite(10)
- composite(12)
- composite(14)
- composite(15)
- composite(16)
- composite(18)
- composite(20)
- composite(21)
- composite(22)
- composite(24)
- composite(25)
- composite(26)
- composite(27)
- composite(28)
- composite(30)
- composite(32)
- composite(33)
- composite(34)
- composite(35)
- composite(36)
- composite(38)
- composite(39)
- composite(40)
- composite(42)
- composite(44)
- composite(45)
- composite(46)
- composite(48)
- composite(49)
- composite(50)
- composite(51)
- composite(52)
- composite(54)
- composite(55)
- composite(56)
- composite(57)
- composite(58)
- composite(60)
- composite(62)
- composite(63)
- composite(64)
- composite(65)
- composite(66)
- composite(68)
- composite(69)
- composite(70)
- composite(72)
- composite(74)
- composite(75)
- composite(76)
- composite(77)
- composite(78)
- composite(80)
- composite(81)
- composite(82)
- composite(84)
- composite(85)
- composite(86)
- composite(87)
- composite(88)
- composite(90)
- composite(91)
- composite(92)
- composite(93)
- composite(94)
- composite(95)
- composite(96)
- composite(98)
- composite(99)
- composite(100)
- composite(102)
- composite(104)
- composite(105)
- composite(106)
- composite(108)
- composite(110)
- composite(111)
- composite(112)
- composite(114)
- composite(115)
- composite(116)
- composite(117)
- composite(118)
- composite(119)
- composite(120)
- composite(121)
- composite(122)
- composite(123)
- composite(124)
- composite(125)
- composite(126)
- composite(128)
- composite(129)
- composite(130)
- composite(132)
- composite(133)
- composite(134)
- composite(135)
- composite(136)
- composite(138)
- composite(140)
- composite(141)
- composite(142)
- composite(143)
- composite(144)
- composite(145)
- composite(146)
- composite(147)
- composite(148)
- composite(150)
- composite(152)
- composite(153)
- composite(154)
- composite(155)
- composite(156)
- composite(158)
- composite(159)
- composite(160)
- composite(161)
- composite(162)
- composite(164)
- composite(165)
- composite(166)
- composite(168)
- composite(169)
- composite(170)
- composite(171)
- composite(172)
- composite(174)
- composite(175)
- composite(176)
- composite(177)
- composite(178)
- composite(180)
- composite(182)
- composite(183)
- composite(184)
- composite(185)
- composite(186)
- composite(187)
- composite(188)
- composite(189)
- composite(190)
- composite(192)
- composite(194)
- composite(195)
- composite(196)
- composite(198)
- composite(200)
- composite(201)
- composite(202)
- composite(203)
- composite(204)
- composite(205)
- composite(206)
- composite(207)
- composite(208)
- composite(209)
- composite(210)
- composite(212)
- composite(213)
- composite(214)
- composite(215)
- composite(216)
- composite(217)
- composite(218)
- composite(219)
- composite(220)
- composite(221)
- composite(222)
- composite(224)
- composite(225)
- composite(226)
- composite(228)
- composite(230)
- composite(231)
- composite(232)
- composite(234)
- composite(235)
- composite(236)
- composite(237)
- composite(238)
- composite(240)
- composite(242)
- composite(243)
- composite(244)
- composite(245)
- composite(246)
- composite(247)
- composite(248)
- composite(249)
- composite(250)
- composite(252)
- composite(253)
- composite(254)
- composite(255)

### check 1 holds(?B, ?C, ?D)

- check 1 holds(8, 3, 5)
- check 1 holds(16, 3, 13)
- check 1 holds(32, 3, 29)
- check 1 holds(64, 3, 61)
- check 1 holds(128, 19, 109)
- check 1 holds(256, 5, 251)
- check 1 holds(512, 3, 509)
- check 1 holds(1024, 3, 1021)
- check 1 holds(2048, 19, 2029)
- check 1 holds(4096, 3, 4093)
- check 1 holds(8192, 13, 8179)
- check 1 holds(16384, 3, 16381)
- check 1 holds(32768, 19, 32749)
- check 1 holds(65536, 17, 65519)
- check 1 holds(4, 2, 2)

### divides(?B, ?C)

No answers.

### check 1 fails(?B, ?C, ?D)

No answers.

### check 2 holds(?B, ?C)

- check 2 holds(3, 8)
- check 2 holds(4, 16)
- check 2 holds(5, 32)
- check 2 holds(6, 64)
- check 2 holds(7, 128)
- check 2 holds(8, 256)
- check 2 holds(9, 512)
- check 2 holds(10, 1024)
- check 2 holds(11, 2048)
- check 2 holds(12, 4096)
- check 2 holds(13, 8192)
- check 2 holds(14, 16384)
- check 2 holds(15, 32768)
- check 2 holds(16, 65536)
- check 2 holds(2, 4)

### check 2 fails(?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(8, 3, 5)
- question 1(16, 3, 13)
- question 1(32, 3, 29)
- question 1(64, 3, 61)
- question 1(128, 19, 109)
- question 1(256, 5, 251)
- question 1(512, 3, 509)
- question 1(1024, 3, 1021)
- question 1(2048, 19, 2029)
- question 1(4096, 3, 4093)
- question 1(8192, 13, 8179)
- question 1(16384, 3, 16381)
- question 1(32768, 19, 32749)
- question 1(65536, 17, 65519)
- question 1(4, 2, 2)

### goldbach(?D, ?E, ?F)

- goldbach(8, 3, 5)
- goldbach(16, 3, 13)
- goldbach(32, 3, 29)
- goldbach(64, 3, 61)
- goldbach(128, 19, 109)
- goldbach(256, 5, 251)
- goldbach(512, 3, 509)
- goldbach(1024, 3, 1021)
- goldbach(2048, 19, 2029)
- goldbach(4096, 3, 4093)
- goldbach(8192, 13, 8179)
- goldbach(16384, 3, 16381)
- goldbach(32768, 19, 32749)
- goldbach(65536, 17, 65519)
- goldbach(4, 2, 2)

### split(?G, ?H, ?I)

- split(8, 3, 5)
- split(16, 3, 13)
- split(16, 5, 11)
- split(32, 3, 29)
- split(32, 13, 19)
- split(64, 3, 61)
- split(64, 5, 59)
- split(64, 11, 53)
- split(64, 17, 47)
- split(128, 19, 109)
- split(256, 5, 251)
- split(256, 17, 239)
- split(512, 3, 509)
- split(512, 13, 499)
- split(1024, 3, 1021)
- split(1024, 5, 1019)
- split(1024, 11, 1013)
- split(2048, 19, 2029)
- split(4096, 3, 4093)
- split(4096, 5, 4091)
- split(4096, 17, 4079)
- split(8192, 13, 8179)
- split(16384, 3, 16381)
- split(32768, 19, 32749)
- split(65536, 17, 65519)
- split(4, 2, 2)

### beaten(8, 3)

No.

### beaten(16, 3)

No.

### beaten(16, 5)

Yes.

### beaten(32, 3)

No.

### beaten(32, 13)

Yes.

### beaten(64, 3)

No.

### beaten(64, 5)

Yes.

### beaten(64, 11)

Yes.

### beaten(64, 17)

Yes.

### beaten(128, 19)

No.

### beaten(256, 5)

No.

### beaten(256, 17)

Yes.

### beaten(512, 3)

No.

### beaten(512, 13)

Yes.

### beaten(1024, 3)

No.

### beaten(1024, 5)

Yes.

### beaten(1024, 11)

Yes.

### beaten(2048, 19)

No.

### beaten(4096, 3)

No.

### beaten(4096, 5)

Yes.

### beaten(4096, 17)

Yes.

### beaten(8192, 13)

No.

### beaten(16384, 3)

No.

### beaten(32768, 19)

No.

### beaten(65536, 17)

No.

### beaten(4, 2)

No.

### tried(?J, ?K, ?L)

- tried(8, 2, 6)
- tried(8, 3, 5)
- tried(16, 2, 14)
- tried(16, 3, 13)
- tried(16, 5, 11)
- tried(16, 7, 9)
- tried(32, 2, 30)
- tried(32, 3, 29)
- tried(32, 5, 27)
- tried(32, 7, 25)
- tried(32, 11, 21)
- tried(32, 13, 19)
- tried(64, 2, 62)
- tried(64, 3, 61)
- tried(64, 5, 59)
- tried(64, 7, 57)
- tried(64, 11, 53)
- tried(64, 13, 51)
- tried(64, 17, 47)
- tried(64, 19, 45)
- tried(128, 2, 126)
- tried(128, 3, 125)
- tried(128, 5, 123)
- tried(128, 7, 121)
- tried(128, 11, 117)
- tried(128, 13, 115)
- tried(128, 17, 111)
- tried(128, 19, 109)
- tried(256, 2, 254)
- tried(256, 3, 253)
- tried(256, 5, 251)
- tried(256, 7, 249)
- tried(256, 11, 245)
- tried(256, 13, 243)
- tried(256, 17, 239)
- tried(256, 19, 237)
- tried(512, 2, 510)
- tried(512, 3, 509)
- tried(512, 5, 507)
- tried(512, 7, 505)
- tried(512, 11, 501)
- tried(512, 13, 499)
- tried(512, 17, 495)
- tried(512, 19, 493)
- tried(1024, 2, 1022)
- tried(1024, 3, 1021)
- tried(1024, 5, 1019)
- tried(1024, 7, 1017)
- tried(1024, 11, 1013)
- tried(1024, 13, 1011)
- tried(1024, 17, 1007)
- tried(1024, 19, 1005)
- tried(2048, 2, 2046)
- tried(2048, 3, 2045)
- tried(2048, 5, 2043)
- tried(2048, 7, 2041)
- tried(2048, 11, 2037)
- tried(2048, 13, 2035)
- tried(2048, 17, 2031)
- tried(2048, 19, 2029)
- tried(4096, 2, 4094)
- tried(4096, 3, 4093)
- tried(4096, 5, 4091)
- tried(4096, 7, 4089)
- tried(4096, 11, 4085)
- tried(4096, 13, 4083)
- tried(4096, 17, 4079)
- tried(4096, 19, 4077)
- tried(8192, 2, 8190)
- tried(8192, 3, 8189)
- tried(8192, 5, 8187)
- tried(8192, 7, 8185)
- tried(8192, 11, 8181)
- tried(8192, 13, 8179)
- tried(8192, 17, 8175)
- tried(8192, 19, 8173)
- tried(16384, 2, 16382)
- tried(16384, 3, 16381)
- tried(16384, 5, 16379)
- tried(16384, 7, 16377)
- tried(16384, 11, 16373)
- tried(16384, 13, 16371)
- tried(16384, 17, 16367)
- tried(16384, 19, 16365)
- tried(32768, 2, 32766)
- tried(32768, 3, 32765)
- tried(32768, 5, 32763)
- tried(32768, 7, 32761)
- tried(32768, 11, 32757)
- tried(32768, 13, 32755)
- tried(32768, 17, 32751)
- tried(32768, 19, 32749)
- tried(65536, 2, 65534)
- tried(65536, 3, 65533)
- tried(65536, 5, 65531)
- tried(65536, 7, 65529)
- tried(65536, 11, 65525)
- tried(65536, 13, 65523)
- tried(65536, 17, 65519)
- tried(65536, 19, 65517)
- tried(4, 2, 2)

### divisible(6)

Yes.

### divisible(5)

No.

### divisible(14)

Yes.

### divisible(13)

No.

### divisible(11)

No.

### divisible(9)

Yes.

### divisible(30)

Yes.

### divisible(29)

No.

### divisible(27)

Yes.

### divisible(25)

Yes.

### divisible(21)

Yes.

### divisible(19)

No.

### divisible(62)

Yes.

### divisible(61)

No.

### divisible(59)

No.

### divisible(57)

Yes.

### divisible(53)

No.

### divisible(51)

Yes.

### divisible(47)

No.

### divisible(45)

Yes.

### divisible(126)

Yes.

### divisible(125)

Yes.

### divisible(123)

Yes.

### divisible(121)

Yes.

### divisible(117)

Yes.

### divisible(115)

Yes.

### divisible(111)

Yes.

### divisible(109)

No.

### divisible(254)

Yes.

### divisible(253)

Yes.

### divisible(251)

No.

### divisible(249)

Yes.

### divisible(245)

Yes.

### divisible(243)

Yes.

### divisible(239)

No.

### divisible(237)

Yes.

### divisible(510)

Yes.

### divisible(509)

No.

### divisible(507)

Yes.

### divisible(505)

Yes.

### divisible(501)

Yes.

### divisible(499)

No.

### divisible(495)

Yes.

### divisible(493)

Yes.

### divisible(1022)

Yes.

### divisible(1021)

No.

### divisible(1019)

No.

### divisible(1017)

Yes.

### divisible(1013)

No.

### divisible(1011)

Yes.

### divisible(1007)

Yes.

### divisible(1005)

Yes.

### divisible(2046)

Yes.

### divisible(2045)

Yes.

### divisible(2043)

Yes.

### divisible(2041)

Yes.

### divisible(2037)

Yes.

### divisible(2035)

Yes.

### divisible(2031)

Yes.

### divisible(2029)

No.

### divisible(4094)

Yes.

### divisible(4093)

No.

### divisible(4091)

No.

### divisible(4089)

Yes.

### divisible(4085)

Yes.

### divisible(4083)

Yes.

### divisible(4079)

No.

### divisible(4077)

Yes.

### divisible(8190)

Yes.

### divisible(8189)

Yes.

### divisible(8187)

Yes.

### divisible(8185)

Yes.

### divisible(8181)

Yes.

### divisible(8179)

No.

### divisible(8175)

Yes.

### divisible(8173)

Yes.

### divisible(16382)

Yes.

### divisible(16381)

No.

### divisible(16379)

Yes.

### divisible(16377)

Yes.

### divisible(16373)

Yes.

### divisible(16371)

Yes.

### divisible(16367)

Yes.

### divisible(16365)

Yes.

### divisible(32766)

Yes.

### divisible(32765)

Yes.

### divisible(32763)

Yes.

### divisible(32761)

Yes.

### divisible(32757)

Yes.

### divisible(32755)

Yes.

### divisible(32751)

Yes.

### divisible(32749)

No.

### divisible(65534)

Yes.

### divisible(65533)

Yes.

### divisible(65531)

Yes.

### divisible(65529)

Yes.

### divisible(65525)

Yes.

### divisible(65523)

Yes.

### divisible(65519)

No.

### divisible(65517)

Yes.

### divisible(2)

No.

### power(?M, ?N)

- power(3, 8)
- power(4, 16)
- power(5, 32)
- power(6, 64)
- power(7, 128)
- power(8, 256)
- power(9, 512)
- power(10, 1024)
- power(11, 2048)
- power(12, 4096)
- power(13, 8192)
- power(14, 16384)
- power(15, 32768)
- power(16, 65536)
- power(2, 4)

### prime(?O)

- prime(2)
- prime(3)
- prime(5)
- prime(7)
- prime(11)
- prime(13)
- prime(17)
- prime(19)
- prime(23)
- prime(29)
- prime(31)
- prime(37)
- prime(41)
- prime(43)
- prime(47)
- prime(53)
- prime(59)
- prime(61)
- prime(67)
- prime(71)
- prime(73)
- prime(79)
- prime(83)
- prime(89)
- prime(97)
- prime(101)
- prime(103)
- prime(107)
- prime(109)
- prime(113)
- prime(127)
- prime(131)
- prime(137)
- prime(139)
- prime(149)
- prime(151)
- prime(157)
- prime(163)
- prime(167)
- prime(173)
- prime(179)
- prime(181)
- prime(191)
- prime(193)
- prime(197)
- prime(199)
- prime(211)
- prime(223)
- prime(227)
- prime(229)
- prime(233)
- prime(239)
- prime(241)
- prime(251)

### number(?P)

- number(2)
- number(3)
- number(4)
- number(5)
- number(6)
- number(7)
- number(8)
- number(9)
- number(10)
- number(11)
- number(12)
- number(13)
- number(14)
- number(15)
- number(16)
- number(17)
- number(18)
- number(19)
- number(20)
- number(21)
- number(22)
- number(23)
- number(24)
- number(25)
- number(26)
- number(27)
- number(28)
- number(29)
- number(30)
- number(31)
- number(32)
- number(33)
- number(34)
- number(35)
- number(36)
- number(37)
- number(38)
- number(39)
- number(40)
- number(41)
- number(42)
- number(43)
- number(44)
- number(45)
- number(46)
- number(47)
- number(48)
- number(49)
- number(50)
- number(51)
- number(52)
- number(53)
- number(54)
- number(55)
- number(56)
- number(57)
- number(58)
- number(59)
- number(60)
- number(61)
- number(62)
- number(63)
- number(64)
- number(65)
- number(66)
- number(67)
- number(68)
- number(69)
- number(70)
- number(71)
- number(72)
- number(73)
- number(74)
- number(75)
- number(76)
- number(77)
- number(78)
- number(79)
- number(80)
- number(81)
- number(82)
- number(83)
- number(84)
- number(85)
- number(86)
- number(87)
- number(88)
- number(89)
- number(90)
- number(91)
- number(92)
- number(93)
- number(94)
- number(95)
- number(96)
- number(97)
- number(98)
- number(99)
- number(100)
- number(101)
- number(102)
- number(103)
- number(104)
- number(105)
- number(106)
- number(107)
- number(108)
- number(109)
- number(110)
- number(111)
- number(112)
- number(113)
- number(114)
- number(115)
- number(116)
- number(117)
- number(118)
- number(119)
- number(120)
- number(121)
- number(122)
- number(123)
- number(124)
- number(125)
- number(126)
- number(127)
- number(128)
- number(129)
- number(130)
- number(131)
- number(132)
- number(133)
- number(134)
- number(135)
- number(136)
- number(137)
- number(138)
- number(139)
- number(140)
- number(141)
- number(142)
- number(143)
- number(144)
- number(145)
- number(146)
- number(147)
- number(148)
- number(149)
- number(150)
- number(151)
- number(152)
- number(153)
- number(154)
- number(155)
- number(156)
- number(157)
- number(158)
- number(159)
- number(160)
- number(161)
- number(162)
- number(163)
- number(164)
- number(165)
- number(166)
- number(167)
- number(168)
- number(169)
- number(170)
- number(171)
- number(172)
- number(173)
- number(174)
- number(175)
- number(176)
- number(177)
- number(178)
- number(179)
- number(180)
- number(181)
- number(182)
- number(183)
- number(184)
- number(185)
- number(186)
- number(187)
- number(188)
- number(189)
- number(190)
- number(191)
- number(192)
- number(193)
- number(194)
- number(195)
- number(196)
- number(197)
- number(198)
- number(199)
- number(200)
- number(201)
- number(202)
- number(203)
- number(204)
- number(205)
- number(206)
- number(207)
- number(208)
- number(209)
- number(210)
- number(211)
- number(212)
- number(213)
- number(214)
- number(215)
- number(216)
- number(217)
- number(218)
- number(219)
- number(220)
- number(221)
- number(222)
- number(223)
- number(224)
- number(225)
- number(226)
- number(227)
- number(228)
- number(229)
- number(230)
- number(231)
- number(232)
- number(233)
- number(234)
- number(235)
- number(236)
- number(237)
- number(238)
- number(239)
- number(240)
- number(241)
- number(242)
- number(243)
- number(244)
- number(245)
- number(246)
- number(247)
- number(248)
- number(249)
- number(250)
- number(251)
- number(252)
- number(253)
- number(254)
- number(255)

### composite(2)

No.

### composite(3)

No.

### composite(4)

Yes.

### composite(5)

No.

### composite(6)

Yes.

### composite(7)

No.

### composite(8)

Yes.

### composite(9)

Yes.

### composite(10)

Yes.

### composite(11)

No.

### composite(12)

Yes.

### composite(13)

No.

### composite(14)

Yes.

### composite(15)

Yes.

### composite(16)

Yes.

### composite(17)

No.

### composite(18)

Yes.

### composite(19)

No.

### composite(20)

Yes.

### composite(21)

Yes.

### composite(22)

Yes.

### composite(23)

No.

### composite(24)

Yes.

### composite(25)

Yes.

### composite(26)

Yes.

### composite(27)

Yes.

### composite(28)

Yes.

### composite(29)

No.

### composite(30)

Yes.

### composite(31)

No.

### composite(32)

Yes.

### composite(33)

Yes.

### composite(34)

Yes.

### composite(35)

Yes.

### composite(36)

Yes.

### composite(37)

No.

### composite(38)

Yes.

### composite(39)

Yes.

### composite(40)

Yes.

### composite(41)

No.

### composite(42)

Yes.

### composite(43)

No.

### composite(44)

Yes.

### composite(45)

Yes.

### composite(46)

Yes.

### composite(47)

No.

### composite(48)

Yes.

### composite(49)

Yes.

### composite(50)

Yes.

### composite(51)

Yes.

### composite(52)

Yes.

### composite(53)

No.

### composite(54)

Yes.

### composite(55)

Yes.

### composite(56)

Yes.

### composite(57)

Yes.

### composite(58)

Yes.

### composite(59)

No.

### composite(60)

Yes.

### composite(61)

No.

### composite(62)

Yes.

### composite(63)

Yes.

### composite(64)

Yes.

### composite(65)

Yes.

### composite(66)

Yes.

### composite(67)

No.

### composite(68)

Yes.

### composite(69)

Yes.

### composite(70)

Yes.

### composite(71)

No.

### composite(72)

Yes.

### composite(73)

No.

### composite(74)

Yes.

### composite(75)

Yes.

### composite(76)

Yes.

### composite(77)

Yes.

### composite(78)

Yes.

### composite(79)

No.

### composite(80)

Yes.

### composite(81)

Yes.

### composite(82)

Yes.

### composite(83)

No.

### composite(84)

Yes.

### composite(85)

Yes.

### composite(86)

Yes.

### composite(87)

Yes.

### composite(88)

Yes.

### composite(89)

No.

### composite(90)

Yes.

### composite(91)

Yes.

### composite(92)

Yes.

### composite(93)

Yes.

### composite(94)

Yes.

### composite(95)

Yes.

### composite(96)

Yes.

### composite(97)

No.

### composite(98)

Yes.

### composite(99)

Yes.

### composite(100)

Yes.

### composite(101)

No.

### composite(102)

Yes.

### composite(103)

No.

### composite(104)

Yes.

### composite(105)

Yes.

### composite(106)

Yes.

### composite(107)

No.

### composite(108)

Yes.

### composite(109)

No.

### composite(110)

Yes.

### composite(111)

Yes.

### composite(112)

Yes.

### composite(113)

No.

### composite(114)

Yes.

### composite(115)

Yes.

### composite(116)

Yes.

### composite(117)

Yes.

### composite(118)

Yes.

### composite(119)

Yes.

### composite(120)

Yes.

### composite(121)

Yes.

### composite(122)

Yes.

### composite(123)

Yes.

### composite(124)

Yes.

### composite(125)

Yes.

### composite(126)

Yes.

### composite(127)

No.

### composite(128)

Yes.

### composite(129)

Yes.

### composite(130)

Yes.

### composite(131)

No.

### composite(132)

Yes.

### composite(133)

Yes.

### composite(134)

Yes.

### composite(135)

Yes.

### composite(136)

Yes.

### composite(137)

No.

### composite(138)

Yes.

### composite(139)

No.

### composite(140)

Yes.

### composite(141)

Yes.

### composite(142)

Yes.

### composite(143)

Yes.

### composite(144)

Yes.

### composite(145)

Yes.

### composite(146)

Yes.

### composite(147)

Yes.

### composite(148)

Yes.

### composite(149)

No.

### composite(150)

Yes.

### composite(151)

No.

### composite(152)

Yes.

### composite(153)

Yes.

### composite(154)

Yes.

### composite(155)

Yes.

### composite(156)

Yes.

### composite(157)

No.

### composite(158)

Yes.

### composite(159)

Yes.

### composite(160)

Yes.

### composite(161)

Yes.

### composite(162)

Yes.

### composite(163)

No.

### composite(164)

Yes.

### composite(165)

Yes.

### composite(166)

Yes.

### composite(167)

No.

### composite(168)

Yes.

### composite(169)

Yes.

### composite(170)

Yes.

### composite(171)

Yes.

### composite(172)

Yes.

### composite(173)

No.

### composite(174)

Yes.

### composite(175)

Yes.

### composite(176)

Yes.

### composite(177)

Yes.

### composite(178)

Yes.

### composite(179)

No.

### composite(180)

Yes.

### composite(181)

No.

### composite(182)

Yes.

### composite(183)

Yes.

### composite(184)

Yes.

### composite(185)

Yes.

### composite(186)

Yes.

### composite(187)

Yes.

### composite(188)

Yes.

### composite(189)

Yes.

### composite(190)

Yes.

### composite(191)

No.

### composite(192)

Yes.

### composite(193)

No.

### composite(194)

Yes.

### composite(195)

Yes.

### composite(196)

Yes.

### composite(197)

No.

### composite(198)

Yes.

### composite(199)

No.

### composite(200)

Yes.

### composite(201)

Yes.

### composite(202)

Yes.

### composite(203)

Yes.

### composite(204)

Yes.

### composite(205)

Yes.

### composite(206)

Yes.

### composite(207)

Yes.

### composite(208)

Yes.

### composite(209)

Yes.

### composite(210)

Yes.

### composite(211)

No.

### composite(212)

Yes.

### composite(213)

Yes.

### composite(214)

Yes.

### composite(215)

Yes.

### composite(216)

Yes.

### composite(217)

Yes.

### composite(218)

Yes.

### composite(219)

Yes.

### composite(220)

Yes.

### composite(221)

Yes.

### composite(222)

Yes.

### composite(223)

No.

### composite(224)

Yes.

### composite(225)

Yes.

### composite(226)

Yes.

### composite(227)

No.

### composite(228)

Yes.

### composite(229)

No.

### composite(230)

Yes.

### composite(231)

Yes.

### composite(232)

Yes.

### composite(233)

No.

### composite(234)

Yes.

### composite(235)

Yes.

### composite(236)

Yes.

### composite(237)

Yes.

### composite(238)

Yes.

### composite(239)

No.

### composite(240)

Yes.

### composite(241)

No.

### composite(242)

Yes.

### composite(243)

Yes.

### composite(244)

Yes.

### composite(245)

Yes.

### composite(246)

Yes.

### composite(247)

Yes.

### composite(248)

Yes.

### composite(249)

Yes.

### composite(250)

Yes.

### composite(251)

No.

### composite(252)

Yes.

### composite(253)

Yes.

### composite(254)

Yes.

### composite(255)

Yes.

### power(2, 4)

Yes.

### split(8, ?Q, ?R)

- split(8, 3, 5)

### split(16, ?Q, ?R)

- split(16, 3, 13)
- split(16, 5, 11)

### split(32, ?Q, ?R)

- split(32, 3, 29)
- split(32, 13, 19)

### split(64, ?Q, ?R)

- split(64, 3, 61)
- split(64, 5, 59)
- split(64, 11, 53)
- split(64, 17, 47)

### split(128, ?Q, ?R)

- split(128, 19, 109)

### split(256, ?Q, ?R)

- split(256, 5, 251)
- split(256, 17, 239)

### split(512, ?Q, ?R)

- split(512, 3, 509)
- split(512, 13, 499)

### split(1024, ?Q, ?R)

- split(1024, 3, 1021)
- split(1024, 5, 1019)
- split(1024, 11, 1013)

### split(2048, ?Q, ?R)

- split(2048, 19, 2029)

### split(4096, ?Q, ?R)

- split(4096, 3, 4093)
- split(4096, 5, 4091)
- split(4096, 17, 4079)

### split(8192, ?Q, ?R)

- split(8192, 13, 8179)

### split(16384, ?Q, ?R)

- split(16384, 3, 16381)

### split(32768, ?Q, ?R)

- split(32768, 19, 32749)

### split(65536, ?Q, ?R)

- split(65536, 17, 65519)

### split(4, ?Q, ?R)

- split(4, 2, 2)

### check 1 holds(?S, ?T, ?U)

- check 1 holds(8, 3, 5)
- check 1 holds(16, 3, 13)
- check 1 holds(32, 3, 29)
- check 1 holds(64, 3, 61)
- check 1 holds(128, 19, 109)
- check 1 holds(256, 5, 251)
- check 1 holds(512, 3, 509)
- check 1 holds(1024, 3, 1021)
- check 1 holds(2048, 19, 2029)
- check 1 holds(4096, 3, 4093)
- check 1 holds(8192, 13, 8179)
- check 1 holds(16384, 3, 16381)
- check 1 holds(32768, 19, 32749)
- check 1 holds(65536, 17, 65519)
- check 1 holds(4, 2, 2)

### divides(?V, 5)

No answers.

### md:count("\[\]", ?W)

- md:count("\[\]", 0)

### divides(?V, 13)

No answers.

### divides(?V, 29)

No answers.

### divides(?V, 61)

No answers.

### divides(?V, 109)

No answers.

### divides(?V, 251)

No answers.

### divides(?V, 509)

No answers.

### divides(?V, 1021)

No answers.

### divides(?V, 2029)

No answers.

### divides(?V, 4093)

No answers.

### divides(?V, 8179)

No answers.

### divides(?V, 16381)

No answers.

### divides(?V, 32749)

No answers.

### divides(?V, 65519)

No answers.

### divides(?V, 2)

No answers.

### check 1 fails(?X, ?Y, ?Z)

No answers.

### check 1 holds(8, 3, 5)

Yes.

### check 1 holds(16, 3, 13)

Yes.

### check 1 holds(32, 3, 29)

Yes.

### check 1 holds(64, 3, 61)

Yes.

### check 1 holds(128, 19, 109)

Yes.

### check 1 holds(256, 5, 251)

Yes.

### check 1 holds(512, 3, 509)

Yes.

### check 1 holds(1024, 3, 1021)

Yes.

### check 1 holds(2048, 19, 2029)

Yes.

### check 1 holds(4096, 3, 4093)

Yes.

### check 1 holds(8192, 13, 8179)

Yes.

### check 1 holds(16384, 3, 16381)

Yes.

### check 1 holds(32768, 19, 32749)

Yes.

### check 1 holds(65536, 17, 65519)

Yes.

### check 1 holds(4, 2, 2)

Yes.

### check 2 holds(?A1, ?B1)

- check 2 holds(3, 8)
- check 2 holds(4, 16)
- check 2 holds(5, 32)
- check 2 holds(6, 64)
- check 2 holds(7, 128)
- check 2 holds(8, 256)
- check 2 holds(9, 512)
- check 2 holds(10, 1024)
- check 2 holds(11, 2048)
- check 2 holds(12, 4096)
- check 2 holds(13, 8192)
- check 2 holds(14, 16384)
- check 2 holds(15, 32768)
- check 2 holds(16, 65536)
- check 2 holds(2, 4)

### goldbach(8, ?C1, ?D1)

- goldbach(8, 3, 5)

### goldbach(16, ?C1, ?D1)

- goldbach(16, 3, 13)

### goldbach(32, ?C1, ?D1)

- goldbach(32, 3, 29)

### goldbach(64, ?C1, ?D1)

- goldbach(64, 3, 61)

### goldbach(128, ?C1, ?D1)

- goldbach(128, 19, 109)

### goldbach(256, ?C1, ?D1)

- goldbach(256, 5, 251)

### goldbach(512, ?C1, ?D1)

- goldbach(512, 3, 509)

### goldbach(1024, ?C1, ?D1)

- goldbach(1024, 3, 1021)

### goldbach(2048, ?C1, ?D1)

- goldbach(2048, 19, 2029)

### goldbach(4096, ?C1, ?D1)

- goldbach(4096, 3, 4093)

### goldbach(8192, ?C1, ?D1)

- goldbach(8192, 13, 8179)

### goldbach(16384, ?C1, ?D1)

- goldbach(16384, 3, 16381)

### goldbach(32768, ?C1, ?D1)

- goldbach(32768, 19, 32749)

### goldbach(65536, ?C1, ?D1)

- goldbach(65536, 17, 65519)

### goldbach(4, ?C1, ?D1)

- goldbach(4, 2, 2)

### check 2 fails(?E1, ?F1)

No answers.

### check 2 holds(3, 8)

Yes.

### check 2 holds(4, 16)

Yes.

### check 2 holds(5, 32)

Yes.

### check 2 holds(6, 64)

Yes.

### check 2 holds(7, 128)

Yes.

### check 2 holds(8, 256)

Yes.

### check 2 holds(9, 512)

Yes.

### check 2 holds(10, 1024)

Yes.

### check 2 holds(11, 2048)

Yes.

### check 2 holds(12, 4096)

Yes.

### check 2 holds(13, 8192)

Yes.

### check 2 holds(14, 16384)

Yes.

### check 2 holds(15, 32768)

Yes.

### check 2 holds(16, 65536)

Yes.

### check 2 holds(2, 4)

Yes.

### goldbach(4, 2, 2)

Yes.

### goldbach(8, 3, 5)

Yes.

### goldbach(128, 19, 109)

Yes.

### goldbach(65536, 17, 65519)

Yes.

### goldbach(16, 5, 11)

No.

### prime(9)

No.
