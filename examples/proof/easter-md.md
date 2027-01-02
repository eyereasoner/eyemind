# Proof in Logic Markdown

## Answers

### easter(?year, ?month, ?day)

- easter(2021, 4, 4)
- easter(2022, 4, 17)
- easter(2023, 4, 9)
- easter(2024, 3, 31)
- easter(2025, 4, 20)
- easter(2026, 4, 5)
- easter(2027, 3, 28)
- easter(2028, 4, 16)
- easter(2029, 4, 1)
- easter(2030, 4, 21)
- easter(2031, 4, 13)
- easter(2032, 3, 28)
- easter(2033, 4, 17)
- easter(2034, 4, 9)
- easter(2035, 3, 25)
- easter(2036, 4, 13)
- easter(2037, 4, 5)
- easter(2038, 4, 25)
- easter(2039, 4, 10)
- easter(2040, 4, 1)
- easter(2041, 4, 21)
- easter(2042, 4, 6)
- easter(2043, 3, 29)
- easter(2044, 4, 17)
- easter(2045, 4, 9)
- easter(2046, 3, 25)
- easter(2047, 4, 14)
- easter(2048, 4, 5)
- easter(2049, 4, 18)
- easter(2050, 4, 10)

## Check results

### easter(?year, ?month, ?day)

- [x] easter(2021, 4, 4)
- [x] easter(2022, 4, 17)
- [x] easter(2023, 4, 9)
- [x] easter(2024, 3, 31)
- [x] easter(2025, 4, 20)
- [x] easter(2026, 4, 5)
- [x] easter(2027, 3, 28)
- [x] easter(2028, 4, 16)
- [x] easter(2029, 4, 1)
- [x] easter(2030, 4, 21)
- [x] easter(2031, 4, 13)
- [x] easter(2032, 3, 28)
- [x] easter(2033, 4, 17)
- [x] easter(2034, 4, 9)
- [x] easter(2035, 3, 25)
- [x] easter(2036, 4, 13)
- [x] easter(2037, 4, 5)
- [x] easter(2038, 4, 25)
- [x] easter(2039, 4, 10)
- [x] easter(2040, 4, 1)
- [x] easter(2041, 4, 21)
- [x] easter(2042, 4, 6)
- [x] easter(2043, 3, 29)
- [x] easter(2044, 4, 17)
- [x] easter(2045, 4, 9)
- [x] easter(2046, 3, 25)
- [x] easter(2047, 4, 14)
- [x] easter(2048, 4, 5)
- [x] easter(2049, 4, 18)
- [x] easter(2050, 4, 10)

### easter(?year, ?month, ?day)

- [x] easter(2021, 4, 4)
- [x] easter(2022, 4, 17)
- [x] easter(2023, 4, 9)
- [x] easter(2024, 3, 31)
- [x] easter(2025, 4, 20)
- [x] easter(2026, 4, 5)
- [x] easter(2027, 3, 28)
- [x] easter(2028, 4, 16)
- [x] easter(2029, 4, 1)
- [x] easter(2030, 4, 21)
- [x] easter(2031, 4, 13)
- [x] easter(2032, 3, 28)
- [x] easter(2033, 4, 17)
- [x] easter(2034, 4, 9)
- [x] easter(2035, 3, 25)
- [x] easter(2036, 4, 13)
- [x] easter(2037, 4, 5)
- [x] easter(2038, 4, 25)
- [x] easter(2039, 4, 10)
- [x] easter(2040, 4, 1)
- [x] easter(2041, 4, 21)
- [x] easter(2042, 4, 6)
- [x] easter(2043, 3, 29)
- [x] easter(2044, 4, 17)
- [x] easter(2045, 4, 9)
- [x] easter(2046, 3, 25)
- [x] easter(2047, 4, 14)
- [x] easter(2048, 4, 5)
- [x] easter(2049, 4, 18)
- [x] easter(2050, 4, 10)

## Steps

### question 1(2021, 4, 4)

Clause 19, line 68:

?year = 2021, ?month = 4, ?day = 4

- easter(2021, 4, 4)

### easter(2021, 4, 4)

Clause 18, line 58:

?year = 2021, ?h = 7, ?days = 6, ?late = 0, ?sum = 127, ?month = 4, ?day = 4

- sunday(2021, 7, 6)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2021, 19) + 11 \* 7 + 22 \* 6) / 451)
- 127 = 7 + 6 - 7 \* 0 + 114
- 4 = floor(127 / 31)
- 4 = mod(127, 31) + 1

### sunday(2021, 7, 6)

Clause 17, line 51:

?year = 2021, ?century = 20, ?rest = 21, ?h = 7, ?days = 6

- moon(2021, 20, 21, 7)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 6 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(21 / 4) - 7 - mod(21, 4), 7)

### moon(2021, 20, 21, 7)

Clause 16, line 39:

?year = 2021, ?rest = 21, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 7

- year(2021)
- ?year must be a number
- 21 = mod(2021, 100)
- 20 = (2021 - 21) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 7 = mod(19 \* mod(2021, 19) + 20 - 5 - 6 + 15, 30)

### year(2021)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 0, ?year = 2021

- first(2021)
- tens(0)
- ones(0)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2021 = 2021 + 10 \* 0 + 0

### question 1(2022, 4, 17)

Clause 19, line 68:

?year = 2022, ?month = 4, ?day = 17

- easter(2022, 4, 17)

### easter(2022, 4, 17)

Clause 18, line 58:

?year = 2022, ?h = 26, ?days = 0, ?late = 0, ?sum = 140, ?month = 4, ?day = 17

- sunday(2022, 26, 0)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2022, 19) + 11 \* 26 + 22 \* 0) / 451)
- 140 = 26 + 0 - 7 \* 0 + 114
- 4 = floor(140 / 31)
- 17 = mod(140, 31) + 1

### sunday(2022, 26, 0)

Clause 17, line 51:

?year = 2022, ?century = 20, ?rest = 22, ?h = 26, ?days = 0

- moon(2022, 20, 22, 26)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 0 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(22 / 4) - 26 - mod(22, 4), 7)

### moon(2022, 20, 22, 26)

Clause 16, line 39:

?year = 2022, ?rest = 22, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 26

- year(2022)
- ?year must be a number
- 22 = mod(2022, 100)
- 20 = (2022 - 22) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 26 = mod(19 \* mod(2022, 19) + 20 - 5 - 6 + 15, 30)

### year(2022)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 1, ?year = 2022

- first(2021)
- tens(0)
- ones(1)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2022 = 2021 + 10 \* 0 + 1

### question 1(2023, 4, 9)

Clause 19, line 68:

?year = 2023, ?month = 4, ?day = 9

- easter(2023, 4, 9)

### easter(2023, 4, 9)

Clause 18, line 58:

?year = 2023, ?h = 15, ?days = 3, ?late = 0, ?sum = 132, ?month = 4, ?day = 9

- sunday(2023, 15, 3)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2023, 19) + 11 \* 15 + 22 \* 3) / 451)
- 132 = 15 + 3 - 7 \* 0 + 114
- 4 = floor(132 / 31)
- 9 = mod(132, 31) + 1

### sunday(2023, 15, 3)

Clause 17, line 51:

?year = 2023, ?century = 20, ?rest = 23, ?h = 15, ?days = 3

- moon(2023, 20, 23, 15)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 3 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(23 / 4) - 15 - mod(23, 4), 7)

### moon(2023, 20, 23, 15)

Clause 16, line 39:

?year = 2023, ?rest = 23, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 15

- year(2023)
- ?year must be a number
- 23 = mod(2023, 100)
- 20 = (2023 - 23) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 15 = mod(19 \* mod(2023, 19) + 20 - 5 - 6 + 15, 30)

### year(2023)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 2, ?year = 2023

- first(2021)
- tens(0)
- ones(2)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2023 = 2021 + 10 \* 0 + 2

### question 1(2024, 3, 31)

Clause 19, line 68:

?year = 2024, ?month = 3, ?day = 31

- easter(2024, 3, 31)

### easter(2024, 3, 31)

Clause 18, line 58:

?year = 2024, ?h = 4, ?days = 5, ?late = 0, ?sum = 123, ?month = 3, ?day = 31

- sunday(2024, 4, 5)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2024, 19) + 11 \* 4 + 22 \* 5) / 451)
- 123 = 4 + 5 - 7 \* 0 + 114
- 3 = floor(123 / 31)
- 31 = mod(123, 31) + 1

### sunday(2024, 4, 5)

Clause 17, line 51:

?year = 2024, ?century = 20, ?rest = 24, ?h = 4, ?days = 5

- moon(2024, 20, 24, 4)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 5 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(24 / 4) - 4 - mod(24, 4), 7)

### moon(2024, 20, 24, 4)

Clause 16, line 39:

?year = 2024, ?rest = 24, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 4

- year(2024)
- ?year must be a number
- 24 = mod(2024, 100)
- 20 = (2024 - 24) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 4 = mod(19 \* mod(2024, 19) + 20 - 5 - 6 + 15, 30)

### year(2024)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 3, ?year = 2024

- first(2021)
- tens(0)
- ones(3)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2024 = 2021 + 10 \* 0 + 3

### question 1(2025, 4, 20)

Clause 19, line 68:

?year = 2025, ?month = 4, ?day = 20

- easter(2025, 4, 20)

### easter(2025, 4, 20)

Clause 18, line 58:

?year = 2025, ?h = 23, ?days = 6, ?late = 0, ?sum = 143, ?month = 4, ?day = 20

- sunday(2025, 23, 6)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2025, 19) + 11 \* 23 + 22 \* 6) / 451)
- 143 = 23 + 6 - 7 \* 0 + 114
- 4 = floor(143 / 31)
- 20 = mod(143, 31) + 1

### sunday(2025, 23, 6)

Clause 17, line 51:

?year = 2025, ?century = 20, ?rest = 25, ?h = 23, ?days = 6

- moon(2025, 20, 25, 23)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 6 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(25 / 4) - 23 - mod(25, 4), 7)

### moon(2025, 20, 25, 23)

Clause 16, line 39:

?year = 2025, ?rest = 25, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 23

- year(2025)
- ?year must be a number
- 25 = mod(2025, 100)
- 20 = (2025 - 25) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 23 = mod(19 \* mod(2025, 19) + 20 - 5 - 6 + 15, 30)

### year(2025)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 4, ?year = 2025

- first(2021)
- tens(0)
- ones(4)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2025 = 2021 + 10 \* 0 + 4

### question 1(2026, 4, 5)

Clause 19, line 68:

?year = 2026, ?month = 4, ?day = 5

- easter(2026, 4, 5)

### easter(2026, 4, 5)

Clause 18, line 58:

?year = 2026, ?h = 12, ?days = 2, ?late = 0, ?sum = 128, ?month = 4, ?day = 5

- sunday(2026, 12, 2)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2026, 19) + 11 \* 12 + 22 \* 2) / 451)
- 128 = 12 + 2 - 7 \* 0 + 114
- 4 = floor(128 / 31)
- 5 = mod(128, 31) + 1

### sunday(2026, 12, 2)

Clause 17, line 51:

?year = 2026, ?century = 20, ?rest = 26, ?h = 12, ?days = 2

- moon(2026, 20, 26, 12)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 2 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(26 / 4) - 12 - mod(26, 4), 7)

### moon(2026, 20, 26, 12)

Clause 16, line 39:

?year = 2026, ?rest = 26, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 12

- year(2026)
- ?year must be a number
- 26 = mod(2026, 100)
- 20 = (2026 - 26) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 12 = mod(19 \* mod(2026, 19) + 20 - 5 - 6 + 15, 30)

### year(2026)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 5, ?year = 2026

- first(2021)
- tens(0)
- ones(5)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2026 = 2021 + 10 \* 0 + 5

### question 1(2027, 3, 28)

Clause 19, line 68:

?year = 2027, ?month = 3, ?day = 28

- easter(2027, 3, 28)

### easter(2027, 3, 28)

Clause 18, line 58:

?year = 2027, ?h = 1, ?days = 5, ?late = 0, ?sum = 120, ?month = 3, ?day = 28

- sunday(2027, 1, 5)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2027, 19) + 11 \* 1 + 22 \* 5) / 451)
- 120 = 1 + 5 - 7 \* 0 + 114
- 3 = floor(120 / 31)
- 28 = mod(120, 31) + 1

### sunday(2027, 1, 5)

Clause 17, line 51:

?year = 2027, ?century = 20, ?rest = 27, ?h = 1, ?days = 5

- moon(2027, 20, 27, 1)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 5 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(27 / 4) - 1 - mod(27, 4), 7)

### moon(2027, 20, 27, 1)

Clause 16, line 39:

?year = 2027, ?rest = 27, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 1

- year(2027)
- ?year must be a number
- 27 = mod(2027, 100)
- 20 = (2027 - 27) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 1 = mod(19 \* mod(2027, 19) + 20 - 5 - 6 + 15, 30)

### year(2027)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 6, ?year = 2027

- first(2021)
- tens(0)
- ones(6)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2027 = 2021 + 10 \* 0 + 6

### question 1(2028, 4, 16)

Clause 19, line 68:

?year = 2028, ?month = 4, ?day = 16

- easter(2028, 4, 16)

### easter(2028, 4, 16)

Clause 18, line 58:

?year = 2028, ?h = 20, ?days = 5, ?late = 0, ?sum = 139, ?month = 4, ?day = 16

- sunday(2028, 20, 5)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2028, 19) + 11 \* 20 + 22 \* 5) / 451)
- 139 = 20 + 5 - 7 \* 0 + 114
- 4 = floor(139 / 31)
- 16 = mod(139, 31) + 1

### sunday(2028, 20, 5)

Clause 17, line 51:

?year = 2028, ?century = 20, ?rest = 28, ?h = 20, ?days = 5

- moon(2028, 20, 28, 20)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 5 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(28 / 4) - 20 - mod(28, 4), 7)

### moon(2028, 20, 28, 20)

Clause 16, line 39:

?year = 2028, ?rest = 28, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 20

- year(2028)
- ?year must be a number
- 28 = mod(2028, 100)
- 20 = (2028 - 28) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 20 = mod(19 \* mod(2028, 19) + 20 - 5 - 6 + 15, 30)

### year(2028)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 7, ?year = 2028

- first(2021)
- tens(0)
- ones(7)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2028 = 2021 + 10 \* 0 + 7

### question 1(2029, 4, 1)

Clause 19, line 68:

?year = 2029, ?month = 4, ?day = 1

- easter(2029, 4, 1)

### easter(2029, 4, 1)

Clause 18, line 58:

?year = 2029, ?h = 9, ?days = 1, ?late = 0, ?sum = 124, ?month = 4, ?day = 1

- sunday(2029, 9, 1)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2029, 19) + 11 \* 9 + 22 \* 1) / 451)
- 124 = 9 + 1 - 7 \* 0 + 114
- 4 = floor(124 / 31)
- 1 = mod(124, 31) + 1

### sunday(2029, 9, 1)

Clause 17, line 51:

?year = 2029, ?century = 20, ?rest = 29, ?h = 9, ?days = 1

- moon(2029, 20, 29, 9)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 1 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(29 / 4) - 9 - mod(29, 4), 7)

### moon(2029, 20, 29, 9)

Clause 16, line 39:

?year = 2029, ?rest = 29, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 9

- year(2029)
- ?year must be a number
- 29 = mod(2029, 100)
- 20 = (2029 - 29) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 9 = mod(19 \* mod(2029, 19) + 20 - 5 - 6 + 15, 30)

### year(2029)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 8, ?year = 2029

- first(2021)
- tens(0)
- ones(8)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2029 = 2021 + 10 \* 0 + 8

### question 1(2030, 4, 21)

Clause 19, line 68:

?year = 2030, ?month = 4, ?day = 21

- easter(2030, 4, 21)

### easter(2030, 4, 21)

Clause 18, line 58:

?year = 2030, ?h = 28, ?days = 2, ?late = 0, ?sum = 144, ?month = 4, ?day = 21

- sunday(2030, 28, 2)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2030, 19) + 11 \* 28 + 22 \* 2) / 451)
- 144 = 28 + 2 - 7 \* 0 + 114
- 4 = floor(144 / 31)
- 21 = mod(144, 31) + 1

### sunday(2030, 28, 2)

Clause 17, line 51:

?year = 2030, ?century = 20, ?rest = 30, ?h = 28, ?days = 2

- moon(2030, 20, 30, 28)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 2 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(30 / 4) - 28 - mod(30, 4), 7)

### moon(2030, 20, 30, 28)

Clause 16, line 39:

?year = 2030, ?rest = 30, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 28

- year(2030)
- ?year must be a number
- 30 = mod(2030, 100)
- 20 = (2030 - 30) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 28 = mod(19 \* mod(2030, 19) + 20 - 5 - 6 + 15, 30)

### year(2030)

Clause 15, line 30:

?first = 2021, ?a = 0, ?b = 9, ?year = 2030

- first(2021)
- tens(0)
- ones(9)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2030 = 2021 + 10 \* 0 + 9

### question 1(2031, 4, 13)

Clause 19, line 68:

?year = 2031, ?month = 4, ?day = 13

- easter(2031, 4, 13)

### easter(2031, 4, 13)

Clause 18, line 58:

?year = 2031, ?h = 17, ?days = 5, ?late = 0, ?sum = 136, ?month = 4, ?day = 13

- sunday(2031, 17, 5)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2031, 19) + 11 \* 17 + 22 \* 5) / 451)
- 136 = 17 + 5 - 7 \* 0 + 114
- 4 = floor(136 / 31)
- 13 = mod(136, 31) + 1

### sunday(2031, 17, 5)

Clause 17, line 51:

?year = 2031, ?century = 20, ?rest = 31, ?h = 17, ?days = 5

- moon(2031, 20, 31, 17)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 5 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(31 / 4) - 17 - mod(31, 4), 7)

### moon(2031, 20, 31, 17)

Clause 16, line 39:

?year = 2031, ?rest = 31, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 17

- year(2031)
- ?year must be a number
- 31 = mod(2031, 100)
- 20 = (2031 - 31) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 17 = mod(19 \* mod(2031, 19) + 20 - 5 - 6 + 15, 30)

### year(2031)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 0, ?year = 2031

- first(2021)
- tens(1)
- ones(0)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2031 = 2021 + 10 \* 1 + 0

### question 1(2032, 3, 28)

Clause 19, line 68:

?year = 2032, ?month = 3, ?day = 28

- easter(2032, 3, 28)

### easter(2032, 3, 28)

Clause 18, line 58:

?year = 2032, ?h = 6, ?days = 0, ?late = 0, ?sum = 120, ?month = 3, ?day = 28

- sunday(2032, 6, 0)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2032, 19) + 11 \* 6 + 22 \* 0) / 451)
- 120 = 6 + 0 - 7 \* 0 + 114
- 3 = floor(120 / 31)
- 28 = mod(120, 31) + 1

### sunday(2032, 6, 0)

Clause 17, line 51:

?year = 2032, ?century = 20, ?rest = 32, ?h = 6, ?days = 0

- moon(2032, 20, 32, 6)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 0 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(32 / 4) - 6 - mod(32, 4), 7)

### moon(2032, 20, 32, 6)

Clause 16, line 39:

?year = 2032, ?rest = 32, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 6

- year(2032)
- ?year must be a number
- 32 = mod(2032, 100)
- 20 = (2032 - 32) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 6 = mod(19 \* mod(2032, 19) + 20 - 5 - 6 + 15, 30)

### year(2032)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 1, ?year = 2032

- first(2021)
- tens(1)
- ones(1)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2032 = 2021 + 10 \* 1 + 1

### question 1(2033, 4, 17)

Clause 19, line 68:

?year = 2033, ?month = 4, ?day = 17

- easter(2033, 4, 17)

### easter(2033, 4, 17)

Clause 18, line 58:

?year = 2033, ?h = 24, ?days = 2, ?late = 0, ?sum = 140, ?month = 4, ?day = 17

- sunday(2033, 24, 2)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2033, 19) + 11 \* 24 + 22 \* 2) / 451)
- 140 = 24 + 2 - 7 \* 0 + 114
- 4 = floor(140 / 31)
- 17 = mod(140, 31) + 1

### sunday(2033, 24, 2)

Clause 17, line 51:

?year = 2033, ?century = 20, ?rest = 33, ?h = 24, ?days = 2

- moon(2033, 20, 33, 24)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 2 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(33 / 4) - 24 - mod(33, 4), 7)

### moon(2033, 20, 33, 24)

Clause 16, line 39:

?year = 2033, ?rest = 33, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 24

- year(2033)
- ?year must be a number
- 33 = mod(2033, 100)
- 20 = (2033 - 33) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 24 = mod(19 \* mod(2033, 19) + 20 - 5 - 6 + 15, 30)

### year(2033)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 2, ?year = 2033

- first(2021)
- tens(1)
- ones(2)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2033 = 2021 + 10 \* 1 + 2

### question 1(2034, 4, 9)

Clause 19, line 68:

?year = 2034, ?month = 4, ?day = 9

- easter(2034, 4, 9)

### easter(2034, 4, 9)

Clause 18, line 58:

?year = 2034, ?h = 13, ?days = 5, ?late = 0, ?sum = 132, ?month = 4, ?day = 9

- sunday(2034, 13, 5)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2034, 19) + 11 \* 13 + 22 \* 5) / 451)
- 132 = 13 + 5 - 7 \* 0 + 114
- 4 = floor(132 / 31)
- 9 = mod(132, 31) + 1

### sunday(2034, 13, 5)

Clause 17, line 51:

?year = 2034, ?century = 20, ?rest = 34, ?h = 13, ?days = 5

- moon(2034, 20, 34, 13)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 5 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(34 / 4) - 13 - mod(34, 4), 7)

### moon(2034, 20, 34, 13)

Clause 16, line 39:

?year = 2034, ?rest = 34, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 13

- year(2034)
- ?year must be a number
- 34 = mod(2034, 100)
- 20 = (2034 - 34) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 13 = mod(19 \* mod(2034, 19) + 20 - 5 - 6 + 15, 30)

### year(2034)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 3, ?year = 2034

- first(2021)
- tens(1)
- ones(3)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2034 = 2021 + 10 \* 1 + 3

### question 1(2035, 3, 25)

Clause 19, line 68:

?year = 2035, ?month = 3, ?day = 25

- easter(2035, 3, 25)

### easter(2035, 3, 25)

Clause 18, line 58:

?year = 2035, ?h = 2, ?days = 1, ?late = 0, ?sum = 117, ?month = 3, ?day = 25

- sunday(2035, 2, 1)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2035, 19) + 11 \* 2 + 22 \* 1) / 451)
- 117 = 2 + 1 - 7 \* 0 + 114
- 3 = floor(117 / 31)
- 25 = mod(117, 31) + 1

### sunday(2035, 2, 1)

Clause 17, line 51:

?year = 2035, ?century = 20, ?rest = 35, ?h = 2, ?days = 1

- moon(2035, 20, 35, 2)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 1 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(35 / 4) - 2 - mod(35, 4), 7)

### moon(2035, 20, 35, 2)

Clause 16, line 39:

?year = 2035, ?rest = 35, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 2

- year(2035)
- ?year must be a number
- 35 = mod(2035, 100)
- 20 = (2035 - 35) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 2 = mod(19 \* mod(2035, 19) + 20 - 5 - 6 + 15, 30)

### year(2035)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 4, ?year = 2035

- first(2021)
- tens(1)
- ones(4)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2035 = 2021 + 10 \* 1 + 4

### question 1(2036, 4, 13)

Clause 19, line 68:

?year = 2036, ?month = 4, ?day = 13

- easter(2036, 4, 13)

### easter(2036, 4, 13)

Clause 18, line 58:

?year = 2036, ?h = 21, ?days = 1, ?late = 0, ?sum = 136, ?month = 4, ?day = 13

- sunday(2036, 21, 1)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2036, 19) + 11 \* 21 + 22 \* 1) / 451)
- 136 = 21 + 1 - 7 \* 0 + 114
- 4 = floor(136 / 31)
- 13 = mod(136, 31) + 1

### sunday(2036, 21, 1)

Clause 17, line 51:

?year = 2036, ?century = 20, ?rest = 36, ?h = 21, ?days = 1

- moon(2036, 20, 36, 21)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 1 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(36 / 4) - 21 - mod(36, 4), 7)

### moon(2036, 20, 36, 21)

Clause 16, line 39:

?year = 2036, ?rest = 36, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 21

- year(2036)
- ?year must be a number
- 36 = mod(2036, 100)
- 20 = (2036 - 36) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 21 = mod(19 \* mod(2036, 19) + 20 - 5 - 6 + 15, 30)

### year(2036)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 5, ?year = 2036

- first(2021)
- tens(1)
- ones(5)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2036 = 2021 + 10 \* 1 + 5

### question 1(2037, 4, 5)

Clause 19, line 68:

?year = 2037, ?month = 4, ?day = 5

- easter(2037, 4, 5)

### easter(2037, 4, 5)

Clause 18, line 58:

?year = 2037, ?h = 10, ?days = 4, ?late = 0, ?sum = 128, ?month = 4, ?day = 5

- sunday(2037, 10, 4)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2037, 19) + 11 \* 10 + 22 \* 4) / 451)
- 128 = 10 + 4 - 7 \* 0 + 114
- 4 = floor(128 / 31)
- 5 = mod(128, 31) + 1

### sunday(2037, 10, 4)

Clause 17, line 51:

?year = 2037, ?century = 20, ?rest = 37, ?h = 10, ?days = 4

- moon(2037, 20, 37, 10)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 4 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(37 / 4) - 10 - mod(37, 4), 7)

### moon(2037, 20, 37, 10)

Clause 16, line 39:

?year = 2037, ?rest = 37, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 10

- year(2037)
- ?year must be a number
- 37 = mod(2037, 100)
- 20 = (2037 - 37) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 10 = mod(19 \* mod(2037, 19) + 20 - 5 - 6 + 15, 30)

### year(2037)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 6, ?year = 2037

- first(2021)
- tens(1)
- ones(6)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2037 = 2021 + 10 \* 1 + 6

### question 1(2038, 4, 25)

Clause 19, line 68:

?year = 2038, ?month = 4, ?day = 25

- easter(2038, 4, 25)

### easter(2038, 4, 25)

Clause 18, line 58:

?year = 2038, ?h = 29, ?days = 5, ?late = 0, ?sum = 148, ?month = 4, ?day = 25

- sunday(2038, 29, 5)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2038, 19) + 11 \* 29 + 22 \* 5) / 451)
- 148 = 29 + 5 - 7 \* 0 + 114
- 4 = floor(148 / 31)
- 25 = mod(148, 31) + 1

### sunday(2038, 29, 5)

Clause 17, line 51:

?year = 2038, ?century = 20, ?rest = 38, ?h = 29, ?days = 5

- moon(2038, 20, 38, 29)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 5 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(38 / 4) - 29 - mod(38, 4), 7)

### moon(2038, 20, 38, 29)

Clause 16, line 39:

?year = 2038, ?rest = 38, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 29

- year(2038)
- ?year must be a number
- 38 = mod(2038, 100)
- 20 = (2038 - 38) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 29 = mod(19 \* mod(2038, 19) + 20 - 5 - 6 + 15, 30)

### year(2038)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 7, ?year = 2038

- first(2021)
- tens(1)
- ones(7)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2038 = 2021 + 10 \* 1 + 7

### question 1(2039, 4, 10)

Clause 19, line 68:

?year = 2039, ?month = 4, ?day = 10

- easter(2039, 4, 10)

### easter(2039, 4, 10)

Clause 18, line 58:

?year = 2039, ?h = 18, ?days = 1, ?late = 0, ?sum = 133, ?month = 4, ?day = 10

- sunday(2039, 18, 1)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2039, 19) + 11 \* 18 + 22 \* 1) / 451)
- 133 = 18 + 1 - 7 \* 0 + 114
- 4 = floor(133 / 31)
- 10 = mod(133, 31) + 1

### sunday(2039, 18, 1)

Clause 17, line 51:

?year = 2039, ?century = 20, ?rest = 39, ?h = 18, ?days = 1

- moon(2039, 20, 39, 18)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 1 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(39 / 4) - 18 - mod(39, 4), 7)

### moon(2039, 20, 39, 18)

Clause 16, line 39:

?year = 2039, ?rest = 39, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 18

- year(2039)
- ?year must be a number
- 39 = mod(2039, 100)
- 20 = (2039 - 39) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 18 = mod(19 \* mod(2039, 19) + 20 - 5 - 6 + 15, 30)

### year(2039)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 8, ?year = 2039

- first(2021)
- tens(1)
- ones(8)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2039 = 2021 + 10 \* 1 + 8

### question 1(2040, 4, 1)

Clause 19, line 68:

?year = 2040, ?month = 4, ?day = 1

- easter(2040, 4, 1)

### easter(2040, 4, 1)

Clause 18, line 58:

?year = 2040, ?h = 7, ?days = 3, ?late = 0, ?sum = 124, ?month = 4, ?day = 1

- sunday(2040, 7, 3)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2040, 19) + 11 \* 7 + 22 \* 3) / 451)
- 124 = 7 + 3 - 7 \* 0 + 114
- 4 = floor(124 / 31)
- 1 = mod(124, 31) + 1

### sunday(2040, 7, 3)

Clause 17, line 51:

?year = 2040, ?century = 20, ?rest = 40, ?h = 7, ?days = 3

- moon(2040, 20, 40, 7)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 3 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(40 / 4) - 7 - mod(40, 4), 7)

### moon(2040, 20, 40, 7)

Clause 16, line 39:

?year = 2040, ?rest = 40, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 7

- year(2040)
- ?year must be a number
- 40 = mod(2040, 100)
- 20 = (2040 - 40) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 7 = mod(19 \* mod(2040, 19) + 20 - 5 - 6 + 15, 30)

### year(2040)

Clause 15, line 30:

?first = 2021, ?a = 1, ?b = 9, ?year = 2040

- first(2021)
- tens(1)
- ones(9)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2040 = 2021 + 10 \* 1 + 9

### question 1(2041, 4, 21)

Clause 19, line 68:

?year = 2041, ?month = 4, ?day = 21

- easter(2041, 4, 21)

### easter(2041, 4, 21)

Clause 18, line 58:

?year = 2041, ?h = 26, ?days = 4, ?late = 0, ?sum = 144, ?month = 4, ?day = 21

- sunday(2041, 26, 4)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2041, 19) + 11 \* 26 + 22 \* 4) / 451)
- 144 = 26 + 4 - 7 \* 0 + 114
- 4 = floor(144 / 31)
- 21 = mod(144, 31) + 1

### sunday(2041, 26, 4)

Clause 17, line 51:

?year = 2041, ?century = 20, ?rest = 41, ?h = 26, ?days = 4

- moon(2041, 20, 41, 26)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 4 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(41 / 4) - 26 - mod(41, 4), 7)

### moon(2041, 20, 41, 26)

Clause 16, line 39:

?year = 2041, ?rest = 41, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 26

- year(2041)
- ?year must be a number
- 41 = mod(2041, 100)
- 20 = (2041 - 41) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 26 = mod(19 \* mod(2041, 19) + 20 - 5 - 6 + 15, 30)

### year(2041)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 0, ?year = 2041

- first(2021)
- tens(2)
- ones(0)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2041 = 2021 + 10 \* 2 + 0

### question 1(2042, 4, 6)

Clause 19, line 68:

?year = 2042, ?month = 4, ?day = 6

- easter(2042, 4, 6)

### easter(2042, 4, 6)

Clause 18, line 58:

?year = 2042, ?h = 15, ?days = 0, ?late = 0, ?sum = 129, ?month = 4, ?day = 6

- sunday(2042, 15, 0)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2042, 19) + 11 \* 15 + 22 \* 0) / 451)
- 129 = 15 + 0 - 7 \* 0 + 114
- 4 = floor(129 / 31)
- 6 = mod(129, 31) + 1

### sunday(2042, 15, 0)

Clause 17, line 51:

?year = 2042, ?century = 20, ?rest = 42, ?h = 15, ?days = 0

- moon(2042, 20, 42, 15)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 0 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(42 / 4) - 15 - mod(42, 4), 7)

### moon(2042, 20, 42, 15)

Clause 16, line 39:

?year = 2042, ?rest = 42, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 15

- year(2042)
- ?year must be a number
- 42 = mod(2042, 100)
- 20 = (2042 - 42) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 15 = mod(19 \* mod(2042, 19) + 20 - 5 - 6 + 15, 30)

### year(2042)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 1, ?year = 2042

- first(2021)
- tens(2)
- ones(1)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2042 = 2021 + 10 \* 2 + 1

### question 1(2043, 3, 29)

Clause 19, line 68:

?year = 2043, ?month = 3, ?day = 29

- easter(2043, 3, 29)

### easter(2043, 3, 29)

Clause 18, line 58:

?year = 2043, ?h = 4, ?days = 3, ?late = 0, ?sum = 121, ?month = 3, ?day = 29

- sunday(2043, 4, 3)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2043, 19) + 11 \* 4 + 22 \* 3) / 451)
- 121 = 4 + 3 - 7 \* 0 + 114
- 3 = floor(121 / 31)
- 29 = mod(121, 31) + 1

### sunday(2043, 4, 3)

Clause 17, line 51:

?year = 2043, ?century = 20, ?rest = 43, ?h = 4, ?days = 3

- moon(2043, 20, 43, 4)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 3 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(43 / 4) - 4 - mod(43, 4), 7)

### moon(2043, 20, 43, 4)

Clause 16, line 39:

?year = 2043, ?rest = 43, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 4

- year(2043)
- ?year must be a number
- 43 = mod(2043, 100)
- 20 = (2043 - 43) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 4 = mod(19 \* mod(2043, 19) + 20 - 5 - 6 + 15, 30)

### year(2043)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 2, ?year = 2043

- first(2021)
- tens(2)
- ones(2)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2043 = 2021 + 10 \* 2 + 2

### question 1(2044, 4, 17)

Clause 19, line 68:

?year = 2044, ?month = 4, ?day = 17

- easter(2044, 4, 17)

### easter(2044, 4, 17)

Clause 18, line 58:

?year = 2044, ?h = 23, ?days = 3, ?late = 0, ?sum = 140, ?month = 4, ?day = 17

- sunday(2044, 23, 3)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2044, 19) + 11 \* 23 + 22 \* 3) / 451)
- 140 = 23 + 3 - 7 \* 0 + 114
- 4 = floor(140 / 31)
- 17 = mod(140, 31) + 1

### sunday(2044, 23, 3)

Clause 17, line 51:

?year = 2044, ?century = 20, ?rest = 44, ?h = 23, ?days = 3

- moon(2044, 20, 44, 23)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 3 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(44 / 4) - 23 - mod(44, 4), 7)

### moon(2044, 20, 44, 23)

Clause 16, line 39:

?year = 2044, ?rest = 44, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 23

- year(2044)
- ?year must be a number
- 44 = mod(2044, 100)
- 20 = (2044 - 44) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 23 = mod(19 \* mod(2044, 19) + 20 - 5 - 6 + 15, 30)

### year(2044)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 3, ?year = 2044

- first(2021)
- tens(2)
- ones(3)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2044 = 2021 + 10 \* 2 + 3

### question 1(2045, 4, 9)

Clause 19, line 68:

?year = 2045, ?month = 4, ?day = 9

- easter(2045, 4, 9)

### easter(2045, 4, 9)

Clause 18, line 58:

?year = 2045, ?h = 12, ?days = 6, ?late = 0, ?sum = 132, ?month = 4, ?day = 9

- sunday(2045, 12, 6)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2045, 19) + 11 \* 12 + 22 \* 6) / 451)
- 132 = 12 + 6 - 7 \* 0 + 114
- 4 = floor(132 / 31)
- 9 = mod(132, 31) + 1

### sunday(2045, 12, 6)

Clause 17, line 51:

?year = 2045, ?century = 20, ?rest = 45, ?h = 12, ?days = 6

- moon(2045, 20, 45, 12)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 6 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(45 / 4) - 12 - mod(45, 4), 7)

### moon(2045, 20, 45, 12)

Clause 16, line 39:

?year = 2045, ?rest = 45, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 12

- year(2045)
- ?year must be a number
- 45 = mod(2045, 100)
- 20 = (2045 - 45) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 12 = mod(19 \* mod(2045, 19) + 20 - 5 - 6 + 15, 30)

### year(2045)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 4, ?year = 2045

- first(2021)
- tens(2)
- ones(4)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2045 = 2021 + 10 \* 2 + 4

### question 1(2046, 3, 25)

Clause 19, line 68:

?year = 2046, ?month = 3, ?day = 25

- easter(2046, 3, 25)

### easter(2046, 3, 25)

Clause 18, line 58:

?year = 2046, ?h = 1, ?days = 2, ?late = 0, ?sum = 117, ?month = 3, ?day = 25

- sunday(2046, 1, 2)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2046, 19) + 11 \* 1 + 22 \* 2) / 451)
- 117 = 1 + 2 - 7 \* 0 + 114
- 3 = floor(117 / 31)
- 25 = mod(117, 31) + 1

### sunday(2046, 1, 2)

Clause 17, line 51:

?year = 2046, ?century = 20, ?rest = 46, ?h = 1, ?days = 2

- moon(2046, 20, 46, 1)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 2 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(46 / 4) - 1 - mod(46, 4), 7)

### moon(2046, 20, 46, 1)

Clause 16, line 39:

?year = 2046, ?rest = 46, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 1

- year(2046)
- ?year must be a number
- 46 = mod(2046, 100)
- 20 = (2046 - 46) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 1 = mod(19 \* mod(2046, 19) + 20 - 5 - 6 + 15, 30)

### year(2046)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 5, ?year = 2046

- first(2021)
- tens(2)
- ones(5)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2046 = 2021 + 10 \* 2 + 5

### question 1(2047, 4, 14)

Clause 19, line 68:

?year = 2047, ?month = 4, ?day = 14

- easter(2047, 4, 14)

### easter(2047, 4, 14)

Clause 18, line 58:

?year = 2047, ?h = 20, ?days = 3, ?late = 0, ?sum = 137, ?month = 4, ?day = 14

- sunday(2047, 20, 3)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2047, 19) + 11 \* 20 + 22 \* 3) / 451)
- 137 = 20 + 3 - 7 \* 0 + 114
- 4 = floor(137 / 31)
- 14 = mod(137, 31) + 1

### sunday(2047, 20, 3)

Clause 17, line 51:

?year = 2047, ?century = 20, ?rest = 47, ?h = 20, ?days = 3

- moon(2047, 20, 47, 20)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 3 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(47 / 4) - 20 - mod(47, 4), 7)

### moon(2047, 20, 47, 20)

Clause 16, line 39:

?year = 2047, ?rest = 47, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 20

- year(2047)
- ?year must be a number
- 47 = mod(2047, 100)
- 20 = (2047 - 47) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 20 = mod(19 \* mod(2047, 19) + 20 - 5 - 6 + 15, 30)

### year(2047)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 6, ?year = 2047

- first(2021)
- tens(2)
- ones(6)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2047 = 2021 + 10 \* 2 + 6

### question 1(2048, 4, 5)

Clause 19, line 68:

?year = 2048, ?month = 4, ?day = 5

- easter(2048, 4, 5)

### easter(2048, 4, 5)

Clause 18, line 58:

?year = 2048, ?h = 9, ?days = 5, ?late = 0, ?sum = 128, ?month = 4, ?day = 5

- sunday(2048, 9, 5)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2048, 19) + 11 \* 9 + 22 \* 5) / 451)
- 128 = 9 + 5 - 7 \* 0 + 114
- 4 = floor(128 / 31)
- 5 = mod(128, 31) + 1

### sunday(2048, 9, 5)

Clause 17, line 51:

?year = 2048, ?century = 20, ?rest = 48, ?h = 9, ?days = 5

- moon(2048, 20, 48, 9)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 5 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(48 / 4) - 9 - mod(48, 4), 7)

### moon(2048, 20, 48, 9)

Clause 16, line 39:

?year = 2048, ?rest = 48, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 9

- year(2048)
- ?year must be a number
- 48 = mod(2048, 100)
- 20 = (2048 - 48) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 9 = mod(19 \* mod(2048, 19) + 20 - 5 - 6 + 15, 30)

### year(2048)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 7, ?year = 2048

- first(2021)
- tens(2)
- ones(7)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2048 = 2021 + 10 \* 2 + 7

### question 1(2049, 4, 18)

Clause 19, line 68:

?year = 2049, ?month = 4, ?day = 18

- easter(2049, 4, 18)

### easter(2049, 4, 18)

Clause 18, line 58:

?year = 2049, ?h = 28, ?days = 6, ?late = 1, ?sum = 141, ?month = 4, ?day = 18

- sunday(2049, 28, 6)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 1 = floor((mod(2049, 19) + 11 \* 28 + 22 \* 6) / 451)
- 141 = 28 + 6 - 7 \* 1 + 114
- 4 = floor(141 / 31)
- 18 = mod(141, 31) + 1

### sunday(2049, 28, 6)

Clause 17, line 51:

?year = 2049, ?century = 20, ?rest = 49, ?h = 28, ?days = 6

- moon(2049, 20, 49, 28)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 6 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(49 / 4) - 28 - mod(49, 4), 7)

### moon(2049, 20, 49, 28)

Clause 16, line 39:

?year = 2049, ?rest = 49, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 28

- year(2049)
- ?year must be a number
- 49 = mod(2049, 100)
- 20 = (2049 - 49) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 28 = mod(19 \* mod(2049, 19) + 20 - 5 - 6 + 15, 30)

### year(2049)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 8, ?year = 2049

- first(2021)
- tens(2)
- ones(8)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2049 = 2021 + 10 \* 2 + 8

### question 1(2050, 4, 10)

Clause 19, line 68:

?year = 2050, ?month = 4, ?day = 10

- easter(2050, 4, 10)

### easter(2050, 4, 10)

Clause 18, line 58:

?year = 2050, ?h = 17, ?days = 2, ?late = 0, ?sum = 133, ?month = 4, ?day = 10

- sunday(2050, 17, 2)
- ?year must be a number
- ?h must be a number
- ?days must be a number
- 0 = floor((mod(2050, 19) + 11 \* 17 + 22 \* 2) / 451)
- 133 = 17 + 2 - 7 \* 0 + 114
- 4 = floor(133 / 31)
- 10 = mod(133, 31) + 1

### sunday(2050, 17, 2)

Clause 17, line 51:

?year = 2050, ?century = 20, ?rest = 50, ?h = 17, ?days = 2

- moon(2050, 20, 50, 17)
- ?century must be a number
- ?rest must be a number
- ?h must be a number
- 2 = mod(32 + 2 \* mod(20, 4) + 2 \* floor(50 / 4) - 17 - mod(50, 4), 7)

### moon(2050, 20, 50, 17)

Clause 16, line 39:

?year = 2050, ?rest = 50, ?century = 20, ?leap = 5, ?shift = 1, ?moon = 6, ?h = 17

- year(2050)
- ?year must be a number
- 50 = mod(2050, 100)
- 20 = (2050 - 50) / 100
- 5 = (20 - mod(20, 4)) / 4
- 1 = floor((20 + 8) / 25)
- 6 = floor((20 - 1 + 1) / 3)
- 17 = mod(19 \* mod(2050, 19) + 20 - 5 - 6 + 15, 30)

### year(2050)

Clause 15, line 30:

?first = 2021, ?a = 2, ?b = 9, ?year = 2050

- first(2021)
- tens(2)
- ones(9)
- ?first must be a number
- ?a must be a number
- ?b must be a number
- 2050 = 2021 + 10 \* 2 + 9

### check 1 holds(2021, 4, 4)

Clause 21, line 74:

?year = 2021, ?month = 4, ?day = 4, ?first = 2021, ?number = 35

- easter(2021, 4, 4)
- first(2021)
- ?month must be a number
- ?day must be a number
- 35 = 31 \* (4 - 3) + 4
- 35 \>= 22
- 35 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2021 - 2021) \* 365 + floor((2021 - 2020) / 4) + 35 - 1, 7) = 6

### check 1 holds(2022, 4, 17)

Clause 21, line 74:

?year = 2022, ?month = 4, ?day = 17, ?first = 2021, ?number = 48

- easter(2022, 4, 17)
- first(2021)
- ?month must be a number
- ?day must be a number
- 48 = 31 \* (4 - 3) + 17
- 48 \>= 22
- 48 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2022 - 2021) \* 365 + floor((2022 - 2020) / 4) + 48 - 1, 7) = 6

### check 1 holds(2023, 4, 9)

Clause 21, line 74:

?year = 2023, ?month = 4, ?day = 9, ?first = 2021, ?number = 40

- easter(2023, 4, 9)
- first(2021)
- ?month must be a number
- ?day must be a number
- 40 = 31 \* (4 - 3) + 9
- 40 \>= 22
- 40 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2023 - 2021) \* 365 + floor((2023 - 2020) / 4) + 40 - 1, 7) = 6

### check 1 holds(2024, 3, 31)

Clause 21, line 74:

?year = 2024, ?month = 3, ?day = 31, ?first = 2021, ?number = 31

- easter(2024, 3, 31)
- first(2021)
- ?month must be a number
- ?day must be a number
- 31 = 31 \* (3 - 3) + 31
- 31 \>= 22
- 31 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2024 - 2021) \* 365 + floor((2024 - 2020) / 4) + 31 - 1, 7) = 6

### check 1 holds(2025, 4, 20)

Clause 21, line 74:

?year = 2025, ?month = 4, ?day = 20, ?first = 2021, ?number = 51

- easter(2025, 4, 20)
- first(2021)
- ?month must be a number
- ?day must be a number
- 51 = 31 \* (4 - 3) + 20
- 51 \>= 22
- 51 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2025 - 2021) \* 365 + floor((2025 - 2020) / 4) + 51 - 1, 7) = 6

### check 1 holds(2026, 4, 5)

Clause 21, line 74:

?year = 2026, ?month = 4, ?day = 5, ?first = 2021, ?number = 36

- easter(2026, 4, 5)
- first(2021)
- ?month must be a number
- ?day must be a number
- 36 = 31 \* (4 - 3) + 5
- 36 \>= 22
- 36 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2026 - 2021) \* 365 + floor((2026 - 2020) / 4) + 36 - 1, 7) = 6

### check 1 holds(2027, 3, 28)

Clause 21, line 74:

?year = 2027, ?month = 3, ?day = 28, ?first = 2021, ?number = 28

- easter(2027, 3, 28)
- first(2021)
- ?month must be a number
- ?day must be a number
- 28 = 31 \* (3 - 3) + 28
- 28 \>= 22
- 28 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2027 - 2021) \* 365 + floor((2027 - 2020) / 4) + 28 - 1, 7) = 6

### check 1 holds(2028, 4, 16)

Clause 21, line 74:

?year = 2028, ?month = 4, ?day = 16, ?first = 2021, ?number = 47

- easter(2028, 4, 16)
- first(2021)
- ?month must be a number
- ?day must be a number
- 47 = 31 \* (4 - 3) + 16
- 47 \>= 22
- 47 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2028 - 2021) \* 365 + floor((2028 - 2020) / 4) + 47 - 1, 7) = 6

### check 1 holds(2029, 4, 1)

Clause 21, line 74:

?year = 2029, ?month = 4, ?day = 1, ?first = 2021, ?number = 32

- easter(2029, 4, 1)
- first(2021)
- ?month must be a number
- ?day must be a number
- 32 = 31 \* (4 - 3) + 1
- 32 \>= 22
- 32 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2029 - 2021) \* 365 + floor((2029 - 2020) / 4) + 32 - 1, 7) = 6

### check 1 holds(2030, 4, 21)

Clause 21, line 74:

?year = 2030, ?month = 4, ?day = 21, ?first = 2021, ?number = 52

- easter(2030, 4, 21)
- first(2021)
- ?month must be a number
- ?day must be a number
- 52 = 31 \* (4 - 3) + 21
- 52 \>= 22
- 52 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2030 - 2021) \* 365 + floor((2030 - 2020) / 4) + 52 - 1, 7) = 6

### check 1 holds(2031, 4, 13)

Clause 21, line 74:

?year = 2031, ?month = 4, ?day = 13, ?first = 2021, ?number = 44

- easter(2031, 4, 13)
- first(2021)
- ?month must be a number
- ?day must be a number
- 44 = 31 \* (4 - 3) + 13
- 44 \>= 22
- 44 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2031 - 2021) \* 365 + floor((2031 - 2020) / 4) + 44 - 1, 7) = 6

### check 1 holds(2032, 3, 28)

Clause 21, line 74:

?year = 2032, ?month = 3, ?day = 28, ?first = 2021, ?number = 28

- easter(2032, 3, 28)
- first(2021)
- ?month must be a number
- ?day must be a number
- 28 = 31 \* (3 - 3) + 28
- 28 \>= 22
- 28 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2032 - 2021) \* 365 + floor((2032 - 2020) / 4) + 28 - 1, 7) = 6

### check 1 holds(2033, 4, 17)

Clause 21, line 74:

?year = 2033, ?month = 4, ?day = 17, ?first = 2021, ?number = 48

- easter(2033, 4, 17)
- first(2021)
- ?month must be a number
- ?day must be a number
- 48 = 31 \* (4 - 3) + 17
- 48 \>= 22
- 48 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2033 - 2021) \* 365 + floor((2033 - 2020) / 4) + 48 - 1, 7) = 6

### check 1 holds(2034, 4, 9)

Clause 21, line 74:

?year = 2034, ?month = 4, ?day = 9, ?first = 2021, ?number = 40

- easter(2034, 4, 9)
- first(2021)
- ?month must be a number
- ?day must be a number
- 40 = 31 \* (4 - 3) + 9
- 40 \>= 22
- 40 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2034 - 2021) \* 365 + floor((2034 - 2020) / 4) + 40 - 1, 7) = 6

### check 1 holds(2035, 3, 25)

Clause 21, line 74:

?year = 2035, ?month = 3, ?day = 25, ?first = 2021, ?number = 25

- easter(2035, 3, 25)
- first(2021)
- ?month must be a number
- ?day must be a number
- 25 = 31 \* (3 - 3) + 25
- 25 \>= 22
- 25 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2035 - 2021) \* 365 + floor((2035 - 2020) / 4) + 25 - 1, 7) = 6

### check 1 holds(2036, 4, 13)

Clause 21, line 74:

?year = 2036, ?month = 4, ?day = 13, ?first = 2021, ?number = 44

- easter(2036, 4, 13)
- first(2021)
- ?month must be a number
- ?day must be a number
- 44 = 31 \* (4 - 3) + 13
- 44 \>= 22
- 44 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2036 - 2021) \* 365 + floor((2036 - 2020) / 4) + 44 - 1, 7) = 6

### check 1 holds(2037, 4, 5)

Clause 21, line 74:

?year = 2037, ?month = 4, ?day = 5, ?first = 2021, ?number = 36

- easter(2037, 4, 5)
- first(2021)
- ?month must be a number
- ?day must be a number
- 36 = 31 \* (4 - 3) + 5
- 36 \>= 22
- 36 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2037 - 2021) \* 365 + floor((2037 - 2020) / 4) + 36 - 1, 7) = 6

### check 1 holds(2038, 4, 25)

Clause 21, line 74:

?year = 2038, ?month = 4, ?day = 25, ?first = 2021, ?number = 56

- easter(2038, 4, 25)
- first(2021)
- ?month must be a number
- ?day must be a number
- 56 = 31 \* (4 - 3) + 25
- 56 \>= 22
- 56 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2038 - 2021) \* 365 + floor((2038 - 2020) / 4) + 56 - 1, 7) = 6

### check 1 holds(2039, 4, 10)

Clause 21, line 74:

?year = 2039, ?month = 4, ?day = 10, ?first = 2021, ?number = 41

- easter(2039, 4, 10)
- first(2021)
- ?month must be a number
- ?day must be a number
- 41 = 31 \* (4 - 3) + 10
- 41 \>= 22
- 41 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2039 - 2021) \* 365 + floor((2039 - 2020) / 4) + 41 - 1, 7) = 6

### check 1 holds(2040, 4, 1)

Clause 21, line 74:

?year = 2040, ?month = 4, ?day = 1, ?first = 2021, ?number = 32

- easter(2040, 4, 1)
- first(2021)
- ?month must be a number
- ?day must be a number
- 32 = 31 \* (4 - 3) + 1
- 32 \>= 22
- 32 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2040 - 2021) \* 365 + floor((2040 - 2020) / 4) + 32 - 1, 7) = 6

### check 1 holds(2041, 4, 21)

Clause 21, line 74:

?year = 2041, ?month = 4, ?day = 21, ?first = 2021, ?number = 52

- easter(2041, 4, 21)
- first(2021)
- ?month must be a number
- ?day must be a number
- 52 = 31 \* (4 - 3) + 21
- 52 \>= 22
- 52 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2041 - 2021) \* 365 + floor((2041 - 2020) / 4) + 52 - 1, 7) = 6

### check 1 holds(2042, 4, 6)

Clause 21, line 74:

?year = 2042, ?month = 4, ?day = 6, ?first = 2021, ?number = 37

- easter(2042, 4, 6)
- first(2021)
- ?month must be a number
- ?day must be a number
- 37 = 31 \* (4 - 3) + 6
- 37 \>= 22
- 37 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2042 - 2021) \* 365 + floor((2042 - 2020) / 4) + 37 - 1, 7) = 6

### check 1 holds(2043, 3, 29)

Clause 21, line 74:

?year = 2043, ?month = 3, ?day = 29, ?first = 2021, ?number = 29

- easter(2043, 3, 29)
- first(2021)
- ?month must be a number
- ?day must be a number
- 29 = 31 \* (3 - 3) + 29
- 29 \>= 22
- 29 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2043 - 2021) \* 365 + floor((2043 - 2020) / 4) + 29 - 1, 7) = 6

### check 1 holds(2044, 4, 17)

Clause 21, line 74:

?year = 2044, ?month = 4, ?day = 17, ?first = 2021, ?number = 48

- easter(2044, 4, 17)
- first(2021)
- ?month must be a number
- ?day must be a number
- 48 = 31 \* (4 - 3) + 17
- 48 \>= 22
- 48 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2044 - 2021) \* 365 + floor((2044 - 2020) / 4) + 48 - 1, 7) = 6

### check 1 holds(2045, 4, 9)

Clause 21, line 74:

?year = 2045, ?month = 4, ?day = 9, ?first = 2021, ?number = 40

- easter(2045, 4, 9)
- first(2021)
- ?month must be a number
- ?day must be a number
- 40 = 31 \* (4 - 3) + 9
- 40 \>= 22
- 40 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2045 - 2021) \* 365 + floor((2045 - 2020) / 4) + 40 - 1, 7) = 6

### check 1 holds(2046, 3, 25)

Clause 21, line 74:

?year = 2046, ?month = 3, ?day = 25, ?first = 2021, ?number = 25

- easter(2046, 3, 25)
- first(2021)
- ?month must be a number
- ?day must be a number
- 25 = 31 \* (3 - 3) + 25
- 25 \>= 22
- 25 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2046 - 2021) \* 365 + floor((2046 - 2020) / 4) + 25 - 1, 7) = 6

### check 1 holds(2047, 4, 14)

Clause 21, line 74:

?year = 2047, ?month = 4, ?day = 14, ?first = 2021, ?number = 45

- easter(2047, 4, 14)
- first(2021)
- ?month must be a number
- ?day must be a number
- 45 = 31 \* (4 - 3) + 14
- 45 \>= 22
- 45 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2047 - 2021) \* 365 + floor((2047 - 2020) / 4) + 45 - 1, 7) = 6

### check 1 holds(2048, 4, 5)

Clause 21, line 74:

?year = 2048, ?month = 4, ?day = 5, ?first = 2021, ?number = 36

- easter(2048, 4, 5)
- first(2021)
- ?month must be a number
- ?day must be a number
- 36 = 31 \* (4 - 3) + 5
- 36 \>= 22
- 36 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2048 - 2021) \* 365 + floor((2048 - 2020) / 4) + 36 - 1, 7) = 6

### check 1 holds(2049, 4, 18)

Clause 21, line 74:

?year = 2049, ?month = 4, ?day = 18, ?first = 2021, ?number = 49

- easter(2049, 4, 18)
- first(2021)
- ?month must be a number
- ?day must be a number
- 49 = 31 \* (4 - 3) + 18
- 49 \>= 22
- 49 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2049 - 2021) \* 365 + floor((2049 - 2020) / 4) + 49 - 1, 7) = 6

### check 1 holds(2050, 4, 10)

Clause 21, line 74:

?year = 2050, ?month = 4, ?day = 10, ?first = 2021, ?number = 41

- easter(2050, 4, 10)
- first(2021)
- ?month must be a number
- ?day must be a number
- 41 = 31 \* (4 - 3) + 10
- 41 \>= 22
- 41 \<= 56
- ?year must be a number
- ?first must be a number
- mod((2050 - 2021) \* 365 + floor((2050 - 2020) / 4) + 41 - 1, 7) = 6

### check 2 holds(2021, 4, 4)

Clause 25, line 84:

?year = 2021, ?month = 4, ?day = 4, ?first = 2021

- easter(2021, 4, 4)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2021 \>= 2021
- ?year must be a number
- ?first must be a number
- 2021 \< 2021 + 30

### check 2 holds(2022, 4, 17)

Clause 25, line 84:

?year = 2022, ?month = 4, ?day = 17, ?first = 2021

- easter(2022, 4, 17)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2022 \>= 2021
- ?year must be a number
- ?first must be a number
- 2022 \< 2021 + 30

### check 2 holds(2023, 4, 9)

Clause 25, line 84:

?year = 2023, ?month = 4, ?day = 9, ?first = 2021

- easter(2023, 4, 9)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2023 \>= 2021
- ?year must be a number
- ?first must be a number
- 2023 \< 2021 + 30

### check 2 holds(2024, 3, 31)

Clause 25, line 84:

?year = 2024, ?month = 3, ?day = 31, ?first = 2021

- easter(2024, 3, 31)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2024 \>= 2021
- ?year must be a number
- ?first must be a number
- 2024 \< 2021 + 30

### check 2 holds(2025, 4, 20)

Clause 25, line 84:

?year = 2025, ?month = 4, ?day = 20, ?first = 2021

- easter(2025, 4, 20)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2025 \>= 2021
- ?year must be a number
- ?first must be a number
- 2025 \< 2021 + 30

### check 2 holds(2026, 4, 5)

Clause 25, line 84:

?year = 2026, ?month = 4, ?day = 5, ?first = 2021

- easter(2026, 4, 5)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2026 \>= 2021
- ?year must be a number
- ?first must be a number
- 2026 \< 2021 + 30

### check 2 holds(2027, 3, 28)

Clause 25, line 84:

?year = 2027, ?month = 3, ?day = 28, ?first = 2021

- easter(2027, 3, 28)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2027 \>= 2021
- ?year must be a number
- ?first must be a number
- 2027 \< 2021 + 30

### check 2 holds(2028, 4, 16)

Clause 25, line 84:

?year = 2028, ?month = 4, ?day = 16, ?first = 2021

- easter(2028, 4, 16)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2028 \>= 2021
- ?year must be a number
- ?first must be a number
- 2028 \< 2021 + 30

### check 2 holds(2029, 4, 1)

Clause 25, line 84:

?year = 2029, ?month = 4, ?day = 1, ?first = 2021

- easter(2029, 4, 1)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2029 \>= 2021
- ?year must be a number
- ?first must be a number
- 2029 \< 2021 + 30

### check 2 holds(2030, 4, 21)

Clause 25, line 84:

?year = 2030, ?month = 4, ?day = 21, ?first = 2021

- easter(2030, 4, 21)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2030 \>= 2021
- ?year must be a number
- ?first must be a number
- 2030 \< 2021 + 30

### check 2 holds(2031, 4, 13)

Clause 25, line 84:

?year = 2031, ?month = 4, ?day = 13, ?first = 2021

- easter(2031, 4, 13)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2031 \>= 2021
- ?year must be a number
- ?first must be a number
- 2031 \< 2021 + 30

### check 2 holds(2032, 3, 28)

Clause 25, line 84:

?year = 2032, ?month = 3, ?day = 28, ?first = 2021

- easter(2032, 3, 28)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2032 \>= 2021
- ?year must be a number
- ?first must be a number
- 2032 \< 2021 + 30

### check 2 holds(2033, 4, 17)

Clause 25, line 84:

?year = 2033, ?month = 4, ?day = 17, ?first = 2021

- easter(2033, 4, 17)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2033 \>= 2021
- ?year must be a number
- ?first must be a number
- 2033 \< 2021 + 30

### check 2 holds(2034, 4, 9)

Clause 25, line 84:

?year = 2034, ?month = 4, ?day = 9, ?first = 2021

- easter(2034, 4, 9)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2034 \>= 2021
- ?year must be a number
- ?first must be a number
- 2034 \< 2021 + 30

### check 2 holds(2035, 3, 25)

Clause 25, line 84:

?year = 2035, ?month = 3, ?day = 25, ?first = 2021

- easter(2035, 3, 25)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2035 \>= 2021
- ?year must be a number
- ?first must be a number
- 2035 \< 2021 + 30

### check 2 holds(2036, 4, 13)

Clause 25, line 84:

?year = 2036, ?month = 4, ?day = 13, ?first = 2021

- easter(2036, 4, 13)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2036 \>= 2021
- ?year must be a number
- ?first must be a number
- 2036 \< 2021 + 30

### check 2 holds(2037, 4, 5)

Clause 25, line 84:

?year = 2037, ?month = 4, ?day = 5, ?first = 2021

- easter(2037, 4, 5)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2037 \>= 2021
- ?year must be a number
- ?first must be a number
- 2037 \< 2021 + 30

### check 2 holds(2038, 4, 25)

Clause 25, line 84:

?year = 2038, ?month = 4, ?day = 25, ?first = 2021

- easter(2038, 4, 25)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2038 \>= 2021
- ?year must be a number
- ?first must be a number
- 2038 \< 2021 + 30

### check 2 holds(2039, 4, 10)

Clause 25, line 84:

?year = 2039, ?month = 4, ?day = 10, ?first = 2021

- easter(2039, 4, 10)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2039 \>= 2021
- ?year must be a number
- ?first must be a number
- 2039 \< 2021 + 30

### check 2 holds(2040, 4, 1)

Clause 25, line 84:

?year = 2040, ?month = 4, ?day = 1, ?first = 2021

- easter(2040, 4, 1)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2040 \>= 2021
- ?year must be a number
- ?first must be a number
- 2040 \< 2021 + 30

### check 2 holds(2041, 4, 21)

Clause 25, line 84:

?year = 2041, ?month = 4, ?day = 21, ?first = 2021

- easter(2041, 4, 21)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2041 \>= 2021
- ?year must be a number
- ?first must be a number
- 2041 \< 2021 + 30

### check 2 holds(2042, 4, 6)

Clause 25, line 84:

?year = 2042, ?month = 4, ?day = 6, ?first = 2021

- easter(2042, 4, 6)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2042 \>= 2021
- ?year must be a number
- ?first must be a number
- 2042 \< 2021 + 30

### check 2 holds(2043, 3, 29)

Clause 25, line 84:

?year = 2043, ?month = 3, ?day = 29, ?first = 2021

- easter(2043, 3, 29)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2043 \>= 2021
- ?year must be a number
- ?first must be a number
- 2043 \< 2021 + 30

### check 2 holds(2044, 4, 17)

Clause 25, line 84:

?year = 2044, ?month = 4, ?day = 17, ?first = 2021

- easter(2044, 4, 17)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2044 \>= 2021
- ?year must be a number
- ?first must be a number
- 2044 \< 2021 + 30

### check 2 holds(2045, 4, 9)

Clause 25, line 84:

?year = 2045, ?month = 4, ?day = 9, ?first = 2021

- easter(2045, 4, 9)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2045 \>= 2021
- ?year must be a number
- ?first must be a number
- 2045 \< 2021 + 30

### check 2 holds(2046, 3, 25)

Clause 25, line 84:

?year = 2046, ?month = 3, ?day = 25, ?first = 2021

- easter(2046, 3, 25)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2046 \>= 2021
- ?year must be a number
- ?first must be a number
- 2046 \< 2021 + 30

### check 2 holds(2047, 4, 14)

Clause 25, line 84:

?year = 2047, ?month = 4, ?day = 14, ?first = 2021

- easter(2047, 4, 14)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2047 \>= 2021
- ?year must be a number
- ?first must be a number
- 2047 \< 2021 + 30

### check 2 holds(2048, 4, 5)

Clause 25, line 84:

?year = 2048, ?month = 4, ?day = 5, ?first = 2021

- easter(2048, 4, 5)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2048 \>= 2021
- ?year must be a number
- ?first must be a number
- 2048 \< 2021 + 30

### check 2 holds(2049, 4, 18)

Clause 25, line 84:

?year = 2049, ?month = 4, ?day = 18, ?first = 2021

- easter(2049, 4, 18)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2049 \>= 2021
- ?year must be a number
- ?first must be a number
- 2049 \< 2021 + 30

### check 2 holds(2050, 4, 10)

Clause 25, line 84:

?year = 2050, ?month = 4, ?day = 10, ?first = 2021

- easter(2050, 4, 10)
- first(2021)
- ?year must be a number or a date
- ?first must be a number or a date
- 2050 \>= 2021
- ?year must be a number
- ?first must be a number
- 2050 \< 2021 + 30

## Derived facts

### question 1(?A, ?B, ?C)

- question 1(2021, 4, 4)
- question 1(2022, 4, 17)
- question 1(2023, 4, 9)
- question 1(2024, 3, 31)
- question 1(2025, 4, 20)
- question 1(2026, 4, 5)
- question 1(2027, 3, 28)
- question 1(2028, 4, 16)
- question 1(2029, 4, 1)
- question 1(2030, 4, 21)
- question 1(2031, 4, 13)
- question 1(2032, 3, 28)
- question 1(2033, 4, 17)
- question 1(2034, 4, 9)
- question 1(2035, 3, 25)
- question 1(2036, 4, 13)
- question 1(2037, 4, 5)
- question 1(2038, 4, 25)
- question 1(2039, 4, 10)
- question 1(2040, 4, 1)
- question 1(2041, 4, 21)
- question 1(2042, 4, 6)
- question 1(2043, 3, 29)
- question 1(2044, 4, 17)
- question 1(2045, 4, 9)
- question 1(2046, 3, 25)
- question 1(2047, 4, 14)
- question 1(2048, 4, 5)
- question 1(2049, 4, 18)
- question 1(2050, 4, 10)

### easter(?A, ?B, ?C)

- easter(2021, 4, 4)
- easter(2022, 4, 17)
- easter(2023, 4, 9)
- easter(2024, 3, 31)
- easter(2025, 4, 20)
- easter(2026, 4, 5)
- easter(2027, 3, 28)
- easter(2028, 4, 16)
- easter(2029, 4, 1)
- easter(2030, 4, 21)
- easter(2031, 4, 13)
- easter(2032, 3, 28)
- easter(2033, 4, 17)
- easter(2034, 4, 9)
- easter(2035, 3, 25)
- easter(2036, 4, 13)
- easter(2037, 4, 5)
- easter(2038, 4, 25)
- easter(2039, 4, 10)
- easter(2040, 4, 1)
- easter(2041, 4, 21)
- easter(2042, 4, 6)
- easter(2043, 3, 29)
- easter(2044, 4, 17)
- easter(2045, 4, 9)
- easter(2046, 3, 25)
- easter(2047, 4, 14)
- easter(2048, 4, 5)
- easter(2049, 4, 18)
- easter(2050, 4, 10)

### sunday(?A, ?B, ?C)

- sunday(2021, 7, 6)
- sunday(2022, 26, 0)
- sunday(2023, 15, 3)
- sunday(2024, 4, 5)
- sunday(2025, 23, 6)
- sunday(2026, 12, 2)
- sunday(2027, 1, 5)
- sunday(2028, 20, 5)
- sunday(2029, 9, 1)
- sunday(2030, 28, 2)
- sunday(2031, 17, 5)
- sunday(2032, 6, 0)
- sunday(2033, 24, 2)
- sunday(2034, 13, 5)
- sunday(2035, 2, 1)
- sunday(2036, 21, 1)
- sunday(2037, 10, 4)
- sunday(2038, 29, 5)
- sunday(2039, 18, 1)
- sunday(2040, 7, 3)
- sunday(2041, 26, 4)
- sunday(2042, 15, 0)
- sunday(2043, 4, 3)
- sunday(2044, 23, 3)
- sunday(2045, 12, 6)
- sunday(2046, 1, 2)
- sunday(2047, 20, 3)
- sunday(2048, 9, 5)
- sunday(2049, 28, 6)
- sunday(2050, 17, 2)

### moon(?A, ?B, ?C, ?D)

- moon(2021, 20, 21, 7)
- moon(2022, 20, 22, 26)
- moon(2023, 20, 23, 15)
- moon(2024, 20, 24, 4)
- moon(2025, 20, 25, 23)
- moon(2026, 20, 26, 12)
- moon(2027, 20, 27, 1)
- moon(2028, 20, 28, 20)
- moon(2029, 20, 29, 9)
- moon(2030, 20, 30, 28)
- moon(2031, 20, 31, 17)
- moon(2032, 20, 32, 6)
- moon(2033, 20, 33, 24)
- moon(2034, 20, 34, 13)
- moon(2035, 20, 35, 2)
- moon(2036, 20, 36, 21)
- moon(2037, 20, 37, 10)
- moon(2038, 20, 38, 29)
- moon(2039, 20, 39, 18)
- moon(2040, 20, 40, 7)
- moon(2041, 20, 41, 26)
- moon(2042, 20, 42, 15)
- moon(2043, 20, 43, 4)
- moon(2044, 20, 44, 23)
- moon(2045, 20, 45, 12)
- moon(2046, 20, 46, 1)
- moon(2047, 20, 47, 20)
- moon(2048, 20, 48, 9)
- moon(2049, 20, 49, 28)
- moon(2050, 20, 50, 17)

### year(?A)

- year(2021)
- year(2022)
- year(2023)
- year(2024)
- year(2025)
- year(2026)
- year(2027)
- year(2028)
- year(2029)
- year(2030)
- year(2031)
- year(2032)
- year(2033)
- year(2034)
- year(2035)
- year(2036)
- year(2037)
- year(2038)
- year(2039)
- year(2040)
- year(2041)
- year(2042)
- year(2043)
- year(2044)
- year(2045)
- year(2046)
- year(2047)
- year(2048)
- year(2049)
- year(2050)

### check 1 holds(?A, ?B, ?C)

- check 1 holds(2021, 4, 4)
- check 1 holds(2022, 4, 17)
- check 1 holds(2023, 4, 9)
- check 1 holds(2024, 3, 31)
- check 1 holds(2025, 4, 20)
- check 1 holds(2026, 4, 5)
- check 1 holds(2027, 3, 28)
- check 1 holds(2028, 4, 16)
- check 1 holds(2029, 4, 1)
- check 1 holds(2030, 4, 21)
- check 1 holds(2031, 4, 13)
- check 1 holds(2032, 3, 28)
- check 1 holds(2033, 4, 17)
- check 1 holds(2034, 4, 9)
- check 1 holds(2035, 3, 25)
- check 1 holds(2036, 4, 13)
- check 1 holds(2037, 4, 5)
- check 1 holds(2038, 4, 25)
- check 1 holds(2039, 4, 10)
- check 1 holds(2040, 4, 1)
- check 1 holds(2041, 4, 21)
- check 1 holds(2042, 4, 6)
- check 1 holds(2043, 3, 29)
- check 1 holds(2044, 4, 17)
- check 1 holds(2045, 4, 9)
- check 1 holds(2046, 3, 25)
- check 1 holds(2047, 4, 14)
- check 1 holds(2048, 4, 5)
- check 1 holds(2049, 4, 18)
- check 1 holds(2050, 4, 10)

### check 1 fails(?A, ?B, ?C)

No answers.

### check 2 holds(?A, ?B, ?C)

- check 2 holds(2021, 4, 4)
- check 2 holds(2022, 4, 17)
- check 2 holds(2023, 4, 9)
- check 2 holds(2024, 3, 31)
- check 2 holds(2025, 4, 20)
- check 2 holds(2026, 4, 5)
- check 2 holds(2027, 3, 28)
- check 2 holds(2028, 4, 16)
- check 2 holds(2029, 4, 1)
- check 2 holds(2030, 4, 21)
- check 2 holds(2031, 4, 13)
- check 2 holds(2032, 3, 28)
- check 2 holds(2033, 4, 17)
- check 2 holds(2034, 4, 9)
- check 2 holds(2035, 3, 25)
- check 2 holds(2036, 4, 13)
- check 2 holds(2037, 4, 5)
- check 2 holds(2038, 4, 25)
- check 2 holds(2039, 4, 10)
- check 2 holds(2040, 4, 1)
- check 2 holds(2041, 4, 21)
- check 2 holds(2042, 4, 6)
- check 2 holds(2043, 3, 29)
- check 2 holds(2044, 4, 17)
- check 2 holds(2045, 4, 9)
- check 2 holds(2046, 3, 25)
- check 2 holds(2047, 4, 14)
- check 2 holds(2048, 4, 5)
- check 2 holds(2049, 4, 18)
- check 2 holds(2050, 4, 10)

### check 2 fails(?A, ?B, ?C)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1(2021, 4, 4)
- question 1(2022, 4, 17)
- question 1(2023, 4, 9)
- question 1(2024, 3, 31)
- question 1(2025, 4, 20)
- question 1(2026, 4, 5)
- question 1(2027, 3, 28)
- question 1(2028, 4, 16)
- question 1(2029, 4, 1)
- question 1(2030, 4, 21)
- question 1(2031, 4, 13)
- question 1(2032, 3, 28)
- question 1(2033, 4, 17)
- question 1(2034, 4, 9)
- question 1(2035, 3, 25)
- question 1(2036, 4, 13)
- question 1(2037, 4, 5)
- question 1(2038, 4, 25)
- question 1(2039, 4, 10)
- question 1(2040, 4, 1)
- question 1(2041, 4, 21)
- question 1(2042, 4, 6)
- question 1(2043, 3, 29)
- question 1(2044, 4, 17)
- question 1(2045, 4, 9)
- question 1(2046, 3, 25)
- question 1(2047, 4, 14)
- question 1(2048, 4, 5)
- question 1(2049, 4, 18)
- question 1(2050, 4, 10)

### easter(?D, ?E, ?F)

- easter(2021, 4, 4)
- easter(2022, 4, 17)
- easter(2023, 4, 9)
- easter(2024, 3, 31)
- easter(2025, 4, 20)
- easter(2026, 4, 5)
- easter(2027, 3, 28)
- easter(2028, 4, 16)
- easter(2029, 4, 1)
- easter(2030, 4, 21)
- easter(2031, 4, 13)
- easter(2032, 3, 28)
- easter(2033, 4, 17)
- easter(2034, 4, 9)
- easter(2035, 3, 25)
- easter(2036, 4, 13)
- easter(2037, 4, 5)
- easter(2038, 4, 25)
- easter(2039, 4, 10)
- easter(2040, 4, 1)
- easter(2041, 4, 21)
- easter(2042, 4, 6)
- easter(2043, 3, 29)
- easter(2044, 4, 17)
- easter(2045, 4, 9)
- easter(2046, 3, 25)
- easter(2047, 4, 14)
- easter(2048, 4, 5)
- easter(2049, 4, 18)
- easter(2050, 4, 10)

### sunday(?G, ?H, ?I)

- sunday(2021, 7, 6)
- sunday(2022, 26, 0)
- sunday(2023, 15, 3)
- sunday(2024, 4, 5)
- sunday(2025, 23, 6)
- sunday(2026, 12, 2)
- sunday(2027, 1, 5)
- sunday(2028, 20, 5)
- sunday(2029, 9, 1)
- sunday(2030, 28, 2)
- sunday(2031, 17, 5)
- sunday(2032, 6, 0)
- sunday(2033, 24, 2)
- sunday(2034, 13, 5)
- sunday(2035, 2, 1)
- sunday(2036, 21, 1)
- sunday(2037, 10, 4)
- sunday(2038, 29, 5)
- sunday(2039, 18, 1)
- sunday(2040, 7, 3)
- sunday(2041, 26, 4)
- sunday(2042, 15, 0)
- sunday(2043, 4, 3)
- sunday(2044, 23, 3)
- sunday(2045, 12, 6)
- sunday(2046, 1, 2)
- sunday(2047, 20, 3)
- sunday(2048, 9, 5)
- sunday(2049, 28, 6)
- sunday(2050, 17, 2)

### md:number(2021)

Yes.

### md:number(7)

Yes.

### md:number(6)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451))`, ?K)

- md:eval(`floor(div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451)`\], ?L)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451)`\], \[0.4789356984478935698447893569844789\])

### md:eval(`div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451)`, ?M)

- md:eval(`div(struct('md:native', add(add(mod(2021, 19), mul(11, 7)), mul(22, 6)), [2021, 7, 6]), 451)`, 0.4789356984478935698447893569844789)

### md:eval\_args(\[md:native(`add(add(mod(2021, 19), mul(11, 7)), mul(22, 6))`, \[2021, 7, 6\]), 451\], ?N)

- md:eval\_args(\[md:native(`add(add(mod(2021, 19), mul(11, 7)), mul(22, 6))`, \[2021, 7, 6\]), 451\], \[216, 451\])

### md:eval(md:native(`add(add(mod(2021, 19), mul(11, 7)), mul(22, 6))`, \[2021, 7, 6\]), ?O)

- md:eval(md:native(`add(add(mod(2021, 19), mul(11, 7)), mul(22, 6))`, \[2021, 7, 6\]), 216)

### md:all\_native(\[2021, 7, 6\])

Yes.

### md:all\_native(\[6\])

Yes.

### md:apply(div, \[216, 451\], ?P)

- md:apply(div, \[216, 451\], 0.4789356984478935698447893569844789)

### md:calculate(div, \[216, 451\], ?Q)

- md:calculate(div, \[216, 451\], 0.4789356984478935698447893569844789)

### md:srl\_calculate(div, `decimal(216, 0)`, `decimal(451, 0)`, `decimal(R, S)`)

- md:srl\_calculate(div, `decimal(216, 0)`, `decimal(451, 0)`, 0.4789356984478935698447893569844789)

### md:srl\_decimal\_places(451, 216, ?T)

- md:srl\_decimal\_places(451, 216, 34)

### md:srl\_decimal\_factors(451, 2, 0, ?U, ?V)

- md:srl\_decimal\_factors(451, 2, 0, 451, 0)

### md:srl\_decimal\_factors\_(451, 2, 0, ?W, ?X)

- md:srl\_decimal\_factors\_(451, 2, 0, 451, 0)

### md:srl\_decimal\_factors(451, 5, 0, ?Y, ?Z)

- md:srl\_decimal\_factors(451, 5, 0, 451, 0)

### md:srl\_decimal\_factors\_(451, 5, 0, ?A1, ?B1)

- md:srl\_decimal\_factors\_(451, 5, 0, 451, 0)

### md:srl\_decimal\_precision(451, 216, 451, 0, 0, ?C1)

- md:srl\_decimal\_precision(451, 216, 451, 0, 0, 34)

### md:srl\_length(\["2", "1", "6"\], ?D1)

- md:srl\_length(\["2", "1", "6"\], 3)

### md:srl\_length\_(\["2", "1", "6"\], 0, ?E1)

- md:srl\_length\_(\["2", "1", "6"\], 0, 3)

### md:srl\_length\_(\["1", "6"\], 1, ?F1)

- md:srl\_length\_(\["1", "6"\], 1, 3)

### md:srl\_length\_(\["6"\], 2, ?G1)

- md:srl\_length\_(\["6"\], 2, 3)

### md:srl\_length\_("\[\]", 3, ?H1)

- md:srl\_length\_("\[\]", 3, 3)

### md:srl\_length(\["4", "5", "1"\], ?I1)

- md:srl\_length(\["4", "5", "1"\], 3)

### md:srl\_length\_(\["4", "5", "1"\], 0, ?J1)

- md:srl\_length\_(\["4", "5", "1"\], 0, 3)

### md:srl\_length\_(\["5", "1"\], 1, ?K1)

- md:srl\_length\_(\["5", "1"\], 1, 3)

### md:srl\_length\_(\["1"\], 2, ?L1)

- md:srl\_length\_(\["1"\], 2, 3)

### md:srl\_decimal\_round(4789356984478935698447893569844789, 161, 451, ?M1)

- md:srl\_decimal\_round(4789356984478935698447893569844789, 161, 451, 4789356984478935698447893569844789)

### md:srl\_decimal\_round\_(-129, 4789356984478935698447893569844789, ?N1)

- md:srl\_decimal\_round\_(-129, 4789356984478935698447893569844789, 4789356984478935698447893569844789)

### md:srl\_decimal\_quotient\_sign(216, 451, 4789356984478935698447893569844789, ?O1)

- md:srl\_decimal\_quotient\_sign(216, 451, 4789356984478935698447893569844789, 4789356984478935698447893569844789)

### md:srl\_float\_operand(`decimal(216, 0)`)

No.

### md:shortest(4789356984478935698447893569844789, 34, ?P1)

- md:shortest(4789356984478935698447893569844789, 34, 0.4789356984478935698447893569844789)

### md:apply(floor, \[0.4789356984478935698447893569844789\], ?Q1)

- md:apply(floor, \[0.4789356984478935698447893569844789\], 0)

### md:calculate(floor, \[0.4789356984478935698447893569844789\], ?R1)

- md:calculate(floor, \[0.4789356984478935698447893569844789\], 0)

### md:srl\_unary(floor, 0.4789356984478935698447893569844789, ?S1)

- md:srl\_unary(floor, 0.4789356984478935698447893569844789, 0)

### md:srl\_float\_operand(0.4789356984478935698447893569844789)

No.

### md:is(?T1, md:native(`add(sub(add(7, 6), mul(7, 0)), 114)`, \[7, 6, 0\]))

- md:is(127, md:native(`add(sub(add(7, 6), mul(7, 0)), 114)`, \[7, 6, 0\]))

### md:eval(md:native(`add(sub(add(7, 6), mul(7, 0)), 114)`, \[7, 6, 0\]), ?U1)

- md:eval(md:native(`add(sub(add(7, 6), mul(7, 0)), 114)`, \[7, 6, 0\]), 127)

### md:all\_native(\[7, 6, 0\])

Yes.

### md:all\_native(\[0\])

Yes.

### md:is(?V1, `floor(div(127, 31))`)

- md:is(4, `floor(div(127, 31))`)

### md:eval(`floor(div(127, 31))`, ?W1)

- md:eval(`floor(div(127, 31))`, 4)

### md:eval\_args(\[`div(127, 31)`\], ?X1)

- md:eval\_args(\[`div(127, 31)`\], \[4.096774193548387096774193548387097\])

### md:eval(`div(127, 31)`, ?Y1)

- md:eval(`div(127, 31)`, 4.096774193548387096774193548387097)

### md:eval\_args(\[127, 31\], ?Z1)

- md:eval\_args(\[127, 31\], \[127, 31\])

### md:apply(div, \[127, 31\], ?A2)

- md:apply(div, \[127, 31\], 4.096774193548387096774193548387097)

### md:calculate(div, \[127, 31\], ?B2)

- md:calculate(div, \[127, 31\], 4.096774193548387096774193548387097)

### md:srl\_calculate(div, `decimal(127, 0)`, `decimal(31, 0)`, `decimal(C2, D2)`)

- md:srl\_calculate(div, `decimal(127, 0)`, `decimal(31, 0)`, 4.096774193548387096774193548387097)

### md:srl\_decimal\_places(31, 127, ?E2)

- md:srl\_decimal\_places(31, 127, 33)

### md:srl\_decimal\_factors(31, 2, 0, ?F2, ?G2)

- md:srl\_decimal\_factors(31, 2, 0, 31, 0)

### md:srl\_decimal\_factors\_(31, 2, 0, ?H2, ?I2)

- md:srl\_decimal\_factors\_(31, 2, 0, 31, 0)

### md:srl\_decimal\_factors(31, 5, 0, ?J2, ?K2)

- md:srl\_decimal\_factors(31, 5, 0, 31, 0)

### md:srl\_decimal\_factors\_(31, 5, 0, ?L2, ?M2)

- md:srl\_decimal\_factors\_(31, 5, 0, 31, 0)

### md:srl\_decimal\_precision(31, 127, 31, 0, 0, ?N2)

- md:srl\_decimal\_precision(31, 127, 31, 0, 0, 33)

### md:srl\_length(\["1", "2", "7"\], ?O2)

- md:srl\_length(\["1", "2", "7"\], 3)

### md:srl\_length\_(\["1", "2", "7"\], 0, ?P2)

- md:srl\_length\_(\["1", "2", "7"\], 0, 3)

### md:srl\_length\_(\["2", "7"\], 1, ?Q2)

- md:srl\_length\_(\["2", "7"\], 1, 3)

### md:srl\_length\_(\["7"\], 2, ?R2)

- md:srl\_length\_(\["7"\], 2, 3)

### md:srl\_length(\["3", "1"\], ?S2)

- md:srl\_length(\["3", "1"\], 2)

### md:srl\_length\_(\["3", "1"\], 0, ?T2)

- md:srl\_length\_(\["3", "1"\], 0, 2)

### md:srl\_length\_(\["1"\], 1, ?U2)

- md:srl\_length\_(\["1"\], 1, 2)

### md:srl\_length\_("\[\]", 2, ?V2)

- md:srl\_length\_("\[\]", 2, 2)

### md:srl\_decimal\_round(4096774193548387096774193548387096, 24, 31, ?W2)

- md:srl\_decimal\_round(4096774193548387096774193548387096, 24, 31, 4096774193548387096774193548387097)

### md:srl\_decimal\_round\_(17, 4096774193548387096774193548387096, ?X2)

- md:srl\_decimal\_round\_(17, 4096774193548387096774193548387096, 4096774193548387096774193548387097)

### md:srl\_decimal\_quotient\_sign(127, 31, 4096774193548387096774193548387097, ?Y2)

- md:srl\_decimal\_quotient\_sign(127, 31, 4096774193548387096774193548387097, 4096774193548387096774193548387097)

### md:srl\_float\_operand(`decimal(127, 0)`)

No.

### md:shortest(4096774193548387096774193548387097, 33, ?Z2)

- md:shortest(4096774193548387096774193548387097, 33, 4.096774193548387096774193548387097)

### md:apply(floor, \[4.096774193548387096774193548387097\], ?A3)

- md:apply(floor, \[4.096774193548387096774193548387097\], 4)

### md:calculate(floor, \[4.096774193548387096774193548387097\], ?B3)

- md:calculate(floor, \[4.096774193548387096774193548387097\], 4)

### md:srl\_unary(floor, 4.096774193548387096774193548387097, ?C3)

- md:srl\_unary(floor, 4.096774193548387096774193548387097, 4)

### md:srl\_float\_operand(4.096774193548387096774193548387097)

No.

### md:is(?D3, md:native(`add(mod(127, 31), 1)`, \[127\]))

- md:is(4, md:native(`add(mod(127, 31), 1)`, \[127\]))

### md:eval(md:native(`add(mod(127, 31), 1)`, \[127\]), ?E3)

- md:eval(md:native(`add(mod(127, 31), 1)`, \[127\]), 4)

### md:all\_native(\[127\])

Yes.

### md:number(2022)

Yes.

### md:number(26)

Yes.

### md:number(0)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451))`, ?F3)

- md:eval(`floor(div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451)`\], ?G3)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451)`\], \[0.6518847006651884700665188470066519\])

### md:eval(`div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451)`, ?H3)

- md:eval(`div(struct('md:native', add(add(mod(2022, 19), mul(11, 26)), mul(22, 0)), [2022, 26, 0]), 451)`, 0.6518847006651884700665188470066519)

### md:eval\_args(\[md:native(`add(add(mod(2022, 19), mul(11, 26)), mul(22, 0))`, \[2022, 26, 0\]), 451\], ?I3)

- md:eval\_args(\[md:native(`add(add(mod(2022, 19), mul(11, 26)), mul(22, 0))`, \[2022, 26, 0\]), 451\], \[294, 451\])

### md:eval(md:native(`add(add(mod(2022, 19), mul(11, 26)), mul(22, 0))`, \[2022, 26, 0\]), ?J3)

- md:eval(md:native(`add(add(mod(2022, 19), mul(11, 26)), mul(22, 0))`, \[2022, 26, 0\]), 294)

### md:all\_native(\[2022, 26, 0\])

Yes.

### md:apply(div, \[294, 451\], ?K3)

- md:apply(div, \[294, 451\], 0.6518847006651884700665188470066519)

### md:calculate(div, \[294, 451\], ?L3)

- md:calculate(div, \[294, 451\], 0.6518847006651884700665188470066519)

### md:srl\_calculate(div, `decimal(294, 0)`, `decimal(451, 0)`, `decimal(M3, N3)`)

- md:srl\_calculate(div, `decimal(294, 0)`, `decimal(451, 0)`, 0.6518847006651884700665188470066519)

### md:srl\_decimal\_places(451, 294, ?O3)

- md:srl\_decimal\_places(451, 294, 34)

### md:srl\_decimal\_precision(451, 294, 451, 0, 0, ?P3)

- md:srl\_decimal\_precision(451, 294, 451, 0, 0, 34)

### md:srl\_length(\["2", "9", "4"\], ?Q3)

- md:srl\_length(\["2", "9", "4"\], 3)

### md:srl\_length\_(\["2", "9", "4"\], 0, ?R3)

- md:srl\_length\_(\["2", "9", "4"\], 0, 3)

### md:srl\_length\_(\["9", "4"\], 1, ?S3)

- md:srl\_length\_(\["9", "4"\], 1, 3)

### md:srl\_length\_(\["4"\], 2, ?T3)

- md:srl\_length\_(\["4"\], 2, 3)

### md:srl\_decimal\_round(6518847006651884700665188470066518, 382, 451, ?U3)

- md:srl\_decimal\_round(6518847006651884700665188470066518, 382, 451, 6518847006651884700665188470066519)

### md:srl\_decimal\_round\_(313, 6518847006651884700665188470066518, ?V3)

- md:srl\_decimal\_round\_(313, 6518847006651884700665188470066518, 6518847006651884700665188470066519)

### md:srl\_decimal\_quotient\_sign(294, 451, 6518847006651884700665188470066519, ?W3)

- md:srl\_decimal\_quotient\_sign(294, 451, 6518847006651884700665188470066519, 6518847006651884700665188470066519)

### md:srl\_float\_operand(`decimal(294, 0)`)

No.

### md:shortest(6518847006651884700665188470066519, 34, ?X3)

- md:shortest(6518847006651884700665188470066519, 34, 0.6518847006651884700665188470066519)

### md:apply(floor, \[0.6518847006651884700665188470066519\], ?Y3)

- md:apply(floor, \[0.6518847006651884700665188470066519\], 0)

### md:calculate(floor, \[0.6518847006651884700665188470066519\], ?Z3)

- md:calculate(floor, \[0.6518847006651884700665188470066519\], 0)

### md:srl\_unary(floor, 0.6518847006651884700665188470066519, ?A4)

- md:srl\_unary(floor, 0.6518847006651884700665188470066519, 0)

### md:srl\_float\_operand(0.6518847006651884700665188470066519)

No.

### md:is(?T1, md:native(`add(sub(add(26, 0), mul(7, 0)), 114)`, \[26, 0, 0\]))

- md:is(140, md:native(`add(sub(add(26, 0), mul(7, 0)), 114)`, \[26, 0, 0\]))

### md:eval(md:native(`add(sub(add(26, 0), mul(7, 0)), 114)`, \[26, 0, 0\]), ?B4)

- md:eval(md:native(`add(sub(add(26, 0), mul(7, 0)), 114)`, \[26, 0, 0\]), 140)

### md:all\_native(\[26, 0, 0\])

Yes.

### md:is(?V1, `floor(div(140, 31))`)

- md:is(4, `floor(div(140, 31))`)

### md:eval(`floor(div(140, 31))`, ?C4)

- md:eval(`floor(div(140, 31))`, 4)

### md:eval\_args(\[`div(140, 31)`\], ?D4)

- md:eval\_args(\[`div(140, 31)`\], \[4.516129032258064516129032258064516\])

### md:eval(`div(140, 31)`, ?E4)

- md:eval(`div(140, 31)`, 4.516129032258064516129032258064516)

### md:eval\_args(\[140, 31\], ?F4)

- md:eval\_args(\[140, 31\], \[140, 31\])

### md:apply(div, \[140, 31\], ?G4)

- md:apply(div, \[140, 31\], 4.516129032258064516129032258064516)

### md:calculate(div, \[140, 31\], ?H4)

- md:calculate(div, \[140, 31\], 4.516129032258064516129032258064516)

### md:srl\_calculate(div, `decimal(140, 0)`, `decimal(31, 0)`, `decimal(I4, J4)`)

- md:srl\_calculate(div, `decimal(140, 0)`, `decimal(31, 0)`, 4.516129032258064516129032258064516)

### md:srl\_decimal\_places(31, 140, ?K4)

- md:srl\_decimal\_places(31, 140, 33)

### md:srl\_decimal\_precision(31, 140, 31, 0, 0, ?L4)

- md:srl\_decimal\_precision(31, 140, 31, 0, 0, 33)

### md:srl\_length(\["1", "4", "0"\], ?M4)

- md:srl\_length(\["1", "4", "0"\], 3)

### md:srl\_length\_(\["1", "4", "0"\], 0, ?N4)

- md:srl\_length\_(\["1", "4", "0"\], 0, 3)

### md:srl\_length\_(\["4", "0"\], 1, ?O4)

- md:srl\_length\_(\["4", "0"\], 1, 3)

### md:srl\_length\_(\["0"\], 2, ?P4)

- md:srl\_length\_(\["0"\], 2, 3)

### md:srl\_decimal\_round(4516129032258064516129032258064516, 4, 31, ?Q4)

- md:srl\_decimal\_round(4516129032258064516129032258064516, 4, 31, 4516129032258064516129032258064516)

### md:srl\_decimal\_round\_(-23, 4516129032258064516129032258064516, ?R4)

- md:srl\_decimal\_round\_(-23, 4516129032258064516129032258064516, 4516129032258064516129032258064516)

### md:srl\_decimal\_quotient\_sign(140, 31, 4516129032258064516129032258064516, ?S4)

- md:srl\_decimal\_quotient\_sign(140, 31, 4516129032258064516129032258064516, 4516129032258064516129032258064516)

### md:srl\_float\_operand(`decimal(140, 0)`)

No.

### md:shortest(4516129032258064516129032258064516, 33, ?T4)

- md:shortest(4516129032258064516129032258064516, 33, 4.516129032258064516129032258064516)

### md:apply(floor, \[4.516129032258064516129032258064516\], ?U4)

- md:apply(floor, \[4.516129032258064516129032258064516\], 4)

### md:calculate(floor, \[4.516129032258064516129032258064516\], ?V4)

- md:calculate(floor, \[4.516129032258064516129032258064516\], 4)

### md:srl\_unary(floor, 4.516129032258064516129032258064516, ?W4)

- md:srl\_unary(floor, 4.516129032258064516129032258064516, 4)

### md:srl\_float\_operand(4.516129032258064516129032258064516)

No.

### md:is(?D3, md:native(`add(mod(140, 31), 1)`, \[140\]))

- md:is(17, md:native(`add(mod(140, 31), 1)`, \[140\]))

### md:eval(md:native(`add(mod(140, 31), 1)`, \[140\]), ?X4)

- md:eval(md:native(`add(mod(140, 31), 1)`, \[140\]), 17)

### md:all\_native(\[140\])

Yes.

### md:number(2023)

Yes.

### md:number(15)

Yes.

### md:number(3)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451))`, ?Y4)

- md:eval(`floor(div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451)`\], ?Z4)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451)`\], \[0.5321507760532150776053215077605322\])

### md:eval(`div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451)`, ?A5)

- md:eval(`div(struct('md:native', add(add(mod(2023, 19), mul(11, 15)), mul(22, 3)), [2023, 15, 3]), 451)`, 0.5321507760532150776053215077605322)

### md:eval\_args(\[md:native(`add(add(mod(2023, 19), mul(11, 15)), mul(22, 3))`, \[2023, 15, 3\]), 451\], ?B5)

- md:eval\_args(\[md:native(`add(add(mod(2023, 19), mul(11, 15)), mul(22, 3))`, \[2023, 15, 3\]), 451\], \[240, 451\])

### md:eval(md:native(`add(add(mod(2023, 19), mul(11, 15)), mul(22, 3))`, \[2023, 15, 3\]), ?C5)

- md:eval(md:native(`add(add(mod(2023, 19), mul(11, 15)), mul(22, 3))`, \[2023, 15, 3\]), 240)

### md:all\_native(\[2023, 15, 3\])

Yes.

### md:all\_native(\[3\])

Yes.

### md:apply(div, \[240, 451\], ?D5)

- md:apply(div, \[240, 451\], 0.5321507760532150776053215077605322)

### md:calculate(div, \[240, 451\], ?E5)

- md:calculate(div, \[240, 451\], 0.5321507760532150776053215077605322)

### md:srl\_calculate(div, `decimal(240, 0)`, `decimal(451, 0)`, `decimal(F5, G5)`)

- md:srl\_calculate(div, `decimal(240, 0)`, `decimal(451, 0)`, 0.5321507760532150776053215077605322)

### md:srl\_decimal\_places(451, 240, ?H5)

- md:srl\_decimal\_places(451, 240, 34)

### md:srl\_decimal\_precision(451, 240, 451, 0, 0, ?I5)

- md:srl\_decimal\_precision(451, 240, 451, 0, 0, 34)

### md:srl\_length(\["2", "4", "0"\], ?J5)

- md:srl\_length(\["2", "4", "0"\], 3)

### md:srl\_length\_(\["2", "4", "0"\], 0, ?K5)

- md:srl\_length\_(\["2", "4", "0"\], 0, 3)

### md:srl\_decimal\_round(5321507760532150776053215077605321, 229, 451, ?L5)

- md:srl\_decimal\_round(5321507760532150776053215077605321, 229, 451, 5321507760532150776053215077605322)

### md:srl\_decimal\_round\_(7, 5321507760532150776053215077605321, ?M5)

- md:srl\_decimal\_round\_(7, 5321507760532150776053215077605321, 5321507760532150776053215077605322)

### md:srl\_decimal\_quotient\_sign(240, 451, 5321507760532150776053215077605322, ?N5)

- md:srl\_decimal\_quotient\_sign(240, 451, 5321507760532150776053215077605322, 5321507760532150776053215077605322)

### md:srl\_float\_operand(`decimal(240, 0)`)

No.

### md:shortest(5321507760532150776053215077605322, 34, ?O5)

- md:shortest(5321507760532150776053215077605322, 34, 0.5321507760532150776053215077605322)

### md:apply(floor, \[0.5321507760532150776053215077605322\], ?P5)

- md:apply(floor, \[0.5321507760532150776053215077605322\], 0)

### md:calculate(floor, \[0.5321507760532150776053215077605322\], ?Q5)

- md:calculate(floor, \[0.5321507760532150776053215077605322\], 0)

### md:srl\_unary(floor, 0.5321507760532150776053215077605322, ?R5)

- md:srl\_unary(floor, 0.5321507760532150776053215077605322, 0)

### md:srl\_float\_operand(0.5321507760532150776053215077605322)

No.

### md:is(?T1, md:native(`add(sub(add(15, 3), mul(7, 0)), 114)`, \[15, 3, 0\]))

- md:is(132, md:native(`add(sub(add(15, 3), mul(7, 0)), 114)`, \[15, 3, 0\]))

### md:eval(md:native(`add(sub(add(15, 3), mul(7, 0)), 114)`, \[15, 3, 0\]), ?S5)

- md:eval(md:native(`add(sub(add(15, 3), mul(7, 0)), 114)`, \[15, 3, 0\]), 132)

### md:all\_native(\[15, 3, 0\])

Yes.

### md:is(?V1, `floor(div(132, 31))`)

- md:is(4, `floor(div(132, 31))`)

### md:eval(`floor(div(132, 31))`, ?T5)

- md:eval(`floor(div(132, 31))`, 4)

### md:eval\_args(\[`div(132, 31)`\], ?U5)

- md:eval\_args(\[`div(132, 31)`\], \[4.258064516129032258064516129032258\])

### md:eval(`div(132, 31)`, ?V5)

- md:eval(`div(132, 31)`, 4.258064516129032258064516129032258)

### md:eval\_args(\[132, 31\], ?W5)

- md:eval\_args(\[132, 31\], \[132, 31\])

### md:apply(div, \[132, 31\], ?X5)

- md:apply(div, \[132, 31\], 4.258064516129032258064516129032258)

### md:calculate(div, \[132, 31\], ?Y5)

- md:calculate(div, \[132, 31\], 4.258064516129032258064516129032258)

### md:srl\_calculate(div, `decimal(132, 0)`, `decimal(31, 0)`, `decimal(Z5, A6)`)

- md:srl\_calculate(div, `decimal(132, 0)`, `decimal(31, 0)`, 4.258064516129032258064516129032258)

### md:srl\_decimal\_places(31, 132, ?B6)

- md:srl\_decimal\_places(31, 132, 33)

### md:srl\_decimal\_precision(31, 132, 31, 0, 0, ?C6)

- md:srl\_decimal\_precision(31, 132, 31, 0, 0, 33)

### md:srl\_length(\["1", "3", "2"\], ?D6)

- md:srl\_length(\["1", "3", "2"\], 3)

### md:srl\_length\_(\["1", "3", "2"\], 0, ?E6)

- md:srl\_length\_(\["1", "3", "2"\], 0, 3)

### md:srl\_length\_(\["3", "2"\], 1, ?F6)

- md:srl\_length\_(\["3", "2"\], 1, 3)

### md:srl\_length\_(\["2"\], 2, ?G6)

- md:srl\_length\_(\["2"\], 2, 3)

### md:srl\_decimal\_round(4258064516129032258064516129032258, 2, 31, ?H6)

- md:srl\_decimal\_round(4258064516129032258064516129032258, 2, 31, 4258064516129032258064516129032258)

### md:srl\_decimal\_round\_(-27, 4258064516129032258064516129032258, ?I6)

- md:srl\_decimal\_round\_(-27, 4258064516129032258064516129032258, 4258064516129032258064516129032258)

### md:srl\_decimal\_quotient\_sign(132, 31, 4258064516129032258064516129032258, ?J6)

- md:srl\_decimal\_quotient\_sign(132, 31, 4258064516129032258064516129032258, 4258064516129032258064516129032258)

### md:srl\_float\_operand(`decimal(132, 0)`)

No.

### md:shortest(4258064516129032258064516129032258, 33, ?K6)

- md:shortest(4258064516129032258064516129032258, 33, 4.258064516129032258064516129032258)

### md:apply(floor, \[4.258064516129032258064516129032258\], ?L6)

- md:apply(floor, \[4.258064516129032258064516129032258\], 4)

### md:calculate(floor, \[4.258064516129032258064516129032258\], ?M6)

- md:calculate(floor, \[4.258064516129032258064516129032258\], 4)

### md:srl\_unary(floor, 4.258064516129032258064516129032258, ?N6)

- md:srl\_unary(floor, 4.258064516129032258064516129032258, 4)

### md:srl\_float\_operand(4.258064516129032258064516129032258)

No.

### md:is(?D3, md:native(`add(mod(132, 31), 1)`, \[132\]))

- md:is(9, md:native(`add(mod(132, 31), 1)`, \[132\]))

### md:eval(md:native(`add(mod(132, 31), 1)`, \[132\]), ?O6)

- md:eval(md:native(`add(mod(132, 31), 1)`, \[132\]), 9)

### md:all\_native(\[132\])

Yes.

### md:number(2024)

Yes.

### md:number(4)

Yes.

### md:number(5)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451))`, ?P6)

- md:eval(`floor(div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451)`\], ?Q6)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451)`\], \[0.36363636363636363636363636363636364\])

### md:eval(`div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451)`, ?R6)

- md:eval(`div(struct('md:native', add(add(mod(2024, 19), mul(11, 4)), mul(22, 5)), [2024, 4, 5]), 451)`, 0.36363636363636363636363636363636364)

### md:eval\_args(\[md:native(`add(add(mod(2024, 19), mul(11, 4)), mul(22, 5))`, \[2024, 4, 5\]), 451\], ?S6)

- md:eval\_args(\[md:native(`add(add(mod(2024, 19), mul(11, 4)), mul(22, 5))`, \[2024, 4, 5\]), 451\], \[164, 451\])

### md:eval(md:native(`add(add(mod(2024, 19), mul(11, 4)), mul(22, 5))`, \[2024, 4, 5\]), ?T6)

- md:eval(md:native(`add(add(mod(2024, 19), mul(11, 4)), mul(22, 5))`, \[2024, 4, 5\]), 164)

### md:all\_native(\[2024, 4, 5\])

Yes.

### md:all\_native(\[5\])

Yes.

### md:apply(div, \[164, 451\], ?U6)

- md:apply(div, \[164, 451\], 0.36363636363636363636363636363636364)

### md:calculate(div, \[164, 451\], ?V6)

- md:calculate(div, \[164, 451\], 0.36363636363636363636363636363636364)

### md:srl\_calculate(div, `decimal(164, 0)`, `decimal(451, 0)`, `decimal(W6, X6)`)

- md:srl\_calculate(div, `decimal(164, 0)`, `decimal(451, 0)`, 0.36363636363636363636363636363636364)

### md:srl\_decimal\_places(11, 4, ?Y6)

- md:srl\_decimal\_places(11, 4, 35)

### md:srl\_decimal\_factors(11, 2, 0, ?Z6, ?A7)

- md:srl\_decimal\_factors(11, 2, 0, 11, 0)

### md:srl\_decimal\_factors\_(11, 2, 0, ?B7, ?C7)

- md:srl\_decimal\_factors\_(11, 2, 0, 11, 0)

### md:srl\_decimal\_factors(11, 5, 0, ?D7, ?E7)

- md:srl\_decimal\_factors(11, 5, 0, 11, 0)

### md:srl\_decimal\_factors\_(11, 5, 0, ?F7, ?G7)

- md:srl\_decimal\_factors\_(11, 5, 0, 11, 0)

### md:srl\_decimal\_precision(11, 4, 11, 0, 0, ?H7)

- md:srl\_decimal\_precision(11, 4, 11, 0, 0, 35)

### md:srl\_length(\["4"\], ?I7)

- md:srl\_length(\["4"\], 1)

### md:srl\_length\_(\["4"\], 0, ?J7)

- md:srl\_length\_(\["4"\], 0, 1)

### md:srl\_length\_("\[\]", 1, ?K7)

- md:srl\_length\_("\[\]", 1, 1)

### md:srl\_length(\["1", "1"\], ?L7)

- md:srl\_length(\["1", "1"\], 2)

### md:srl\_length\_(\["1", "1"\], 0, ?M7)

- md:srl\_length\_(\["1", "1"\], 0, 2)

### md:srl\_decimal\_round(36363636363636363636363636363636363, 7, 11, ?N7)

- md:srl\_decimal\_round(36363636363636363636363636363636363, 7, 11, 36363636363636363636363636363636364)

### md:srl\_decimal\_round\_(3, 36363636363636363636363636363636363, ?O7)

- md:srl\_decimal\_round\_(3, 36363636363636363636363636363636363, 36363636363636363636363636363636364)

### md:srl\_decimal\_quotient\_sign(164, 451, 36363636363636363636363636363636364, ?P7)

- md:srl\_decimal\_quotient\_sign(164, 451, 36363636363636363636363636363636364, 36363636363636363636363636363636364)

### md:srl\_float\_operand(`decimal(164, 0)`)

No.

### md:shortest(36363636363636363636363636363636364, 35, ?Q7)

- md:shortest(36363636363636363636363636363636364, 35, 0.36363636363636363636363636363636364)

### md:apply(floor, \[0.36363636363636363636363636363636364\], ?R7)

- md:apply(floor, \[0.36363636363636363636363636363636364\], 0)

### md:calculate(floor, \[0.36363636363636363636363636363636364\], ?S7)

- md:calculate(floor, \[0.36363636363636363636363636363636364\], 0)

### md:srl\_unary(floor, 0.36363636363636363636363636363636364, ?T7)

- md:srl\_unary(floor, 0.36363636363636363636363636363636364, 0)

### md:srl\_float\_operand(0.36363636363636363636363636363636364)

No.

### md:is(?T1, md:native(`add(sub(add(4, 5), mul(7, 0)), 114)`, \[4, 5, 0\]))

- md:is(123, md:native(`add(sub(add(4, 5), mul(7, 0)), 114)`, \[4, 5, 0\]))

### md:eval(md:native(`add(sub(add(4, 5), mul(7, 0)), 114)`, \[4, 5, 0\]), ?U7)

- md:eval(md:native(`add(sub(add(4, 5), mul(7, 0)), 114)`, \[4, 5, 0\]), 123)

### md:all\_native(\[4, 5, 0\])

Yes.

### md:is(?V1, `floor(div(123, 31))`)

- md:is(3, `floor(div(123, 31))`)

### md:eval(`floor(div(123, 31))`, ?V7)

- md:eval(`floor(div(123, 31))`, 3)

### md:eval\_args(\[`div(123, 31)`\], ?W7)

- md:eval\_args(\[`div(123, 31)`\], \[3.967741935483870967741935483870968\])

### md:eval(`div(123, 31)`, ?X7)

- md:eval(`div(123, 31)`, 3.967741935483870967741935483870968)

### md:eval\_args(\[123, 31\], ?Y7)

- md:eval\_args(\[123, 31\], \[123, 31\])

### md:apply(div, \[123, 31\], ?Z7)

- md:apply(div, \[123, 31\], 3.967741935483870967741935483870968)

### md:calculate(div, \[123, 31\], ?A8)

- md:calculate(div, \[123, 31\], 3.967741935483870967741935483870968)

### md:srl\_calculate(div, `decimal(123, 0)`, `decimal(31, 0)`, `decimal(B8, C8)`)

- md:srl\_calculate(div, `decimal(123, 0)`, `decimal(31, 0)`, 3.967741935483870967741935483870968)

### md:srl\_decimal\_places(31, 123, ?D8)

- md:srl\_decimal\_places(31, 123, 33)

### md:srl\_decimal\_precision(31, 123, 31, 0, 0, ?E8)

- md:srl\_decimal\_precision(31, 123, 31, 0, 0, 33)

### md:srl\_length(\["1", "2", "3"\], ?F8)

- md:srl\_length(\["1", "2", "3"\], 3)

### md:srl\_length\_(\["1", "2", "3"\], 0, ?G8)

- md:srl\_length\_(\["1", "2", "3"\], 0, 3)

### md:srl\_length\_(\["2", "3"\], 1, ?H8)

- md:srl\_length\_(\["2", "3"\], 1, 3)

### md:srl\_length\_(\["3"\], 2, ?I8)

- md:srl\_length\_(\["3"\], 2, 3)

### md:srl\_decimal\_round(3967741935483870967741935483870967, 23, 31, ?J8)

- md:srl\_decimal\_round(3967741935483870967741935483870967, 23, 31, 3967741935483870967741935483870968)

### md:srl\_decimal\_round\_(15, 3967741935483870967741935483870967, ?K8)

- md:srl\_decimal\_round\_(15, 3967741935483870967741935483870967, 3967741935483870967741935483870968)

### md:srl\_decimal\_quotient\_sign(123, 31, 3967741935483870967741935483870968, ?L8)

- md:srl\_decimal\_quotient\_sign(123, 31, 3967741935483870967741935483870968, 3967741935483870967741935483870968)

### md:srl\_float\_operand(`decimal(123, 0)`)

No.

### md:shortest(3967741935483870967741935483870968, 33, ?M8)

- md:shortest(3967741935483870967741935483870968, 33, 3.967741935483870967741935483870968)

### md:apply(floor, \[3.967741935483870967741935483870968\], ?N8)

- md:apply(floor, \[3.967741935483870967741935483870968\], 3)

### md:calculate(floor, \[3.967741935483870967741935483870968\], ?O8)

- md:calculate(floor, \[3.967741935483870967741935483870968\], 3)

### md:srl\_unary(floor, 3.967741935483870967741935483870968, ?P8)

- md:srl\_unary(floor, 3.967741935483870967741935483870968, 3)

### md:srl\_float\_operand(3.967741935483870967741935483870968)

No.

### md:is(?D3, md:native(`add(mod(123, 31), 1)`, \[123\]))

- md:is(31, md:native(`add(mod(123, 31), 1)`, \[123\]))

### md:eval(md:native(`add(mod(123, 31), 1)`, \[123\]), ?Q8)

- md:eval(md:native(`add(mod(123, 31), 1)`, \[123\]), 31)

### md:all\_native(\[123\])

Yes.

### md:number(2025)

Yes.

### md:number(23)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451))`, ?R8)

- md:eval(`floor(div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451)`\], ?S8)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451)`\], \[0.878048780487804878048780487804878\])

### md:eval(`div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451)`, ?T8)

- md:eval(`div(struct('md:native', add(add(mod(2025, 19), mul(11, 23)), mul(22, 6)), [2025, 23, 6]), 451)`, 0.878048780487804878048780487804878)

### md:eval\_args(\[md:native(`add(add(mod(2025, 19), mul(11, 23)), mul(22, 6))`, \[2025, 23, 6\]), 451\], ?U8)

- md:eval\_args(\[md:native(`add(add(mod(2025, 19), mul(11, 23)), mul(22, 6))`, \[2025, 23, 6\]), 451\], \[396, 451\])

### md:eval(md:native(`add(add(mod(2025, 19), mul(11, 23)), mul(22, 6))`, \[2025, 23, 6\]), ?V8)

- md:eval(md:native(`add(add(mod(2025, 19), mul(11, 23)), mul(22, 6))`, \[2025, 23, 6\]), 396)

### md:all\_native(\[2025, 23, 6\])

Yes.

### md:apply(div, \[396, 451\], ?W8)

- md:apply(div, \[396, 451\], 0.878048780487804878048780487804878)

### md:calculate(div, \[396, 451\], ?X8)

- md:calculate(div, \[396, 451\], 0.878048780487804878048780487804878)

### md:srl\_calculate(div, `decimal(396, 0)`, `decimal(451, 0)`, `decimal(Y8, Z8)`)

- md:srl\_calculate(div, `decimal(396, 0)`, `decimal(451, 0)`, `decimal(8780487804878048780487804878048780, 34)`)

### md:srl\_decimal\_places(41, 36, ?A9)

- md:srl\_decimal\_places(41, 36, 34)

### md:srl\_decimal\_factors(41, 2, 0, ?B9, ?C9)

- md:srl\_decimal\_factors(41, 2, 0, 41, 0)

### md:srl\_decimal\_factors\_(41, 2, 0, ?D9, ?E9)

- md:srl\_decimal\_factors\_(41, 2, 0, 41, 0)

### md:srl\_decimal\_factors(41, 5, 0, ?F9, ?G9)

- md:srl\_decimal\_factors(41, 5, 0, 41, 0)

### md:srl\_decimal\_factors\_(41, 5, 0, ?H9, ?I9)

- md:srl\_decimal\_factors\_(41, 5, 0, 41, 0)

### md:srl\_decimal\_precision(41, 36, 41, 0, 0, ?J9)

- md:srl\_decimal\_precision(41, 36, 41, 0, 0, 34)

### md:srl\_length(\["3", "6"\], ?K9)

- md:srl\_length(\["3", "6"\], 2)

### md:srl\_length\_(\["3", "6"\], 0, ?L9)

- md:srl\_length\_(\["3", "6"\], 0, 2)

### md:srl\_length\_(\["6"\], 1, ?M9)

- md:srl\_length\_(\["6"\], 1, 2)

### md:srl\_length(\["4", "1"\], ?N9)

- md:srl\_length(\["4", "1"\], 2)

### md:srl\_length\_(\["4", "1"\], 0, ?O9)

- md:srl\_length\_(\["4", "1"\], 0, 2)

### md:srl\_decimal\_round(8780487804878048780487804878048780, 20, 41, ?P9)

- md:srl\_decimal\_round(8780487804878048780487804878048780, 20, 41, 8780487804878048780487804878048780)

### md:srl\_decimal\_round\_(-1, 8780487804878048780487804878048780, ?Q9)

- md:srl\_decimal\_round\_(-1, 8780487804878048780487804878048780, 8780487804878048780487804878048780)

### md:srl\_decimal\_quotient\_sign(396, 451, 8780487804878048780487804878048780, ?R9)

- md:srl\_decimal\_quotient\_sign(396, 451, 8780487804878048780487804878048780, 8780487804878048780487804878048780)

### md:srl\_float\_operand(`decimal(396, 0)`)

No.

### md:shortest(8780487804878048780487804878048780, 34, ?S9)

- md:shortest(8780487804878048780487804878048780, 34, 0.878048780487804878048780487804878)

### md:shortest(878048780487804878048780487804878, 33, ?T9)

- md:shortest(878048780487804878048780487804878, 33, 0.878048780487804878048780487804878)

### md:apply(floor, \[0.878048780487804878048780487804878\], ?U9)

- md:apply(floor, \[0.878048780487804878048780487804878\], 0)

### md:calculate(floor, \[0.878048780487804878048780487804878\], ?V9)

- md:calculate(floor, \[0.878048780487804878048780487804878\], 0)

### md:srl\_unary(floor, 0.878048780487804878048780487804878, ?W9)

- md:srl\_unary(floor, 0.878048780487804878048780487804878, 0)

### md:srl\_float\_operand(0.878048780487804878048780487804878)

No.

### md:is(?T1, md:native(`add(sub(add(23, 6), mul(7, 0)), 114)`, \[23, 6, 0\]))

- md:is(143, md:native(`add(sub(add(23, 6), mul(7, 0)), 114)`, \[23, 6, 0\]))

### md:eval(md:native(`add(sub(add(23, 6), mul(7, 0)), 114)`, \[23, 6, 0\]), ?X9)

- md:eval(md:native(`add(sub(add(23, 6), mul(7, 0)), 114)`, \[23, 6, 0\]), 143)

### md:all\_native(\[23, 6, 0\])

Yes.

### md:is(?V1, `floor(div(143, 31))`)

- md:is(4, `floor(div(143, 31))`)

### md:eval(`floor(div(143, 31))`, ?Y9)

- md:eval(`floor(div(143, 31))`, 4)

### md:eval\_args(\[`div(143, 31)`\], ?Z9)

- md:eval\_args(\[`div(143, 31)`\], \[4.612903225806451612903225806451613\])

### md:eval(`div(143, 31)`, ?A10)

- md:eval(`div(143, 31)`, 4.612903225806451612903225806451613)

### md:eval\_args(\[143, 31\], ?B10)

- md:eval\_args(\[143, 31\], \[143, 31\])

### md:apply(div, \[143, 31\], ?C10)

- md:apply(div, \[143, 31\], 4.612903225806451612903225806451613)

### md:calculate(div, \[143, 31\], ?D10)

- md:calculate(div, \[143, 31\], 4.612903225806451612903225806451613)

### md:srl\_calculate(div, `decimal(143, 0)`, `decimal(31, 0)`, `decimal(E10, F10)`)

- md:srl\_calculate(div, `decimal(143, 0)`, `decimal(31, 0)`, 4.612903225806451612903225806451613)

### md:srl\_decimal\_places(31, 143, ?G10)

- md:srl\_decimal\_places(31, 143, 33)

### md:srl\_decimal\_precision(31, 143, 31, 0, 0, ?H10)

- md:srl\_decimal\_precision(31, 143, 31, 0, 0, 33)

### md:srl\_length(\["1", "4", "3"\], ?I10)

- md:srl\_length(\["1", "4", "3"\], 3)

### md:srl\_length\_(\["1", "4", "3"\], 0, ?J10)

- md:srl\_length\_(\["1", "4", "3"\], 0, 3)

### md:srl\_length\_(\["4", "3"\], 1, ?K10)

- md:srl\_length\_(\["4", "3"\], 1, 3)

### md:srl\_decimal\_round(4612903225806451612903225806451612, 28, 31, ?L10)

- md:srl\_decimal\_round(4612903225806451612903225806451612, 28, 31, 4612903225806451612903225806451613)

### md:srl\_decimal\_round\_(25, 4612903225806451612903225806451612, ?M10)

- md:srl\_decimal\_round\_(25, 4612903225806451612903225806451612, 4612903225806451612903225806451613)

### md:srl\_decimal\_quotient\_sign(143, 31, 4612903225806451612903225806451613, ?N10)

- md:srl\_decimal\_quotient\_sign(143, 31, 4612903225806451612903225806451613, 4612903225806451612903225806451613)

### md:srl\_float\_operand(`decimal(143, 0)`)

No.

### md:shortest(4612903225806451612903225806451613, 33, ?O10)

- md:shortest(4612903225806451612903225806451613, 33, 4.612903225806451612903225806451613)

### md:apply(floor, \[4.612903225806451612903225806451613\], ?P10)

- md:apply(floor, \[4.612903225806451612903225806451613\], 4)

### md:calculate(floor, \[4.612903225806451612903225806451613\], ?Q10)

- md:calculate(floor, \[4.612903225806451612903225806451613\], 4)

### md:srl\_unary(floor, 4.612903225806451612903225806451613, ?R10)

- md:srl\_unary(floor, 4.612903225806451612903225806451613, 4)

### md:srl\_float\_operand(4.612903225806451612903225806451613)

No.

### md:is(?D3, md:native(`add(mod(143, 31), 1)`, \[143\]))

- md:is(20, md:native(`add(mod(143, 31), 1)`, \[143\]))

### md:eval(md:native(`add(mod(143, 31), 1)`, \[143\]), ?S10)

- md:eval(md:native(`add(mod(143, 31), 1)`, \[143\]), 20)

### md:all\_native(\[143\])

Yes.

### md:number(2026)

Yes.

### md:number(12)

Yes.

### md:number(2)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451))`, ?T10)

- md:eval(`floor(div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451)`\], ?U10)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451)`\], \[0.4168514412416851441241685144124169\])

### md:eval(`div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451)`, ?V10)

- md:eval(`div(struct('md:native', add(add(mod(2026, 19), mul(11, 12)), mul(22, 2)), [2026, 12, 2]), 451)`, 0.4168514412416851441241685144124169)

### md:eval\_args(\[md:native(`add(add(mod(2026, 19), mul(11, 12)), mul(22, 2))`, \[2026, 12, 2\]), 451\], ?W10)

- md:eval\_args(\[md:native(`add(add(mod(2026, 19), mul(11, 12)), mul(22, 2))`, \[2026, 12, 2\]), 451\], \[188, 451\])

### md:eval(md:native(`add(add(mod(2026, 19), mul(11, 12)), mul(22, 2))`, \[2026, 12, 2\]), ?X10)

- md:eval(md:native(`add(add(mod(2026, 19), mul(11, 12)), mul(22, 2))`, \[2026, 12, 2\]), 188)

### md:all\_native(\[2026, 12, 2\])

Yes.

### md:all\_native(\[2\])

Yes.

### md:apply(div, \[188, 451\], ?Y10)

- md:apply(div, \[188, 451\], 0.4168514412416851441241685144124169)

### md:calculate(div, \[188, 451\], ?Z10)

- md:calculate(div, \[188, 451\], 0.4168514412416851441241685144124169)

### md:srl\_calculate(div, `decimal(188, 0)`, `decimal(451, 0)`, `decimal(A11, B11)`)

- md:srl\_calculate(div, `decimal(188, 0)`, `decimal(451, 0)`, 0.4168514412416851441241685144124169)

### md:srl\_decimal\_places(451, 188, ?C11)

- md:srl\_decimal\_places(451, 188, 34)

### md:srl\_decimal\_precision(451, 188, 451, 0, 0, ?D11)

- md:srl\_decimal\_precision(451, 188, 451, 0, 0, 34)

### md:srl\_length(\["1", "8", "8"\], ?E11)

- md:srl\_length(\["1", "8", "8"\], 3)

### md:srl\_length\_(\["1", "8", "8"\], 0, ?F11)

- md:srl\_length\_(\["1", "8", "8"\], 0, 3)

### md:srl\_length\_(\["8", "8"\], 1, ?G11)

- md:srl\_length\_(\["8", "8"\], 1, 3)

### md:srl\_length\_(\["8"\], 2, ?H11)

- md:srl\_length\_(\["8"\], 2, 3)

### md:srl\_decimal\_round(4168514412416851441241685144124168, 232, 451, ?I11)

- md:srl\_decimal\_round(4168514412416851441241685144124168, 232, 451, 4168514412416851441241685144124169)

### md:srl\_decimal\_round\_(13, 4168514412416851441241685144124168, ?J11)

- md:srl\_decimal\_round\_(13, 4168514412416851441241685144124168, 4168514412416851441241685144124169)

### md:srl\_decimal\_quotient\_sign(188, 451, 4168514412416851441241685144124169, ?K11)

- md:srl\_decimal\_quotient\_sign(188, 451, 4168514412416851441241685144124169, 4168514412416851441241685144124169)

### md:srl\_float\_operand(`decimal(188, 0)`)

No.

### md:shortest(4168514412416851441241685144124169, 34, ?L11)

- md:shortest(4168514412416851441241685144124169, 34, 0.4168514412416851441241685144124169)

### md:apply(floor, \[0.4168514412416851441241685144124169\], ?M11)

- md:apply(floor, \[0.4168514412416851441241685144124169\], 0)

### md:calculate(floor, \[0.4168514412416851441241685144124169\], ?N11)

- md:calculate(floor, \[0.4168514412416851441241685144124169\], 0)

### md:srl\_unary(floor, 0.4168514412416851441241685144124169, ?O11)

- md:srl\_unary(floor, 0.4168514412416851441241685144124169, 0)

### md:srl\_float\_operand(0.4168514412416851441241685144124169)

No.

### md:is(?T1, md:native(`add(sub(add(12, 2), mul(7, 0)), 114)`, \[12, 2, 0\]))

- md:is(128, md:native(`add(sub(add(12, 2), mul(7, 0)), 114)`, \[12, 2, 0\]))

### md:eval(md:native(`add(sub(add(12, 2), mul(7, 0)), 114)`, \[12, 2, 0\]), ?P11)

- md:eval(md:native(`add(sub(add(12, 2), mul(7, 0)), 114)`, \[12, 2, 0\]), 128)

### md:all\_native(\[12, 2, 0\])

Yes.

### md:is(?V1, `floor(div(128, 31))`)

- md:is(4, `floor(div(128, 31))`)

### md:eval(`floor(div(128, 31))`, ?Q11)

- md:eval(`floor(div(128, 31))`, 4)

### md:eval\_args(\[`div(128, 31)`\], ?R11)

- md:eval\_args(\[`div(128, 31)`\], \[4.129032258064516129032258064516129\])

### md:eval(`div(128, 31)`, ?S11)

- md:eval(`div(128, 31)`, 4.129032258064516129032258064516129)

### md:eval\_args(\[128, 31\], ?T11)

- md:eval\_args(\[128, 31\], \[128, 31\])

### md:apply(div, \[128, 31\], ?U11)

- md:apply(div, \[128, 31\], 4.129032258064516129032258064516129)

### md:calculate(div, \[128, 31\], ?V11)

- md:calculate(div, \[128, 31\], 4.129032258064516129032258064516129)

### md:srl\_calculate(div, `decimal(128, 0)`, `decimal(31, 0)`, `decimal(W11, X11)`)

- md:srl\_calculate(div, `decimal(128, 0)`, `decimal(31, 0)`, 4.129032258064516129032258064516129)

### md:srl\_decimal\_places(31, 128, ?Y11)

- md:srl\_decimal\_places(31, 128, 33)

### md:srl\_decimal\_precision(31, 128, 31, 0, 0, ?Z11)

- md:srl\_decimal\_precision(31, 128, 31, 0, 0, 33)

### md:srl\_length(\["1", "2", "8"\], ?A12)

- md:srl\_length(\["1", "2", "8"\], 3)

### md:srl\_length\_(\["1", "2", "8"\], 0, ?B12)

- md:srl\_length\_(\["1", "2", "8"\], 0, 3)

### md:srl\_length\_(\["2", "8"\], 1, ?C12)

- md:srl\_length\_(\["2", "8"\], 1, 3)

### md:srl\_decimal\_round(4129032258064516129032258064516129, 1, 31, ?D12)

- md:srl\_decimal\_round(4129032258064516129032258064516129, 1, 31, 4129032258064516129032258064516129)

### md:srl\_decimal\_round\_(-29, 4129032258064516129032258064516129, ?E12)

- md:srl\_decimal\_round\_(-29, 4129032258064516129032258064516129, 4129032258064516129032258064516129)

### md:srl\_decimal\_quotient\_sign(128, 31, 4129032258064516129032258064516129, ?F12)

- md:srl\_decimal\_quotient\_sign(128, 31, 4129032258064516129032258064516129, 4129032258064516129032258064516129)

### md:srl\_float\_operand(`decimal(128, 0)`)

No.

### md:shortest(4129032258064516129032258064516129, 33, ?G12)

- md:shortest(4129032258064516129032258064516129, 33, 4.129032258064516129032258064516129)

### md:apply(floor, \[4.129032258064516129032258064516129\], ?H12)

- md:apply(floor, \[4.129032258064516129032258064516129\], 4)

### md:calculate(floor, \[4.129032258064516129032258064516129\], ?I12)

- md:calculate(floor, \[4.129032258064516129032258064516129\], 4)

### md:srl\_unary(floor, 4.129032258064516129032258064516129, ?J12)

- md:srl\_unary(floor, 4.129032258064516129032258064516129, 4)

### md:srl\_float\_operand(4.129032258064516129032258064516129)

No.

### md:is(?D3, md:native(`add(mod(128, 31), 1)`, \[128\]))

- md:is(5, md:native(`add(mod(128, 31), 1)`, \[128\]))

### md:eval(md:native(`add(mod(128, 31), 1)`, \[128\]), ?K12)

- md:eval(md:native(`add(mod(128, 31), 1)`, \[128\]), 5)

### md:all\_native(\[128\])

Yes.

### md:number(2027)

Yes.

### md:number(1)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451))`, ?L12)

- md:eval(`floor(div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451)`\], ?M12)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451)`\], \[0.2971175166297117516629711751662971\])

### md:eval(`div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451)`, ?N12)

- md:eval(`div(struct('md:native', add(add(mod(2027, 19), mul(11, 1)), mul(22, 5)), [2027, 1, 5]), 451)`, 0.2971175166297117516629711751662971)

### md:eval\_args(\[md:native(`add(add(mod(2027, 19), mul(11, 1)), mul(22, 5))`, \[2027, 1, 5\]), 451\], ?O12)

- md:eval\_args(\[md:native(`add(add(mod(2027, 19), mul(11, 1)), mul(22, 5))`, \[2027, 1, 5\]), 451\], \[134, 451\])

### md:eval(md:native(`add(add(mod(2027, 19), mul(11, 1)), mul(22, 5))`, \[2027, 1, 5\]), ?P12)

- md:eval(md:native(`add(add(mod(2027, 19), mul(11, 1)), mul(22, 5))`, \[2027, 1, 5\]), 134)

### md:all\_native(\[2027, 1, 5\])

Yes.

### md:apply(div, \[134, 451\], ?Q12)

- md:apply(div, \[134, 451\], 0.2971175166297117516629711751662971)

### md:calculate(div, \[134, 451\], ?R12)

- md:calculate(div, \[134, 451\], 0.2971175166297117516629711751662971)

### md:srl\_calculate(div, `decimal(134, 0)`, `decimal(451, 0)`, `decimal(S12, T12)`)

- md:srl\_calculate(div, `decimal(134, 0)`, `decimal(451, 0)`, 0.2971175166297117516629711751662971)

### md:srl\_decimal\_places(451, 134, ?U12)

- md:srl\_decimal\_places(451, 134, 34)

### md:srl\_decimal\_precision(451, 134, 451, 0, 0, ?V12)

- md:srl\_decimal\_precision(451, 134, 451, 0, 0, 34)

### md:srl\_length(\["1", "3", "4"\], ?W12)

- md:srl\_length(\["1", "3", "4"\], 3)

### md:srl\_length\_(\["1", "3", "4"\], 0, ?X12)

- md:srl\_length\_(\["1", "3", "4"\], 0, 3)

### md:srl\_length\_(\["3", "4"\], 1, ?Y12)

- md:srl\_length\_(\["3", "4"\], 1, 3)

### md:srl\_decimal\_round(2971175166297117516629711751662971, 79, 451, ?Z12)

- md:srl\_decimal\_round(2971175166297117516629711751662971, 79, 451, 2971175166297117516629711751662971)

### md:srl\_decimal\_round\_(-293, 2971175166297117516629711751662971, ?A13)

- md:srl\_decimal\_round\_(-293, 2971175166297117516629711751662971, 2971175166297117516629711751662971)

### md:srl\_decimal\_quotient\_sign(134, 451, 2971175166297117516629711751662971, ?B13)

- md:srl\_decimal\_quotient\_sign(134, 451, 2971175166297117516629711751662971, 2971175166297117516629711751662971)

### md:srl\_float\_operand(`decimal(134, 0)`)

No.

### md:shortest(2971175166297117516629711751662971, 34, ?C13)

- md:shortest(2971175166297117516629711751662971, 34, 0.2971175166297117516629711751662971)

### md:apply(floor, \[0.2971175166297117516629711751662971\], ?D13)

- md:apply(floor, \[0.2971175166297117516629711751662971\], 0)

### md:calculate(floor, \[0.2971175166297117516629711751662971\], ?E13)

- md:calculate(floor, \[0.2971175166297117516629711751662971\], 0)

### md:srl\_unary(floor, 0.2971175166297117516629711751662971, ?F13)

- md:srl\_unary(floor, 0.2971175166297117516629711751662971, 0)

### md:srl\_float\_operand(0.2971175166297117516629711751662971)

No.

### md:is(?T1, md:native(`add(sub(add(1, 5), mul(7, 0)), 114)`, \[1, 5, 0\]))

- md:is(120, md:native(`add(sub(add(1, 5), mul(7, 0)), 114)`, \[1, 5, 0\]))

### md:eval(md:native(`add(sub(add(1, 5), mul(7, 0)), 114)`, \[1, 5, 0\]), ?G13)

- md:eval(md:native(`add(sub(add(1, 5), mul(7, 0)), 114)`, \[1, 5, 0\]), 120)

### md:all\_native(\[1, 5, 0\])

Yes.

### md:is(?V1, `floor(div(120, 31))`)

- md:is(3, `floor(div(120, 31))`)

### md:eval(`floor(div(120, 31))`, ?H13)

- md:eval(`floor(div(120, 31))`, 3)

### md:eval\_args(\[`div(120, 31)`\], ?I13)

- md:eval\_args(\[`div(120, 31)`\], \[3.870967741935483870967741935483871\])

### md:eval(`div(120, 31)`, ?J13)

- md:eval(`div(120, 31)`, 3.870967741935483870967741935483871)

### md:eval\_args(\[120, 31\], ?K13)

- md:eval\_args(\[120, 31\], \[120, 31\])

### md:apply(div, \[120, 31\], ?L13)

- md:apply(div, \[120, 31\], 3.870967741935483870967741935483871)

### md:calculate(div, \[120, 31\], ?M13)

- md:calculate(div, \[120, 31\], 3.870967741935483870967741935483871)

### md:srl\_calculate(div, `decimal(120, 0)`, `decimal(31, 0)`, `decimal(N13, O13)`)

- md:srl\_calculate(div, `decimal(120, 0)`, `decimal(31, 0)`, 3.870967741935483870967741935483871)

### md:srl\_decimal\_places(31, 120, ?P13)

- md:srl\_decimal\_places(31, 120, 33)

### md:srl\_decimal\_precision(31, 120, 31, 0, 0, ?Q13)

- md:srl\_decimal\_precision(31, 120, 31, 0, 0, 33)

### md:srl\_length(\["1", "2", "0"\], ?R13)

- md:srl\_length(\["1", "2", "0"\], 3)

### md:srl\_length\_(\["1", "2", "0"\], 0, ?S13)

- md:srl\_length\_(\["1", "2", "0"\], 0, 3)

### md:srl\_length\_(\["2", "0"\], 1, ?T13)

- md:srl\_length\_(\["2", "0"\], 1, 3)

### md:srl\_decimal\_round(3870967741935483870967741935483870, 30, 31, ?U13)

- md:srl\_decimal\_round(3870967741935483870967741935483870, 30, 31, 3870967741935483870967741935483871)

### md:srl\_decimal\_round\_(29, 3870967741935483870967741935483870, ?V13)

- md:srl\_decimal\_round\_(29, 3870967741935483870967741935483870, 3870967741935483870967741935483871)

### md:srl\_decimal\_quotient\_sign(120, 31, 3870967741935483870967741935483871, ?W13)

- md:srl\_decimal\_quotient\_sign(120, 31, 3870967741935483870967741935483871, 3870967741935483870967741935483871)

### md:srl\_float\_operand(`decimal(120, 0)`)

No.

### md:shortest(3870967741935483870967741935483871, 33, ?X13)

- md:shortest(3870967741935483870967741935483871, 33, 3.870967741935483870967741935483871)

### md:apply(floor, \[3.870967741935483870967741935483871\], ?Y13)

- md:apply(floor, \[3.870967741935483870967741935483871\], 3)

### md:calculate(floor, \[3.870967741935483870967741935483871\], ?Z13)

- md:calculate(floor, \[3.870967741935483870967741935483871\], 3)

### md:srl\_unary(floor, 3.870967741935483870967741935483871, ?A14)

- md:srl\_unary(floor, 3.870967741935483870967741935483871, 3)

### md:srl\_float\_operand(3.870967741935483870967741935483871)

No.

### md:is(?D3, md:native(`add(mod(120, 31), 1)`, \[120\]))

- md:is(28, md:native(`add(mod(120, 31), 1)`, \[120\]))

### md:eval(md:native(`add(mod(120, 31), 1)`, \[120\]), ?B14)

- md:eval(md:native(`add(mod(120, 31), 1)`, \[120\]), 28)

### md:all\_native(\[120\])

Yes.

### md:number(2028)

Yes.

### md:number(20)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451))`, ?C14)

- md:eval(`floor(div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451)`\], ?D14)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451)`\], \[0.7627494456762749445676274944567627\])

### md:eval(`div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451)`, ?E14)

- md:eval(`div(struct('md:native', add(add(mod(2028, 19), mul(11, 20)), mul(22, 5)), [2028, 20, 5]), 451)`, 0.7627494456762749445676274944567627)

### md:eval\_args(\[md:native(`add(add(mod(2028, 19), mul(11, 20)), mul(22, 5))`, \[2028, 20, 5\]), 451\], ?F14)

- md:eval\_args(\[md:native(`add(add(mod(2028, 19), mul(11, 20)), mul(22, 5))`, \[2028, 20, 5\]), 451\], \[344, 451\])

### md:eval(md:native(`add(add(mod(2028, 19), mul(11, 20)), mul(22, 5))`, \[2028, 20, 5\]), ?G14)

- md:eval(md:native(`add(add(mod(2028, 19), mul(11, 20)), mul(22, 5))`, \[2028, 20, 5\]), 344)

### md:all\_native(\[2028, 20, 5\])

Yes.

### md:apply(div, \[344, 451\], ?H14)

- md:apply(div, \[344, 451\], 0.7627494456762749445676274944567627)

### md:calculate(div, \[344, 451\], ?I14)

- md:calculate(div, \[344, 451\], 0.7627494456762749445676274944567627)

### md:srl\_calculate(div, `decimal(344, 0)`, `decimal(451, 0)`, `decimal(J14, K14)`)

- md:srl\_calculate(div, `decimal(344, 0)`, `decimal(451, 0)`, 0.7627494456762749445676274944567627)

### md:srl\_decimal\_places(451, 344, ?L14)

- md:srl\_decimal\_places(451, 344, 34)

### md:srl\_decimal\_precision(451, 344, 451, 0, 0, ?M14)

- md:srl\_decimal\_precision(451, 344, 451, 0, 0, 34)

### md:srl\_length(\["3", "4", "4"\], ?N14)

- md:srl\_length(\["3", "4", "4"\], 3)

### md:srl\_length\_(\["3", "4", "4"\], 0, ?O14)

- md:srl\_length\_(\["3", "4", "4"\], 0, 3)

### md:srl\_length\_(\["4", "4"\], 1, ?P14)

- md:srl\_length\_(\["4", "4"\], 1, 3)

### md:srl\_decimal\_round(7627494456762749445676274944567627, 223, 451, ?Q14)

- md:srl\_decimal\_round(7627494456762749445676274944567627, 223, 451, 7627494456762749445676274944567627)

### md:srl\_decimal\_round\_(-5, 7627494456762749445676274944567627, ?R14)

- md:srl\_decimal\_round\_(-5, 7627494456762749445676274944567627, 7627494456762749445676274944567627)

### md:srl\_decimal\_quotient\_sign(344, 451, 7627494456762749445676274944567627, ?S14)

- md:srl\_decimal\_quotient\_sign(344, 451, 7627494456762749445676274944567627, 7627494456762749445676274944567627)

### md:srl\_float\_operand(`decimal(344, 0)`)

No.

### md:shortest(7627494456762749445676274944567627, 34, ?T14)

- md:shortest(7627494456762749445676274944567627, 34, 0.7627494456762749445676274944567627)

### md:apply(floor, \[0.7627494456762749445676274944567627\], ?U14)

- md:apply(floor, \[0.7627494456762749445676274944567627\], 0)

### md:calculate(floor, \[0.7627494456762749445676274944567627\], ?V14)

- md:calculate(floor, \[0.7627494456762749445676274944567627\], 0)

### md:srl\_unary(floor, 0.7627494456762749445676274944567627, ?W14)

- md:srl\_unary(floor, 0.7627494456762749445676274944567627, 0)

### md:srl\_float\_operand(0.7627494456762749445676274944567627)

No.

### md:is(?T1, md:native(`add(sub(add(20, 5), mul(7, 0)), 114)`, \[20, 5, 0\]))

- md:is(139, md:native(`add(sub(add(20, 5), mul(7, 0)), 114)`, \[20, 5, 0\]))

### md:eval(md:native(`add(sub(add(20, 5), mul(7, 0)), 114)`, \[20, 5, 0\]), ?X14)

- md:eval(md:native(`add(sub(add(20, 5), mul(7, 0)), 114)`, \[20, 5, 0\]), 139)

### md:all\_native(\[20, 5, 0\])

Yes.

### md:is(?V1, `floor(div(139, 31))`)

- md:is(4, `floor(div(139, 31))`)

### md:eval(`floor(div(139, 31))`, ?Y14)

- md:eval(`floor(div(139, 31))`, 4)

### md:eval\_args(\[`div(139, 31)`\], ?Z14)

- md:eval\_args(\[`div(139, 31)`\], \[4.483870967741935483870967741935484\])

### md:eval(`div(139, 31)`, ?A15)

- md:eval(`div(139, 31)`, 4.483870967741935483870967741935484)

### md:eval\_args(\[139, 31\], ?B15)

- md:eval\_args(\[139, 31\], \[139, 31\])

### md:apply(div, \[139, 31\], ?C15)

- md:apply(div, \[139, 31\], 4.483870967741935483870967741935484)

### md:calculate(div, \[139, 31\], ?D15)

- md:calculate(div, \[139, 31\], 4.483870967741935483870967741935484)

### md:srl\_calculate(div, `decimal(139, 0)`, `decimal(31, 0)`, `decimal(E15, F15)`)

- md:srl\_calculate(div, `decimal(139, 0)`, `decimal(31, 0)`, 4.483870967741935483870967741935484)

### md:srl\_decimal\_places(31, 139, ?G15)

- md:srl\_decimal\_places(31, 139, 33)

### md:srl\_decimal\_precision(31, 139, 31, 0, 0, ?H15)

- md:srl\_decimal\_precision(31, 139, 31, 0, 0, 33)

### md:srl\_length(\["1", "3", "9"\], ?I15)

- md:srl\_length(\["1", "3", "9"\], 3)

### md:srl\_length\_(\["1", "3", "9"\], 0, ?J15)

- md:srl\_length\_(\["1", "3", "9"\], 0, 3)

### md:srl\_length\_(\["3", "9"\], 1, ?K15)

- md:srl\_length\_(\["3", "9"\], 1, 3)

### md:srl\_length\_(\["9"\], 2, ?L15)

- md:srl\_length\_(\["9"\], 2, 3)

### md:srl\_decimal\_round(4483870967741935483870967741935483, 27, 31, ?M15)

- md:srl\_decimal\_round(4483870967741935483870967741935483, 27, 31, 4483870967741935483870967741935484)

### md:srl\_decimal\_round\_(23, 4483870967741935483870967741935483, ?N15)

- md:srl\_decimal\_round\_(23, 4483870967741935483870967741935483, 4483870967741935483870967741935484)

### md:srl\_decimal\_quotient\_sign(139, 31, 4483870967741935483870967741935484, ?O15)

- md:srl\_decimal\_quotient\_sign(139, 31, 4483870967741935483870967741935484, 4483870967741935483870967741935484)

### md:srl\_float\_operand(`decimal(139, 0)`)

No.

### md:shortest(4483870967741935483870967741935484, 33, ?P15)

- md:shortest(4483870967741935483870967741935484, 33, 4.483870967741935483870967741935484)

### md:apply(floor, \[4.483870967741935483870967741935484\], ?Q15)

- md:apply(floor, \[4.483870967741935483870967741935484\], 4)

### md:calculate(floor, \[4.483870967741935483870967741935484\], ?R15)

- md:calculate(floor, \[4.483870967741935483870967741935484\], 4)

### md:srl\_unary(floor, 4.483870967741935483870967741935484, ?S15)

- md:srl\_unary(floor, 4.483870967741935483870967741935484, 4)

### md:srl\_float\_operand(4.483870967741935483870967741935484)

No.

### md:is(?D3, md:native(`add(mod(139, 31), 1)`, \[139\]))

- md:is(16, md:native(`add(mod(139, 31), 1)`, \[139\]))

### md:eval(md:native(`add(mod(139, 31), 1)`, \[139\]), ?T15)

- md:eval(md:native(`add(mod(139, 31), 1)`, \[139\]), 16)

### md:all\_native(\[139\])

Yes.

### md:number(2029)

Yes.

### md:number(9)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451))`, ?U15)

- md:eval(`floor(div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451)`\], ?V15)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451)`\], \[0.3015521064301552106430155210643016\])

### md:eval(`div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451)`, ?W15)

- md:eval(`div(struct('md:native', add(add(mod(2029, 19), mul(11, 9)), mul(22, 1)), [2029, 9, 1]), 451)`, 0.3015521064301552106430155210643016)

### md:eval\_args(\[md:native(`add(add(mod(2029, 19), mul(11, 9)), mul(22, 1))`, \[2029, 9, 1\]), 451\], ?X15)

- md:eval\_args(\[md:native(`add(add(mod(2029, 19), mul(11, 9)), mul(22, 1))`, \[2029, 9, 1\]), 451\], \[136, 451\])

### md:eval(md:native(`add(add(mod(2029, 19), mul(11, 9)), mul(22, 1))`, \[2029, 9, 1\]), ?Y15)

- md:eval(md:native(`add(add(mod(2029, 19), mul(11, 9)), mul(22, 1))`, \[2029, 9, 1\]), 136)

### md:all\_native(\[2029, 9, 1\])

Yes.

### md:all\_native(\[1\])

Yes.

### md:apply(div, \[136, 451\], ?Z15)

- md:apply(div, \[136, 451\], 0.3015521064301552106430155210643016)

### md:calculate(div, \[136, 451\], ?A16)

- md:calculate(div, \[136, 451\], 0.3015521064301552106430155210643016)

### md:srl\_calculate(div, `decimal(136, 0)`, `decimal(451, 0)`, `decimal(B16, C16)`)

- md:srl\_calculate(div, `decimal(136, 0)`, `decimal(451, 0)`, 0.3015521064301552106430155210643016)

### md:srl\_decimal\_places(451, 136, ?D16)

- md:srl\_decimal\_places(451, 136, 34)

### md:srl\_decimal\_precision(451, 136, 451, 0, 0, ?E16)

- md:srl\_decimal\_precision(451, 136, 451, 0, 0, 34)

### md:srl\_length(\["1", "3", "6"\], ?F16)

- md:srl\_length(\["1", "3", "6"\], 3)

### md:srl\_length\_(\["1", "3", "6"\], 0, ?G16)

- md:srl\_length\_(\["1", "3", "6"\], 0, 3)

### md:srl\_length\_(\["3", "6"\], 1, ?H16)

- md:srl\_length\_(\["3", "6"\], 1, 3)

### md:srl\_decimal\_round(3015521064301552106430155210643015, 235, 451, ?I16)

- md:srl\_decimal\_round(3015521064301552106430155210643015, 235, 451, 3015521064301552106430155210643016)

### md:srl\_decimal\_round\_(19, 3015521064301552106430155210643015, ?J16)

- md:srl\_decimal\_round\_(19, 3015521064301552106430155210643015, 3015521064301552106430155210643016)

### md:srl\_decimal\_quotient\_sign(136, 451, 3015521064301552106430155210643016, ?K16)

- md:srl\_decimal\_quotient\_sign(136, 451, 3015521064301552106430155210643016, 3015521064301552106430155210643016)

### md:srl\_float\_operand(`decimal(136, 0)`)

No.

### md:shortest(3015521064301552106430155210643016, 34, ?L16)

- md:shortest(3015521064301552106430155210643016, 34, 0.3015521064301552106430155210643016)

### md:apply(floor, \[0.3015521064301552106430155210643016\], ?M16)

- md:apply(floor, \[0.3015521064301552106430155210643016\], 0)

### md:calculate(floor, \[0.3015521064301552106430155210643016\], ?N16)

- md:calculate(floor, \[0.3015521064301552106430155210643016\], 0)

### md:srl\_unary(floor, 0.3015521064301552106430155210643016, ?O16)

- md:srl\_unary(floor, 0.3015521064301552106430155210643016, 0)

### md:srl\_float\_operand(0.3015521064301552106430155210643016)

No.

### md:is(?T1, md:native(`add(sub(add(9, 1), mul(7, 0)), 114)`, \[9, 1, 0\]))

- md:is(124, md:native(`add(sub(add(9, 1), mul(7, 0)), 114)`, \[9, 1, 0\]))

### md:eval(md:native(`add(sub(add(9, 1), mul(7, 0)), 114)`, \[9, 1, 0\]), ?P16)

- md:eval(md:native(`add(sub(add(9, 1), mul(7, 0)), 114)`, \[9, 1, 0\]), 124)

### md:all\_native(\[9, 1, 0\])

Yes.

### md:is(?V1, `floor(div(124, 31))`)

- md:is(4, `floor(div(124, 31))`)

### md:eval(`floor(div(124, 31))`, ?Q16)

- md:eval(`floor(div(124, 31))`, 4)

### md:eval\_args(\[`div(124, 31)`\], ?R16)

- md:eval\_args(\[`div(124, 31)`\], \[4\])

### md:eval(`div(124, 31)`, ?S16)

- md:eval(`div(124, 31)`, 4)

### md:eval\_args(\[124, 31\], ?T16)

- md:eval\_args(\[124, 31\], \[124, 31\])

### md:apply(div, \[124, 31\], ?U16)

- md:apply(div, \[124, 31\], 4)

### md:calculate(div, \[124, 31\], ?V16)

- md:calculate(div, \[124, 31\], 4)

### md:srl\_calculate(div, `decimal(124, 0)`, `decimal(31, 0)`, `decimal(W16, X16)`)

- md:srl\_calculate(div, `decimal(124, 0)`, `decimal(31, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_places(1, 4, ?Y16)

- md:srl\_decimal\_places(1, 4, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?Z16, ?A17)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?B17, ?C17)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?D17, ?E17)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?F17, ?G17)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 4, 1, 0, 0, ?H17)

- md:srl\_decimal\_precision(1, 4, 1, 0, 0, 0)

### md:srl\_decimal\_round(4, 0, 1, ?I17)

- md:srl\_decimal\_round(4, 0, 1, 4)

### md:srl\_decimal\_round\_(-1, 4, ?J17)

- md:srl\_decimal\_round\_(-1, 4, 4)

### md:srl\_decimal\_quotient\_sign(124, 31, 4, ?K17)

- md:srl\_decimal\_quotient\_sign(124, 31, 4, 4)

### md:srl\_float\_operand(`decimal(124, 0)`)

No.

### md:shortest(4, 0, ?L17)

- md:shortest(4, 0, 4)

### md:apply(floor, \[4\], ?M17)

- md:apply(floor, \[4\], 4)

### md:calculate(floor, \[4\], ?N17)

- md:calculate(floor, \[4\], 4)

### md:srl\_unary(floor, 4, ?O17)

- md:srl\_unary(floor, 4, 4)

### md:srl\_float\_operand(4)

Yes.

### md:is(?D3, md:native(`add(mod(124, 31), 1)`, \[124\]))

- md:is(1, md:native(`add(mod(124, 31), 1)`, \[124\]))

### md:eval(md:native(`add(mod(124, 31), 1)`, \[124\]), ?P17)

- md:eval(md:native(`add(mod(124, 31), 1)`, \[124\]), 1)

### md:all\_native(\[124\])

Yes.

### md:number(2030)

Yes.

### md:number(28)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451))`, ?Q17)

- md:eval(`floor(div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451)`\], ?R17)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451)`\], \[0.815964523281596452328159645232816\])

### md:eval(`div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451)`, ?S17)

- md:eval(`div(struct('md:native', add(add(mod(2030, 19), mul(11, 28)), mul(22, 2)), [2030, 28, 2]), 451)`, 0.815964523281596452328159645232816)

### md:eval\_args(\[md:native(`add(add(mod(2030, 19), mul(11, 28)), mul(22, 2))`, \[2030, 28, 2\]), 451\], ?T17)

- md:eval\_args(\[md:native(`add(add(mod(2030, 19), mul(11, 28)), mul(22, 2))`, \[2030, 28, 2\]), 451\], \[368, 451\])

### md:eval(md:native(`add(add(mod(2030, 19), mul(11, 28)), mul(22, 2))`, \[2030, 28, 2\]), ?U17)

- md:eval(md:native(`add(add(mod(2030, 19), mul(11, 28)), mul(22, 2))`, \[2030, 28, 2\]), 368)

### md:all\_native(\[2030, 28, 2\])

Yes.

### md:apply(div, \[368, 451\], ?V17)

- md:apply(div, \[368, 451\], 0.815964523281596452328159645232816)

### md:calculate(div, \[368, 451\], ?W17)

- md:calculate(div, \[368, 451\], 0.815964523281596452328159645232816)

### md:srl\_calculate(div, `decimal(368, 0)`, `decimal(451, 0)`, `decimal(X17, Y17)`)

- md:srl\_calculate(div, `decimal(368, 0)`, `decimal(451, 0)`, `decimal(8159645232815964523281596452328160, 34)`)

### md:srl\_decimal\_places(451, 368, ?Z17)

- md:srl\_decimal\_places(451, 368, 34)

### md:srl\_decimal\_precision(451, 368, 451, 0, 0, ?A18)

- md:srl\_decimal\_precision(451, 368, 451, 0, 0, 34)

### md:srl\_length(\["3", "6", "8"\], ?B18)

- md:srl\_length(\["3", "6", "8"\], 3)

### md:srl\_length\_(\["3", "6", "8"\], 0, ?C18)

- md:srl\_length\_(\["3", "6", "8"\], 0, 3)

### md:srl\_length\_(\["6", "8"\], 1, ?D18)

- md:srl\_length\_(\["6", "8"\], 1, 3)

### md:srl\_decimal\_round(8159645232815964523281596452328159, 291, 451, ?E18)

- md:srl\_decimal\_round(8159645232815964523281596452328159, 291, 451, 8159645232815964523281596452328160)

### md:srl\_decimal\_round\_(131, 8159645232815964523281596452328159, ?F18)

- md:srl\_decimal\_round\_(131, 8159645232815964523281596452328159, 8159645232815964523281596452328160)

### md:srl\_decimal\_quotient\_sign(368, 451, 8159645232815964523281596452328160, ?G18)

- md:srl\_decimal\_quotient\_sign(368, 451, 8159645232815964523281596452328160, 8159645232815964523281596452328160)

### md:srl\_float\_operand(`decimal(368, 0)`)

No.

### md:shortest(8159645232815964523281596452328160, 34, ?H18)

- md:shortest(8159645232815964523281596452328160, 34, 0.815964523281596452328159645232816)

### md:shortest(815964523281596452328159645232816, 33, ?I18)

- md:shortest(815964523281596452328159645232816, 33, 0.815964523281596452328159645232816)

### md:apply(floor, \[0.815964523281596452328159645232816\], ?J18)

- md:apply(floor, \[0.815964523281596452328159645232816\], 0)

### md:calculate(floor, \[0.815964523281596452328159645232816\], ?K18)

- md:calculate(floor, \[0.815964523281596452328159645232816\], 0)

### md:srl\_unary(floor, 0.815964523281596452328159645232816, ?L18)

- md:srl\_unary(floor, 0.815964523281596452328159645232816, 0)

### md:srl\_float\_operand(0.815964523281596452328159645232816)

No.

### md:is(?T1, md:native(`add(sub(add(28, 2), mul(7, 0)), 114)`, \[28, 2, 0\]))

- md:is(144, md:native(`add(sub(add(28, 2), mul(7, 0)), 114)`, \[28, 2, 0\]))

### md:eval(md:native(`add(sub(add(28, 2), mul(7, 0)), 114)`, \[28, 2, 0\]), ?M18)

- md:eval(md:native(`add(sub(add(28, 2), mul(7, 0)), 114)`, \[28, 2, 0\]), 144)

### md:all\_native(\[28, 2, 0\])

Yes.

### md:is(?V1, `floor(div(144, 31))`)

- md:is(4, `floor(div(144, 31))`)

### md:eval(`floor(div(144, 31))`, ?N18)

- md:eval(`floor(div(144, 31))`, 4)

### md:eval\_args(\[`div(144, 31)`\], ?O18)

- md:eval\_args(\[`div(144, 31)`\], \[4.645161290322580645161290322580645\])

### md:eval(`div(144, 31)`, ?P18)

- md:eval(`div(144, 31)`, 4.645161290322580645161290322580645)

### md:eval\_args(\[144, 31\], ?Q18)

- md:eval\_args(\[144, 31\], \[144, 31\])

### md:apply(div, \[144, 31\], ?R18)

- md:apply(div, \[144, 31\], 4.645161290322580645161290322580645)

### md:calculate(div, \[144, 31\], ?S18)

- md:calculate(div, \[144, 31\], 4.645161290322580645161290322580645)

### md:srl\_calculate(div, `decimal(144, 0)`, `decimal(31, 0)`, `decimal(T18, U18)`)

- md:srl\_calculate(div, `decimal(144, 0)`, `decimal(31, 0)`, 4.645161290322580645161290322580645)

### md:srl\_decimal\_places(31, 144, ?V18)

- md:srl\_decimal\_places(31, 144, 33)

### md:srl\_decimal\_precision(31, 144, 31, 0, 0, ?W18)

- md:srl\_decimal\_precision(31, 144, 31, 0, 0, 33)

### md:srl\_length(\["1", "4", "4"\], ?X18)

- md:srl\_length(\["1", "4", "4"\], 3)

### md:srl\_length\_(\["1", "4", "4"\], 0, ?Y18)

- md:srl\_length\_(\["1", "4", "4"\], 0, 3)

### md:srl\_decimal\_round(4645161290322580645161290322580645, 5, 31, ?Z18)

- md:srl\_decimal\_round(4645161290322580645161290322580645, 5, 31, 4645161290322580645161290322580645)

### md:srl\_decimal\_round\_(-21, 4645161290322580645161290322580645, ?A19)

- md:srl\_decimal\_round\_(-21, 4645161290322580645161290322580645, 4645161290322580645161290322580645)

### md:srl\_decimal\_quotient\_sign(144, 31, 4645161290322580645161290322580645, ?B19)

- md:srl\_decimal\_quotient\_sign(144, 31, 4645161290322580645161290322580645, 4645161290322580645161290322580645)

### md:srl\_float\_operand(`decimal(144, 0)`)

No.

### md:shortest(4645161290322580645161290322580645, 33, ?C19)

- md:shortest(4645161290322580645161290322580645, 33, 4.645161290322580645161290322580645)

### md:apply(floor, \[4.645161290322580645161290322580645\], ?D19)

- md:apply(floor, \[4.645161290322580645161290322580645\], 4)

### md:calculate(floor, \[4.645161290322580645161290322580645\], ?E19)

- md:calculate(floor, \[4.645161290322580645161290322580645\], 4)

### md:srl\_unary(floor, 4.645161290322580645161290322580645, ?F19)

- md:srl\_unary(floor, 4.645161290322580645161290322580645, 4)

### md:srl\_float\_operand(4.645161290322580645161290322580645)

No.

### md:is(?D3, md:native(`add(mod(144, 31), 1)`, \[144\]))

- md:is(21, md:native(`add(mod(144, 31), 1)`, \[144\]))

### md:eval(md:native(`add(mod(144, 31), 1)`, \[144\]), ?G19)

- md:eval(md:native(`add(mod(144, 31), 1)`, \[144\]), 21)

### md:all\_native(\[144\])

Yes.

### md:number(2031)

Yes.

### md:number(17)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451))`, ?H19)

- md:eval(`floor(div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451)`\], ?I19)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451)`\], \[0.6962305986696230598669623059866962\])

### md:eval(`div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451)`, ?J19)

- md:eval(`div(struct('md:native', add(add(mod(2031, 19), mul(11, 17)), mul(22, 5)), [2031, 17, 5]), 451)`, 0.6962305986696230598669623059866962)

### md:eval\_args(\[md:native(`add(add(mod(2031, 19), mul(11, 17)), mul(22, 5))`, \[2031, 17, 5\]), 451\], ?K19)

- md:eval\_args(\[md:native(`add(add(mod(2031, 19), mul(11, 17)), mul(22, 5))`, \[2031, 17, 5\]), 451\], \[314, 451\])

### md:eval(md:native(`add(add(mod(2031, 19), mul(11, 17)), mul(22, 5))`, \[2031, 17, 5\]), ?L19)

- md:eval(md:native(`add(add(mod(2031, 19), mul(11, 17)), mul(22, 5))`, \[2031, 17, 5\]), 314)

### md:all\_native(\[2031, 17, 5\])

Yes.

### md:apply(div, \[314, 451\], ?M19)

- md:apply(div, \[314, 451\], 0.6962305986696230598669623059866962)

### md:calculate(div, \[314, 451\], ?N19)

- md:calculate(div, \[314, 451\], 0.6962305986696230598669623059866962)

### md:srl\_calculate(div, `decimal(314, 0)`, `decimal(451, 0)`, `decimal(O19, P19)`)

- md:srl\_calculate(div, `decimal(314, 0)`, `decimal(451, 0)`, 0.6962305986696230598669623059866962)

### md:srl\_decimal\_places(451, 314, ?Q19)

- md:srl\_decimal\_places(451, 314, 34)

### md:srl\_decimal\_precision(451, 314, 451, 0, 0, ?R19)

- md:srl\_decimal\_precision(451, 314, 451, 0, 0, 34)

### md:srl\_length(\["3", "1", "4"\], ?S19)

- md:srl\_length(\["3", "1", "4"\], 3)

### md:srl\_length\_(\["3", "1", "4"\], 0, ?T19)

- md:srl\_length\_(\["3", "1", "4"\], 0, 3)

### md:srl\_length\_(\["1", "4"\], 1, ?U19)

- md:srl\_length\_(\["1", "4"\], 1, 3)

### md:srl\_decimal\_round(6962305986696230598669623059866962, 138, 451, ?V19)

- md:srl\_decimal\_round(6962305986696230598669623059866962, 138, 451, 6962305986696230598669623059866962)

### md:srl\_decimal\_round\_(-175, 6962305986696230598669623059866962, ?W19)

- md:srl\_decimal\_round\_(-175, 6962305986696230598669623059866962, 6962305986696230598669623059866962)

### md:srl\_decimal\_quotient\_sign(314, 451, 6962305986696230598669623059866962, ?X19)

- md:srl\_decimal\_quotient\_sign(314, 451, 6962305986696230598669623059866962, 6962305986696230598669623059866962)

### md:srl\_float\_operand(`decimal(314, 0)`)

No.

### md:shortest(6962305986696230598669623059866962, 34, ?Y19)

- md:shortest(6962305986696230598669623059866962, 34, 0.6962305986696230598669623059866962)

### md:apply(floor, \[0.6962305986696230598669623059866962\], ?Z19)

- md:apply(floor, \[0.6962305986696230598669623059866962\], 0)

### md:calculate(floor, \[0.6962305986696230598669623059866962\], ?A20)

- md:calculate(floor, \[0.6962305986696230598669623059866962\], 0)

### md:srl\_unary(floor, 0.6962305986696230598669623059866962, ?B20)

- md:srl\_unary(floor, 0.6962305986696230598669623059866962, 0)

### md:srl\_float\_operand(0.6962305986696230598669623059866962)

No.

### md:is(?T1, md:native(`add(sub(add(17, 5), mul(7, 0)), 114)`, \[17, 5, 0\]))

- md:is(136, md:native(`add(sub(add(17, 5), mul(7, 0)), 114)`, \[17, 5, 0\]))

### md:eval(md:native(`add(sub(add(17, 5), mul(7, 0)), 114)`, \[17, 5, 0\]), ?C20)

- md:eval(md:native(`add(sub(add(17, 5), mul(7, 0)), 114)`, \[17, 5, 0\]), 136)

### md:all\_native(\[17, 5, 0\])

Yes.

### md:is(?V1, `floor(div(136, 31))`)

- md:is(4, `floor(div(136, 31))`)

### md:eval(`floor(div(136, 31))`, ?D20)

- md:eval(`floor(div(136, 31))`, 4)

### md:eval\_args(\[`div(136, 31)`\], ?E20)

- md:eval\_args(\[`div(136, 31)`\], \[4.387096774193548387096774193548387\])

### md:eval(`div(136, 31)`, ?F20)

- md:eval(`div(136, 31)`, 4.387096774193548387096774193548387)

### md:eval\_args(\[136, 31\], ?G20)

- md:eval\_args(\[136, 31\], \[136, 31\])

### md:apply(div, \[136, 31\], ?H20)

- md:apply(div, \[136, 31\], 4.387096774193548387096774193548387)

### md:calculate(div, \[136, 31\], ?I20)

- md:calculate(div, \[136, 31\], 4.387096774193548387096774193548387)

### md:srl\_calculate(div, `decimal(136, 0)`, `decimal(31, 0)`, `decimal(J20, K20)`)

- md:srl\_calculate(div, `decimal(136, 0)`, `decimal(31, 0)`, 4.387096774193548387096774193548387)

### md:srl\_decimal\_places(31, 136, ?L20)

- md:srl\_decimal\_places(31, 136, 33)

### md:srl\_decimal\_precision(31, 136, 31, 0, 0, ?M20)

- md:srl\_decimal\_precision(31, 136, 31, 0, 0, 33)

### md:srl\_decimal\_round(4387096774193548387096774193548387, 3, 31, ?N20)

- md:srl\_decimal\_round(4387096774193548387096774193548387, 3, 31, 4387096774193548387096774193548387)

### md:srl\_decimal\_round\_(-25, 4387096774193548387096774193548387, ?O20)

- md:srl\_decimal\_round\_(-25, 4387096774193548387096774193548387, 4387096774193548387096774193548387)

### md:srl\_decimal\_quotient\_sign(136, 31, 4387096774193548387096774193548387, ?P20)

- md:srl\_decimal\_quotient\_sign(136, 31, 4387096774193548387096774193548387, 4387096774193548387096774193548387)

### md:shortest(4387096774193548387096774193548387, 33, ?Q20)

- md:shortest(4387096774193548387096774193548387, 33, 4.387096774193548387096774193548387)

### md:apply(floor, \[4.387096774193548387096774193548387\], ?R20)

- md:apply(floor, \[4.387096774193548387096774193548387\], 4)

### md:calculate(floor, \[4.387096774193548387096774193548387\], ?S20)

- md:calculate(floor, \[4.387096774193548387096774193548387\], 4)

### md:srl\_unary(floor, 4.387096774193548387096774193548387, ?T20)

- md:srl\_unary(floor, 4.387096774193548387096774193548387, 4)

### md:srl\_float\_operand(4.387096774193548387096774193548387)

No.

### md:is(?D3, md:native(`add(mod(136, 31), 1)`, \[136\]))

- md:is(13, md:native(`add(mod(136, 31), 1)`, \[136\]))

### md:eval(md:native(`add(mod(136, 31), 1)`, \[136\]), ?U20)

- md:eval(md:native(`add(mod(136, 31), 1)`, \[136\]), 13)

### md:all\_native(\[136\])

Yes.

### md:number(2032)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451))`, ?V20)

- md:eval(`floor(div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451)`\], ?W20)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451)`\], \[0.18625277161862527716186252771618625\])

### md:eval(`div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451)`, ?X20)

- md:eval(`div(struct('md:native', add(add(mod(2032, 19), mul(11, 6)), mul(22, 0)), [2032, 6, 0]), 451)`, 0.18625277161862527716186252771618625)

### md:eval\_args(\[md:native(`add(add(mod(2032, 19), mul(11, 6)), mul(22, 0))`, \[2032, 6, 0\]), 451\], ?Y20)

- md:eval\_args(\[md:native(`add(add(mod(2032, 19), mul(11, 6)), mul(22, 0))`, \[2032, 6, 0\]), 451\], \[84, 451\])

### md:eval(md:native(`add(add(mod(2032, 19), mul(11, 6)), mul(22, 0))`, \[2032, 6, 0\]), ?Z20)

- md:eval(md:native(`add(add(mod(2032, 19), mul(11, 6)), mul(22, 0))`, \[2032, 6, 0\]), 84)

### md:all\_native(\[2032, 6, 0\])

Yes.

### md:apply(div, \[84, 451\], ?A21)

- md:apply(div, \[84, 451\], 0.18625277161862527716186252771618625)

### md:calculate(div, \[84, 451\], ?B21)

- md:calculate(div, \[84, 451\], 0.18625277161862527716186252771618625)

### md:srl\_calculate(div, `decimal(84, 0)`, `decimal(451, 0)`, `decimal(C21, D21)`)

- md:srl\_calculate(div, `decimal(84, 0)`, `decimal(451, 0)`, 0.18625277161862527716186252771618625)

### md:srl\_decimal\_places(451, 84, ?E21)

- md:srl\_decimal\_places(451, 84, 35)

### md:srl\_decimal\_precision(451, 84, 451, 0, 0, ?F21)

- md:srl\_decimal\_precision(451, 84, 451, 0, 0, 35)

### md:srl\_length(\["8", "4"\], ?G21)

- md:srl\_length(\["8", "4"\], 2)

### md:srl\_length\_(\["8", "4"\], 0, ?H21)

- md:srl\_length\_(\["8", "4"\], 0, 2)

### md:srl\_length\_(\["4"\], 1, ?I21)

- md:srl\_length\_(\["4"\], 1, 2)

### md:srl\_decimal\_round(18625277161862527716186252771618625, 125, 451, ?J21)

- md:srl\_decimal\_round(18625277161862527716186252771618625, 125, 451, 18625277161862527716186252771618625)

### md:srl\_decimal\_round\_(-201, 18625277161862527716186252771618625, ?K21)

- md:srl\_decimal\_round\_(-201, 18625277161862527716186252771618625, 18625277161862527716186252771618625)

### md:srl\_decimal\_quotient\_sign(84, 451, 18625277161862527716186252771618625, ?L21)

- md:srl\_decimal\_quotient\_sign(84, 451, 18625277161862527716186252771618625, 18625277161862527716186252771618625)

### md:srl\_float\_operand(`decimal(84, 0)`)

No.

### md:shortest(18625277161862527716186252771618625, 35, ?M21)

- md:shortest(18625277161862527716186252771618625, 35, 0.18625277161862527716186252771618625)

### md:apply(floor, \[0.18625277161862527716186252771618625\], ?N21)

- md:apply(floor, \[0.18625277161862527716186252771618625\], 0)

### md:calculate(floor, \[0.18625277161862527716186252771618625\], ?O21)

- md:calculate(floor, \[0.18625277161862527716186252771618625\], 0)

### md:srl\_unary(floor, 0.18625277161862527716186252771618625, ?P21)

- md:srl\_unary(floor, 0.18625277161862527716186252771618625, 0)

### md:srl\_float\_operand(0.18625277161862527716186252771618625)

No.

### md:is(?T1, md:native(`add(sub(add(6, 0), mul(7, 0)), 114)`, \[6, 0, 0\]))

- md:is(120, md:native(`add(sub(add(6, 0), mul(7, 0)), 114)`, \[6, 0, 0\]))

### md:eval(md:native(`add(sub(add(6, 0), mul(7, 0)), 114)`, \[6, 0, 0\]), ?Q21)

- md:eval(md:native(`add(sub(add(6, 0), mul(7, 0)), 114)`, \[6, 0, 0\]), 120)

### md:all\_native(\[6, 0, 0\])

Yes.

### md:number(2033)

Yes.

### md:number(24)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451))`, ?R21)

- md:eval(`floor(div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451)`\], ?S21)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451)`\], \[0.6829268292682926829268292682926829\])

### md:eval(`div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451)`, ?T21)

- md:eval(`div(struct('md:native', add(add(mod(2033, 19), mul(11, 24)), mul(22, 2)), [2033, 24, 2]), 451)`, 0.6829268292682926829268292682926829)

### md:eval\_args(\[md:native(`add(add(mod(2033, 19), mul(11, 24)), mul(22, 2))`, \[2033, 24, 2\]), 451\], ?U21)

- md:eval\_args(\[md:native(`add(add(mod(2033, 19), mul(11, 24)), mul(22, 2))`, \[2033, 24, 2\]), 451\], \[308, 451\])

### md:eval(md:native(`add(add(mod(2033, 19), mul(11, 24)), mul(22, 2))`, \[2033, 24, 2\]), ?V21)

- md:eval(md:native(`add(add(mod(2033, 19), mul(11, 24)), mul(22, 2))`, \[2033, 24, 2\]), 308)

### md:all\_native(\[2033, 24, 2\])

Yes.

### md:apply(div, \[308, 451\], ?W21)

- md:apply(div, \[308, 451\], 0.6829268292682926829268292682926829)

### md:calculate(div, \[308, 451\], ?X21)

- md:calculate(div, \[308, 451\], 0.6829268292682926829268292682926829)

### md:srl\_calculate(div, `decimal(308, 0)`, `decimal(451, 0)`, `decimal(Y21, Z21)`)

- md:srl\_calculate(div, `decimal(308, 0)`, `decimal(451, 0)`, 0.6829268292682926829268292682926829)

### md:srl\_decimal\_places(41, 28, ?A22)

- md:srl\_decimal\_places(41, 28, 34)

### md:srl\_decimal\_precision(41, 28, 41, 0, 0, ?B22)

- md:srl\_decimal\_precision(41, 28, 41, 0, 0, 34)

### md:srl\_length(\["2", "8"\], ?C22)

- md:srl\_length(\["2", "8"\], 2)

### md:srl\_length\_(\["2", "8"\], 0, ?D22)

- md:srl\_length\_(\["2", "8"\], 0, 2)

### md:srl\_length\_(\["8"\], 1, ?E22)

- md:srl\_length\_(\["8"\], 1, 2)

### md:srl\_decimal\_round(6829268292682926829268292682926829, 11, 41, ?F22)

- md:srl\_decimal\_round(6829268292682926829268292682926829, 11, 41, 6829268292682926829268292682926829)

### md:srl\_decimal\_round\_(-19, 6829268292682926829268292682926829, ?G22)

- md:srl\_decimal\_round\_(-19, 6829268292682926829268292682926829, 6829268292682926829268292682926829)

### md:srl\_decimal\_quotient\_sign(308, 451, 6829268292682926829268292682926829, ?H22)

- md:srl\_decimal\_quotient\_sign(308, 451, 6829268292682926829268292682926829, 6829268292682926829268292682926829)

### md:srl\_float\_operand(`decimal(308, 0)`)

No.

### md:shortest(6829268292682926829268292682926829, 34, ?I22)

- md:shortest(6829268292682926829268292682926829, 34, 0.6829268292682926829268292682926829)

### md:apply(floor, \[0.6829268292682926829268292682926829\], ?J22)

- md:apply(floor, \[0.6829268292682926829268292682926829\], 0)

### md:calculate(floor, \[0.6829268292682926829268292682926829\], ?K22)

- md:calculate(floor, \[0.6829268292682926829268292682926829\], 0)

### md:srl\_unary(floor, 0.6829268292682926829268292682926829, ?L22)

- md:srl\_unary(floor, 0.6829268292682926829268292682926829, 0)

### md:srl\_float\_operand(0.6829268292682926829268292682926829)

No.

### md:is(?T1, md:native(`add(sub(add(24, 2), mul(7, 0)), 114)`, \[24, 2, 0\]))

- md:is(140, md:native(`add(sub(add(24, 2), mul(7, 0)), 114)`, \[24, 2, 0\]))

### md:eval(md:native(`add(sub(add(24, 2), mul(7, 0)), 114)`, \[24, 2, 0\]), ?M22)

- md:eval(md:native(`add(sub(add(24, 2), mul(7, 0)), 114)`, \[24, 2, 0\]), 140)

### md:all\_native(\[24, 2, 0\])

Yes.

### md:number(2034)

Yes.

### md:number(13)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451))`, ?N22)

- md:eval(`floor(div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451)`\], ?O22)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451)`\], \[0.5631929046563192904656319290465632\])

### md:eval(`div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451)`, ?P22)

- md:eval(`div(struct('md:native', add(add(mod(2034, 19), mul(11, 13)), mul(22, 5)), [2034, 13, 5]), 451)`, 0.5631929046563192904656319290465632)

### md:eval\_args(\[md:native(`add(add(mod(2034, 19), mul(11, 13)), mul(22, 5))`, \[2034, 13, 5\]), 451\], ?Q22)

- md:eval\_args(\[md:native(`add(add(mod(2034, 19), mul(11, 13)), mul(22, 5))`, \[2034, 13, 5\]), 451\], \[254, 451\])

### md:eval(md:native(`add(add(mod(2034, 19), mul(11, 13)), mul(22, 5))`, \[2034, 13, 5\]), ?R22)

- md:eval(md:native(`add(add(mod(2034, 19), mul(11, 13)), mul(22, 5))`, \[2034, 13, 5\]), 254)

### md:all\_native(\[2034, 13, 5\])

Yes.

### md:apply(div, \[254, 451\], ?S22)

- md:apply(div, \[254, 451\], 0.5631929046563192904656319290465632)

### md:calculate(div, \[254, 451\], ?T22)

- md:calculate(div, \[254, 451\], 0.5631929046563192904656319290465632)

### md:srl\_calculate(div, `decimal(254, 0)`, `decimal(451, 0)`, `decimal(U22, V22)`)

- md:srl\_calculate(div, `decimal(254, 0)`, `decimal(451, 0)`, 0.5631929046563192904656319290465632)

### md:srl\_decimal\_places(451, 254, ?W22)

- md:srl\_decimal\_places(451, 254, 34)

### md:srl\_decimal\_precision(451, 254, 451, 0, 0, ?X22)

- md:srl\_decimal\_precision(451, 254, 451, 0, 0, 34)

### md:srl\_length(\["2", "5", "4"\], ?Y22)

- md:srl\_length(\["2", "5", "4"\], 3)

### md:srl\_length\_(\["2", "5", "4"\], 0, ?Z22)

- md:srl\_length\_(\["2", "5", "4"\], 0, 3)

### md:srl\_length\_(\["5", "4"\], 1, ?A23)

- md:srl\_length\_(\["5", "4"\], 1, 3)

### md:srl\_decimal\_round(5631929046563192904656319290465631, 419, 451, ?B23)

- md:srl\_decimal\_round(5631929046563192904656319290465631, 419, 451, 5631929046563192904656319290465632)

### md:srl\_decimal\_round\_(387, 5631929046563192904656319290465631, ?C23)

- md:srl\_decimal\_round\_(387, 5631929046563192904656319290465631, 5631929046563192904656319290465632)

### md:srl\_decimal\_quotient\_sign(254, 451, 5631929046563192904656319290465632, ?D23)

- md:srl\_decimal\_quotient\_sign(254, 451, 5631929046563192904656319290465632, 5631929046563192904656319290465632)

### md:srl\_float\_operand(`decimal(254, 0)`)

No.

### md:shortest(5631929046563192904656319290465632, 34, ?E23)

- md:shortest(5631929046563192904656319290465632, 34, 0.5631929046563192904656319290465632)

### md:apply(floor, \[0.5631929046563192904656319290465632\], ?F23)

- md:apply(floor, \[0.5631929046563192904656319290465632\], 0)

### md:calculate(floor, \[0.5631929046563192904656319290465632\], ?G23)

- md:calculate(floor, \[0.5631929046563192904656319290465632\], 0)

### md:srl\_unary(floor, 0.5631929046563192904656319290465632, ?H23)

- md:srl\_unary(floor, 0.5631929046563192904656319290465632, 0)

### md:srl\_float\_operand(0.5631929046563192904656319290465632)

No.

### md:is(?T1, md:native(`add(sub(add(13, 5), mul(7, 0)), 114)`, \[13, 5, 0\]))

- md:is(132, md:native(`add(sub(add(13, 5), mul(7, 0)), 114)`, \[13, 5, 0\]))

### md:eval(md:native(`add(sub(add(13, 5), mul(7, 0)), 114)`, \[13, 5, 0\]), ?I23)

- md:eval(md:native(`add(sub(add(13, 5), mul(7, 0)), 114)`, \[13, 5, 0\]), 132)

### md:all\_native(\[13, 5, 0\])

Yes.

### md:number(2035)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451))`, ?J23)

- md:eval(`floor(div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451)`\], ?K23)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451)`\], \[0.101995565410199556541019955654102\])

### md:eval(`div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451)`, ?L23)

- md:eval(`div(struct('md:native', add(add(mod(2035, 19), mul(11, 2)), mul(22, 1)), [2035, 2, 1]), 451)`, 0.101995565410199556541019955654102)

### md:eval\_args(\[md:native(`add(add(mod(2035, 19), mul(11, 2)), mul(22, 1))`, \[2035, 2, 1\]), 451\], ?M23)

- md:eval\_args(\[md:native(`add(add(mod(2035, 19), mul(11, 2)), mul(22, 1))`, \[2035, 2, 1\]), 451\], \[46, 451\])

### md:eval(md:native(`add(add(mod(2035, 19), mul(11, 2)), mul(22, 1))`, \[2035, 2, 1\]), ?N23)

- md:eval(md:native(`add(add(mod(2035, 19), mul(11, 2)), mul(22, 1))`, \[2035, 2, 1\]), 46)

### md:all\_native(\[2035, 2, 1\])

Yes.

### md:apply(div, \[46, 451\], ?O23)

- md:apply(div, \[46, 451\], 0.101995565410199556541019955654102)

### md:calculate(div, \[46, 451\], ?P23)

- md:calculate(div, \[46, 451\], 0.101995565410199556541019955654102)

### md:srl\_calculate(div, `decimal(46, 0)`, `decimal(451, 0)`, `decimal(Q23, R23)`)

- md:srl\_calculate(div, `decimal(46, 0)`, `decimal(451, 0)`, `decimal(10199556541019955654101995565410200, 35)`)

### md:srl\_decimal\_places(451, 46, ?S23)

- md:srl\_decimal\_places(451, 46, 35)

### md:srl\_decimal\_precision(451, 46, 451, 0, 0, ?T23)

- md:srl\_decimal\_precision(451, 46, 451, 0, 0, 35)

### md:srl\_length(\["4", "6"\], ?U23)

- md:srl\_length(\["4", "6"\], 2)

### md:srl\_length\_(\["4", "6"\], 0, ?V23)

- md:srl\_length\_(\["4", "6"\], 0, 2)

### md:srl\_decimal\_round(10199556541019955654101995565410199, 251, 451, ?W23)

- md:srl\_decimal\_round(10199556541019955654101995565410199, 251, 451, 10199556541019955654101995565410200)

### md:srl\_decimal\_round\_(51, 10199556541019955654101995565410199, ?X23)

- md:srl\_decimal\_round\_(51, 10199556541019955654101995565410199, 10199556541019955654101995565410200)

### md:srl\_decimal\_quotient\_sign(46, 451, 10199556541019955654101995565410200, ?Y23)

- md:srl\_decimal\_quotient\_sign(46, 451, 10199556541019955654101995565410200, 10199556541019955654101995565410200)

### md:srl\_float\_operand(`decimal(46, 0)`)

No.

### md:shortest(10199556541019955654101995565410200, 35, ?Z23)

- md:shortest(10199556541019955654101995565410200, 35, 0.101995565410199556541019955654102)

### md:shortest(1019955654101995565410199556541020, 34, ?A24)

- md:shortest(1019955654101995565410199556541020, 34, 0.101995565410199556541019955654102)

### md:shortest(101995565410199556541019955654102, 33, ?B24)

- md:shortest(101995565410199556541019955654102, 33, 0.101995565410199556541019955654102)

### md:apply(floor, \[0.101995565410199556541019955654102\], ?C24)

- md:apply(floor, \[0.101995565410199556541019955654102\], 0)

### md:calculate(floor, \[0.101995565410199556541019955654102\], ?D24)

- md:calculate(floor, \[0.101995565410199556541019955654102\], 0)

### md:srl\_unary(floor, 0.101995565410199556541019955654102, ?E24)

- md:srl\_unary(floor, 0.101995565410199556541019955654102, 0)

### md:srl\_float\_operand(0.101995565410199556541019955654102)

No.

### md:is(?T1, md:native(`add(sub(add(2, 1), mul(7, 0)), 114)`, \[2, 1, 0\]))

- md:is(117, md:native(`add(sub(add(2, 1), mul(7, 0)), 114)`, \[2, 1, 0\]))

### md:eval(md:native(`add(sub(add(2, 1), mul(7, 0)), 114)`, \[2, 1, 0\]), ?F24)

- md:eval(md:native(`add(sub(add(2, 1), mul(7, 0)), 114)`, \[2, 1, 0\]), 117)

### md:all\_native(\[2, 1, 0\])

Yes.

### md:is(?V1, `floor(div(117, 31))`)

- md:is(3, `floor(div(117, 31))`)

### md:eval(`floor(div(117, 31))`, ?G24)

- md:eval(`floor(div(117, 31))`, 3)

### md:eval\_args(\[`div(117, 31)`\], ?H24)

- md:eval\_args(\[`div(117, 31)`\], \[3.774193548387096774193548387096774\])

### md:eval(`div(117, 31)`, ?I24)

- md:eval(`div(117, 31)`, 3.774193548387096774193548387096774)

### md:eval\_args(\[117, 31\], ?J24)

- md:eval\_args(\[117, 31\], \[117, 31\])

### md:apply(div, \[117, 31\], ?K24)

- md:apply(div, \[117, 31\], 3.774193548387096774193548387096774)

### md:calculate(div, \[117, 31\], ?L24)

- md:calculate(div, \[117, 31\], 3.774193548387096774193548387096774)

### md:srl\_calculate(div, `decimal(117, 0)`, `decimal(31, 0)`, `decimal(M24, N24)`)

- md:srl\_calculate(div, `decimal(117, 0)`, `decimal(31, 0)`, 3.774193548387096774193548387096774)

### md:srl\_decimal\_places(31, 117, ?O24)

- md:srl\_decimal\_places(31, 117, 33)

### md:srl\_decimal\_precision(31, 117, 31, 0, 0, ?P24)

- md:srl\_decimal\_precision(31, 117, 31, 0, 0, 33)

### md:srl\_length(\["1", "1", "7"\], ?Q24)

- md:srl\_length(\["1", "1", "7"\], 3)

### md:srl\_length\_(\["1", "1", "7"\], 0, ?R24)

- md:srl\_length\_(\["1", "1", "7"\], 0, 3)

### md:srl\_length\_(\["1", "7"\], 1, ?S24)

- md:srl\_length\_(\["1", "7"\], 1, 3)

### md:srl\_decimal\_round(3774193548387096774193548387096774, 6, 31, ?T24)

- md:srl\_decimal\_round(3774193548387096774193548387096774, 6, 31, 3774193548387096774193548387096774)

### md:srl\_decimal\_round\_(-19, 3774193548387096774193548387096774, ?U24)

- md:srl\_decimal\_round\_(-19, 3774193548387096774193548387096774, 3774193548387096774193548387096774)

### md:srl\_decimal\_quotient\_sign(117, 31, 3774193548387096774193548387096774, ?V24)

- md:srl\_decimal\_quotient\_sign(117, 31, 3774193548387096774193548387096774, 3774193548387096774193548387096774)

### md:srl\_float\_operand(`decimal(117, 0)`)

No.

### md:shortest(3774193548387096774193548387096774, 33, ?W24)

- md:shortest(3774193548387096774193548387096774, 33, 3.774193548387096774193548387096774)

### md:apply(floor, \[3.774193548387096774193548387096774\], ?X24)

- md:apply(floor, \[3.774193548387096774193548387096774\], 3)

### md:calculate(floor, \[3.774193548387096774193548387096774\], ?Y24)

- md:calculate(floor, \[3.774193548387096774193548387096774\], 3)

### md:srl\_unary(floor, 3.774193548387096774193548387096774, ?Z24)

- md:srl\_unary(floor, 3.774193548387096774193548387096774, 3)

### md:srl\_float\_operand(3.774193548387096774193548387096774)

No.

### md:is(?D3, md:native(`add(mod(117, 31), 1)`, \[117\]))

- md:is(25, md:native(`add(mod(117, 31), 1)`, \[117\]))

### md:eval(md:native(`add(mod(117, 31), 1)`, \[117\]), ?A25)

- md:eval(md:native(`add(mod(117, 31), 1)`, \[117\]), 25)

### md:all\_native(\[117\])

Yes.

### md:number(2036)

Yes.

### md:number(21)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451))`, ?B25)

- md:eval(`floor(div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451)`\], ?C25)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451)`\], \[0.5676274944567627494456762749445676\])

### md:eval(`div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451)`, ?D25)

- md:eval(`div(struct('md:native', add(add(mod(2036, 19), mul(11, 21)), mul(22, 1)), [2036, 21, 1]), 451)`, 0.5676274944567627494456762749445676)

### md:eval\_args(\[md:native(`add(add(mod(2036, 19), mul(11, 21)), mul(22, 1))`, \[2036, 21, 1\]), 451\], ?E25)

- md:eval\_args(\[md:native(`add(add(mod(2036, 19), mul(11, 21)), mul(22, 1))`, \[2036, 21, 1\]), 451\], \[256, 451\])

### md:eval(md:native(`add(add(mod(2036, 19), mul(11, 21)), mul(22, 1))`, \[2036, 21, 1\]), ?F25)

- md:eval(md:native(`add(add(mod(2036, 19), mul(11, 21)), mul(22, 1))`, \[2036, 21, 1\]), 256)

### md:all\_native(\[2036, 21, 1\])

Yes.

### md:apply(div, \[256, 451\], ?G25)

- md:apply(div, \[256, 451\], 0.5676274944567627494456762749445676)

### md:calculate(div, \[256, 451\], ?H25)

- md:calculate(div, \[256, 451\], 0.5676274944567627494456762749445676)

### md:srl\_calculate(div, `decimal(256, 0)`, `decimal(451, 0)`, `decimal(I25, J25)`)

- md:srl\_calculate(div, `decimal(256, 0)`, `decimal(451, 0)`, 0.5676274944567627494456762749445676)

### md:srl\_decimal\_places(451, 256, ?K25)

- md:srl\_decimal\_places(451, 256, 34)

### md:srl\_decimal\_precision(451, 256, 451, 0, 0, ?L25)

- md:srl\_decimal\_precision(451, 256, 451, 0, 0, 34)

### md:srl\_length(\["2", "5", "6"\], ?M25)

- md:srl\_length(\["2", "5", "6"\], 3)

### md:srl\_length\_(\["2", "5", "6"\], 0, ?N25)

- md:srl\_length\_(\["2", "5", "6"\], 0, 3)

### md:srl\_length\_(\["5", "6"\], 1, ?O25)

- md:srl\_length\_(\["5", "6"\], 1, 3)

### md:srl\_decimal\_round(5676274944567627494456762749445676, 124, 451, ?P25)

- md:srl\_decimal\_round(5676274944567627494456762749445676, 124, 451, 5676274944567627494456762749445676)

### md:srl\_decimal\_round\_(-203, 5676274944567627494456762749445676, ?Q25)

- md:srl\_decimal\_round\_(-203, 5676274944567627494456762749445676, 5676274944567627494456762749445676)

### md:srl\_decimal\_quotient\_sign(256, 451, 5676274944567627494456762749445676, ?R25)

- md:srl\_decimal\_quotient\_sign(256, 451, 5676274944567627494456762749445676, 5676274944567627494456762749445676)

### md:srl\_float\_operand(`decimal(256, 0)`)

No.

### md:shortest(5676274944567627494456762749445676, 34, ?S25)

- md:shortest(5676274944567627494456762749445676, 34, 0.5676274944567627494456762749445676)

### md:apply(floor, \[0.5676274944567627494456762749445676\], ?T25)

- md:apply(floor, \[0.5676274944567627494456762749445676\], 0)

### md:calculate(floor, \[0.5676274944567627494456762749445676\], ?U25)

- md:calculate(floor, \[0.5676274944567627494456762749445676\], 0)

### md:srl\_unary(floor, 0.5676274944567627494456762749445676, ?V25)

- md:srl\_unary(floor, 0.5676274944567627494456762749445676, 0)

### md:srl\_float\_operand(0.5676274944567627494456762749445676)

No.

### md:is(?T1, md:native(`add(sub(add(21, 1), mul(7, 0)), 114)`, \[21, 1, 0\]))

- md:is(136, md:native(`add(sub(add(21, 1), mul(7, 0)), 114)`, \[21, 1, 0\]))

### md:eval(md:native(`add(sub(add(21, 1), mul(7, 0)), 114)`, \[21, 1, 0\]), ?W25)

- md:eval(md:native(`add(sub(add(21, 1), mul(7, 0)), 114)`, \[21, 1, 0\]), 136)

### md:all\_native(\[21, 1, 0\])

Yes.

### md:number(2037)

Yes.

### md:number(10)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451))`, ?X25)

- md:eval(`floor(div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451)`\], ?Y25)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451)`\], \[0.4478935698447893569844789356984479\])

### md:eval(`div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451)`, ?Z25)

- md:eval(`div(struct('md:native', add(add(mod(2037, 19), mul(11, 10)), mul(22, 4)), [2037, 10, 4]), 451)`, 0.4478935698447893569844789356984479)

### md:eval\_args(\[md:native(`add(add(mod(2037, 19), mul(11, 10)), mul(22, 4))`, \[2037, 10, 4\]), 451\], ?A26)

- md:eval\_args(\[md:native(`add(add(mod(2037, 19), mul(11, 10)), mul(22, 4))`, \[2037, 10, 4\]), 451\], \[202, 451\])

### md:eval(md:native(`add(add(mod(2037, 19), mul(11, 10)), mul(22, 4))`, \[2037, 10, 4\]), ?B26)

- md:eval(md:native(`add(add(mod(2037, 19), mul(11, 10)), mul(22, 4))`, \[2037, 10, 4\]), 202)

### md:all\_native(\[2037, 10, 4\])

Yes.

### md:all\_native(\[4\])

Yes.

### md:apply(div, \[202, 451\], ?C26)

- md:apply(div, \[202, 451\], 0.4478935698447893569844789356984479)

### md:calculate(div, \[202, 451\], ?D26)

- md:calculate(div, \[202, 451\], 0.4478935698447893569844789356984479)

### md:srl\_calculate(div, `decimal(202, 0)`, `decimal(451, 0)`, `decimal(E26, F26)`)

- md:srl\_calculate(div, `decimal(202, 0)`, `decimal(451, 0)`, 0.4478935698447893569844789356984479)

### md:srl\_decimal\_places(451, 202, ?G26)

- md:srl\_decimal\_places(451, 202, 34)

### md:srl\_decimal\_precision(451, 202, 451, 0, 0, ?H26)

- md:srl\_decimal\_precision(451, 202, 451, 0, 0, 34)

### md:srl\_length(\["2", "0", "2"\], ?I26)

- md:srl\_length(\["2", "0", "2"\], 3)

### md:srl\_length\_(\["2", "0", "2"\], 0, ?J26)

- md:srl\_length\_(\["2", "0", "2"\], 0, 3)

### md:srl\_length\_(\["0", "2"\], 1, ?K26)

- md:srl\_length\_(\["0", "2"\], 1, 3)

### md:srl\_decimal\_round(4478935698447893569844789356984478, 422, 451, ?L26)

- md:srl\_decimal\_round(4478935698447893569844789356984478, 422, 451, 4478935698447893569844789356984479)

### md:srl\_decimal\_round\_(393, 4478935698447893569844789356984478, ?M26)

- md:srl\_decimal\_round\_(393, 4478935698447893569844789356984478, 4478935698447893569844789356984479)

### md:srl\_decimal\_quotient\_sign(202, 451, 4478935698447893569844789356984479, ?N26)

- md:srl\_decimal\_quotient\_sign(202, 451, 4478935698447893569844789356984479, 4478935698447893569844789356984479)

### md:srl\_float\_operand(`decimal(202, 0)`)

No.

### md:shortest(4478935698447893569844789356984479, 34, ?O26)

- md:shortest(4478935698447893569844789356984479, 34, 0.4478935698447893569844789356984479)

### md:apply(floor, \[0.4478935698447893569844789356984479\], ?P26)

- md:apply(floor, \[0.4478935698447893569844789356984479\], 0)

### md:calculate(floor, \[0.4478935698447893569844789356984479\], ?Q26)

- md:calculate(floor, \[0.4478935698447893569844789356984479\], 0)

### md:srl\_unary(floor, 0.4478935698447893569844789356984479, ?R26)

- md:srl\_unary(floor, 0.4478935698447893569844789356984479, 0)

### md:srl\_float\_operand(0.4478935698447893569844789356984479)

No.

### md:is(?T1, md:native(`add(sub(add(10, 4), mul(7, 0)), 114)`, \[10, 4, 0\]))

- md:is(128, md:native(`add(sub(add(10, 4), mul(7, 0)), 114)`, \[10, 4, 0\]))

### md:eval(md:native(`add(sub(add(10, 4), mul(7, 0)), 114)`, \[10, 4, 0\]), ?S26)

- md:eval(md:native(`add(sub(add(10, 4), mul(7, 0)), 114)`, \[10, 4, 0\]), 128)

### md:all\_native(\[10, 4, 0\])

Yes.

### md:number(2038)

Yes.

### md:number(29)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451))`, ?T26)

- md:eval(`floor(div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451)`\], ?U26)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451)`\], \[0.9623059866962305986696230598669623\])

### md:eval(`div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451)`, ?V26)

- md:eval(`div(struct('md:native', add(add(mod(2038, 19), mul(11, 29)), mul(22, 5)), [2038, 29, 5]), 451)`, 0.9623059866962305986696230598669623)

### md:eval\_args(\[md:native(`add(add(mod(2038, 19), mul(11, 29)), mul(22, 5))`, \[2038, 29, 5\]), 451\], ?W26)

- md:eval\_args(\[md:native(`add(add(mod(2038, 19), mul(11, 29)), mul(22, 5))`, \[2038, 29, 5\]), 451\], \[434, 451\])

### md:eval(md:native(`add(add(mod(2038, 19), mul(11, 29)), mul(22, 5))`, \[2038, 29, 5\]), ?X26)

- md:eval(md:native(`add(add(mod(2038, 19), mul(11, 29)), mul(22, 5))`, \[2038, 29, 5\]), 434)

### md:all\_native(\[2038, 29, 5\])

Yes.

### md:apply(div, \[434, 451\], ?Y26)

- md:apply(div, \[434, 451\], 0.9623059866962305986696230598669623)

### md:calculate(div, \[434, 451\], ?Z26)

- md:calculate(div, \[434, 451\], 0.9623059866962305986696230598669623)

### md:srl\_calculate(div, `decimal(434, 0)`, `decimal(451, 0)`, `decimal(A27, B27)`)

- md:srl\_calculate(div, `decimal(434, 0)`, `decimal(451, 0)`, 0.9623059866962305986696230598669623)

### md:srl\_decimal\_places(451, 434, ?C27)

- md:srl\_decimal\_places(451, 434, 34)

### md:srl\_decimal\_precision(451, 434, 451, 0, 0, ?D27)

- md:srl\_decimal\_precision(451, 434, 451, 0, 0, 34)

### md:srl\_length(\["4", "3", "4"\], ?E27)

- md:srl\_length(\["4", "3", "4"\], 3)

### md:srl\_length\_(\["4", "3", "4"\], 0, ?F27)

- md:srl\_length\_(\["4", "3", "4"\], 0, 3)

### md:srl\_decimal\_round(9623059866962305986696230598669623, 27, 451, ?G27)

- md:srl\_decimal\_round(9623059866962305986696230598669623, 27, 451, 9623059866962305986696230598669623)

### md:srl\_decimal\_round\_(-397, 9623059866962305986696230598669623, ?H27)

- md:srl\_decimal\_round\_(-397, 9623059866962305986696230598669623, 9623059866962305986696230598669623)

### md:srl\_decimal\_quotient\_sign(434, 451, 9623059866962305986696230598669623, ?I27)

- md:srl\_decimal\_quotient\_sign(434, 451, 9623059866962305986696230598669623, 9623059866962305986696230598669623)

### md:srl\_float\_operand(`decimal(434, 0)`)

No.

### md:shortest(9623059866962305986696230598669623, 34, ?J27)

- md:shortest(9623059866962305986696230598669623, 34, 0.9623059866962305986696230598669623)

### md:apply(floor, \[0.9623059866962305986696230598669623\], ?K27)

- md:apply(floor, \[0.9623059866962305986696230598669623\], 0)

### md:calculate(floor, \[0.9623059866962305986696230598669623\], ?L27)

- md:calculate(floor, \[0.9623059866962305986696230598669623\], 0)

### md:srl\_unary(floor, 0.9623059866962305986696230598669623, ?M27)

- md:srl\_unary(floor, 0.9623059866962305986696230598669623, 0)

### md:srl\_float\_operand(0.9623059866962305986696230598669623)

No.

### md:is(?T1, md:native(`add(sub(add(29, 5), mul(7, 0)), 114)`, \[29, 5, 0\]))

- md:is(148, md:native(`add(sub(add(29, 5), mul(7, 0)), 114)`, \[29, 5, 0\]))

### md:eval(md:native(`add(sub(add(29, 5), mul(7, 0)), 114)`, \[29, 5, 0\]), ?N27)

- md:eval(md:native(`add(sub(add(29, 5), mul(7, 0)), 114)`, \[29, 5, 0\]), 148)

### md:all\_native(\[29, 5, 0\])

Yes.

### md:is(?V1, `floor(div(148, 31))`)

- md:is(4, `floor(div(148, 31))`)

### md:eval(`floor(div(148, 31))`, ?O27)

- md:eval(`floor(div(148, 31))`, 4)

### md:eval\_args(\[`div(148, 31)`\], ?P27)

- md:eval\_args(\[`div(148, 31)`\], \[4.774193548387096774193548387096774\])

### md:eval(`div(148, 31)`, ?Q27)

- md:eval(`div(148, 31)`, 4.774193548387096774193548387096774)

### md:eval\_args(\[148, 31\], ?R27)

- md:eval\_args(\[148, 31\], \[148, 31\])

### md:apply(div, \[148, 31\], ?S27)

- md:apply(div, \[148, 31\], 4.774193548387096774193548387096774)

### md:calculate(div, \[148, 31\], ?T27)

- md:calculate(div, \[148, 31\], 4.774193548387096774193548387096774)

### md:srl\_calculate(div, `decimal(148, 0)`, `decimal(31, 0)`, `decimal(U27, V27)`)

- md:srl\_calculate(div, `decimal(148, 0)`, `decimal(31, 0)`, 4.774193548387096774193548387096774)

### md:srl\_decimal\_places(31, 148, ?W27)

- md:srl\_decimal\_places(31, 148, 33)

### md:srl\_decimal\_precision(31, 148, 31, 0, 0, ?X27)

- md:srl\_decimal\_precision(31, 148, 31, 0, 0, 33)

### md:srl\_length(\["1", "4", "8"\], ?Y27)

- md:srl\_length(\["1", "4", "8"\], 3)

### md:srl\_length\_(\["1", "4", "8"\], 0, ?Z27)

- md:srl\_length\_(\["1", "4", "8"\], 0, 3)

### md:srl\_length\_(\["4", "8"\], 1, ?A28)

- md:srl\_length\_(\["4", "8"\], 1, 3)

### md:srl\_decimal\_round(4774193548387096774193548387096774, 6, 31, ?B28)

- md:srl\_decimal\_round(4774193548387096774193548387096774, 6, 31, 4774193548387096774193548387096774)

### md:srl\_decimal\_round\_(-19, 4774193548387096774193548387096774, ?C28)

- md:srl\_decimal\_round\_(-19, 4774193548387096774193548387096774, 4774193548387096774193548387096774)

### md:srl\_decimal\_quotient\_sign(148, 31, 4774193548387096774193548387096774, ?D28)

- md:srl\_decimal\_quotient\_sign(148, 31, 4774193548387096774193548387096774, 4774193548387096774193548387096774)

### md:srl\_float\_operand(`decimal(148, 0)`)

No.

### md:shortest(4774193548387096774193548387096774, 33, ?E28)

- md:shortest(4774193548387096774193548387096774, 33, 4.774193548387096774193548387096774)

### md:apply(floor, \[4.774193548387096774193548387096774\], ?F28)

- md:apply(floor, \[4.774193548387096774193548387096774\], 4)

### md:calculate(floor, \[4.774193548387096774193548387096774\], ?G28)

- md:calculate(floor, \[4.774193548387096774193548387096774\], 4)

### md:srl\_unary(floor, 4.774193548387096774193548387096774, ?H28)

- md:srl\_unary(floor, 4.774193548387096774193548387096774, 4)

### md:srl\_float\_operand(4.774193548387096774193548387096774)

No.

### md:is(?D3, md:native(`add(mod(148, 31), 1)`, \[148\]))

- md:is(25, md:native(`add(mod(148, 31), 1)`, \[148\]))

### md:eval(md:native(`add(mod(148, 31), 1)`, \[148\]), ?I28)

- md:eval(md:native(`add(mod(148, 31), 1)`, \[148\]), 25)

### md:all\_native(\[148\])

Yes.

### md:number(2039)

Yes.

### md:number(18)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451))`, ?J28)

- md:eval(`floor(div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451)`\], ?K28)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451)`\], \[0.5011086474501108647450110864745011\])

### md:eval(`div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451)`, ?L28)

- md:eval(`div(struct('md:native', add(add(mod(2039, 19), mul(11, 18)), mul(22, 1)), [2039, 18, 1]), 451)`, 0.5011086474501108647450110864745011)

### md:eval\_args(\[md:native(`add(add(mod(2039, 19), mul(11, 18)), mul(22, 1))`, \[2039, 18, 1\]), 451\], ?M28)

- md:eval\_args(\[md:native(`add(add(mod(2039, 19), mul(11, 18)), mul(22, 1))`, \[2039, 18, 1\]), 451\], \[226, 451\])

### md:eval(md:native(`add(add(mod(2039, 19), mul(11, 18)), mul(22, 1))`, \[2039, 18, 1\]), ?N28)

- md:eval(md:native(`add(add(mod(2039, 19), mul(11, 18)), mul(22, 1))`, \[2039, 18, 1\]), 226)

### md:all\_native(\[2039, 18, 1\])

Yes.

### md:apply(div, \[226, 451\], ?O28)

- md:apply(div, \[226, 451\], 0.5011086474501108647450110864745011)

### md:calculate(div, \[226, 451\], ?P28)

- md:calculate(div, \[226, 451\], 0.5011086474501108647450110864745011)

### md:srl\_calculate(div, `decimal(226, 0)`, `decimal(451, 0)`, `decimal(Q28, R28)`)

- md:srl\_calculate(div, `decimal(226, 0)`, `decimal(451, 0)`, 0.5011086474501108647450110864745011)

### md:srl\_decimal\_places(451, 226, ?S28)

- md:srl\_decimal\_places(451, 226, 34)

### md:srl\_decimal\_precision(451, 226, 451, 0, 0, ?T28)

- md:srl\_decimal\_precision(451, 226, 451, 0, 0, 34)

### md:srl\_length(\["2", "2", "6"\], ?U28)

- md:srl\_length(\["2", "2", "6"\], 3)

### md:srl\_length\_(\["2", "2", "6"\], 0, ?V28)

- md:srl\_length\_(\["2", "2", "6"\], 0, 3)

### md:srl\_length\_(\["2", "6"\], 1, ?W28)

- md:srl\_length\_(\["2", "6"\], 1, 3)

### md:srl\_decimal\_round(5011086474501108647450110864745011, 39, 451, ?X28)

- md:srl\_decimal\_round(5011086474501108647450110864745011, 39, 451, 5011086474501108647450110864745011)

### md:srl\_decimal\_round\_(-373, 5011086474501108647450110864745011, ?Y28)

- md:srl\_decimal\_round\_(-373, 5011086474501108647450110864745011, 5011086474501108647450110864745011)

### md:srl\_decimal\_quotient\_sign(226, 451, 5011086474501108647450110864745011, ?Z28)

- md:srl\_decimal\_quotient\_sign(226, 451, 5011086474501108647450110864745011, 5011086474501108647450110864745011)

### md:srl\_float\_operand(`decimal(226, 0)`)

No.

### md:shortest(5011086474501108647450110864745011, 34, ?A29)

- md:shortest(5011086474501108647450110864745011, 34, 0.5011086474501108647450110864745011)

### md:apply(floor, \[0.5011086474501108647450110864745011\], ?B29)

- md:apply(floor, \[0.5011086474501108647450110864745011\], 0)

### md:calculate(floor, \[0.5011086474501108647450110864745011\], ?C29)

- md:calculate(floor, \[0.5011086474501108647450110864745011\], 0)

### md:srl\_unary(floor, 0.5011086474501108647450110864745011, ?D29)

- md:srl\_unary(floor, 0.5011086474501108647450110864745011, 0)

### md:srl\_float\_operand(0.5011086474501108647450110864745011)

No.

### md:is(?T1, md:native(`add(sub(add(18, 1), mul(7, 0)), 114)`, \[18, 1, 0\]))

- md:is(133, md:native(`add(sub(add(18, 1), mul(7, 0)), 114)`, \[18, 1, 0\]))

### md:eval(md:native(`add(sub(add(18, 1), mul(7, 0)), 114)`, \[18, 1, 0\]), ?E29)

- md:eval(md:native(`add(sub(add(18, 1), mul(7, 0)), 114)`, \[18, 1, 0\]), 133)

### md:all\_native(\[18, 1, 0\])

Yes.

### md:is(?V1, `floor(div(133, 31))`)

- md:is(4, `floor(div(133, 31))`)

### md:eval(`floor(div(133, 31))`, ?F29)

- md:eval(`floor(div(133, 31))`, 4)

### md:eval\_args(\[`div(133, 31)`\], ?G29)

- md:eval\_args(\[`div(133, 31)`\], \[4.29032258064516129032258064516129\])

### md:eval(`div(133, 31)`, ?H29)

- md:eval(`div(133, 31)`, 4.29032258064516129032258064516129)

### md:eval\_args(\[133, 31\], ?I29)

- md:eval\_args(\[133, 31\], \[133, 31\])

### md:apply(div, \[133, 31\], ?J29)

- md:apply(div, \[133, 31\], 4.29032258064516129032258064516129)

### md:calculate(div, \[133, 31\], ?K29)

- md:calculate(div, \[133, 31\], 4.29032258064516129032258064516129)

### md:srl\_calculate(div, `decimal(133, 0)`, `decimal(31, 0)`, `decimal(L29, M29)`)

- md:srl\_calculate(div, `decimal(133, 0)`, `decimal(31, 0)`, `decimal(4290322580645161290322580645161290, 33)`)

### md:srl\_decimal\_places(31, 133, ?N29)

- md:srl\_decimal\_places(31, 133, 33)

### md:srl\_decimal\_precision(31, 133, 31, 0, 0, ?O29)

- md:srl\_decimal\_precision(31, 133, 31, 0, 0, 33)

### md:srl\_length(\["1", "3", "3"\], ?P29)

- md:srl\_length(\["1", "3", "3"\], 3)

### md:srl\_length\_(\["1", "3", "3"\], 0, ?Q29)

- md:srl\_length\_(\["1", "3", "3"\], 0, 3)

### md:srl\_length\_(\["3", "3"\], 1, ?R29)

- md:srl\_length\_(\["3", "3"\], 1, 3)

### md:srl\_decimal\_round(4290322580645161290322580645161290, 10, 31, ?S29)

- md:srl\_decimal\_round(4290322580645161290322580645161290, 10, 31, 4290322580645161290322580645161290)

### md:srl\_decimal\_round\_(-11, 4290322580645161290322580645161290, ?T29)

- md:srl\_decimal\_round\_(-11, 4290322580645161290322580645161290, 4290322580645161290322580645161290)

### md:srl\_decimal\_quotient\_sign(133, 31, 4290322580645161290322580645161290, ?U29)

- md:srl\_decimal\_quotient\_sign(133, 31, 4290322580645161290322580645161290, 4290322580645161290322580645161290)

### md:srl\_float\_operand(`decimal(133, 0)`)

No.

### md:shortest(4290322580645161290322580645161290, 33, ?V29)

- md:shortest(4290322580645161290322580645161290, 33, 4.29032258064516129032258064516129)

### md:shortest(429032258064516129032258064516129, 32, ?W29)

- md:shortest(429032258064516129032258064516129, 32, 4.29032258064516129032258064516129)

### md:apply(floor, \[4.29032258064516129032258064516129\], ?X29)

- md:apply(floor, \[4.29032258064516129032258064516129\], 4)

### md:calculate(floor, \[4.29032258064516129032258064516129\], ?Y29)

- md:calculate(floor, \[4.29032258064516129032258064516129\], 4)

### md:srl\_unary(floor, 4.29032258064516129032258064516129, ?Z29)

- md:srl\_unary(floor, 4.29032258064516129032258064516129, 4)

### md:srl\_float\_operand(4.29032258064516129032258064516129)

No.

### md:is(?D3, md:native(`add(mod(133, 31), 1)`, \[133\]))

- md:is(10, md:native(`add(mod(133, 31), 1)`, \[133\]))

### md:eval(md:native(`add(mod(133, 31), 1)`, \[133\]), ?A30)

- md:eval(md:native(`add(mod(133, 31), 1)`, \[133\]), 10)

### md:all\_native(\[133\])

Yes.

### md:number(2040)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451))`, ?B30)

- md:eval(`floor(div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451)`\], ?C30)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451)`\], \[0.3325942350332594235033259423503326\])

### md:eval(`div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451)`, ?D30)

- md:eval(`div(struct('md:native', add(add(mod(2040, 19), mul(11, 7)), mul(22, 3)), [2040, 7, 3]), 451)`, 0.3325942350332594235033259423503326)

### md:eval\_args(\[md:native(`add(add(mod(2040, 19), mul(11, 7)), mul(22, 3))`, \[2040, 7, 3\]), 451\], ?E30)

- md:eval\_args(\[md:native(`add(add(mod(2040, 19), mul(11, 7)), mul(22, 3))`, \[2040, 7, 3\]), 451\], \[150, 451\])

### md:eval(md:native(`add(add(mod(2040, 19), mul(11, 7)), mul(22, 3))`, \[2040, 7, 3\]), ?F30)

- md:eval(md:native(`add(add(mod(2040, 19), mul(11, 7)), mul(22, 3))`, \[2040, 7, 3\]), 150)

### md:all\_native(\[2040, 7, 3\])

Yes.

### md:apply(div, \[150, 451\], ?G30)

- md:apply(div, \[150, 451\], 0.3325942350332594235033259423503326)

### md:calculate(div, \[150, 451\], ?H30)

- md:calculate(div, \[150, 451\], 0.3325942350332594235033259423503326)

### md:srl\_calculate(div, `decimal(150, 0)`, `decimal(451, 0)`, `decimal(I30, J30)`)

- md:srl\_calculate(div, `decimal(150, 0)`, `decimal(451, 0)`, 0.3325942350332594235033259423503326)

### md:srl\_decimal\_places(451, 150, ?K30)

- md:srl\_decimal\_places(451, 150, 34)

### md:srl\_decimal\_precision(451, 150, 451, 0, 0, ?L30)

- md:srl\_decimal\_precision(451, 150, 451, 0, 0, 34)

### md:srl\_length(\["1", "5", "0"\], ?M30)

- md:srl\_length(\["1", "5", "0"\], 3)

### md:srl\_length\_(\["1", "5", "0"\], 0, ?N30)

- md:srl\_length\_(\["1", "5", "0"\], 0, 3)

### md:srl\_length\_(\["5", "0"\], 1, ?O30)

- md:srl\_length\_(\["5", "0"\], 1, 3)

### md:srl\_decimal\_round(3325942350332594235033259423503325, 425, 451, ?P30)

- md:srl\_decimal\_round(3325942350332594235033259423503325, 425, 451, 3325942350332594235033259423503326)

### md:srl\_decimal\_round\_(399, 3325942350332594235033259423503325, ?Q30)

- md:srl\_decimal\_round\_(399, 3325942350332594235033259423503325, 3325942350332594235033259423503326)

### md:srl\_decimal\_quotient\_sign(150, 451, 3325942350332594235033259423503326, ?R30)

- md:srl\_decimal\_quotient\_sign(150, 451, 3325942350332594235033259423503326, 3325942350332594235033259423503326)

### md:srl\_float\_operand(`decimal(150, 0)`)

No.

### md:shortest(3325942350332594235033259423503326, 34, ?S30)

- md:shortest(3325942350332594235033259423503326, 34, 0.3325942350332594235033259423503326)

### md:apply(floor, \[0.3325942350332594235033259423503326\], ?T30)

- md:apply(floor, \[0.3325942350332594235033259423503326\], 0)

### md:calculate(floor, \[0.3325942350332594235033259423503326\], ?U30)

- md:calculate(floor, \[0.3325942350332594235033259423503326\], 0)

### md:srl\_unary(floor, 0.3325942350332594235033259423503326, ?V30)

- md:srl\_unary(floor, 0.3325942350332594235033259423503326, 0)

### md:srl\_float\_operand(0.3325942350332594235033259423503326)

No.

### md:is(?T1, md:native(`add(sub(add(7, 3), mul(7, 0)), 114)`, \[7, 3, 0\]))

- md:is(124, md:native(`add(sub(add(7, 3), mul(7, 0)), 114)`, \[7, 3, 0\]))

### md:eval(md:native(`add(sub(add(7, 3), mul(7, 0)), 114)`, \[7, 3, 0\]), ?W30)

- md:eval(md:native(`add(sub(add(7, 3), mul(7, 0)), 114)`, \[7, 3, 0\]), 124)

### md:all\_native(\[7, 3, 0\])

Yes.

### md:number(2041)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451))`, ?X30)

- md:eval(`floor(div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451)`\], ?Y30)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451)`\], \[0.847006651884700665188470066518847\])

### md:eval(`div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451)`, ?Z30)

- md:eval(`div(struct('md:native', add(add(mod(2041, 19), mul(11, 26)), mul(22, 4)), [2041, 26, 4]), 451)`, 0.847006651884700665188470066518847)

### md:eval\_args(\[md:native(`add(add(mod(2041, 19), mul(11, 26)), mul(22, 4))`, \[2041, 26, 4\]), 451\], ?A31)

- md:eval\_args(\[md:native(`add(add(mod(2041, 19), mul(11, 26)), mul(22, 4))`, \[2041, 26, 4\]), 451\], \[382, 451\])

### md:eval(md:native(`add(add(mod(2041, 19), mul(11, 26)), mul(22, 4))`, \[2041, 26, 4\]), ?B31)

- md:eval(md:native(`add(add(mod(2041, 19), mul(11, 26)), mul(22, 4))`, \[2041, 26, 4\]), 382)

### md:all\_native(\[2041, 26, 4\])

Yes.

### md:apply(div, \[382, 451\], ?C31)

- md:apply(div, \[382, 451\], 0.847006651884700665188470066518847)

### md:calculate(div, \[382, 451\], ?D31)

- md:calculate(div, \[382, 451\], 0.847006651884700665188470066518847)

### md:srl\_calculate(div, `decimal(382, 0)`, `decimal(451, 0)`, `decimal(E31, F31)`)

- md:srl\_calculate(div, `decimal(382, 0)`, `decimal(451, 0)`, `decimal(8470066518847006651884700665188470, 34)`)

### md:srl\_decimal\_places(451, 382, ?G31)

- md:srl\_decimal\_places(451, 382, 34)

### md:srl\_decimal\_precision(451, 382, 451, 0, 0, ?H31)

- md:srl\_decimal\_precision(451, 382, 451, 0, 0, 34)

### md:srl\_length(\["3", "8", "2"\], ?I31)

- md:srl\_length(\["3", "8", "2"\], 3)

### md:srl\_length\_(\["3", "8", "2"\], 0, ?J31)

- md:srl\_length\_(\["3", "8", "2"\], 0, 3)

### md:srl\_length\_(\["8", "2"\], 1, ?K31)

- md:srl\_length\_(\["8", "2"\], 1, 3)

### md:srl\_decimal\_round(8470066518847006651884700665188470, 30, 451, ?L31)

- md:srl\_decimal\_round(8470066518847006651884700665188470, 30, 451, 8470066518847006651884700665188470)

### md:srl\_decimal\_round\_(-391, 8470066518847006651884700665188470, ?M31)

- md:srl\_decimal\_round\_(-391, 8470066518847006651884700665188470, 8470066518847006651884700665188470)

### md:srl\_decimal\_quotient\_sign(382, 451, 8470066518847006651884700665188470, ?N31)

- md:srl\_decimal\_quotient\_sign(382, 451, 8470066518847006651884700665188470, 8470066518847006651884700665188470)

### md:srl\_float\_operand(`decimal(382, 0)`)

No.

### md:shortest(8470066518847006651884700665188470, 34, ?O31)

- md:shortest(8470066518847006651884700665188470, 34, 0.847006651884700665188470066518847)

### md:shortest(847006651884700665188470066518847, 33, ?P31)

- md:shortest(847006651884700665188470066518847, 33, 0.847006651884700665188470066518847)

### md:apply(floor, \[0.847006651884700665188470066518847\], ?Q31)

- md:apply(floor, \[0.847006651884700665188470066518847\], 0)

### md:calculate(floor, \[0.847006651884700665188470066518847\], ?R31)

- md:calculate(floor, \[0.847006651884700665188470066518847\], 0)

### md:srl\_unary(floor, 0.847006651884700665188470066518847, ?S31)

- md:srl\_unary(floor, 0.847006651884700665188470066518847, 0)

### md:srl\_float\_operand(0.847006651884700665188470066518847)

No.

### md:is(?T1, md:native(`add(sub(add(26, 4), mul(7, 0)), 114)`, \[26, 4, 0\]))

- md:is(144, md:native(`add(sub(add(26, 4), mul(7, 0)), 114)`, \[26, 4, 0\]))

### md:eval(md:native(`add(sub(add(26, 4), mul(7, 0)), 114)`, \[26, 4, 0\]), ?T31)

- md:eval(md:native(`add(sub(add(26, 4), mul(7, 0)), 114)`, \[26, 4, 0\]), 144)

### md:all\_native(\[26, 4, 0\])

Yes.

### md:number(2042)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451))`, ?U31)

- md:eval(`floor(div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451)`\], ?V31)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451)`\], \[0.3858093126385809312638580931263858\])

### md:eval(`div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451)`, ?W31)

- md:eval(`div(struct('md:native', add(add(mod(2042, 19), mul(11, 15)), mul(22, 0)), [2042, 15, 0]), 451)`, 0.3858093126385809312638580931263858)

### md:eval\_args(\[md:native(`add(add(mod(2042, 19), mul(11, 15)), mul(22, 0))`, \[2042, 15, 0\]), 451\], ?X31)

- md:eval\_args(\[md:native(`add(add(mod(2042, 19), mul(11, 15)), mul(22, 0))`, \[2042, 15, 0\]), 451\], \[174, 451\])

### md:eval(md:native(`add(add(mod(2042, 19), mul(11, 15)), mul(22, 0))`, \[2042, 15, 0\]), ?Y31)

- md:eval(md:native(`add(add(mod(2042, 19), mul(11, 15)), mul(22, 0))`, \[2042, 15, 0\]), 174)

### md:all\_native(\[2042, 15, 0\])

Yes.

### md:apply(div, \[174, 451\], ?Z31)

- md:apply(div, \[174, 451\], 0.3858093126385809312638580931263858)

### md:calculate(div, \[174, 451\], ?A32)

- md:calculate(div, \[174, 451\], 0.3858093126385809312638580931263858)

### md:srl\_calculate(div, `decimal(174, 0)`, `decimal(451, 0)`, `decimal(B32, C32)`)

- md:srl\_calculate(div, `decimal(174, 0)`, `decimal(451, 0)`, 0.3858093126385809312638580931263858)

### md:srl\_decimal\_places(451, 174, ?D32)

- md:srl\_decimal\_places(451, 174, 34)

### md:srl\_decimal\_precision(451, 174, 451, 0, 0, ?E32)

- md:srl\_decimal\_precision(451, 174, 451, 0, 0, 34)

### md:srl\_length(\["1", "7", "4"\], ?F32)

- md:srl\_length(\["1", "7", "4"\], 3)

### md:srl\_length\_(\["1", "7", "4"\], 0, ?G32)

- md:srl\_length\_(\["1", "7", "4"\], 0, 3)

### md:srl\_length\_(\["7", "4"\], 1, ?H32)

- md:srl\_length\_(\["7", "4"\], 1, 3)

### md:srl\_decimal\_round(3858093126385809312638580931263858, 42, 451, ?I32)

- md:srl\_decimal\_round(3858093126385809312638580931263858, 42, 451, 3858093126385809312638580931263858)

### md:srl\_decimal\_round\_(-367, 3858093126385809312638580931263858, ?J32)

- md:srl\_decimal\_round\_(-367, 3858093126385809312638580931263858, 3858093126385809312638580931263858)

### md:srl\_decimal\_quotient\_sign(174, 451, 3858093126385809312638580931263858, ?K32)

- md:srl\_decimal\_quotient\_sign(174, 451, 3858093126385809312638580931263858, 3858093126385809312638580931263858)

### md:srl\_float\_operand(`decimal(174, 0)`)

No.

### md:shortest(3858093126385809312638580931263858, 34, ?L32)

- md:shortest(3858093126385809312638580931263858, 34, 0.3858093126385809312638580931263858)

### md:apply(floor, \[0.3858093126385809312638580931263858\], ?M32)

- md:apply(floor, \[0.3858093126385809312638580931263858\], 0)

### md:calculate(floor, \[0.3858093126385809312638580931263858\], ?N32)

- md:calculate(floor, \[0.3858093126385809312638580931263858\], 0)

### md:srl\_unary(floor, 0.3858093126385809312638580931263858, ?O32)

- md:srl\_unary(floor, 0.3858093126385809312638580931263858, 0)

### md:srl\_float\_operand(0.3858093126385809312638580931263858)

No.

### md:is(?T1, md:native(`add(sub(add(15, 0), mul(7, 0)), 114)`, \[15, 0, 0\]))

- md:is(129, md:native(`add(sub(add(15, 0), mul(7, 0)), 114)`, \[15, 0, 0\]))

### md:eval(md:native(`add(sub(add(15, 0), mul(7, 0)), 114)`, \[15, 0, 0\]), ?P32)

- md:eval(md:native(`add(sub(add(15, 0), mul(7, 0)), 114)`, \[15, 0, 0\]), 129)

### md:all\_native(\[15, 0, 0\])

Yes.

### md:is(?V1, `floor(div(129, 31))`)

- md:is(4, `floor(div(129, 31))`)

### md:eval(`floor(div(129, 31))`, ?Q32)

- md:eval(`floor(div(129, 31))`, 4)

### md:eval\_args(\[`div(129, 31)`\], ?R32)

- md:eval\_args(\[`div(129, 31)`\], \[4.161290322580645161290322580645161\])

### md:eval(`div(129, 31)`, ?S32)

- md:eval(`div(129, 31)`, 4.161290322580645161290322580645161)

### md:eval\_args(\[129, 31\], ?T32)

- md:eval\_args(\[129, 31\], \[129, 31\])

### md:apply(div, \[129, 31\], ?U32)

- md:apply(div, \[129, 31\], 4.161290322580645161290322580645161)

### md:calculate(div, \[129, 31\], ?V32)

- md:calculate(div, \[129, 31\], 4.161290322580645161290322580645161)

### md:srl\_calculate(div, `decimal(129, 0)`, `decimal(31, 0)`, `decimal(W32, X32)`)

- md:srl\_calculate(div, `decimal(129, 0)`, `decimal(31, 0)`, 4.161290322580645161290322580645161)

### md:srl\_decimal\_places(31, 129, ?Y32)

- md:srl\_decimal\_places(31, 129, 33)

### md:srl\_decimal\_precision(31, 129, 31, 0, 0, ?Z32)

- md:srl\_decimal\_precision(31, 129, 31, 0, 0, 33)

### md:srl\_length(\["1", "2", "9"\], ?A33)

- md:srl\_length(\["1", "2", "9"\], 3)

### md:srl\_length\_(\["1", "2", "9"\], 0, ?B33)

- md:srl\_length\_(\["1", "2", "9"\], 0, 3)

### md:srl\_length\_(\["2", "9"\], 1, ?C33)

- md:srl\_length\_(\["2", "9"\], 1, 3)

### md:srl\_decimal\_round(4161290322580645161290322580645161, 9, 31, ?D33)

- md:srl\_decimal\_round(4161290322580645161290322580645161, 9, 31, 4161290322580645161290322580645161)

### md:srl\_decimal\_round\_(-13, 4161290322580645161290322580645161, ?E33)

- md:srl\_decimal\_round\_(-13, 4161290322580645161290322580645161, 4161290322580645161290322580645161)

### md:srl\_decimal\_quotient\_sign(129, 31, 4161290322580645161290322580645161, ?F33)

- md:srl\_decimal\_quotient\_sign(129, 31, 4161290322580645161290322580645161, 4161290322580645161290322580645161)

### md:srl\_float\_operand(`decimal(129, 0)`)

No.

### md:shortest(4161290322580645161290322580645161, 33, ?G33)

- md:shortest(4161290322580645161290322580645161, 33, 4.161290322580645161290322580645161)

### md:apply(floor, \[4.161290322580645161290322580645161\], ?H33)

- md:apply(floor, \[4.161290322580645161290322580645161\], 4)

### md:calculate(floor, \[4.161290322580645161290322580645161\], ?I33)

- md:calculate(floor, \[4.161290322580645161290322580645161\], 4)

### md:srl\_unary(floor, 4.161290322580645161290322580645161, ?J33)

- md:srl\_unary(floor, 4.161290322580645161290322580645161, 4)

### md:srl\_float\_operand(4.161290322580645161290322580645161)

No.

### md:is(?D3, md:native(`add(mod(129, 31), 1)`, \[129\]))

- md:is(6, md:native(`add(mod(129, 31), 1)`, \[129\]))

### md:eval(md:native(`add(mod(129, 31), 1)`, \[129\]), ?K33)

- md:eval(md:native(`add(mod(129, 31), 1)`, \[129\]), 6)

### md:all\_native(\[129\])

Yes.

### md:number(2043)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451))`, ?L33)

- md:eval(`floor(div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451)`\], ?M33)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451)`\], \[0.2660753880266075388026607538802661\])

### md:eval(`div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451)`, ?N33)

- md:eval(`div(struct('md:native', add(add(mod(2043, 19), mul(11, 4)), mul(22, 3)), [2043, 4, 3]), 451)`, 0.2660753880266075388026607538802661)

### md:eval\_args(\[md:native(`add(add(mod(2043, 19), mul(11, 4)), mul(22, 3))`, \[2043, 4, 3\]), 451\], ?O33)

- md:eval\_args(\[md:native(`add(add(mod(2043, 19), mul(11, 4)), mul(22, 3))`, \[2043, 4, 3\]), 451\], \[120, 451\])

### md:eval(md:native(`add(add(mod(2043, 19), mul(11, 4)), mul(22, 3))`, \[2043, 4, 3\]), ?P33)

- md:eval(md:native(`add(add(mod(2043, 19), mul(11, 4)), mul(22, 3))`, \[2043, 4, 3\]), 120)

### md:all\_native(\[2043, 4, 3\])

Yes.

### md:apply(div, \[120, 451\], ?Q33)

- md:apply(div, \[120, 451\], 0.2660753880266075388026607538802661)

### md:calculate(div, \[120, 451\], ?R33)

- md:calculate(div, \[120, 451\], 0.2660753880266075388026607538802661)

### md:srl\_calculate(div, `decimal(120, 0)`, `decimal(451, 0)`, `decimal(S33, T33)`)

- md:srl\_calculate(div, `decimal(120, 0)`, `decimal(451, 0)`, 0.2660753880266075388026607538802661)

### md:srl\_decimal\_places(451, 120, ?U33)

- md:srl\_decimal\_places(451, 120, 34)

### md:srl\_decimal\_precision(451, 120, 451, 0, 0, ?V33)

- md:srl\_decimal\_precision(451, 120, 451, 0, 0, 34)

### md:srl\_decimal\_round(2660753880266075388026607538802660, 340, 451, ?W33)

- md:srl\_decimal\_round(2660753880266075388026607538802660, 340, 451, 2660753880266075388026607538802661)

### md:srl\_decimal\_round\_(229, 2660753880266075388026607538802660, ?X33)

- md:srl\_decimal\_round\_(229, 2660753880266075388026607538802660, 2660753880266075388026607538802661)

### md:srl\_decimal\_quotient\_sign(120, 451, 2660753880266075388026607538802661, ?Y33)

- md:srl\_decimal\_quotient\_sign(120, 451, 2660753880266075388026607538802661, 2660753880266075388026607538802661)

### md:shortest(2660753880266075388026607538802661, 34, ?Z33)

- md:shortest(2660753880266075388026607538802661, 34, 0.2660753880266075388026607538802661)

### md:apply(floor, \[0.2660753880266075388026607538802661\], ?A34)

- md:apply(floor, \[0.2660753880266075388026607538802661\], 0)

### md:calculate(floor, \[0.2660753880266075388026607538802661\], ?B34)

- md:calculate(floor, \[0.2660753880266075388026607538802661\], 0)

### md:srl\_unary(floor, 0.2660753880266075388026607538802661, ?C34)

- md:srl\_unary(floor, 0.2660753880266075388026607538802661, 0)

### md:srl\_float\_operand(0.2660753880266075388026607538802661)

No.

### md:is(?T1, md:native(`add(sub(add(4, 3), mul(7, 0)), 114)`, \[4, 3, 0\]))

- md:is(121, md:native(`add(sub(add(4, 3), mul(7, 0)), 114)`, \[4, 3, 0\]))

### md:eval(md:native(`add(sub(add(4, 3), mul(7, 0)), 114)`, \[4, 3, 0\]), ?D34)

- md:eval(md:native(`add(sub(add(4, 3), mul(7, 0)), 114)`, \[4, 3, 0\]), 121)

### md:all\_native(\[4, 3, 0\])

Yes.

### md:is(?V1, `floor(div(121, 31))`)

- md:is(3, `floor(div(121, 31))`)

### md:eval(`floor(div(121, 31))`, ?E34)

- md:eval(`floor(div(121, 31))`, 3)

### md:eval\_args(\[`div(121, 31)`\], ?F34)

- md:eval\_args(\[`div(121, 31)`\], \[3.903225806451612903225806451612903\])

### md:eval(`div(121, 31)`, ?G34)

- md:eval(`div(121, 31)`, 3.903225806451612903225806451612903)

### md:eval\_args(\[121, 31\], ?H34)

- md:eval\_args(\[121, 31\], \[121, 31\])

### md:apply(div, \[121, 31\], ?I34)

- md:apply(div, \[121, 31\], 3.903225806451612903225806451612903)

### md:calculate(div, \[121, 31\], ?J34)

- md:calculate(div, \[121, 31\], 3.903225806451612903225806451612903)

### md:srl\_calculate(div, `decimal(121, 0)`, `decimal(31, 0)`, `decimal(K34, L34)`)

- md:srl\_calculate(div, `decimal(121, 0)`, `decimal(31, 0)`, 3.903225806451612903225806451612903)

### md:srl\_decimal\_places(31, 121, ?M34)

- md:srl\_decimal\_places(31, 121, 33)

### md:srl\_decimal\_precision(31, 121, 31, 0, 0, ?N34)

- md:srl\_decimal\_precision(31, 121, 31, 0, 0, 33)

### md:srl\_length(\["1", "2", "1"\], ?O34)

- md:srl\_length(\["1", "2", "1"\], 3)

### md:srl\_length\_(\["1", "2", "1"\], 0, ?P34)

- md:srl\_length\_(\["1", "2", "1"\], 0, 3)

### md:srl\_length\_(\["2", "1"\], 1, ?Q34)

- md:srl\_length\_(\["2", "1"\], 1, 3)

### md:srl\_decimal\_round(3903225806451612903225806451612903, 7, 31, ?R34)

- md:srl\_decimal\_round(3903225806451612903225806451612903, 7, 31, 3903225806451612903225806451612903)

### md:srl\_decimal\_round\_(-17, 3903225806451612903225806451612903, ?S34)

- md:srl\_decimal\_round\_(-17, 3903225806451612903225806451612903, 3903225806451612903225806451612903)

### md:srl\_decimal\_quotient\_sign(121, 31, 3903225806451612903225806451612903, ?T34)

- md:srl\_decimal\_quotient\_sign(121, 31, 3903225806451612903225806451612903, 3903225806451612903225806451612903)

### md:srl\_float\_operand(`decimal(121, 0)`)

No.

### md:shortest(3903225806451612903225806451612903, 33, ?U34)

- md:shortest(3903225806451612903225806451612903, 33, 3.903225806451612903225806451612903)

### md:apply(floor, \[3.903225806451612903225806451612903\], ?V34)

- md:apply(floor, \[3.903225806451612903225806451612903\], 3)

### md:calculate(floor, \[3.903225806451612903225806451612903\], ?W34)

- md:calculate(floor, \[3.903225806451612903225806451612903\], 3)

### md:srl\_unary(floor, 3.903225806451612903225806451612903, ?X34)

- md:srl\_unary(floor, 3.903225806451612903225806451612903, 3)

### md:srl\_float\_operand(3.903225806451612903225806451612903)

No.

### md:is(?D3, md:native(`add(mod(121, 31), 1)`, \[121\]))

- md:is(29, md:native(`add(mod(121, 31), 1)`, \[121\]))

### md:eval(md:native(`add(mod(121, 31), 1)`, \[121\]), ?Y34)

- md:eval(md:native(`add(mod(121, 31), 1)`, \[121\]), 29)

### md:all\_native(\[121\])

Yes.

### md:number(2044)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451))`, ?Z34)

- md:eval(`floor(div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451)`\], ?A35)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451)`\], \[0.7317073170731707317073170731707317\])

### md:eval(`div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451)`, ?B35)

- md:eval(`div(struct('md:native', add(add(mod(2044, 19), mul(11, 23)), mul(22, 3)), [2044, 23, 3]), 451)`, 0.7317073170731707317073170731707317)

### md:eval\_args(\[md:native(`add(add(mod(2044, 19), mul(11, 23)), mul(22, 3))`, \[2044, 23, 3\]), 451\], ?C35)

- md:eval\_args(\[md:native(`add(add(mod(2044, 19), mul(11, 23)), mul(22, 3))`, \[2044, 23, 3\]), 451\], \[330, 451\])

### md:eval(md:native(`add(add(mod(2044, 19), mul(11, 23)), mul(22, 3))`, \[2044, 23, 3\]), ?D35)

- md:eval(md:native(`add(add(mod(2044, 19), mul(11, 23)), mul(22, 3))`, \[2044, 23, 3\]), 330)

### md:all\_native(\[2044, 23, 3\])

Yes.

### md:apply(div, \[330, 451\], ?E35)

- md:apply(div, \[330, 451\], 0.7317073170731707317073170731707317)

### md:calculate(div, \[330, 451\], ?F35)

- md:calculate(div, \[330, 451\], 0.7317073170731707317073170731707317)

### md:srl\_calculate(div, `decimal(330, 0)`, `decimal(451, 0)`, `decimal(G35, H35)`)

- md:srl\_calculate(div, `decimal(330, 0)`, `decimal(451, 0)`, 0.7317073170731707317073170731707317)

### md:srl\_decimal\_places(41, 30, ?I35)

- md:srl\_decimal\_places(41, 30, 34)

### md:srl\_decimal\_precision(41, 30, 41, 0, 0, ?J35)

- md:srl\_decimal\_precision(41, 30, 41, 0, 0, 34)

### md:srl\_length(\["3", "0"\], ?K35)

- md:srl\_length(\["3", "0"\], 2)

### md:srl\_length\_(\["3", "0"\], 0, ?L35)

- md:srl\_length\_(\["3", "0"\], 0, 2)

### md:srl\_length\_(\["0"\], 1, ?M35)

- md:srl\_length\_(\["0"\], 1, 2)

### md:srl\_decimal\_round(7317073170731707317073170731707317, 3, 41, ?N35)

- md:srl\_decimal\_round(7317073170731707317073170731707317, 3, 41, 7317073170731707317073170731707317)

### md:srl\_decimal\_round\_(-35, 7317073170731707317073170731707317, ?O35)

- md:srl\_decimal\_round\_(-35, 7317073170731707317073170731707317, 7317073170731707317073170731707317)

### md:srl\_decimal\_quotient\_sign(330, 451, 7317073170731707317073170731707317, ?P35)

- md:srl\_decimal\_quotient\_sign(330, 451, 7317073170731707317073170731707317, 7317073170731707317073170731707317)

### md:srl\_float\_operand(`decimal(330, 0)`)

No.

### md:shortest(7317073170731707317073170731707317, 34, ?Q35)

- md:shortest(7317073170731707317073170731707317, 34, 0.7317073170731707317073170731707317)

### md:apply(floor, \[0.7317073170731707317073170731707317\], ?R35)

- md:apply(floor, \[0.7317073170731707317073170731707317\], 0)

### md:calculate(floor, \[0.7317073170731707317073170731707317\], ?S35)

- md:calculate(floor, \[0.7317073170731707317073170731707317\], 0)

### md:srl\_unary(floor, 0.7317073170731707317073170731707317, ?T35)

- md:srl\_unary(floor, 0.7317073170731707317073170731707317, 0)

### md:srl\_float\_operand(0.7317073170731707317073170731707317)

No.

### md:is(?T1, md:native(`add(sub(add(23, 3), mul(7, 0)), 114)`, \[23, 3, 0\]))

- md:is(140, md:native(`add(sub(add(23, 3), mul(7, 0)), 114)`, \[23, 3, 0\]))

### md:eval(md:native(`add(sub(add(23, 3), mul(7, 0)), 114)`, \[23, 3, 0\]), ?U35)

- md:eval(md:native(`add(sub(add(23, 3), mul(7, 0)), 114)`, \[23, 3, 0\]), 140)

### md:all\_native(\[23, 3, 0\])

Yes.

### md:number(2045)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451))`, ?V35)

- md:eval(`floor(div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451)`\], ?W35)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451)`\], \[0.611973392461197339246119733924612\])

### md:eval(`div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451)`, ?X35)

- md:eval(`div(struct('md:native', add(add(mod(2045, 19), mul(11, 12)), mul(22, 6)), [2045, 12, 6]), 451)`, 0.611973392461197339246119733924612)

### md:eval\_args(\[md:native(`add(add(mod(2045, 19), mul(11, 12)), mul(22, 6))`, \[2045, 12, 6\]), 451\], ?Y35)

- md:eval\_args(\[md:native(`add(add(mod(2045, 19), mul(11, 12)), mul(22, 6))`, \[2045, 12, 6\]), 451\], \[276, 451\])

### md:eval(md:native(`add(add(mod(2045, 19), mul(11, 12)), mul(22, 6))`, \[2045, 12, 6\]), ?Z35)

- md:eval(md:native(`add(add(mod(2045, 19), mul(11, 12)), mul(22, 6))`, \[2045, 12, 6\]), 276)

### md:all\_native(\[2045, 12, 6\])

Yes.

### md:apply(div, \[276, 451\], ?A36)

- md:apply(div, \[276, 451\], 0.611973392461197339246119733924612)

### md:calculate(div, \[276, 451\], ?B36)

- md:calculate(div, \[276, 451\], 0.611973392461197339246119733924612)

### md:srl\_calculate(div, `decimal(276, 0)`, `decimal(451, 0)`, `decimal(C36, D36)`)

- md:srl\_calculate(div, `decimal(276, 0)`, `decimal(451, 0)`, `decimal(6119733924611973392461197339246120, 34)`)

### md:srl\_decimal\_places(451, 276, ?E36)

- md:srl\_decimal\_places(451, 276, 34)

### md:srl\_decimal\_precision(451, 276, 451, 0, 0, ?F36)

- md:srl\_decimal\_precision(451, 276, 451, 0, 0, 34)

### md:srl\_length(\["2", "7", "6"\], ?G36)

- md:srl\_length(\["2", "7", "6"\], 3)

### md:srl\_length\_(\["2", "7", "6"\], 0, ?H36)

- md:srl\_length\_(\["2", "7", "6"\], 0, 3)

### md:srl\_length\_(\["7", "6"\], 1, ?I36)

- md:srl\_length\_(\["7", "6"\], 1, 3)

### md:srl\_decimal\_round(6119733924611973392461197339246119, 331, 451, ?J36)

- md:srl\_decimal\_round(6119733924611973392461197339246119, 331, 451, 6119733924611973392461197339246120)

### md:srl\_decimal\_round\_(211, 6119733924611973392461197339246119, ?K36)

- md:srl\_decimal\_round\_(211, 6119733924611973392461197339246119, 6119733924611973392461197339246120)

### md:srl\_decimal\_quotient\_sign(276, 451, 6119733924611973392461197339246120, ?L36)

- md:srl\_decimal\_quotient\_sign(276, 451, 6119733924611973392461197339246120, 6119733924611973392461197339246120)

### md:srl\_float\_operand(`decimal(276, 0)`)

No.

### md:shortest(6119733924611973392461197339246120, 34, ?M36)

- md:shortest(6119733924611973392461197339246120, 34, 0.611973392461197339246119733924612)

### md:shortest(611973392461197339246119733924612, 33, ?N36)

- md:shortest(611973392461197339246119733924612, 33, 0.611973392461197339246119733924612)

### md:apply(floor, \[0.611973392461197339246119733924612\], ?O36)

- md:apply(floor, \[0.611973392461197339246119733924612\], 0)

### md:calculate(floor, \[0.611973392461197339246119733924612\], ?P36)

- md:calculate(floor, \[0.611973392461197339246119733924612\], 0)

### md:srl\_unary(floor, 0.611973392461197339246119733924612, ?Q36)

- md:srl\_unary(floor, 0.611973392461197339246119733924612, 0)

### md:srl\_float\_operand(0.611973392461197339246119733924612)

No.

### md:is(?T1, md:native(`add(sub(add(12, 6), mul(7, 0)), 114)`, \[12, 6, 0\]))

- md:is(132, md:native(`add(sub(add(12, 6), mul(7, 0)), 114)`, \[12, 6, 0\]))

### md:eval(md:native(`add(sub(add(12, 6), mul(7, 0)), 114)`, \[12, 6, 0\]), ?R36)

- md:eval(md:native(`add(sub(add(12, 6), mul(7, 0)), 114)`, \[12, 6, 0\]), 132)

### md:all\_native(\[12, 6, 0\])

Yes.

### md:number(2046)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451))`, ?S36)

- md:eval(`floor(div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451)`\], ?T36)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451)`\], \[0.15077605321507760532150776053215078\])

### md:eval(`div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451)`, ?U36)

- md:eval(`div(struct('md:native', add(add(mod(2046, 19), mul(11, 1)), mul(22, 2)), [2046, 1, 2]), 451)`, 0.15077605321507760532150776053215078)

### md:eval\_args(\[md:native(`add(add(mod(2046, 19), mul(11, 1)), mul(22, 2))`, \[2046, 1, 2\]), 451\], ?V36)

- md:eval\_args(\[md:native(`add(add(mod(2046, 19), mul(11, 1)), mul(22, 2))`, \[2046, 1, 2\]), 451\], \[68, 451\])

### md:eval(md:native(`add(add(mod(2046, 19), mul(11, 1)), mul(22, 2))`, \[2046, 1, 2\]), ?W36)

- md:eval(md:native(`add(add(mod(2046, 19), mul(11, 1)), mul(22, 2))`, \[2046, 1, 2\]), 68)

### md:all\_native(\[2046, 1, 2\])

Yes.

### md:apply(div, \[68, 451\], ?X36)

- md:apply(div, \[68, 451\], 0.15077605321507760532150776053215078)

### md:calculate(div, \[68, 451\], ?Y36)

- md:calculate(div, \[68, 451\], 0.15077605321507760532150776053215078)

### md:srl\_calculate(div, `decimal(68, 0)`, `decimal(451, 0)`, `decimal(Z36, A37)`)

- md:srl\_calculate(div, `decimal(68, 0)`, `decimal(451, 0)`, 0.15077605321507760532150776053215078)

### md:srl\_decimal\_places(451, 68, ?B37)

- md:srl\_decimal\_places(451, 68, 35)

### md:srl\_decimal\_precision(451, 68, 451, 0, 0, ?C37)

- md:srl\_decimal\_precision(451, 68, 451, 0, 0, 35)

### md:srl\_length(\["6", "8"\], ?D37)

- md:srl\_length(\["6", "8"\], 2)

### md:srl\_length\_(\["6", "8"\], 0, ?E37)

- md:srl\_length\_(\["6", "8"\], 0, 2)

### md:srl\_decimal\_round(15077605321507760532150776053215077, 273, 451, ?F37)

- md:srl\_decimal\_round(15077605321507760532150776053215077, 273, 451, 15077605321507760532150776053215078)

### md:srl\_decimal\_round\_(95, 15077605321507760532150776053215077, ?G37)

- md:srl\_decimal\_round\_(95, 15077605321507760532150776053215077, 15077605321507760532150776053215078)

### md:srl\_decimal\_quotient\_sign(68, 451, 15077605321507760532150776053215078, ?H37)

- md:srl\_decimal\_quotient\_sign(68, 451, 15077605321507760532150776053215078, 15077605321507760532150776053215078)

### md:srl\_float\_operand(`decimal(68, 0)`)

No.

### md:shortest(15077605321507760532150776053215078, 35, ?I37)

- md:shortest(15077605321507760532150776053215078, 35, 0.15077605321507760532150776053215078)

### md:apply(floor, \[0.15077605321507760532150776053215078\], ?J37)

- md:apply(floor, \[0.15077605321507760532150776053215078\], 0)

### md:calculate(floor, \[0.15077605321507760532150776053215078\], ?K37)

- md:calculate(floor, \[0.15077605321507760532150776053215078\], 0)

### md:srl\_unary(floor, 0.15077605321507760532150776053215078, ?L37)

- md:srl\_unary(floor, 0.15077605321507760532150776053215078, 0)

### md:srl\_float\_operand(0.15077605321507760532150776053215078)

No.

### md:is(?T1, md:native(`add(sub(add(1, 2), mul(7, 0)), 114)`, \[1, 2, 0\]))

- md:is(117, md:native(`add(sub(add(1, 2), mul(7, 0)), 114)`, \[1, 2, 0\]))

### md:eval(md:native(`add(sub(add(1, 2), mul(7, 0)), 114)`, \[1, 2, 0\]), ?M37)

- md:eval(md:native(`add(sub(add(1, 2), mul(7, 0)), 114)`, \[1, 2, 0\]), 117)

### md:all\_native(\[1, 2, 0\])

Yes.

### md:number(2047)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451))`, ?N37)

- md:eval(`floor(div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451)`\], ?O37)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451)`\], \[0.6651884700665188470066518847006652\])

### md:eval(`div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451)`, ?P37)

- md:eval(`div(struct('md:native', add(add(mod(2047, 19), mul(11, 20)), mul(22, 3)), [2047, 20, 3]), 451)`, 0.6651884700665188470066518847006652)

### md:eval\_args(\[md:native(`add(add(mod(2047, 19), mul(11, 20)), mul(22, 3))`, \[2047, 20, 3\]), 451\], ?Q37)

- md:eval\_args(\[md:native(`add(add(mod(2047, 19), mul(11, 20)), mul(22, 3))`, \[2047, 20, 3\]), 451\], \[300, 451\])

### md:eval(md:native(`add(add(mod(2047, 19), mul(11, 20)), mul(22, 3))`, \[2047, 20, 3\]), ?R37)

- md:eval(md:native(`add(add(mod(2047, 19), mul(11, 20)), mul(22, 3))`, \[2047, 20, 3\]), 300)

### md:all\_native(\[2047, 20, 3\])

Yes.

### md:apply(div, \[300, 451\], ?S37)

- md:apply(div, \[300, 451\], 0.6651884700665188470066518847006652)

### md:calculate(div, \[300, 451\], ?T37)

- md:calculate(div, \[300, 451\], 0.6651884700665188470066518847006652)

### md:srl\_calculate(div, `decimal(300, 0)`, `decimal(451, 0)`, `decimal(U37, V37)`)

- md:srl\_calculate(div, `decimal(300, 0)`, `decimal(451, 0)`, 0.6651884700665188470066518847006652)

### md:srl\_decimal\_places(451, 300, ?W37)

- md:srl\_decimal\_places(451, 300, 34)

### md:srl\_decimal\_precision(451, 300, 451, 0, 0, ?X37)

- md:srl\_decimal\_precision(451, 300, 451, 0, 0, 34)

### md:srl\_length(\["3", "0", "0"\], ?Y37)

- md:srl\_length(\["3", "0", "0"\], 3)

### md:srl\_length\_(\["3", "0", "0"\], 0, ?Z37)

- md:srl\_length\_(\["3", "0", "0"\], 0, 3)

### md:srl\_length\_(\["0", "0"\], 1, ?A38)

- md:srl\_length\_(\["0", "0"\], 1, 3)

### md:srl\_decimal\_round(6651884700665188470066518847006651, 399, 451, ?B38)

- md:srl\_decimal\_round(6651884700665188470066518847006651, 399, 451, 6651884700665188470066518847006652)

### md:srl\_decimal\_round\_(347, 6651884700665188470066518847006651, ?C38)

- md:srl\_decimal\_round\_(347, 6651884700665188470066518847006651, 6651884700665188470066518847006652)

### md:srl\_decimal\_quotient\_sign(300, 451, 6651884700665188470066518847006652, ?D38)

- md:srl\_decimal\_quotient\_sign(300, 451, 6651884700665188470066518847006652, 6651884700665188470066518847006652)

### md:srl\_float\_operand(`decimal(300, 0)`)

No.

### md:shortest(6651884700665188470066518847006652, 34, ?E38)

- md:shortest(6651884700665188470066518847006652, 34, 0.6651884700665188470066518847006652)

### md:apply(floor, \[0.6651884700665188470066518847006652\], ?F38)

- md:apply(floor, \[0.6651884700665188470066518847006652\], 0)

### md:calculate(floor, \[0.6651884700665188470066518847006652\], ?G38)

- md:calculate(floor, \[0.6651884700665188470066518847006652\], 0)

### md:srl\_unary(floor, 0.6651884700665188470066518847006652, ?H38)

- md:srl\_unary(floor, 0.6651884700665188470066518847006652, 0)

### md:srl\_float\_operand(0.6651884700665188470066518847006652)

No.

### md:is(?T1, md:native(`add(sub(add(20, 3), mul(7, 0)), 114)`, \[20, 3, 0\]))

- md:is(137, md:native(`add(sub(add(20, 3), mul(7, 0)), 114)`, \[20, 3, 0\]))

### md:eval(md:native(`add(sub(add(20, 3), mul(7, 0)), 114)`, \[20, 3, 0\]), ?I38)

- md:eval(md:native(`add(sub(add(20, 3), mul(7, 0)), 114)`, \[20, 3, 0\]), 137)

### md:all\_native(\[20, 3, 0\])

Yes.

### md:is(?V1, `floor(div(137, 31))`)

- md:is(4, `floor(div(137, 31))`)

### md:eval(`floor(div(137, 31))`, ?J38)

- md:eval(`floor(div(137, 31))`, 4)

### md:eval\_args(\[`div(137, 31)`\], ?K38)

- md:eval\_args(\[`div(137, 31)`\], \[4.419354838709677419354838709677419\])

### md:eval(`div(137, 31)`, ?L38)

- md:eval(`div(137, 31)`, 4.419354838709677419354838709677419)

### md:eval\_args(\[137, 31\], ?M38)

- md:eval\_args(\[137, 31\], \[137, 31\])

### md:apply(div, \[137, 31\], ?N38)

- md:apply(div, \[137, 31\], 4.419354838709677419354838709677419)

### md:calculate(div, \[137, 31\], ?O38)

- md:calculate(div, \[137, 31\], 4.419354838709677419354838709677419)

### md:srl\_calculate(div, `decimal(137, 0)`, `decimal(31, 0)`, `decimal(P38, Q38)`)

- md:srl\_calculate(div, `decimal(137, 0)`, `decimal(31, 0)`, 4.419354838709677419354838709677419)

### md:srl\_decimal\_places(31, 137, ?R38)

- md:srl\_decimal\_places(31, 137, 33)

### md:srl\_decimal\_precision(31, 137, 31, 0, 0, ?S38)

- md:srl\_decimal\_precision(31, 137, 31, 0, 0, 33)

### md:srl\_length(\["1", "3", "7"\], ?T38)

- md:srl\_length(\["1", "3", "7"\], 3)

### md:srl\_length\_(\["1", "3", "7"\], 0, ?U38)

- md:srl\_length\_(\["1", "3", "7"\], 0, 3)

### md:srl\_length\_(\["3", "7"\], 1, ?V38)

- md:srl\_length\_(\["3", "7"\], 1, 3)

### md:srl\_decimal\_round(4419354838709677419354838709677419, 11, 31, ?W38)

- md:srl\_decimal\_round(4419354838709677419354838709677419, 11, 31, 4419354838709677419354838709677419)

### md:srl\_decimal\_round\_(-9, 4419354838709677419354838709677419, ?X38)

- md:srl\_decimal\_round\_(-9, 4419354838709677419354838709677419, 4419354838709677419354838709677419)

### md:srl\_decimal\_quotient\_sign(137, 31, 4419354838709677419354838709677419, ?Y38)

- md:srl\_decimal\_quotient\_sign(137, 31, 4419354838709677419354838709677419, 4419354838709677419354838709677419)

### md:srl\_float\_operand(`decimal(137, 0)`)

No.

### md:shortest(4419354838709677419354838709677419, 33, ?Z38)

- md:shortest(4419354838709677419354838709677419, 33, 4.419354838709677419354838709677419)

### md:apply(floor, \[4.419354838709677419354838709677419\], ?A39)

- md:apply(floor, \[4.419354838709677419354838709677419\], 4)

### md:calculate(floor, \[4.419354838709677419354838709677419\], ?B39)

- md:calculate(floor, \[4.419354838709677419354838709677419\], 4)

### md:srl\_unary(floor, 4.419354838709677419354838709677419, ?C39)

- md:srl\_unary(floor, 4.419354838709677419354838709677419, 4)

### md:srl\_float\_operand(4.419354838709677419354838709677419)

No.

### md:is(?D3, md:native(`add(mod(137, 31), 1)`, \[137\]))

- md:is(14, md:native(`add(mod(137, 31), 1)`, \[137\]))

### md:eval(md:native(`add(mod(137, 31), 1)`, \[137\]), ?D39)

- md:eval(md:native(`add(mod(137, 31), 1)`, \[137\]), 14)

### md:all\_native(\[137\])

Yes.

### md:number(2048)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451))`, ?E39)

- md:eval(`floor(div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451)`\], ?F39)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451)`\], \[0.4966740576496674057649667405764967\])

### md:eval(`div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451)`, ?G39)

- md:eval(`div(struct('md:native', add(add(mod(2048, 19), mul(11, 9)), mul(22, 5)), [2048, 9, 5]), 451)`, 0.4966740576496674057649667405764967)

### md:eval\_args(\[md:native(`add(add(mod(2048, 19), mul(11, 9)), mul(22, 5))`, \[2048, 9, 5\]), 451\], ?H39)

- md:eval\_args(\[md:native(`add(add(mod(2048, 19), mul(11, 9)), mul(22, 5))`, \[2048, 9, 5\]), 451\], \[224, 451\])

### md:eval(md:native(`add(add(mod(2048, 19), mul(11, 9)), mul(22, 5))`, \[2048, 9, 5\]), ?I39)

- md:eval(md:native(`add(add(mod(2048, 19), mul(11, 9)), mul(22, 5))`, \[2048, 9, 5\]), 224)

### md:all\_native(\[2048, 9, 5\])

Yes.

### md:apply(div, \[224, 451\], ?J39)

- md:apply(div, \[224, 451\], 0.4966740576496674057649667405764967)

### md:calculate(div, \[224, 451\], ?K39)

- md:calculate(div, \[224, 451\], 0.4966740576496674057649667405764967)

### md:srl\_calculate(div, `decimal(224, 0)`, `decimal(451, 0)`, `decimal(L39, M39)`)

- md:srl\_calculate(div, `decimal(224, 0)`, `decimal(451, 0)`, 0.4966740576496674057649667405764967)

### md:srl\_decimal\_places(451, 224, ?N39)

- md:srl\_decimal\_places(451, 224, 34)

### md:srl\_decimal\_precision(451, 224, 451, 0, 0, ?O39)

- md:srl\_decimal\_precision(451, 224, 451, 0, 0, 34)

### md:srl\_length(\["2", "2", "4"\], ?P39)

- md:srl\_length(\["2", "2", "4"\], 3)

### md:srl\_length\_(\["2", "2", "4"\], 0, ?Q39)

- md:srl\_length\_(\["2", "2", "4"\], 0, 3)

### md:srl\_length\_(\["2", "4"\], 1, ?R39)

- md:srl\_length\_(\["2", "4"\], 1, 3)

### md:srl\_decimal\_round(4966740576496674057649667405764966, 334, 451, ?S39)

- md:srl\_decimal\_round(4966740576496674057649667405764966, 334, 451, 4966740576496674057649667405764967)

### md:srl\_decimal\_round\_(217, 4966740576496674057649667405764966, ?T39)

- md:srl\_decimal\_round\_(217, 4966740576496674057649667405764966, 4966740576496674057649667405764967)

### md:srl\_decimal\_quotient\_sign(224, 451, 4966740576496674057649667405764967, ?U39)

- md:srl\_decimal\_quotient\_sign(224, 451, 4966740576496674057649667405764967, 4966740576496674057649667405764967)

### md:srl\_float\_operand(`decimal(224, 0)`)

No.

### md:shortest(4966740576496674057649667405764967, 34, ?V39)

- md:shortest(4966740576496674057649667405764967, 34, 0.4966740576496674057649667405764967)

### md:apply(floor, \[0.4966740576496674057649667405764967\], ?W39)

- md:apply(floor, \[0.4966740576496674057649667405764967\], 0)

### md:calculate(floor, \[0.4966740576496674057649667405764967\], ?X39)

- md:calculate(floor, \[0.4966740576496674057649667405764967\], 0)

### md:srl\_unary(floor, 0.4966740576496674057649667405764967, ?Y39)

- md:srl\_unary(floor, 0.4966740576496674057649667405764967, 0)

### md:srl\_float\_operand(0.4966740576496674057649667405764967)

No.

### md:is(?T1, md:native(`add(sub(add(9, 5), mul(7, 0)), 114)`, \[9, 5, 0\]))

- md:is(128, md:native(`add(sub(add(9, 5), mul(7, 0)), 114)`, \[9, 5, 0\]))

### md:eval(md:native(`add(sub(add(9, 5), mul(7, 0)), 114)`, \[9, 5, 0\]), ?Z39)

- md:eval(md:native(`add(sub(add(9, 5), mul(7, 0)), 114)`, \[9, 5, 0\]), 128)

### md:all\_native(\[9, 5, 0\])

Yes.

### md:number(2049)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451))`)

- md:is(1, `floor(div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451))`, ?A40)

- md:eval(`floor(div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451))`, 1)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451)`\], ?B40)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451)`\], \[1.0110864745011086474501108647450111\])

### md:eval(`div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451)`, ?C40)

- md:eval(`div(struct('md:native', add(add(mod(2049, 19), mul(11, 28)), mul(22, 6)), [2049, 28, 6]), 451)`, 1.0110864745011086474501108647450111)

### md:eval\_args(\[md:native(`add(add(mod(2049, 19), mul(11, 28)), mul(22, 6))`, \[2049, 28, 6\]), 451\], ?D40)

- md:eval\_args(\[md:native(`add(add(mod(2049, 19), mul(11, 28)), mul(22, 6))`, \[2049, 28, 6\]), 451\], \[456, 451\])

### md:eval(md:native(`add(add(mod(2049, 19), mul(11, 28)), mul(22, 6))`, \[2049, 28, 6\]), ?E40)

- md:eval(md:native(`add(add(mod(2049, 19), mul(11, 28)), mul(22, 6))`, \[2049, 28, 6\]), 456)

### md:all\_native(\[2049, 28, 6\])

Yes.

### md:apply(div, \[456, 451\], ?F40)

- md:apply(div, \[456, 451\], 1.0110864745011086474501108647450111)

### md:calculate(div, \[456, 451\], ?G40)

- md:calculate(div, \[456, 451\], 1.0110864745011086474501108647450111)

### md:srl\_calculate(div, `decimal(456, 0)`, `decimal(451, 0)`, `decimal(H40, I40)`)

- md:srl\_calculate(div, `decimal(456, 0)`, `decimal(451, 0)`, 1.0110864745011086474501108647450111)

### md:srl\_decimal\_places(451, 456, ?J40)

- md:srl\_decimal\_places(451, 456, 34)

### md:srl\_decimal\_precision(451, 456, 451, 0, 0, ?K40)

- md:srl\_decimal\_precision(451, 456, 451, 0, 0, 34)

### md:srl\_length(\["4", "5", "6"\], ?L40)

- md:srl\_length(\["4", "5", "6"\], 3)

### md:srl\_length\_(\["4", "5", "6"\], 0, ?M40)

- md:srl\_length\_(\["4", "5", "6"\], 0, 3)

### md:srl\_decimal\_round(10110864745011086474501108647450110, 390, 451, ?N40)

- md:srl\_decimal\_round(10110864745011086474501108647450110, 390, 451, 10110864745011086474501108647450111)

### md:srl\_decimal\_round\_(329, 10110864745011086474501108647450110, ?O40)

- md:srl\_decimal\_round\_(329, 10110864745011086474501108647450110, 10110864745011086474501108647450111)

### md:srl\_decimal\_quotient\_sign(456, 451, 10110864745011086474501108647450111, ?P40)

- md:srl\_decimal\_quotient\_sign(456, 451, 10110864745011086474501108647450111, 10110864745011086474501108647450111)

### md:srl\_float\_operand(`decimal(456, 0)`)

No.

### md:shortest(10110864745011086474501108647450111, 34, ?Q40)

- md:shortest(10110864745011086474501108647450111, 34, 1.0110864745011086474501108647450111)

### md:apply(floor, \[1.0110864745011086474501108647450111\], ?R40)

- md:apply(floor, \[1.0110864745011086474501108647450111\], 1)

### md:calculate(floor, \[1.0110864745011086474501108647450111\], ?S40)

- md:calculate(floor, \[1.0110864745011086474501108647450111\], 1)

### md:srl\_unary(floor, 1.0110864745011086474501108647450111, ?T40)

- md:srl\_unary(floor, 1.0110864745011086474501108647450111, 1)

### md:srl\_float\_operand(1.0110864745011086474501108647450111)

No.

### md:is(?T1, md:native(`add(sub(add(28, 6), mul(7, 1)), 114)`, \[28, 6, 1\]))

- md:is(141, md:native(`add(sub(add(28, 6), mul(7, 1)), 114)`, \[28, 6, 1\]))

### md:eval(md:native(`add(sub(add(28, 6), mul(7, 1)), 114)`, \[28, 6, 1\]), ?U40)

- md:eval(md:native(`add(sub(add(28, 6), mul(7, 1)), 114)`, \[28, 6, 1\]), 141)

### md:all\_native(\[28, 6, 1\])

Yes.

### md:is(?V1, `floor(div(141, 31))`)

- md:is(4, `floor(div(141, 31))`)

### md:eval(`floor(div(141, 31))`, ?V40)

- md:eval(`floor(div(141, 31))`, 4)

### md:eval\_args(\[`div(141, 31)`\], ?W40)

- md:eval\_args(\[`div(141, 31)`\], \[4.548387096774193548387096774193548\])

### md:eval(`div(141, 31)`, ?X40)

- md:eval(`div(141, 31)`, 4.548387096774193548387096774193548)

### md:eval\_args(\[141, 31\], ?Y40)

- md:eval\_args(\[141, 31\], \[141, 31\])

### md:apply(div, \[141, 31\], ?Z40)

- md:apply(div, \[141, 31\], 4.548387096774193548387096774193548)

### md:calculate(div, \[141, 31\], ?A41)

- md:calculate(div, \[141, 31\], 4.548387096774193548387096774193548)

### md:srl\_calculate(div, `decimal(141, 0)`, `decimal(31, 0)`, `decimal(B41, C41)`)

- md:srl\_calculate(div, `decimal(141, 0)`, `decimal(31, 0)`, 4.548387096774193548387096774193548)

### md:srl\_decimal\_places(31, 141, ?D41)

- md:srl\_decimal\_places(31, 141, 33)

### md:srl\_decimal\_precision(31, 141, 31, 0, 0, ?E41)

- md:srl\_decimal\_precision(31, 141, 31, 0, 0, 33)

### md:srl\_length(\["1", "4", "1"\], ?F41)

- md:srl\_length(\["1", "4", "1"\], 3)

### md:srl\_length\_(\["1", "4", "1"\], 0, ?G41)

- md:srl\_length\_(\["1", "4", "1"\], 0, 3)

### md:srl\_length\_(\["4", "1"\], 1, ?H41)

- md:srl\_length\_(\["4", "1"\], 1, 3)

### md:srl\_decimal\_round(4548387096774193548387096774193548, 12, 31, ?I41)

- md:srl\_decimal\_round(4548387096774193548387096774193548, 12, 31, 4548387096774193548387096774193548)

### md:srl\_decimal\_round\_(-7, 4548387096774193548387096774193548, ?J41)

- md:srl\_decimal\_round\_(-7, 4548387096774193548387096774193548, 4548387096774193548387096774193548)

### md:srl\_decimal\_quotient\_sign(141, 31, 4548387096774193548387096774193548, ?K41)

- md:srl\_decimal\_quotient\_sign(141, 31, 4548387096774193548387096774193548, 4548387096774193548387096774193548)

### md:srl\_float\_operand(`decimal(141, 0)`)

No.

### md:shortest(4548387096774193548387096774193548, 33, ?L41)

- md:shortest(4548387096774193548387096774193548, 33, 4.548387096774193548387096774193548)

### md:apply(floor, \[4.548387096774193548387096774193548\], ?M41)

- md:apply(floor, \[4.548387096774193548387096774193548\], 4)

### md:calculate(floor, \[4.548387096774193548387096774193548\], ?N41)

- md:calculate(floor, \[4.548387096774193548387096774193548\], 4)

### md:srl\_unary(floor, 4.548387096774193548387096774193548, ?O41)

- md:srl\_unary(floor, 4.548387096774193548387096774193548, 4)

### md:srl\_float\_operand(4.548387096774193548387096774193548)

No.

### md:is(?D3, md:native(`add(mod(141, 31), 1)`, \[141\]))

- md:is(18, md:native(`add(mod(141, 31), 1)`, \[141\]))

### md:eval(md:native(`add(mod(141, 31), 1)`, \[141\]), ?P41)

- md:eval(md:native(`add(mod(141, 31), 1)`, \[141\]), 18)

### md:all\_native(\[141\])

Yes.

### md:number(2050)

Yes.

### md:is(?J, `floor(div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451))`)

- md:is(0, `floor(div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451))`)

### md:eval(`floor(div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451))`, ?Q41)

- md:eval(`floor(div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451))`, 0)

### md:eval\_args(\[`div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451)`\], ?R41)

- md:eval\_args(\[`div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451)`\], \[0.5498891352549889135254988913525499\])

### md:eval(`div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451)`, ?S41)

- md:eval(`div(struct('md:native', add(add(mod(2050, 19), mul(11, 17)), mul(22, 2)), [2050, 17, 2]), 451)`, 0.5498891352549889135254988913525499)

### md:eval\_args(\[md:native(`add(add(mod(2050, 19), mul(11, 17)), mul(22, 2))`, \[2050, 17, 2\]), 451\], ?T41)

- md:eval\_args(\[md:native(`add(add(mod(2050, 19), mul(11, 17)), mul(22, 2))`, \[2050, 17, 2\]), 451\], \[248, 451\])

### md:eval(md:native(`add(add(mod(2050, 19), mul(11, 17)), mul(22, 2))`, \[2050, 17, 2\]), ?U41)

- md:eval(md:native(`add(add(mod(2050, 19), mul(11, 17)), mul(22, 2))`, \[2050, 17, 2\]), 248)

### md:all\_native(\[2050, 17, 2\])

Yes.

### md:apply(div, \[248, 451\], ?V41)

- md:apply(div, \[248, 451\], 0.5498891352549889135254988913525499)

### md:calculate(div, \[248, 451\], ?W41)

- md:calculate(div, \[248, 451\], 0.5498891352549889135254988913525499)

### md:srl\_calculate(div, `decimal(248, 0)`, `decimal(451, 0)`, `decimal(X41, Y41)`)

- md:srl\_calculate(div, `decimal(248, 0)`, `decimal(451, 0)`, 0.5498891352549889135254988913525499)

### md:srl\_decimal\_places(451, 248, ?Z41)

- md:srl\_decimal\_places(451, 248, 34)

### md:srl\_decimal\_precision(451, 248, 451, 0, 0, ?A42)

- md:srl\_decimal\_precision(451, 248, 451, 0, 0, 34)

### md:srl\_length(\["2", "4", "8"\], ?B42)

- md:srl\_length(\["2", "4", "8"\], 3)

### md:srl\_length\_(\["2", "4", "8"\], 0, ?C42)

- md:srl\_length\_(\["2", "4", "8"\], 0, 3)

### md:srl\_decimal\_round(5498891352549889135254988913525498, 402, 451, ?D42)

- md:srl\_decimal\_round(5498891352549889135254988913525498, 402, 451, 5498891352549889135254988913525499)

### md:srl\_decimal\_round\_(353, 5498891352549889135254988913525498, ?E42)

- md:srl\_decimal\_round\_(353, 5498891352549889135254988913525498, 5498891352549889135254988913525499)

### md:srl\_decimal\_quotient\_sign(248, 451, 5498891352549889135254988913525499, ?F42)

- md:srl\_decimal\_quotient\_sign(248, 451, 5498891352549889135254988913525499, 5498891352549889135254988913525499)

### md:srl\_float\_operand(`decimal(248, 0)`)

No.

### md:shortest(5498891352549889135254988913525499, 34, ?G42)

- md:shortest(5498891352549889135254988913525499, 34, 0.5498891352549889135254988913525499)

### md:apply(floor, \[0.5498891352549889135254988913525499\], ?H42)

- md:apply(floor, \[0.5498891352549889135254988913525499\], 0)

### md:calculate(floor, \[0.5498891352549889135254988913525499\], ?I42)

- md:calculate(floor, \[0.5498891352549889135254988913525499\], 0)

### md:srl\_unary(floor, 0.5498891352549889135254988913525499, ?J42)

- md:srl\_unary(floor, 0.5498891352549889135254988913525499, 0)

### md:srl\_float\_operand(0.5498891352549889135254988913525499)

No.

### md:is(?T1, md:native(`add(sub(add(17, 2), mul(7, 0)), 114)`, \[17, 2, 0\]))

- md:is(133, md:native(`add(sub(add(17, 2), mul(7, 0)), 114)`, \[17, 2, 0\]))

### md:eval(md:native(`add(sub(add(17, 2), mul(7, 0)), 114)`, \[17, 2, 0\]), ?K42)

- md:eval(md:native(`add(sub(add(17, 2), mul(7, 0)), 114)`, \[17, 2, 0\]), 133)

### md:all\_native(\[17, 2, 0\])

Yes.

### moon(?L42, ?M42, ?N42, ?O42)

- moon(2021, 20, 21, 7)
- moon(2022, 20, 22, 26)
- moon(2023, 20, 23, 15)
- moon(2024, 20, 24, 4)
- moon(2025, 20, 25, 23)
- moon(2026, 20, 26, 12)
- moon(2027, 20, 27, 1)
- moon(2028, 20, 28, 20)
- moon(2029, 20, 29, 9)
- moon(2030, 20, 30, 28)
- moon(2031, 20, 31, 17)
- moon(2032, 20, 32, 6)
- moon(2033, 20, 33, 24)
- moon(2034, 20, 34, 13)
- moon(2035, 20, 35, 2)
- moon(2036, 20, 36, 21)
- moon(2037, 20, 37, 10)
- moon(2038, 20, 38, 29)
- moon(2039, 20, 39, 18)
- moon(2040, 20, 40, 7)
- moon(2041, 20, 41, 26)
- moon(2042, 20, 42, 15)
- moon(2043, 20, 43, 4)
- moon(2044, 20, 44, 23)
- moon(2045, 20, 45, 12)
- moon(2046, 20, 46, 1)
- moon(2047, 20, 47, 20)
- moon(2048, 20, 48, 9)
- moon(2049, 20, 49, 28)
- moon(2050, 20, 50, 17)

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21])), 7)`)

- md:is(6, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21])), 7)`, ?Q42)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21])), 7)`, 6)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21]))`, 7\], ?R42)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21]))`, 7\], \[34, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21]))`, ?S42)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7), struct('md:native', mod(21, 4), [21]))`, 34)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7)`, md:native(`mod(21, 4)`, \[21\])\], ?T42)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7)`, md:native(`mod(21, 4)`, \[21\])\], \[35, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7)`, ?U42)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4)))), 7)`, 35)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4))))`, 7\], ?V42)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4))))`, 7\], \[42, 7\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4))))`, ?W42)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(21, 4))))`, 42)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(21, 4)))`\], ?X42)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(21, 4)))`\], \[32, 10\])

### md:eval(md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), ?Y42)

- md:eval(md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), 32)

### md:all\_native(\[20\])

Yes.

### md:eval(`mul(2, floor(div(21, 4)))`, ?Z42)

- md:eval(`mul(2, floor(div(21, 4)))`, 10)

### md:eval\_args(\[2, `floor(div(21, 4))`\], ?A43)

- md:eval\_args(\[2, `floor(div(21, 4))`\], \[2, 5\])

### md:eval(`floor(div(21, 4))`, ?B43)

- md:eval(`floor(div(21, 4))`, 5)

### md:eval\_args(\[`div(21, 4)`\], ?C43)

- md:eval\_args(\[`div(21, 4)`\], \[5.25\])

### md:eval(`div(21, 4)`, ?D43)

- md:eval(`div(21, 4)`, 5.25)

### md:eval\_args(\[21, 4\], ?E43)

- md:eval\_args(\[21, 4\], \[21, 4\])

### md:apply(div, \[21, 4\], ?F43)

- md:apply(div, \[21, 4\], 5.25)

### md:calculate(div, \[21, 4\], ?G43)

- md:calculate(div, \[21, 4\], 5.25)

### md:srl\_calculate(div, `decimal(21, 0)`, `decimal(4, 0)`, `decimal(H43, I43)`)

- md:srl\_calculate(div, `decimal(21, 0)`, `decimal(4, 0)`, 5.25)

### md:srl\_decimal\_places(4, 21, ?J43)

- md:srl\_decimal\_places(4, 21, 2)

### md:srl\_decimal\_factors(4, 2, 0, ?K43, ?L43)

- md:srl\_decimal\_factors(4, 2, 0, 1, 2)

### md:srl\_decimal\_factors\_(4, 2, 0, ?M43, ?N43)

- md:srl\_decimal\_factors\_(4, 2, 0, 1, 2)

### md:srl\_decimal\_factors\_(2, 2, 1, ?O43, ?P43)

- md:srl\_decimal\_factors\_(2, 2, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 2, 2, ?Q43, ?R43)

- md:srl\_decimal\_factors\_(1, 2, 2, 1, 2)

### md:srl\_decimal\_precision(1, 21, 4, 2, 0, ?S43)

- md:srl\_decimal\_precision(1, 21, 4, 2, 0, 2)

### md:srl\_decimal\_round(525, 0, 4, ?T43)

- md:srl\_decimal\_round(525, 0, 4, 525)

### md:srl\_decimal\_round\_(-4, 525, ?U43)

- md:srl\_decimal\_round\_(-4, 525, 525)

### md:srl\_decimal\_quotient\_sign(21, 4, 525, ?V43)

- md:srl\_decimal\_quotient\_sign(21, 4, 525, 525)

### md:srl\_float\_operand(`decimal(21, 0)`)

No.

### md:shortest(525, 2, ?W43)

- md:shortest(525, 2, 5.25)

### md:apply(floor, \[5.25\], ?X43)

- md:apply(floor, \[5.25\], 5)

### md:calculate(floor, \[5.25\], ?Y43)

- md:calculate(floor, \[5.25\], 5)

### md:srl\_unary(floor, 5.25, ?Z43)

- md:srl\_unary(floor, 5.25, 5)

### md:srl\_float\_operand(5.25)

No.

### md:apply(mul, \[2, 5\], ?A44)

- md:apply(mul, \[2, 5\], 10)

### md:calculate(mul, \[2, 5\], ?B44)

- md:calculate(mul, \[2, 5\], 10)

### md:shortest(10, 0, ?C44)

- md:shortest(10, 0, 10)

### md:apply(add, \[32, 10\], ?D44)

- md:apply(add, \[32, 10\], 42)

### md:calculate(add, \[32, 10\], ?E44)

- md:calculate(add, \[32, 10\], 42)

### md:shortest(42, 0, ?F44)

- md:shortest(42, 0, 42)

### md:apply(sub, \[42, 7\], ?G44)

- md:apply(sub, \[42, 7\], 35)

### md:calculate(sub, \[42, 7\], ?H44)

- md:calculate(sub, \[42, 7\], 35)

### md:shortest(35, 0, ?I44)

- md:shortest(35, 0, 35)

### md:eval(md:native(`mod(21, 4)`, \[21\]), ?J44)

- md:eval(md:native(`mod(21, 4)`, \[21\]), 1)

### md:all\_native(\[21\])

Yes.

### md:apply(sub, \[35, 1\], ?K44)

- md:apply(sub, \[35, 1\], 34)

### md:calculate(sub, \[35, 1\], ?L44)

- md:calculate(sub, \[35, 1\], 34)

### md:shortest(34, 0, ?M44)

- md:shortest(34, 0, 34)

### md:apply(mod, \[34, 7\], ?N44)

- md:apply(mod, \[34, 7\], 6)

### md:parts(34, ?O44, ?P44)

- md:parts(34, 34, 0)

### md:parts(7, ?Q44, ?R44)

- md:parts(7, 7, 0)

### md:shortest(6, 0, ?S44)

- md:shortest(6, 0, 6)

### md:number(22)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22])), 7)`)

- md:is(0, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22])), 7)`, ?T44)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22])), 7)`, 0)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22]))`, 7\], ?U44)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22]))`, 7\], \[14, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22]))`, ?V44)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26), struct('md:native', mod(22, 4), [22]))`, 14)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26)`, md:native(`mod(22, 4)`, \[22\])\], ?W44)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26)`, md:native(`mod(22, 4)`, \[22\])\], \[16, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26)`, ?X44)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4)))), 26)`, 16)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4))))`, 26\], ?Y44)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4))))`, 26\], \[42, 26\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4))))`, ?Z44)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(22, 4))))`, 42)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(22, 4)))`\], ?A45)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(22, 4)))`\], \[32, 10\])

### md:eval(`mul(2, floor(div(22, 4)))`, ?B45)

- md:eval(`mul(2, floor(div(22, 4)))`, 10)

### md:eval\_args(\[2, `floor(div(22, 4))`\], ?C45)

- md:eval\_args(\[2, `floor(div(22, 4))`\], \[2, 5\])

### md:eval(`floor(div(22, 4))`, ?D45)

- md:eval(`floor(div(22, 4))`, 5)

### md:eval\_args(\[`div(22, 4)`\], ?E45)

- md:eval\_args(\[`div(22, 4)`\], \[5.5\])

### md:eval(`div(22, 4)`, ?F45)

- md:eval(`div(22, 4)`, 5.5)

### md:eval\_args(\[22, 4\], ?G45)

- md:eval\_args(\[22, 4\], \[22, 4\])

### md:apply(div, \[22, 4\], ?H45)

- md:apply(div, \[22, 4\], 5.5)

### md:calculate(div, \[22, 4\], ?I45)

- md:calculate(div, \[22, 4\], 5.5)

### md:srl\_calculate(div, `decimal(22, 0)`, `decimal(4, 0)`, `decimal(J45, K45)`)

- md:srl\_calculate(div, `decimal(22, 0)`, `decimal(4, 0)`, 5.5)

### md:srl\_decimal\_places(2, 11, ?L45)

- md:srl\_decimal\_places(2, 11, 1)

### md:srl\_decimal\_factors(2, 2, 0, ?M45, ?N45)

- md:srl\_decimal\_factors(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(2, 2, 0, ?O45, ?P45)

- md:srl\_decimal\_factors\_(2, 2, 0, 1, 1)

### md:srl\_decimal\_factors\_(1, 2, 1, ?Q45, ?R45)

- md:srl\_decimal\_factors\_(1, 2, 1, 1, 1)

### md:srl\_decimal\_precision(1, 11, 2, 1, 0, ?S45)

- md:srl\_decimal\_precision(1, 11, 2, 1, 0, 1)

### md:srl\_decimal\_round(55, 0, 2, ?T45)

- md:srl\_decimal\_round(55, 0, 2, 55)

### md:srl\_decimal\_round\_(-2, 55, ?U45)

- md:srl\_decimal\_round\_(-2, 55, 55)

### md:srl\_decimal\_quotient\_sign(22, 4, 55, ?V45)

- md:srl\_decimal\_quotient\_sign(22, 4, 55, 55)

### md:srl\_float\_operand(`decimal(22, 0)`)

No.

### md:shortest(55, 1, ?W45)

- md:shortest(55, 1, 5.5)

### md:apply(floor, \[5.5\], ?X45)

- md:apply(floor, \[5.5\], 5)

### md:calculate(floor, \[5.5\], ?Y45)

- md:calculate(floor, \[5.5\], 5)

### md:srl\_unary(floor, 5.5, ?Z45)

- md:srl\_unary(floor, 5.5, 5)

### md:srl\_float\_operand(5.5)

No.

### md:apply(sub, \[42, 26\], ?A46)

- md:apply(sub, \[42, 26\], 16)

### md:calculate(sub, \[42, 26\], ?B46)

- md:calculate(sub, \[42, 26\], 16)

### md:shortest(16, 0, ?C46)

- md:shortest(16, 0, 16)

### md:eval(md:native(`mod(22, 4)`, \[22\]), ?D46)

- md:eval(md:native(`mod(22, 4)`, \[22\]), 2)

### md:all\_native(\[22\])

Yes.

### md:apply(sub, \[16, 2\], ?E46)

- md:apply(sub, \[16, 2\], 14)

### md:calculate(sub, \[16, 2\], ?F46)

- md:calculate(sub, \[16, 2\], 14)

### md:shortest(14, 0, ?G46)

- md:shortest(14, 0, 14)

### md:apply(mod, \[14, 7\], ?H46)

- md:apply(mod, \[14, 7\], 0)

### md:parts(14, ?I46, ?J46)

- md:parts(14, 14, 0)

### md:shortest(0, 0, ?K46)

- md:shortest(0, 0, 0)

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23])), 7)`)

- md:is(3, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23])), 7)`, ?L46)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23])), 7)`, 3)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23]))`, 7\], ?M46)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23]))`, 7\], \[24, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23]))`, ?N46)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15), struct('md:native', mod(23, 4), [23]))`, 24)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15)`, md:native(`mod(23, 4)`, \[23\])\], ?O46)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15)`, md:native(`mod(23, 4)`, \[23\])\], \[27, 3\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15)`, ?P46)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4)))), 15)`, 27)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4))))`, 15\], ?Q46)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4))))`, 15\], \[42, 15\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4))))`, ?R46)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(23, 4))))`, 42)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(23, 4)))`\], ?S46)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(23, 4)))`\], \[32, 10\])

### md:eval(`mul(2, floor(div(23, 4)))`, ?T46)

- md:eval(`mul(2, floor(div(23, 4)))`, 10)

### md:eval\_args(\[2, `floor(div(23, 4))`\], ?U46)

- md:eval\_args(\[2, `floor(div(23, 4))`\], \[2, 5\])

### md:eval(`floor(div(23, 4))`, ?V46)

- md:eval(`floor(div(23, 4))`, 5)

### md:eval\_args(\[`div(23, 4)`\], ?W46)

- md:eval\_args(\[`div(23, 4)`\], \[5.75\])

### md:eval(`div(23, 4)`, ?X46)

- md:eval(`div(23, 4)`, 5.75)

### md:eval\_args(\[23, 4\], ?Y46)

- md:eval\_args(\[23, 4\], \[23, 4\])

### md:apply(div, \[23, 4\], ?Z46)

- md:apply(div, \[23, 4\], 5.75)

### md:calculate(div, \[23, 4\], ?A47)

- md:calculate(div, \[23, 4\], 5.75)

### md:srl\_calculate(div, `decimal(23, 0)`, `decimal(4, 0)`, `decimal(B47, C47)`)

- md:srl\_calculate(div, `decimal(23, 0)`, `decimal(4, 0)`, 5.75)

### md:srl\_decimal\_places(4, 23, ?D47)

- md:srl\_decimal\_places(4, 23, 2)

### md:srl\_decimal\_precision(1, 23, 4, 2, 0, ?E47)

- md:srl\_decimal\_precision(1, 23, 4, 2, 0, 2)

### md:srl\_decimal\_round(575, 0, 4, ?F47)

- md:srl\_decimal\_round(575, 0, 4, 575)

### md:srl\_decimal\_round\_(-4, 575, ?G47)

- md:srl\_decimal\_round\_(-4, 575, 575)

### md:srl\_decimal\_quotient\_sign(23, 4, 575, ?H47)

- md:srl\_decimal\_quotient\_sign(23, 4, 575, 575)

### md:srl\_float\_operand(`decimal(23, 0)`)

No.

### md:shortest(575, 2, ?I47)

- md:shortest(575, 2, 5.75)

### md:apply(floor, \[5.75\], ?J47)

- md:apply(floor, \[5.75\], 5)

### md:calculate(floor, \[5.75\], ?K47)

- md:calculate(floor, \[5.75\], 5)

### md:srl\_unary(floor, 5.75, ?L47)

- md:srl\_unary(floor, 5.75, 5)

### md:srl\_float\_operand(5.75)

No.

### md:apply(sub, \[42, 15\], ?M47)

- md:apply(sub, \[42, 15\], 27)

### md:calculate(sub, \[42, 15\], ?N47)

- md:calculate(sub, \[42, 15\], 27)

### md:shortest(27, 0, ?O47)

- md:shortest(27, 0, 27)

### md:eval(md:native(`mod(23, 4)`, \[23\]), ?P47)

- md:eval(md:native(`mod(23, 4)`, \[23\]), 3)

### md:all\_native(\[23\])

Yes.

### md:apply(sub, \[27, 3\], ?Q47)

- md:apply(sub, \[27, 3\], 24)

### md:calculate(sub, \[27, 3\], ?R47)

- md:calculate(sub, \[27, 3\], 24)

### md:shortest(24, 0, ?S47)

- md:shortest(24, 0, 24)

### md:apply(mod, \[24, 7\], ?T47)

- md:apply(mod, \[24, 7\], 3)

### md:parts(24, ?U47, ?V47)

- md:parts(24, 24, 0)

### md:shortest(3, 0, ?W47)

- md:shortest(3, 0, 3)

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24])), 7)`)

- md:is(5, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24])), 7)`, ?X47)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24])), 7)`, 5)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24]))`, 7\], ?Y47)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24]))`, 7\], \[40, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24]))`, ?Z47)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4), struct('md:native', mod(24, 4), [24]))`, 40)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4)`, md:native(`mod(24, 4)`, \[24\])\], ?A48)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4)`, md:native(`mod(24, 4)`, \[24\])\], \[40, 0\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4)`, ?B48)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4)))), 4)`, 40)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4))))`, 4\], ?C48)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4))))`, 4\], \[44, 4\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4))))`, ?D48)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(24, 4))))`, 44)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(24, 4)))`\], ?E48)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(24, 4)))`\], \[32, 12\])

### md:eval(`mul(2, floor(div(24, 4)))`, ?F48)

- md:eval(`mul(2, floor(div(24, 4)))`, 12)

### md:eval\_args(\[2, `floor(div(24, 4))`\], ?G48)

- md:eval\_args(\[2, `floor(div(24, 4))`\], \[2, 6\])

### md:eval(`floor(div(24, 4))`, ?H48)

- md:eval(`floor(div(24, 4))`, 6)

### md:eval\_args(\[`div(24, 4)`\], ?I48)

- md:eval\_args(\[`div(24, 4)`\], \[6\])

### md:eval(`div(24, 4)`, ?J48)

- md:eval(`div(24, 4)`, 6)

### md:eval\_args(\[24, 4\], ?K48)

- md:eval\_args(\[24, 4\], \[24, 4\])

### md:apply(div, \[24, 4\], ?L48)

- md:apply(div, \[24, 4\], 6)

### md:calculate(div, \[24, 4\], ?M48)

- md:calculate(div, \[24, 4\], 6)

### md:srl\_calculate(div, `decimal(24, 0)`, `decimal(4, 0)`, `decimal(N48, O48)`)

- md:srl\_calculate(div, `decimal(24, 0)`, `decimal(4, 0)`, `decimal(6, 0)`)

### md:srl\_decimal\_places(1, 6, ?P48)

- md:srl\_decimal\_places(1, 6, 0)

### md:srl\_decimal\_precision(1, 6, 1, 0, 0, ?Q48)

- md:srl\_decimal\_precision(1, 6, 1, 0, 0, 0)

### md:srl\_decimal\_round(6, 0, 1, ?R48)

- md:srl\_decimal\_round(6, 0, 1, 6)

### md:srl\_decimal\_round\_(-1, 6, ?S48)

- md:srl\_decimal\_round\_(-1, 6, 6)

### md:srl\_decimal\_quotient\_sign(24, 4, 6, ?T48)

- md:srl\_decimal\_quotient\_sign(24, 4, 6, 6)

### md:srl\_float\_operand(`decimal(24, 0)`)

No.

### md:apply(floor, \[6\], ?U48)

- md:apply(floor, \[6\], 6)

### md:calculate(floor, \[6\], ?V48)

- md:calculate(floor, \[6\], 6)

### md:srl\_unary(floor, 6, ?W48)

- md:srl\_unary(floor, 6, 6)

### md:srl\_float\_operand(6)

Yes.

### md:apply(mul, \[2, 6\], ?X48)

- md:apply(mul, \[2, 6\], 12)

### md:calculate(mul, \[2, 6\], ?Y48)

- md:calculate(mul, \[2, 6\], 12)

### md:shortest(12, 0, ?Z48)

- md:shortest(12, 0, 12)

### md:apply(add, \[32, 12\], ?A49)

- md:apply(add, \[32, 12\], 44)

### md:calculate(add, \[32, 12\], ?B49)

- md:calculate(add, \[32, 12\], 44)

### md:shortest(44, 0, ?C49)

- md:shortest(44, 0, 44)

### md:apply(sub, \[44, 4\], ?D49)

- md:apply(sub, \[44, 4\], 40)

### md:calculate(sub, \[44, 4\], ?E49)

- md:calculate(sub, \[44, 4\], 40)

### md:shortest(40, 0, ?F49)

- md:shortest(40, 0, 40)

### md:eval(md:native(`mod(24, 4)`, \[24\]), ?G49)

- md:eval(md:native(`mod(24, 4)`, \[24\]), 0)

### md:all\_native(\[24\])

Yes.

### md:apply(sub, \[40, 0\], ?H49)

- md:apply(sub, \[40, 0\], 40)

### md:calculate(sub, \[40, 0\], ?I49)

- md:calculate(sub, \[40, 0\], 40)

### md:apply(mod, \[40, 7\], ?J49)

- md:apply(mod, \[40, 7\], 5)

### md:parts(40, ?K49, ?L49)

- md:parts(40, 40, 0)

### md:shortest(5, 0, ?M49)

- md:shortest(5, 0, 5)

### md:number(25)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25])), 7)`)

- md:is(6, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25])), 7)`, ?N49)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25])), 7)`, 6)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25]))`, 7\], ?O49)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25]))`, 7\], \[20, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25]))`, ?P49)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23), struct('md:native', mod(25, 4), [25]))`, 20)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23)`, md:native(`mod(25, 4)`, \[25\])\], ?Q49)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23)`, md:native(`mod(25, 4)`, \[25\])\], \[21, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23)`, ?R49)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4)))), 23)`, 21)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4))))`, 23\], ?S49)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4))))`, 23\], \[44, 23\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4))))`, ?T49)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(25, 4))))`, 44)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(25, 4)))`\], ?U49)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(25, 4)))`\], \[32, 12\])

### md:eval(`mul(2, floor(div(25, 4)))`, ?V49)

- md:eval(`mul(2, floor(div(25, 4)))`, 12)

### md:eval\_args(\[2, `floor(div(25, 4))`\], ?W49)

- md:eval\_args(\[2, `floor(div(25, 4))`\], \[2, 6\])

### md:eval(`floor(div(25, 4))`, ?X49)

- md:eval(`floor(div(25, 4))`, 6)

### md:eval\_args(\[`div(25, 4)`\], ?Y49)

- md:eval\_args(\[`div(25, 4)`\], \[6.25\])

### md:eval(`div(25, 4)`, ?Z49)

- md:eval(`div(25, 4)`, 6.25)

### md:eval\_args(\[25, 4\], ?A50)

- md:eval\_args(\[25, 4\], \[25, 4\])

### md:apply(div, \[25, 4\], ?B50)

- md:apply(div, \[25, 4\], 6.25)

### md:calculate(div, \[25, 4\], ?C50)

- md:calculate(div, \[25, 4\], 6.25)

### md:srl\_calculate(div, `decimal(25, 0)`, `decimal(4, 0)`, `decimal(D50, E50)`)

- md:srl\_calculate(div, `decimal(25, 0)`, `decimal(4, 0)`, 6.25)

### md:srl\_decimal\_places(4, 25, ?F50)

- md:srl\_decimal\_places(4, 25, 2)

### md:srl\_decimal\_precision(1, 25, 4, 2, 0, ?G50)

- md:srl\_decimal\_precision(1, 25, 4, 2, 0, 2)

### md:srl\_decimal\_round(625, 0, 4, ?H50)

- md:srl\_decimal\_round(625, 0, 4, 625)

### md:srl\_decimal\_round\_(-4, 625, ?I50)

- md:srl\_decimal\_round\_(-4, 625, 625)

### md:srl\_decimal\_quotient\_sign(25, 4, 625, ?J50)

- md:srl\_decimal\_quotient\_sign(25, 4, 625, 625)

### md:srl\_float\_operand(`decimal(25, 0)`)

No.

### md:shortest(625, 2, ?K50)

- md:shortest(625, 2, 6.25)

### md:apply(floor, \[6.25\], ?L50)

- md:apply(floor, \[6.25\], 6)

### md:calculate(floor, \[6.25\], ?M50)

- md:calculate(floor, \[6.25\], 6)

### md:srl\_unary(floor, 6.25, ?N50)

- md:srl\_unary(floor, 6.25, 6)

### md:srl\_float\_operand(6.25)

No.

### md:apply(sub, \[44, 23\], ?O50)

- md:apply(sub, \[44, 23\], 21)

### md:calculate(sub, \[44, 23\], ?P50)

- md:calculate(sub, \[44, 23\], 21)

### md:shortest(21, 0, ?Q50)

- md:shortest(21, 0, 21)

### md:eval(md:native(`mod(25, 4)`, \[25\]), ?R50)

- md:eval(md:native(`mod(25, 4)`, \[25\]), 1)

### md:all\_native(\[25\])

Yes.

### md:apply(sub, \[21, 1\], ?S50)

- md:apply(sub, \[21, 1\], 20)

### md:calculate(sub, \[21, 1\], ?T50)

- md:calculate(sub, \[21, 1\], 20)

### md:shortest(20, 0, ?U50)

- md:shortest(20, 0, 20)

### md:apply(mod, \[20, 7\], ?V50)

- md:apply(mod, \[20, 7\], 6)

### md:parts(20, ?W50, ?X50)

- md:parts(20, 20, 0)

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26])), 7)`)

- md:is(2, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26])), 7)`, ?Y50)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26])), 7)`, 2)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26]))`, 7\], ?Z50)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26]))`, 7\], \[30, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26]))`, ?A51)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12), struct('md:native', mod(26, 4), [26]))`, 30)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12)`, md:native(`mod(26, 4)`, \[26\])\], ?B51)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12)`, md:native(`mod(26, 4)`, \[26\])\], \[32, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12)`, ?C51)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4)))), 12)`, 32)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4))))`, 12\], ?D51)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4))))`, 12\], \[44, 12\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4))))`, ?E51)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(26, 4))))`, 44)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(26, 4)))`\], ?F51)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(26, 4)))`\], \[32, 12\])

### md:eval(`mul(2, floor(div(26, 4)))`, ?G51)

- md:eval(`mul(2, floor(div(26, 4)))`, 12)

### md:eval\_args(\[2, `floor(div(26, 4))`\], ?H51)

- md:eval\_args(\[2, `floor(div(26, 4))`\], \[2, 6\])

### md:eval(`floor(div(26, 4))`, ?I51)

- md:eval(`floor(div(26, 4))`, 6)

### md:eval\_args(\[`div(26, 4)`\], ?J51)

- md:eval\_args(\[`div(26, 4)`\], \[6.5\])

### md:eval(`div(26, 4)`, ?K51)

- md:eval(`div(26, 4)`, 6.5)

### md:eval\_args(\[26, 4\], ?L51)

- md:eval\_args(\[26, 4\], \[26, 4\])

### md:apply(div, \[26, 4\], ?M51)

- md:apply(div, \[26, 4\], 6.5)

### md:calculate(div, \[26, 4\], ?N51)

- md:calculate(div, \[26, 4\], 6.5)

### md:srl\_calculate(div, `decimal(26, 0)`, `decimal(4, 0)`, `decimal(O51, P51)`)

- md:srl\_calculate(div, `decimal(26, 0)`, `decimal(4, 0)`, 6.5)

### md:srl\_decimal\_places(2, 13, ?Q51)

- md:srl\_decimal\_places(2, 13, 1)

### md:srl\_decimal\_precision(1, 13, 2, 1, 0, ?R51)

- md:srl\_decimal\_precision(1, 13, 2, 1, 0, 1)

### md:srl\_decimal\_round(65, 0, 2, ?S51)

- md:srl\_decimal\_round(65, 0, 2, 65)

### md:srl\_decimal\_round\_(-2, 65, ?T51)

- md:srl\_decimal\_round\_(-2, 65, 65)

### md:srl\_decimal\_quotient\_sign(26, 4, 65, ?U51)

- md:srl\_decimal\_quotient\_sign(26, 4, 65, 65)

### md:srl\_float\_operand(`decimal(26, 0)`)

No.

### md:shortest(65, 1, ?V51)

- md:shortest(65, 1, 6.5)

### md:apply(floor, \[6.5\], ?W51)

- md:apply(floor, \[6.5\], 6)

### md:calculate(floor, \[6.5\], ?X51)

- md:calculate(floor, \[6.5\], 6)

### md:srl\_unary(floor, 6.5, ?Y51)

- md:srl\_unary(floor, 6.5, 6)

### md:srl\_float\_operand(6.5)

No.

### md:apply(sub, \[44, 12\], ?Z51)

- md:apply(sub, \[44, 12\], 32)

### md:calculate(sub, \[44, 12\], ?A52)

- md:calculate(sub, \[44, 12\], 32)

### md:shortest(32, 0, ?B52)

- md:shortest(32, 0, 32)

### md:eval(md:native(`mod(26, 4)`, \[26\]), ?C52)

- md:eval(md:native(`mod(26, 4)`, \[26\]), 2)

### md:all\_native(\[26\])

Yes.

### md:apply(sub, \[32, 2\], ?D52)

- md:apply(sub, \[32, 2\], 30)

### md:calculate(sub, \[32, 2\], ?E52)

- md:calculate(sub, \[32, 2\], 30)

### md:shortest(30, 0, ?F52)

- md:shortest(30, 0, 30)

### md:apply(mod, \[30, 7\], ?G52)

- md:apply(mod, \[30, 7\], 2)

### md:parts(30, ?H52, ?I52)

- md:parts(30, 30, 0)

### md:shortest(2, 0, ?J52)

- md:shortest(2, 0, 2)

### md:number(27)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27])), 7)`)

- md:is(5, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27])), 7)`, ?K52)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27])), 7)`, 5)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27]))`, 7\], ?L52)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27]))`, 7\], \[40, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27]))`, ?M52)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1), struct('md:native', mod(27, 4), [27]))`, 40)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1)`, md:native(`mod(27, 4)`, \[27\])\], ?N52)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1)`, md:native(`mod(27, 4)`, \[27\])\], \[43, 3\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1)`, ?O52)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4)))), 1)`, 43)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4))))`, 1\], ?P52)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4))))`, 1\], \[44, 1\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4))))`, ?Q52)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(27, 4))))`, 44)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(27, 4)))`\], ?R52)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(27, 4)))`\], \[32, 12\])

### md:eval(`mul(2, floor(div(27, 4)))`, ?S52)

- md:eval(`mul(2, floor(div(27, 4)))`, 12)

### md:eval\_args(\[2, `floor(div(27, 4))`\], ?T52)

- md:eval\_args(\[2, `floor(div(27, 4))`\], \[2, 6\])

### md:eval(`floor(div(27, 4))`, ?U52)

- md:eval(`floor(div(27, 4))`, 6)

### md:eval\_args(\[`div(27, 4)`\], ?V52)

- md:eval\_args(\[`div(27, 4)`\], \[6.75\])

### md:eval(`div(27, 4)`, ?W52)

- md:eval(`div(27, 4)`, 6.75)

### md:eval\_args(\[27, 4\], ?X52)

- md:eval\_args(\[27, 4\], \[27, 4\])

### md:apply(div, \[27, 4\], ?Y52)

- md:apply(div, \[27, 4\], 6.75)

### md:calculate(div, \[27, 4\], ?Z52)

- md:calculate(div, \[27, 4\], 6.75)

### md:srl\_calculate(div, `decimal(27, 0)`, `decimal(4, 0)`, `decimal(A53, B53)`)

- md:srl\_calculate(div, `decimal(27, 0)`, `decimal(4, 0)`, 6.75)

### md:srl\_decimal\_places(4, 27, ?C53)

- md:srl\_decimal\_places(4, 27, 2)

### md:srl\_decimal\_precision(1, 27, 4, 2, 0, ?D53)

- md:srl\_decimal\_precision(1, 27, 4, 2, 0, 2)

### md:srl\_decimal\_round(675, 0, 4, ?E53)

- md:srl\_decimal\_round(675, 0, 4, 675)

### md:srl\_decimal\_round\_(-4, 675, ?F53)

- md:srl\_decimal\_round\_(-4, 675, 675)

### md:srl\_decimal\_quotient\_sign(27, 4, 675, ?G53)

- md:srl\_decimal\_quotient\_sign(27, 4, 675, 675)

### md:srl\_float\_operand(`decimal(27, 0)`)

No.

### md:shortest(675, 2, ?H53)

- md:shortest(675, 2, 6.75)

### md:apply(floor, \[6.75\], ?I53)

- md:apply(floor, \[6.75\], 6)

### md:calculate(floor, \[6.75\], ?J53)

- md:calculate(floor, \[6.75\], 6)

### md:srl\_unary(floor, 6.75, ?K53)

- md:srl\_unary(floor, 6.75, 6)

### md:srl\_float\_operand(6.75)

No.

### md:apply(sub, \[44, 1\], ?L53)

- md:apply(sub, \[44, 1\], 43)

### md:calculate(sub, \[44, 1\], ?M53)

- md:calculate(sub, \[44, 1\], 43)

### md:shortest(43, 0, ?N53)

- md:shortest(43, 0, 43)

### md:eval(md:native(`mod(27, 4)`, \[27\]), ?O53)

- md:eval(md:native(`mod(27, 4)`, \[27\]), 3)

### md:all\_native(\[27\])

Yes.

### md:apply(sub, \[43, 3\], ?P53)

- md:apply(sub, \[43, 3\], 40)

### md:calculate(sub, \[43, 3\], ?Q53)

- md:calculate(sub, \[43, 3\], 40)

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28])), 7)`)

- md:is(5, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28])), 7)`, ?R53)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28])), 7)`, 5)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28]))`, 7\], ?S53)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28]))`, 7\], \[26, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28]))`, ?T53)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20), struct('md:native', mod(28, 4), [28]))`, 26)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20)`, md:native(`mod(28, 4)`, \[28\])\], ?U53)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20)`, md:native(`mod(28, 4)`, \[28\])\], \[26, 0\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20)`, ?V53)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4)))), 20)`, 26)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4))))`, 20\], ?W53)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4))))`, 20\], \[46, 20\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4))))`, ?X53)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(28, 4))))`, 46)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(28, 4)))`\], ?Y53)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(28, 4)))`\], \[32, 14\])

### md:eval(`mul(2, floor(div(28, 4)))`, ?Z53)

- md:eval(`mul(2, floor(div(28, 4)))`, 14)

### md:eval\_args(\[2, `floor(div(28, 4))`\], ?A54)

- md:eval\_args(\[2, `floor(div(28, 4))`\], \[2, 7\])

### md:eval(`floor(div(28, 4))`, ?B54)

- md:eval(`floor(div(28, 4))`, 7)

### md:eval\_args(\[`div(28, 4)`\], ?C54)

- md:eval\_args(\[`div(28, 4)`\], \[7\])

### md:eval(`div(28, 4)`, ?D54)

- md:eval(`div(28, 4)`, 7)

### md:eval\_args(\[28, 4\], ?E54)

- md:eval\_args(\[28, 4\], \[28, 4\])

### md:apply(div, \[28, 4\], ?F54)

- md:apply(div, \[28, 4\], 7)

### md:calculate(div, \[28, 4\], ?G54)

- md:calculate(div, \[28, 4\], 7)

### md:srl\_calculate(div, `decimal(28, 0)`, `decimal(4, 0)`, `decimal(H54, I54)`)

- md:srl\_calculate(div, `decimal(28, 0)`, `decimal(4, 0)`, `decimal(7, 0)`)

### md:srl\_decimal\_places(1, 7, ?J54)

- md:srl\_decimal\_places(1, 7, 0)

### md:srl\_decimal\_precision(1, 7, 1, 0, 0, ?K54)

- md:srl\_decimal\_precision(1, 7, 1, 0, 0, 0)

### md:srl\_decimal\_round(7, 0, 1, ?L54)

- md:srl\_decimal\_round(7, 0, 1, 7)

### md:srl\_decimal\_round\_(-1, 7, ?M54)

- md:srl\_decimal\_round\_(-1, 7, 7)

### md:srl\_decimal\_quotient\_sign(28, 4, 7, ?N54)

- md:srl\_decimal\_quotient\_sign(28, 4, 7, 7)

### md:srl\_float\_operand(`decimal(28, 0)`)

No.

### md:shortest(7, 0, ?O54)

- md:shortest(7, 0, 7)

### md:apply(floor, \[7\], ?P54)

- md:apply(floor, \[7\], 7)

### md:calculate(floor, \[7\], ?Q54)

- md:calculate(floor, \[7\], 7)

### md:srl\_unary(floor, 7, ?R54)

- md:srl\_unary(floor, 7, 7)

### md:srl\_float\_operand(7)

Yes.

### md:apply(mul, \[2, 7\], ?S54)

- md:apply(mul, \[2, 7\], 14)

### md:calculate(mul, \[2, 7\], ?T54)

- md:calculate(mul, \[2, 7\], 14)

### md:apply(add, \[32, 14\], ?U54)

- md:apply(add, \[32, 14\], 46)

### md:calculate(add, \[32, 14\], ?V54)

- md:calculate(add, \[32, 14\], 46)

### md:shortest(46, 0, ?W54)

- md:shortest(46, 0, 46)

### md:apply(sub, \[46, 20\], ?X54)

- md:apply(sub, \[46, 20\], 26)

### md:calculate(sub, \[46, 20\], ?Y54)

- md:calculate(sub, \[46, 20\], 26)

### md:shortest(26, 0, ?Z54)

- md:shortest(26, 0, 26)

### md:eval(md:native(`mod(28, 4)`, \[28\]), ?A55)

- md:eval(md:native(`mod(28, 4)`, \[28\]), 0)

### md:all\_native(\[28\])

Yes.

### md:apply(sub, \[26, 0\], ?B55)

- md:apply(sub, \[26, 0\], 26)

### md:calculate(sub, \[26, 0\], ?C55)

- md:calculate(sub, \[26, 0\], 26)

### md:apply(mod, \[26, 7\], ?D55)

- md:apply(mod, \[26, 7\], 5)

### md:parts(26, ?E55, ?F55)

- md:parts(26, 26, 0)

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29])), 7)`)

- md:is(1, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29])), 7)`, ?G55)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29])), 7)`, 1)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29]))`, 7\], ?H55)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29]))`, 7\], \[36, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29]))`, ?I55)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9), struct('md:native', mod(29, 4), [29]))`, 36)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9)`, md:native(`mod(29, 4)`, \[29\])\], ?J55)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9)`, md:native(`mod(29, 4)`, \[29\])\], \[37, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9)`, ?K55)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4)))), 9)`, 37)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4))))`, 9\], ?L55)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4))))`, 9\], \[46, 9\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4))))`, ?M55)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(29, 4))))`, 46)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(29, 4)))`\], ?N55)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(29, 4)))`\], \[32, 14\])

### md:eval(`mul(2, floor(div(29, 4)))`, ?O55)

- md:eval(`mul(2, floor(div(29, 4)))`, 14)

### md:eval\_args(\[2, `floor(div(29, 4))`\], ?P55)

- md:eval\_args(\[2, `floor(div(29, 4))`\], \[2, 7\])

### md:eval(`floor(div(29, 4))`, ?Q55)

- md:eval(`floor(div(29, 4))`, 7)

### md:eval\_args(\[`div(29, 4)`\], ?R55)

- md:eval\_args(\[`div(29, 4)`\], \[7.25\])

### md:eval(`div(29, 4)`, ?S55)

- md:eval(`div(29, 4)`, 7.25)

### md:eval\_args(\[29, 4\], ?T55)

- md:eval\_args(\[29, 4\], \[29, 4\])

### md:apply(div, \[29, 4\], ?U55)

- md:apply(div, \[29, 4\], 7.25)

### md:calculate(div, \[29, 4\], ?V55)

- md:calculate(div, \[29, 4\], 7.25)

### md:srl\_calculate(div, `decimal(29, 0)`, `decimal(4, 0)`, `decimal(W55, X55)`)

- md:srl\_calculate(div, `decimal(29, 0)`, `decimal(4, 0)`, 7.25)

### md:srl\_decimal\_places(4, 29, ?Y55)

- md:srl\_decimal\_places(4, 29, 2)

### md:srl\_decimal\_precision(1, 29, 4, 2, 0, ?Z55)

- md:srl\_decimal\_precision(1, 29, 4, 2, 0, 2)

### md:srl\_decimal\_round(725, 0, 4, ?A56)

- md:srl\_decimal\_round(725, 0, 4, 725)

### md:srl\_decimal\_round\_(-4, 725, ?B56)

- md:srl\_decimal\_round\_(-4, 725, 725)

### md:srl\_decimal\_quotient\_sign(29, 4, 725, ?C56)

- md:srl\_decimal\_quotient\_sign(29, 4, 725, 725)

### md:srl\_float\_operand(`decimal(29, 0)`)

No.

### md:shortest(725, 2, ?D56)

- md:shortest(725, 2, 7.25)

### md:apply(floor, \[7.25\], ?E56)

- md:apply(floor, \[7.25\], 7)

### md:calculate(floor, \[7.25\], ?F56)

- md:calculate(floor, \[7.25\], 7)

### md:srl\_unary(floor, 7.25, ?G56)

- md:srl\_unary(floor, 7.25, 7)

### md:srl\_float\_operand(7.25)

No.

### md:apply(sub, \[46, 9\], ?H56)

- md:apply(sub, \[46, 9\], 37)

### md:calculate(sub, \[46, 9\], ?I56)

- md:calculate(sub, \[46, 9\], 37)

### md:shortest(37, 0, ?J56)

- md:shortest(37, 0, 37)

### md:eval(md:native(`mod(29, 4)`, \[29\]), ?K56)

- md:eval(md:native(`mod(29, 4)`, \[29\]), 1)

### md:all\_native(\[29\])

Yes.

### md:apply(sub, \[37, 1\], ?L56)

- md:apply(sub, \[37, 1\], 36)

### md:calculate(sub, \[37, 1\], ?M56)

- md:calculate(sub, \[37, 1\], 36)

### md:shortest(36, 0, ?N56)

- md:shortest(36, 0, 36)

### md:apply(mod, \[36, 7\], ?O56)

- md:apply(mod, \[36, 7\], 1)

### md:parts(36, ?P56, ?Q56)

- md:parts(36, 36, 0)

### md:shortest(1, 0, ?R56)

- md:shortest(1, 0, 1)

### md:number(30)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30])), 7)`)

- md:is(2, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30])), 7)`, ?S56)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30])), 7)`, 2)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30]))`, 7\], ?T56)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30]))`, 7\], \[16, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30]))`, ?U56)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28), struct('md:native', mod(30, 4), [30]))`, 16)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28)`, md:native(`mod(30, 4)`, \[30\])\], ?V56)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28)`, md:native(`mod(30, 4)`, \[30\])\], \[18, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28)`, ?W56)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4)))), 28)`, 18)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4))))`, 28\], ?X56)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4))))`, 28\], \[46, 28\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4))))`, ?Y56)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(30, 4))))`, 46)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(30, 4)))`\], ?Z56)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(30, 4)))`\], \[32, 14\])

### md:eval(`mul(2, floor(div(30, 4)))`, ?A57)

- md:eval(`mul(2, floor(div(30, 4)))`, 14)

### md:eval\_args(\[2, `floor(div(30, 4))`\], ?B57)

- md:eval\_args(\[2, `floor(div(30, 4))`\], \[2, 7\])

### md:eval(`floor(div(30, 4))`, ?C57)

- md:eval(`floor(div(30, 4))`, 7)

### md:eval\_args(\[`div(30, 4)`\], ?D57)

- md:eval\_args(\[`div(30, 4)`\], \[7.5\])

### md:eval(`div(30, 4)`, ?E57)

- md:eval(`div(30, 4)`, 7.5)

### md:eval\_args(\[30, 4\], ?F57)

- md:eval\_args(\[30, 4\], \[30, 4\])

### md:apply(div, \[30, 4\], ?G57)

- md:apply(div, \[30, 4\], 7.5)

### md:calculate(div, \[30, 4\], ?H57)

- md:calculate(div, \[30, 4\], 7.5)

### md:srl\_calculate(div, `decimal(30, 0)`, `decimal(4, 0)`, `decimal(I57, J57)`)

- md:srl\_calculate(div, `decimal(30, 0)`, `decimal(4, 0)`, 7.5)

### md:srl\_decimal\_places(2, 15, ?K57)

- md:srl\_decimal\_places(2, 15, 1)

### md:srl\_decimal\_precision(1, 15, 2, 1, 0, ?L57)

- md:srl\_decimal\_precision(1, 15, 2, 1, 0, 1)

### md:srl\_decimal\_round(75, 0, 2, ?M57)

- md:srl\_decimal\_round(75, 0, 2, 75)

### md:srl\_decimal\_round\_(-2, 75, ?N57)

- md:srl\_decimal\_round\_(-2, 75, 75)

### md:srl\_decimal\_quotient\_sign(30, 4, 75, ?O57)

- md:srl\_decimal\_quotient\_sign(30, 4, 75, 75)

### md:srl\_float\_operand(`decimal(30, 0)`)

No.

### md:shortest(75, 1, ?P57)

- md:shortest(75, 1, 7.5)

### md:apply(floor, \[7.5\], ?Q57)

- md:apply(floor, \[7.5\], 7)

### md:calculate(floor, \[7.5\], ?R57)

- md:calculate(floor, \[7.5\], 7)

### md:srl\_unary(floor, 7.5, ?S57)

- md:srl\_unary(floor, 7.5, 7)

### md:srl\_float\_operand(7.5)

No.

### md:apply(sub, \[46, 28\], ?T57)

- md:apply(sub, \[46, 28\], 18)

### md:calculate(sub, \[46, 28\], ?U57)

- md:calculate(sub, \[46, 28\], 18)

### md:shortest(18, 0, ?V57)

- md:shortest(18, 0, 18)

### md:eval(md:native(`mod(30, 4)`, \[30\]), ?W57)

- md:eval(md:native(`mod(30, 4)`, \[30\]), 2)

### md:all\_native(\[30\])

Yes.

### md:apply(sub, \[18, 2\], ?X57)

- md:apply(sub, \[18, 2\], 16)

### md:calculate(sub, \[18, 2\], ?Y57)

- md:calculate(sub, \[18, 2\], 16)

### md:apply(mod, \[16, 7\], ?Z57)

- md:apply(mod, \[16, 7\], 2)

### md:parts(16, ?A58, ?B58)

- md:parts(16, 16, 0)

### md:number(31)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31])), 7)`)

- md:is(5, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31])), 7)`, ?C58)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31])), 7)`, 5)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31]))`, 7\], ?D58)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31]))`, 7\], \[26, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31]))`, ?E58)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17), struct('md:native', mod(31, 4), [31]))`, 26)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17)`, md:native(`mod(31, 4)`, \[31\])\], ?F58)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17)`, md:native(`mod(31, 4)`, \[31\])\], \[29, 3\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17)`, ?G58)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4)))), 17)`, 29)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4))))`, 17\], ?H58)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4))))`, 17\], \[46, 17\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4))))`, ?I58)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(31, 4))))`, 46)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(31, 4)))`\], ?J58)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(31, 4)))`\], \[32, 14\])

### md:eval(`mul(2, floor(div(31, 4)))`, ?K58)

- md:eval(`mul(2, floor(div(31, 4)))`, 14)

### md:eval\_args(\[2, `floor(div(31, 4))`\], ?L58)

- md:eval\_args(\[2, `floor(div(31, 4))`\], \[2, 7\])

### md:eval(`floor(div(31, 4))`, ?M58)

- md:eval(`floor(div(31, 4))`, 7)

### md:eval\_args(\[`div(31, 4)`\], ?N58)

- md:eval\_args(\[`div(31, 4)`\], \[7.75\])

### md:eval(`div(31, 4)`, ?O58)

- md:eval(`div(31, 4)`, 7.75)

### md:eval\_args(\[31, 4\], ?P58)

- md:eval\_args(\[31, 4\], \[31, 4\])

### md:apply(div, \[31, 4\], ?Q58)

- md:apply(div, \[31, 4\], 7.75)

### md:calculate(div, \[31, 4\], ?R58)

- md:calculate(div, \[31, 4\], 7.75)

### md:srl\_calculate(div, `decimal(31, 0)`, `decimal(4, 0)`, `decimal(S58, T58)`)

- md:srl\_calculate(div, `decimal(31, 0)`, `decimal(4, 0)`, 7.75)

### md:srl\_decimal\_places(4, 31, ?U58)

- md:srl\_decimal\_places(4, 31, 2)

### md:srl\_decimal\_precision(1, 31, 4, 2, 0, ?V58)

- md:srl\_decimal\_precision(1, 31, 4, 2, 0, 2)

### md:srl\_decimal\_round(775, 0, 4, ?W58)

- md:srl\_decimal\_round(775, 0, 4, 775)

### md:srl\_decimal\_round\_(-4, 775, ?X58)

- md:srl\_decimal\_round\_(-4, 775, 775)

### md:srl\_decimal\_quotient\_sign(31, 4, 775, ?Y58)

- md:srl\_decimal\_quotient\_sign(31, 4, 775, 775)

### md:srl\_float\_operand(`decimal(31, 0)`)

No.

### md:shortest(775, 2, ?Z58)

- md:shortest(775, 2, 7.75)

### md:apply(floor, \[7.75\], ?A59)

- md:apply(floor, \[7.75\], 7)

### md:calculate(floor, \[7.75\], ?B59)

- md:calculate(floor, \[7.75\], 7)

### md:srl\_unary(floor, 7.75, ?C59)

- md:srl\_unary(floor, 7.75, 7)

### md:srl\_float\_operand(7.75)

No.

### md:apply(sub, \[46, 17\], ?D59)

- md:apply(sub, \[46, 17\], 29)

### md:calculate(sub, \[46, 17\], ?E59)

- md:calculate(sub, \[46, 17\], 29)

### md:shortest(29, 0, ?F59)

- md:shortest(29, 0, 29)

### md:eval(md:native(`mod(31, 4)`, \[31\]), ?G59)

- md:eval(md:native(`mod(31, 4)`, \[31\]), 3)

### md:all\_native(\[31\])

Yes.

### md:apply(sub, \[29, 3\], ?H59)

- md:apply(sub, \[29, 3\], 26)

### md:calculate(sub, \[29, 3\], ?I59)

- md:calculate(sub, \[29, 3\], 26)

### md:number(32)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32])), 7)`)

- md:is(0, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32])), 7)`, ?J59)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32])), 7)`, 0)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32]))`, 7\], ?K59)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32]))`, 7\], \[42, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32]))`, ?L59)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6), struct('md:native', mod(32, 4), [32]))`, 42)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6)`, md:native(`mod(32, 4)`, \[32\])\], ?M59)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6)`, md:native(`mod(32, 4)`, \[32\])\], \[42, 0\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6)`, ?N59)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4)))), 6)`, 42)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4))))`, 6\], ?O59)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4))))`, 6\], \[48, 6\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4))))`, ?P59)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(32, 4))))`, 48)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(32, 4)))`\], ?Q59)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(32, 4)))`\], \[32, 16\])

### md:eval(`mul(2, floor(div(32, 4)))`, ?R59)

- md:eval(`mul(2, floor(div(32, 4)))`, 16)

### md:eval\_args(\[2, `floor(div(32, 4))`\], ?S59)

- md:eval\_args(\[2, `floor(div(32, 4))`\], \[2, 8\])

### md:eval(`floor(div(32, 4))`, ?T59)

- md:eval(`floor(div(32, 4))`, 8)

### md:eval\_args(\[`div(32, 4)`\], ?U59)

- md:eval\_args(\[`div(32, 4)`\], \[8\])

### md:eval(`div(32, 4)`, ?V59)

- md:eval(`div(32, 4)`, 8)

### md:eval\_args(\[32, 4\], ?W59)

- md:eval\_args(\[32, 4\], \[32, 4\])

### md:apply(div, \[32, 4\], ?X59)

- md:apply(div, \[32, 4\], 8)

### md:calculate(div, \[32, 4\], ?Y59)

- md:calculate(div, \[32, 4\], 8)

### md:srl\_calculate(div, `decimal(32, 0)`, `decimal(4, 0)`, `decimal(Z59, A60)`)

- md:srl\_calculate(div, `decimal(32, 0)`, `decimal(4, 0)`, `decimal(8, 0)`)

### md:srl\_decimal\_places(1, 8, ?B60)

- md:srl\_decimal\_places(1, 8, 0)

### md:srl\_decimal\_precision(1, 8, 1, 0, 0, ?C60)

- md:srl\_decimal\_precision(1, 8, 1, 0, 0, 0)

### md:srl\_decimal\_round(8, 0, 1, ?D60)

- md:srl\_decimal\_round(8, 0, 1, 8)

### md:srl\_decimal\_round\_(-1, 8, ?E60)

- md:srl\_decimal\_round\_(-1, 8, 8)

### md:srl\_decimal\_quotient\_sign(32, 4, 8, ?F60)

- md:srl\_decimal\_quotient\_sign(32, 4, 8, 8)

### md:srl\_float\_operand(`decimal(32, 0)`)

No.

### md:shortest(8, 0, ?G60)

- md:shortest(8, 0, 8)

### md:apply(floor, \[8\], ?H60)

- md:apply(floor, \[8\], 8)

### md:calculate(floor, \[8\], ?I60)

- md:calculate(floor, \[8\], 8)

### md:srl\_unary(floor, 8, ?J60)

- md:srl\_unary(floor, 8, 8)

### md:srl\_float\_operand(8)

Yes.

### md:apply(mul, \[2, 8\], ?K60)

- md:apply(mul, \[2, 8\], 16)

### md:calculate(mul, \[2, 8\], ?L60)

- md:calculate(mul, \[2, 8\], 16)

### md:apply(add, \[32, 16\], ?M60)

- md:apply(add, \[32, 16\], 48)

### md:calculate(add, \[32, 16\], ?N60)

- md:calculate(add, \[32, 16\], 48)

### md:shortest(48, 0, ?O60)

- md:shortest(48, 0, 48)

### md:apply(sub, \[48, 6\], ?P60)

- md:apply(sub, \[48, 6\], 42)

### md:calculate(sub, \[48, 6\], ?Q60)

- md:calculate(sub, \[48, 6\], 42)

### md:eval(md:native(`mod(32, 4)`, \[32\]), ?R60)

- md:eval(md:native(`mod(32, 4)`, \[32\]), 0)

### md:all\_native(\[32\])

Yes.

### md:apply(sub, \[42, 0\], ?S60)

- md:apply(sub, \[42, 0\], 42)

### md:calculate(sub, \[42, 0\], ?T60)

- md:calculate(sub, \[42, 0\], 42)

### md:apply(mod, \[42, 7\], ?U60)

- md:apply(mod, \[42, 7\], 0)

### md:parts(42, ?V60, ?W60)

- md:parts(42, 42, 0)

### md:number(33)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33])), 7)`)

- md:is(2, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33])), 7)`, ?X60)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33])), 7)`, 2)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33]))`, 7\], ?Y60)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33]))`, 7\], \[23, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33]))`, ?Z60)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24), struct('md:native', mod(33, 4), [33]))`, 23)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24)`, md:native(`mod(33, 4)`, \[33\])\], ?A61)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24)`, md:native(`mod(33, 4)`, \[33\])\], \[24, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24)`, ?B61)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4)))), 24)`, 24)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4))))`, 24\], ?C61)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4))))`, 24\], \[48, 24\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4))))`, ?D61)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(33, 4))))`, 48)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(33, 4)))`\], ?E61)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(33, 4)))`\], \[32, 16\])

### md:eval(`mul(2, floor(div(33, 4)))`, ?F61)

- md:eval(`mul(2, floor(div(33, 4)))`, 16)

### md:eval\_args(\[2, `floor(div(33, 4))`\], ?G61)

- md:eval\_args(\[2, `floor(div(33, 4))`\], \[2, 8\])

### md:eval(`floor(div(33, 4))`, ?H61)

- md:eval(`floor(div(33, 4))`, 8)

### md:eval\_args(\[`div(33, 4)`\], ?I61)

- md:eval\_args(\[`div(33, 4)`\], \[8.25\])

### md:eval(`div(33, 4)`, ?J61)

- md:eval(`div(33, 4)`, 8.25)

### md:eval\_args(\[33, 4\], ?K61)

- md:eval\_args(\[33, 4\], \[33, 4\])

### md:apply(div, \[33, 4\], ?L61)

- md:apply(div, \[33, 4\], 8.25)

### md:calculate(div, \[33, 4\], ?M61)

- md:calculate(div, \[33, 4\], 8.25)

### md:srl\_calculate(div, `decimal(33, 0)`, `decimal(4, 0)`, `decimal(N61, O61)`)

- md:srl\_calculate(div, `decimal(33, 0)`, `decimal(4, 0)`, 8.25)

### md:srl\_decimal\_places(4, 33, ?P61)

- md:srl\_decimal\_places(4, 33, 2)

### md:srl\_decimal\_precision(1, 33, 4, 2, 0, ?Q61)

- md:srl\_decimal\_precision(1, 33, 4, 2, 0, 2)

### md:srl\_decimal\_round(825, 0, 4, ?R61)

- md:srl\_decimal\_round(825, 0, 4, 825)

### md:srl\_decimal\_round\_(-4, 825, ?S61)

- md:srl\_decimal\_round\_(-4, 825, 825)

### md:srl\_decimal\_quotient\_sign(33, 4, 825, ?T61)

- md:srl\_decimal\_quotient\_sign(33, 4, 825, 825)

### md:srl\_float\_operand(`decimal(33, 0)`)

No.

### md:shortest(825, 2, ?U61)

- md:shortest(825, 2, 8.25)

### md:apply(floor, \[8.25\], ?V61)

- md:apply(floor, \[8.25\], 8)

### md:calculate(floor, \[8.25\], ?W61)

- md:calculate(floor, \[8.25\], 8)

### md:srl\_unary(floor, 8.25, ?X61)

- md:srl\_unary(floor, 8.25, 8)

### md:srl\_float\_operand(8.25)

No.

### md:apply(sub, \[48, 24\], ?Y61)

- md:apply(sub, \[48, 24\], 24)

### md:calculate(sub, \[48, 24\], ?Z61)

- md:calculate(sub, \[48, 24\], 24)

### md:eval(md:native(`mod(33, 4)`, \[33\]), ?A62)

- md:eval(md:native(`mod(33, 4)`, \[33\]), 1)

### md:all\_native(\[33\])

Yes.

### md:apply(sub, \[24, 1\], ?B62)

- md:apply(sub, \[24, 1\], 23)

### md:calculate(sub, \[24, 1\], ?C62)

- md:calculate(sub, \[24, 1\], 23)

### md:shortest(23, 0, ?D62)

- md:shortest(23, 0, 23)

### md:apply(mod, \[23, 7\], ?E62)

- md:apply(mod, \[23, 7\], 2)

### md:parts(23, ?F62, ?G62)

- md:parts(23, 23, 0)

### md:number(34)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34])), 7)`)

- md:is(5, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34])), 7)`, ?H62)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34])), 7)`, 5)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34]))`, 7\], ?I62)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34]))`, 7\], \[33, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34]))`, ?J62)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13), struct('md:native', mod(34, 4), [34]))`, 33)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13)`, md:native(`mod(34, 4)`, \[34\])\], ?K62)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13)`, md:native(`mod(34, 4)`, \[34\])\], \[35, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13)`, ?L62)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4)))), 13)`, 35)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4))))`, 13\], ?M62)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4))))`, 13\], \[48, 13\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4))))`, ?N62)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(34, 4))))`, 48)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(34, 4)))`\], ?O62)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(34, 4)))`\], \[32, 16\])

### md:eval(`mul(2, floor(div(34, 4)))`, ?P62)

- md:eval(`mul(2, floor(div(34, 4)))`, 16)

### md:eval\_args(\[2, `floor(div(34, 4))`\], ?Q62)

- md:eval\_args(\[2, `floor(div(34, 4))`\], \[2, 8\])

### md:eval(`floor(div(34, 4))`, ?R62)

- md:eval(`floor(div(34, 4))`, 8)

### md:eval\_args(\[`div(34, 4)`\], ?S62)

- md:eval\_args(\[`div(34, 4)`\], \[8.5\])

### md:eval(`div(34, 4)`, ?T62)

- md:eval(`div(34, 4)`, 8.5)

### md:eval\_args(\[34, 4\], ?U62)

- md:eval\_args(\[34, 4\], \[34, 4\])

### md:apply(div, \[34, 4\], ?V62)

- md:apply(div, \[34, 4\], 8.5)

### md:calculate(div, \[34, 4\], ?W62)

- md:calculate(div, \[34, 4\], 8.5)

### md:srl\_calculate(div, `decimal(34, 0)`, `decimal(4, 0)`, `decimal(X62, Y62)`)

- md:srl\_calculate(div, `decimal(34, 0)`, `decimal(4, 0)`, 8.5)

### md:srl\_decimal\_places(2, 17, ?Z62)

- md:srl\_decimal\_places(2, 17, 1)

### md:srl\_decimal\_precision(1, 17, 2, 1, 0, ?A63)

- md:srl\_decimal\_precision(1, 17, 2, 1, 0, 1)

### md:srl\_decimal\_round(85, 0, 2, ?B63)

- md:srl\_decimal\_round(85, 0, 2, 85)

### md:srl\_decimal\_round\_(-2, 85, ?C63)

- md:srl\_decimal\_round\_(-2, 85, 85)

### md:srl\_decimal\_quotient\_sign(34, 4, 85, ?D63)

- md:srl\_decimal\_quotient\_sign(34, 4, 85, 85)

### md:srl\_float\_operand(`decimal(34, 0)`)

No.

### md:shortest(85, 1, ?E63)

- md:shortest(85, 1, 8.5)

### md:apply(floor, \[8.5\], ?F63)

- md:apply(floor, \[8.5\], 8)

### md:calculate(floor, \[8.5\], ?G63)

- md:calculate(floor, \[8.5\], 8)

### md:srl\_unary(floor, 8.5, ?H63)

- md:srl\_unary(floor, 8.5, 8)

### md:srl\_float\_operand(8.5)

No.

### md:apply(sub, \[48, 13\], ?I63)

- md:apply(sub, \[48, 13\], 35)

### md:calculate(sub, \[48, 13\], ?J63)

- md:calculate(sub, \[48, 13\], 35)

### md:eval(md:native(`mod(34, 4)`, \[34\]), ?K63)

- md:eval(md:native(`mod(34, 4)`, \[34\]), 2)

### md:all\_native(\[34\])

Yes.

### md:apply(sub, \[35, 2\], ?L63)

- md:apply(sub, \[35, 2\], 33)

### md:calculate(sub, \[35, 2\], ?M63)

- md:calculate(sub, \[35, 2\], 33)

### md:shortest(33, 0, ?N63)

- md:shortest(33, 0, 33)

### md:apply(mod, \[33, 7\], ?O63)

- md:apply(mod, \[33, 7\], 5)

### md:parts(33, ?P63, ?Q63)

- md:parts(33, 33, 0)

### md:number(35)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35])), 7)`)

- md:is(1, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35])), 7)`, ?R63)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35])), 7)`, 1)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35]))`, 7\], ?S63)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35]))`, 7\], \[43, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35]))`, ?T63)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2), struct('md:native', mod(35, 4), [35]))`, 43)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2)`, md:native(`mod(35, 4)`, \[35\])\], ?U63)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2)`, md:native(`mod(35, 4)`, \[35\])\], \[46, 3\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2)`, ?V63)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4)))), 2)`, 46)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4))))`, 2\], ?W63)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4))))`, 2\], \[48, 2\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4))))`, ?X63)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(35, 4))))`, 48)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(35, 4)))`\], ?Y63)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(35, 4)))`\], \[32, 16\])

### md:eval(`mul(2, floor(div(35, 4)))`, ?Z63)

- md:eval(`mul(2, floor(div(35, 4)))`, 16)

### md:eval\_args(\[2, `floor(div(35, 4))`\], ?A64)

- md:eval\_args(\[2, `floor(div(35, 4))`\], \[2, 8\])

### md:eval(`floor(div(35, 4))`, ?B64)

- md:eval(`floor(div(35, 4))`, 8)

### md:eval\_args(\[`div(35, 4)`\], ?C64)

- md:eval\_args(\[`div(35, 4)`\], \[8.75\])

### md:eval(`div(35, 4)`, ?D64)

- md:eval(`div(35, 4)`, 8.75)

### md:eval\_args(\[35, 4\], ?E64)

- md:eval\_args(\[35, 4\], \[35, 4\])

### md:apply(div, \[35, 4\], ?F64)

- md:apply(div, \[35, 4\], 8.75)

### md:calculate(div, \[35, 4\], ?G64)

- md:calculate(div, \[35, 4\], 8.75)

### md:srl\_calculate(div, `decimal(35, 0)`, `decimal(4, 0)`, `decimal(H64, I64)`)

- md:srl\_calculate(div, `decimal(35, 0)`, `decimal(4, 0)`, 8.75)

### md:srl\_decimal\_places(4, 35, ?J64)

- md:srl\_decimal\_places(4, 35, 2)

### md:srl\_decimal\_precision(1, 35, 4, 2, 0, ?K64)

- md:srl\_decimal\_precision(1, 35, 4, 2, 0, 2)

### md:srl\_decimal\_round(875, 0, 4, ?L64)

- md:srl\_decimal\_round(875, 0, 4, 875)

### md:srl\_decimal\_round\_(-4, 875, ?M64)

- md:srl\_decimal\_round\_(-4, 875, 875)

### md:srl\_decimal\_quotient\_sign(35, 4, 875, ?N64)

- md:srl\_decimal\_quotient\_sign(35, 4, 875, 875)

### md:srl\_float\_operand(`decimal(35, 0)`)

No.

### md:shortest(875, 2, ?O64)

- md:shortest(875, 2, 8.75)

### md:apply(floor, \[8.75\], ?P64)

- md:apply(floor, \[8.75\], 8)

### md:calculate(floor, \[8.75\], ?Q64)

- md:calculate(floor, \[8.75\], 8)

### md:srl\_unary(floor, 8.75, ?R64)

- md:srl\_unary(floor, 8.75, 8)

### md:srl\_float\_operand(8.75)

No.

### md:apply(sub, \[48, 2\], ?S64)

- md:apply(sub, \[48, 2\], 46)

### md:calculate(sub, \[48, 2\], ?T64)

- md:calculate(sub, \[48, 2\], 46)

### md:eval(md:native(`mod(35, 4)`, \[35\]), ?U64)

- md:eval(md:native(`mod(35, 4)`, \[35\]), 3)

### md:all\_native(\[35\])

Yes.

### md:apply(sub, \[46, 3\], ?V64)

- md:apply(sub, \[46, 3\], 43)

### md:calculate(sub, \[46, 3\], ?W64)

- md:calculate(sub, \[46, 3\], 43)

### md:apply(mod, \[43, 7\], ?X64)

- md:apply(mod, \[43, 7\], 1)

### md:parts(43, ?Y64, ?Z64)

- md:parts(43, 43, 0)

### md:number(36)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36])), 7)`)

- md:is(1, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36])), 7)`, ?A65)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36])), 7)`, 1)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36]))`, 7\], ?B65)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36]))`, 7\], \[29, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36]))`, ?C65)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21), struct('md:native', mod(36, 4), [36]))`, 29)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21)`, md:native(`mod(36, 4)`, \[36\])\], ?D65)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21)`, md:native(`mod(36, 4)`, \[36\])\], \[29, 0\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21)`, ?E65)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4)))), 21)`, 29)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4))))`, 21\], ?F65)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4))))`, 21\], \[50, 21\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4))))`, ?G65)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(36, 4))))`, 50)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(36, 4)))`\], ?H65)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(36, 4)))`\], \[32, 18\])

### md:eval(`mul(2, floor(div(36, 4)))`, ?I65)

- md:eval(`mul(2, floor(div(36, 4)))`, 18)

### md:eval\_args(\[2, `floor(div(36, 4))`\], ?J65)

- md:eval\_args(\[2, `floor(div(36, 4))`\], \[2, 9\])

### md:eval(`floor(div(36, 4))`, ?K65)

- md:eval(`floor(div(36, 4))`, 9)

### md:eval\_args(\[`div(36, 4)`\], ?L65)

- md:eval\_args(\[`div(36, 4)`\], \[9\])

### md:eval(`div(36, 4)`, ?M65)

- md:eval(`div(36, 4)`, 9)

### md:eval\_args(\[36, 4\], ?N65)

- md:eval\_args(\[36, 4\], \[36, 4\])

### md:apply(div, \[36, 4\], ?O65)

- md:apply(div, \[36, 4\], 9)

### md:calculate(div, \[36, 4\], ?P65)

- md:calculate(div, \[36, 4\], 9)

### md:srl\_calculate(div, `decimal(36, 0)`, `decimal(4, 0)`, `decimal(Q65, R65)`)

- md:srl\_calculate(div, `decimal(36, 0)`, `decimal(4, 0)`, `decimal(9, 0)`)

### md:srl\_decimal\_places(1, 9, ?S65)

- md:srl\_decimal\_places(1, 9, 0)

### md:srl\_decimal\_precision(1, 9, 1, 0, 0, ?T65)

- md:srl\_decimal\_precision(1, 9, 1, 0, 0, 0)

### md:srl\_decimal\_round(9, 0, 1, ?U65)

- md:srl\_decimal\_round(9, 0, 1, 9)

### md:srl\_decimal\_round\_(-1, 9, ?V65)

- md:srl\_decimal\_round\_(-1, 9, 9)

### md:srl\_decimal\_quotient\_sign(36, 4, 9, ?W65)

- md:srl\_decimal\_quotient\_sign(36, 4, 9, 9)

### md:srl\_float\_operand(`decimal(36, 0)`)

No.

### md:shortest(9, 0, ?X65)

- md:shortest(9, 0, 9)

### md:apply(floor, \[9\], ?Y65)

- md:apply(floor, \[9\], 9)

### md:calculate(floor, \[9\], ?Z65)

- md:calculate(floor, \[9\], 9)

### md:srl\_unary(floor, 9, ?A66)

- md:srl\_unary(floor, 9, 9)

### md:srl\_float\_operand(9)

Yes.

### md:apply(mul, \[2, 9\], ?B66)

- md:apply(mul, \[2, 9\], 18)

### md:calculate(mul, \[2, 9\], ?C66)

- md:calculate(mul, \[2, 9\], 18)

### md:apply(add, \[32, 18\], ?D66)

- md:apply(add, \[32, 18\], 50)

### md:calculate(add, \[32, 18\], ?E66)

- md:calculate(add, \[32, 18\], 50)

### md:shortest(50, 0, ?F66)

- md:shortest(50, 0, 50)

### md:apply(sub, \[50, 21\], ?G66)

- md:apply(sub, \[50, 21\], 29)

### md:calculate(sub, \[50, 21\], ?H66)

- md:calculate(sub, \[50, 21\], 29)

### md:eval(md:native(`mod(36, 4)`, \[36\]), ?I66)

- md:eval(md:native(`mod(36, 4)`, \[36\]), 0)

### md:all\_native(\[36\])

Yes.

### md:apply(sub, \[29, 0\], ?J66)

- md:apply(sub, \[29, 0\], 29)

### md:calculate(sub, \[29, 0\], ?K66)

- md:calculate(sub, \[29, 0\], 29)

### md:apply(mod, \[29, 7\], ?L66)

- md:apply(mod, \[29, 7\], 1)

### md:parts(29, ?M66, ?N66)

- md:parts(29, 29, 0)

### md:number(37)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37])), 7)`)

- md:is(4, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37])), 7)`, ?O66)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37])), 7)`, 4)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37]))`, 7\], ?P66)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37]))`, 7\], \[39, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37]))`, ?Q66)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10), struct('md:native', mod(37, 4), [37]))`, 39)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10)`, md:native(`mod(37, 4)`, \[37\])\], ?R66)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10)`, md:native(`mod(37, 4)`, \[37\])\], \[40, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10)`, ?S66)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4)))), 10)`, 40)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4))))`, 10\], ?T66)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4))))`, 10\], \[50, 10\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4))))`, ?U66)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(37, 4))))`, 50)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(37, 4)))`\], ?V66)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(37, 4)))`\], \[32, 18\])

### md:eval(`mul(2, floor(div(37, 4)))`, ?W66)

- md:eval(`mul(2, floor(div(37, 4)))`, 18)

### md:eval\_args(\[2, `floor(div(37, 4))`\], ?X66)

- md:eval\_args(\[2, `floor(div(37, 4))`\], \[2, 9\])

### md:eval(`floor(div(37, 4))`, ?Y66)

- md:eval(`floor(div(37, 4))`, 9)

### md:eval\_args(\[`div(37, 4)`\], ?Z66)

- md:eval\_args(\[`div(37, 4)`\], \[9.25\])

### md:eval(`div(37, 4)`, ?A67)

- md:eval(`div(37, 4)`, 9.25)

### md:eval\_args(\[37, 4\], ?B67)

- md:eval\_args(\[37, 4\], \[37, 4\])

### md:apply(div, \[37, 4\], ?C67)

- md:apply(div, \[37, 4\], 9.25)

### md:calculate(div, \[37, 4\], ?D67)

- md:calculate(div, \[37, 4\], 9.25)

### md:srl\_calculate(div, `decimal(37, 0)`, `decimal(4, 0)`, `decimal(E67, F67)`)

- md:srl\_calculate(div, `decimal(37, 0)`, `decimal(4, 0)`, 9.25)

### md:srl\_decimal\_places(4, 37, ?G67)

- md:srl\_decimal\_places(4, 37, 2)

### md:srl\_decimal\_precision(1, 37, 4, 2, 0, ?H67)

- md:srl\_decimal\_precision(1, 37, 4, 2, 0, 2)

### md:srl\_decimal\_round(925, 0, 4, ?I67)

- md:srl\_decimal\_round(925, 0, 4, 925)

### md:srl\_decimal\_round\_(-4, 925, ?J67)

- md:srl\_decimal\_round\_(-4, 925, 925)

### md:srl\_decimal\_quotient\_sign(37, 4, 925, ?K67)

- md:srl\_decimal\_quotient\_sign(37, 4, 925, 925)

### md:srl\_float\_operand(`decimal(37, 0)`)

No.

### md:shortest(925, 2, ?L67)

- md:shortest(925, 2, 9.25)

### md:apply(floor, \[9.25\], ?M67)

- md:apply(floor, \[9.25\], 9)

### md:calculate(floor, \[9.25\], ?N67)

- md:calculate(floor, \[9.25\], 9)

### md:srl\_unary(floor, 9.25, ?O67)

- md:srl\_unary(floor, 9.25, 9)

### md:srl\_float\_operand(9.25)

No.

### md:apply(sub, \[50, 10\], ?P67)

- md:apply(sub, \[50, 10\], 40)

### md:calculate(sub, \[50, 10\], ?Q67)

- md:calculate(sub, \[50, 10\], 40)

### md:eval(md:native(`mod(37, 4)`, \[37\]), ?R67)

- md:eval(md:native(`mod(37, 4)`, \[37\]), 1)

### md:all\_native(\[37\])

Yes.

### md:apply(sub, \[40, 1\], ?S67)

- md:apply(sub, \[40, 1\], 39)

### md:calculate(sub, \[40, 1\], ?T67)

- md:calculate(sub, \[40, 1\], 39)

### md:shortest(39, 0, ?U67)

- md:shortest(39, 0, 39)

### md:apply(mod, \[39, 7\], ?V67)

- md:apply(mod, \[39, 7\], 4)

### md:parts(39, ?W67, ?X67)

- md:parts(39, 39, 0)

### md:number(38)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38])), 7)`)

- md:is(5, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38])), 7)`, ?Y67)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38])), 7)`, 5)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38]))`, 7\], ?Z67)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38]))`, 7\], \[19, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38]))`, ?A68)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29), struct('md:native', mod(38, 4), [38]))`, 19)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29)`, md:native(`mod(38, 4)`, \[38\])\], ?B68)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29)`, md:native(`mod(38, 4)`, \[38\])\], \[21, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29)`, ?C68)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4)))), 29)`, 21)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4))))`, 29\], ?D68)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4))))`, 29\], \[50, 29\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4))))`, ?E68)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(38, 4))))`, 50)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(38, 4)))`\], ?F68)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(38, 4)))`\], \[32, 18\])

### md:eval(`mul(2, floor(div(38, 4)))`, ?G68)

- md:eval(`mul(2, floor(div(38, 4)))`, 18)

### md:eval\_args(\[2, `floor(div(38, 4))`\], ?H68)

- md:eval\_args(\[2, `floor(div(38, 4))`\], \[2, 9\])

### md:eval(`floor(div(38, 4))`, ?I68)

- md:eval(`floor(div(38, 4))`, 9)

### md:eval\_args(\[`div(38, 4)`\], ?J68)

- md:eval\_args(\[`div(38, 4)`\], \[9.5\])

### md:eval(`div(38, 4)`, ?K68)

- md:eval(`div(38, 4)`, 9.5)

### md:eval\_args(\[38, 4\], ?L68)

- md:eval\_args(\[38, 4\], \[38, 4\])

### md:apply(div, \[38, 4\], ?M68)

- md:apply(div, \[38, 4\], 9.5)

### md:calculate(div, \[38, 4\], ?N68)

- md:calculate(div, \[38, 4\], 9.5)

### md:srl\_calculate(div, `decimal(38, 0)`, `decimal(4, 0)`, `decimal(O68, P68)`)

- md:srl\_calculate(div, `decimal(38, 0)`, `decimal(4, 0)`, 9.5)

### md:srl\_decimal\_places(2, 19, ?Q68)

- md:srl\_decimal\_places(2, 19, 1)

### md:srl\_decimal\_precision(1, 19, 2, 1, 0, ?R68)

- md:srl\_decimal\_precision(1, 19, 2, 1, 0, 1)

### md:srl\_decimal\_round(95, 0, 2, ?S68)

- md:srl\_decimal\_round(95, 0, 2, 95)

### md:srl\_decimal\_round\_(-2, 95, ?T68)

- md:srl\_decimal\_round\_(-2, 95, 95)

### md:srl\_decimal\_quotient\_sign(38, 4, 95, ?U68)

- md:srl\_decimal\_quotient\_sign(38, 4, 95, 95)

### md:srl\_float\_operand(`decimal(38, 0)`)

No.

### md:shortest(95, 1, ?V68)

- md:shortest(95, 1, 9.5)

### md:apply(floor, \[9.5\], ?W68)

- md:apply(floor, \[9.5\], 9)

### md:calculate(floor, \[9.5\], ?X68)

- md:calculate(floor, \[9.5\], 9)

### md:srl\_unary(floor, 9.5, ?Y68)

- md:srl\_unary(floor, 9.5, 9)

### md:srl\_float\_operand(9.5)

No.

### md:apply(sub, \[50, 29\], ?Z68)

- md:apply(sub, \[50, 29\], 21)

### md:calculate(sub, \[50, 29\], ?A69)

- md:calculate(sub, \[50, 29\], 21)

### md:eval(md:native(`mod(38, 4)`, \[38\]), ?B69)

- md:eval(md:native(`mod(38, 4)`, \[38\]), 2)

### md:all\_native(\[38\])

Yes.

### md:apply(sub, \[21, 2\], ?C69)

- md:apply(sub, \[21, 2\], 19)

### md:calculate(sub, \[21, 2\], ?D69)

- md:calculate(sub, \[21, 2\], 19)

### md:shortest(19, 0, ?E69)

- md:shortest(19, 0, 19)

### md:apply(mod, \[19, 7\], ?F69)

- md:apply(mod, \[19, 7\], 5)

### md:parts(19, ?G69, ?H69)

- md:parts(19, 19, 0)

### md:number(39)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39])), 7)`)

- md:is(1, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39])), 7)`, ?I69)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39])), 7)`, 1)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39]))`, 7\], ?J69)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39]))`, 7\], \[29, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39]))`, ?K69)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18), struct('md:native', mod(39, 4), [39]))`, 29)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18)`, md:native(`mod(39, 4)`, \[39\])\], ?L69)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18)`, md:native(`mod(39, 4)`, \[39\])\], \[32, 3\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18)`, ?M69)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4)))), 18)`, 32)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4))))`, 18\], ?N69)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4))))`, 18\], \[50, 18\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4))))`, ?O69)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(39, 4))))`, 50)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(39, 4)))`\], ?P69)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(39, 4)))`\], \[32, 18\])

### md:eval(`mul(2, floor(div(39, 4)))`, ?Q69)

- md:eval(`mul(2, floor(div(39, 4)))`, 18)

### md:eval\_args(\[2, `floor(div(39, 4))`\], ?R69)

- md:eval\_args(\[2, `floor(div(39, 4))`\], \[2, 9\])

### md:eval(`floor(div(39, 4))`, ?S69)

- md:eval(`floor(div(39, 4))`, 9)

### md:eval\_args(\[`div(39, 4)`\], ?T69)

- md:eval\_args(\[`div(39, 4)`\], \[9.75\])

### md:eval(`div(39, 4)`, ?U69)

- md:eval(`div(39, 4)`, 9.75)

### md:eval\_args(\[39, 4\], ?V69)

- md:eval\_args(\[39, 4\], \[39, 4\])

### md:apply(div, \[39, 4\], ?W69)

- md:apply(div, \[39, 4\], 9.75)

### md:calculate(div, \[39, 4\], ?X69)

- md:calculate(div, \[39, 4\], 9.75)

### md:srl\_calculate(div, `decimal(39, 0)`, `decimal(4, 0)`, `decimal(Y69, Z69)`)

- md:srl\_calculate(div, `decimal(39, 0)`, `decimal(4, 0)`, 9.75)

### md:srl\_decimal\_places(4, 39, ?A70)

- md:srl\_decimal\_places(4, 39, 2)

### md:srl\_decimal\_precision(1, 39, 4, 2, 0, ?B70)

- md:srl\_decimal\_precision(1, 39, 4, 2, 0, 2)

### md:srl\_decimal\_round(975, 0, 4, ?C70)

- md:srl\_decimal\_round(975, 0, 4, 975)

### md:srl\_decimal\_round\_(-4, 975, ?D70)

- md:srl\_decimal\_round\_(-4, 975, 975)

### md:srl\_decimal\_quotient\_sign(39, 4, 975, ?E70)

- md:srl\_decimal\_quotient\_sign(39, 4, 975, 975)

### md:srl\_float\_operand(`decimal(39, 0)`)

No.

### md:shortest(975, 2, ?F70)

- md:shortest(975, 2, 9.75)

### md:apply(floor, \[9.75\], ?G70)

- md:apply(floor, \[9.75\], 9)

### md:calculate(floor, \[9.75\], ?H70)

- md:calculate(floor, \[9.75\], 9)

### md:srl\_unary(floor, 9.75, ?I70)

- md:srl\_unary(floor, 9.75, 9)

### md:srl\_float\_operand(9.75)

No.

### md:apply(sub, \[50, 18\], ?J70)

- md:apply(sub, \[50, 18\], 32)

### md:calculate(sub, \[50, 18\], ?K70)

- md:calculate(sub, \[50, 18\], 32)

### md:eval(md:native(`mod(39, 4)`, \[39\]), ?L70)

- md:eval(md:native(`mod(39, 4)`, \[39\]), 3)

### md:all\_native(\[39\])

Yes.

### md:apply(sub, \[32, 3\], ?M70)

- md:apply(sub, \[32, 3\], 29)

### md:calculate(sub, \[32, 3\], ?N70)

- md:calculate(sub, \[32, 3\], 29)

### md:number(40)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40])), 7)`)

- md:is(3, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40])), 7)`, ?O70)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40])), 7)`, 3)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40]))`, 7\], ?P70)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40]))`, 7\], \[45, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40]))`, ?Q70)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7), struct('md:native', mod(40, 4), [40]))`, 45)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7)`, md:native(`mod(40, 4)`, \[40\])\], ?R70)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7)`, md:native(`mod(40, 4)`, \[40\])\], \[45, 0\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7)`, ?S70)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4)))), 7)`, 45)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4))))`, 7\], ?T70)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4))))`, 7\], \[52, 7\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4))))`, ?U70)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(40, 4))))`, 52)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(40, 4)))`\], ?V70)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(40, 4)))`\], \[32, 20\])

### md:eval(`mul(2, floor(div(40, 4)))`, ?W70)

- md:eval(`mul(2, floor(div(40, 4)))`, 20)

### md:eval\_args(\[2, `floor(div(40, 4))`\], ?X70)

- md:eval\_args(\[2, `floor(div(40, 4))`\], \[2, 10\])

### md:eval(`floor(div(40, 4))`, ?Y70)

- md:eval(`floor(div(40, 4))`, 10)

### md:eval\_args(\[`div(40, 4)`\], ?Z70)

- md:eval\_args(\[`div(40, 4)`\], \[10\])

### md:eval(`div(40, 4)`, ?A71)

- md:eval(`div(40, 4)`, 10)

### md:eval\_args(\[40, 4\], ?B71)

- md:eval\_args(\[40, 4\], \[40, 4\])

### md:apply(div, \[40, 4\], ?C71)

- md:apply(div, \[40, 4\], 10)

### md:calculate(div, \[40, 4\], ?D71)

- md:calculate(div, \[40, 4\], 10)

### md:srl\_calculate(div, `decimal(40, 0)`, `decimal(4, 0)`, `decimal(E71, F71)`)

- md:srl\_calculate(div, `decimal(40, 0)`, `decimal(4, 0)`, `decimal(10, 0)`)

### md:srl\_decimal\_places(1, 10, ?G71)

- md:srl\_decimal\_places(1, 10, 0)

### md:srl\_decimal\_precision(1, 10, 1, 0, 0, ?H71)

- md:srl\_decimal\_precision(1, 10, 1, 0, 0, 0)

### md:srl\_decimal\_round(10, 0, 1, ?I71)

- md:srl\_decimal\_round(10, 0, 1, 10)

### md:srl\_decimal\_round\_(-1, 10, ?J71)

- md:srl\_decimal\_round\_(-1, 10, 10)

### md:srl\_decimal\_quotient\_sign(40, 4, 10, ?K71)

- md:srl\_decimal\_quotient\_sign(40, 4, 10, 10)

### md:srl\_float\_operand(`decimal(40, 0)`)

No.

### md:apply(floor, \[10\], ?L71)

- md:apply(floor, \[10\], 10)

### md:calculate(floor, \[10\], ?M71)

- md:calculate(floor, \[10\], 10)

### md:srl\_unary(floor, 10, ?N71)

- md:srl\_unary(floor, 10, 10)

### md:srl\_float\_operand(10)

Yes.

### md:apply(mul, \[2, 10\], ?O71)

- md:apply(mul, \[2, 10\], 20)

### md:calculate(mul, \[2, 10\], ?P71)

- md:calculate(mul, \[2, 10\], 20)

### md:apply(add, \[32, 20\], ?Q71)

- md:apply(add, \[32, 20\], 52)

### md:calculate(add, \[32, 20\], ?R71)

- md:calculate(add, \[32, 20\], 52)

### md:shortest(52, 0, ?S71)

- md:shortest(52, 0, 52)

### md:apply(sub, \[52, 7\], ?T71)

- md:apply(sub, \[52, 7\], 45)

### md:calculate(sub, \[52, 7\], ?U71)

- md:calculate(sub, \[52, 7\], 45)

### md:shortest(45, 0, ?V71)

- md:shortest(45, 0, 45)

### md:eval(md:native(`mod(40, 4)`, \[40\]), ?W71)

- md:eval(md:native(`mod(40, 4)`, \[40\]), 0)

### md:all\_native(\[40\])

Yes.

### md:apply(sub, \[45, 0\], ?X71)

- md:apply(sub, \[45, 0\], 45)

### md:calculate(sub, \[45, 0\], ?Y71)

- md:calculate(sub, \[45, 0\], 45)

### md:apply(mod, \[45, 7\], ?Z71)

- md:apply(mod, \[45, 7\], 3)

### md:parts(45, ?A72, ?B72)

- md:parts(45, 45, 0)

### md:number(41)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41])), 7)`)

- md:is(4, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41])), 7)`, ?C72)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41])), 7)`, 4)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41]))`, 7\], ?D72)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41]))`, 7\], \[25, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41]))`, ?E72)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26), struct('md:native', mod(41, 4), [41]))`, 25)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26)`, md:native(`mod(41, 4)`, \[41\])\], ?F72)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26)`, md:native(`mod(41, 4)`, \[41\])\], \[26, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26)`, ?G72)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4)))), 26)`, 26)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4))))`, 26\], ?H72)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4))))`, 26\], \[52, 26\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4))))`, ?I72)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(41, 4))))`, 52)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(41, 4)))`\], ?J72)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(41, 4)))`\], \[32, 20\])

### md:eval(`mul(2, floor(div(41, 4)))`, ?K72)

- md:eval(`mul(2, floor(div(41, 4)))`, 20)

### md:eval\_args(\[2, `floor(div(41, 4))`\], ?L72)

- md:eval\_args(\[2, `floor(div(41, 4))`\], \[2, 10\])

### md:eval(`floor(div(41, 4))`, ?M72)

- md:eval(`floor(div(41, 4))`, 10)

### md:eval\_args(\[`div(41, 4)`\], ?N72)

- md:eval\_args(\[`div(41, 4)`\], \[10.25\])

### md:eval(`div(41, 4)`, ?O72)

- md:eval(`div(41, 4)`, 10.25)

### md:eval\_args(\[41, 4\], ?P72)

- md:eval\_args(\[41, 4\], \[41, 4\])

### md:apply(div, \[41, 4\], ?Q72)

- md:apply(div, \[41, 4\], 10.25)

### md:calculate(div, \[41, 4\], ?R72)

- md:calculate(div, \[41, 4\], 10.25)

### md:srl\_calculate(div, `decimal(41, 0)`, `decimal(4, 0)`, `decimal(S72, T72)`)

- md:srl\_calculate(div, `decimal(41, 0)`, `decimal(4, 0)`, 10.25)

### md:srl\_decimal\_places(4, 41, ?U72)

- md:srl\_decimal\_places(4, 41, 2)

### md:srl\_decimal\_precision(1, 41, 4, 2, 0, ?V72)

- md:srl\_decimal\_precision(1, 41, 4, 2, 0, 2)

### md:srl\_decimal\_round(1025, 0, 4, ?W72)

- md:srl\_decimal\_round(1025, 0, 4, 1025)

### md:srl\_decimal\_round\_(-4, 1025, ?X72)

- md:srl\_decimal\_round\_(-4, 1025, 1025)

### md:srl\_decimal\_quotient\_sign(41, 4, 1025, ?Y72)

- md:srl\_decimal\_quotient\_sign(41, 4, 1025, 1025)

### md:srl\_float\_operand(`decimal(41, 0)`)

No.

### md:shortest(1025, 2, ?Z72)

- md:shortest(1025, 2, 10.25)

### md:apply(floor, \[10.25\], ?A73)

- md:apply(floor, \[10.25\], 10)

### md:calculate(floor, \[10.25\], ?B73)

- md:calculate(floor, \[10.25\], 10)

### md:srl\_unary(floor, 10.25, ?C73)

- md:srl\_unary(floor, 10.25, 10)

### md:srl\_float\_operand(10.25)

No.

### md:apply(sub, \[52, 26\], ?D73)

- md:apply(sub, \[52, 26\], 26)

### md:calculate(sub, \[52, 26\], ?E73)

- md:calculate(sub, \[52, 26\], 26)

### md:eval(md:native(`mod(41, 4)`, \[41\]), ?F73)

- md:eval(md:native(`mod(41, 4)`, \[41\]), 1)

### md:all\_native(\[41\])

Yes.

### md:apply(sub, \[26, 1\], ?G73)

- md:apply(sub, \[26, 1\], 25)

### md:calculate(sub, \[26, 1\], ?H73)

- md:calculate(sub, \[26, 1\], 25)

### md:shortest(25, 0, ?I73)

- md:shortest(25, 0, 25)

### md:apply(mod, \[25, 7\], ?J73)

- md:apply(mod, \[25, 7\], 4)

### md:parts(25, ?K73, ?L73)

- md:parts(25, 25, 0)

### md:number(42)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42])), 7)`)

- md:is(0, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42])), 7)`, ?M73)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42])), 7)`, 0)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42]))`, 7\], ?N73)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42]))`, 7\], \[35, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42]))`, ?O73)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15), struct('md:native', mod(42, 4), [42]))`, 35)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15)`, md:native(`mod(42, 4)`, \[42\])\], ?P73)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15)`, md:native(`mod(42, 4)`, \[42\])\], \[37, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15)`, ?Q73)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4)))), 15)`, 37)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4))))`, 15\], ?R73)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4))))`, 15\], \[52, 15\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4))))`, ?S73)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(42, 4))))`, 52)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(42, 4)))`\], ?T73)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(42, 4)))`\], \[32, 20\])

### md:eval(`mul(2, floor(div(42, 4)))`, ?U73)

- md:eval(`mul(2, floor(div(42, 4)))`, 20)

### md:eval\_args(\[2, `floor(div(42, 4))`\], ?V73)

- md:eval\_args(\[2, `floor(div(42, 4))`\], \[2, 10\])

### md:eval(`floor(div(42, 4))`, ?W73)

- md:eval(`floor(div(42, 4))`, 10)

### md:eval\_args(\[`div(42, 4)`\], ?X73)

- md:eval\_args(\[`div(42, 4)`\], \[10.5\])

### md:eval(`div(42, 4)`, ?Y73)

- md:eval(`div(42, 4)`, 10.5)

### md:eval\_args(\[42, 4\], ?Z73)

- md:eval\_args(\[42, 4\], \[42, 4\])

### md:apply(div, \[42, 4\], ?A74)

- md:apply(div, \[42, 4\], 10.5)

### md:calculate(div, \[42, 4\], ?B74)

- md:calculate(div, \[42, 4\], 10.5)

### md:srl\_calculate(div, `decimal(42, 0)`, `decimal(4, 0)`, `decimal(C74, D74)`)

- md:srl\_calculate(div, `decimal(42, 0)`, `decimal(4, 0)`, 10.5)

### md:srl\_decimal\_places(2, 21, ?E74)

- md:srl\_decimal\_places(2, 21, 1)

### md:srl\_decimal\_precision(1, 21, 2, 1, 0, ?F74)

- md:srl\_decimal\_precision(1, 21, 2, 1, 0, 1)

### md:srl\_decimal\_round(105, 0, 2, ?G74)

- md:srl\_decimal\_round(105, 0, 2, 105)

### md:srl\_decimal\_round\_(-2, 105, ?H74)

- md:srl\_decimal\_round\_(-2, 105, 105)

### md:srl\_decimal\_quotient\_sign(42, 4, 105, ?I74)

- md:srl\_decimal\_quotient\_sign(42, 4, 105, 105)

### md:srl\_float\_operand(`decimal(42, 0)`)

No.

### md:shortest(105, 1, ?J74)

- md:shortest(105, 1, 10.5)

### md:apply(floor, \[10.5\], ?K74)

- md:apply(floor, \[10.5\], 10)

### md:calculate(floor, \[10.5\], ?L74)

- md:calculate(floor, \[10.5\], 10)

### md:srl\_unary(floor, 10.5, ?M74)

- md:srl\_unary(floor, 10.5, 10)

### md:srl\_float\_operand(10.5)

No.

### md:apply(sub, \[52, 15\], ?N74)

- md:apply(sub, \[52, 15\], 37)

### md:calculate(sub, \[52, 15\], ?O74)

- md:calculate(sub, \[52, 15\], 37)

### md:eval(md:native(`mod(42, 4)`, \[42\]), ?P74)

- md:eval(md:native(`mod(42, 4)`, \[42\]), 2)

### md:all\_native(\[42\])

Yes.

### md:apply(sub, \[37, 2\], ?Q74)

- md:apply(sub, \[37, 2\], 35)

### md:calculate(sub, \[37, 2\], ?R74)

- md:calculate(sub, \[37, 2\], 35)

### md:apply(mod, \[35, 7\], ?S74)

- md:apply(mod, \[35, 7\], 0)

### md:parts(35, ?T74, ?U74)

- md:parts(35, 35, 0)

### md:number(43)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43])), 7)`)

- md:is(3, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43])), 7)`, ?V74)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43])), 7)`, 3)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43]))`, 7\], ?W74)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43]))`, 7\], \[45, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43]))`, ?X74)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4), struct('md:native', mod(43, 4), [43]))`, 45)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4)`, md:native(`mod(43, 4)`, \[43\])\], ?Y74)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4)`, md:native(`mod(43, 4)`, \[43\])\], \[48, 3\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4)`, ?Z74)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4)))), 4)`, 48)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4))))`, 4\], ?A75)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4))))`, 4\], \[52, 4\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4))))`, ?B75)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(43, 4))))`, 52)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(43, 4)))`\], ?C75)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(43, 4)))`\], \[32, 20\])

### md:eval(`mul(2, floor(div(43, 4)))`, ?D75)

- md:eval(`mul(2, floor(div(43, 4)))`, 20)

### md:eval\_args(\[2, `floor(div(43, 4))`\], ?E75)

- md:eval\_args(\[2, `floor(div(43, 4))`\], \[2, 10\])

### md:eval(`floor(div(43, 4))`, ?F75)

- md:eval(`floor(div(43, 4))`, 10)

### md:eval\_args(\[`div(43, 4)`\], ?G75)

- md:eval\_args(\[`div(43, 4)`\], \[10.75\])

### md:eval(`div(43, 4)`, ?H75)

- md:eval(`div(43, 4)`, 10.75)

### md:eval\_args(\[43, 4\], ?I75)

- md:eval\_args(\[43, 4\], \[43, 4\])

### md:apply(div, \[43, 4\], ?J75)

- md:apply(div, \[43, 4\], 10.75)

### md:calculate(div, \[43, 4\], ?K75)

- md:calculate(div, \[43, 4\], 10.75)

### md:srl\_calculate(div, `decimal(43, 0)`, `decimal(4, 0)`, `decimal(L75, M75)`)

- md:srl\_calculate(div, `decimal(43, 0)`, `decimal(4, 0)`, 10.75)

### md:srl\_decimal\_places(4, 43, ?N75)

- md:srl\_decimal\_places(4, 43, 2)

### md:srl\_decimal\_precision(1, 43, 4, 2, 0, ?O75)

- md:srl\_decimal\_precision(1, 43, 4, 2, 0, 2)

### md:srl\_decimal\_round(1075, 0, 4, ?P75)

- md:srl\_decimal\_round(1075, 0, 4, 1075)

### md:srl\_decimal\_round\_(-4, 1075, ?Q75)

- md:srl\_decimal\_round\_(-4, 1075, 1075)

### md:srl\_decimal\_quotient\_sign(43, 4, 1075, ?R75)

- md:srl\_decimal\_quotient\_sign(43, 4, 1075, 1075)

### md:srl\_float\_operand(`decimal(43, 0)`)

No.

### md:shortest(1075, 2, ?S75)

- md:shortest(1075, 2, 10.75)

### md:apply(floor, \[10.75\], ?T75)

- md:apply(floor, \[10.75\], 10)

### md:calculate(floor, \[10.75\], ?U75)

- md:calculate(floor, \[10.75\], 10)

### md:srl\_unary(floor, 10.75, ?V75)

- md:srl\_unary(floor, 10.75, 10)

### md:srl\_float\_operand(10.75)

No.

### md:apply(sub, \[52, 4\], ?W75)

- md:apply(sub, \[52, 4\], 48)

### md:calculate(sub, \[52, 4\], ?X75)

- md:calculate(sub, \[52, 4\], 48)

### md:eval(md:native(`mod(43, 4)`, \[43\]), ?Y75)

- md:eval(md:native(`mod(43, 4)`, \[43\]), 3)

### md:all\_native(\[43\])

Yes.

### md:apply(sub, \[48, 3\], ?Z75)

- md:apply(sub, \[48, 3\], 45)

### md:calculate(sub, \[48, 3\], ?A76)

- md:calculate(sub, \[48, 3\], 45)

### md:number(44)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44])), 7)`)

- md:is(3, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44])), 7)`, ?B76)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44])), 7)`, 3)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44]))`, 7\], ?C76)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44]))`, 7\], \[31, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44]))`, ?D76)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23), struct('md:native', mod(44, 4), [44]))`, 31)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23)`, md:native(`mod(44, 4)`, \[44\])\], ?E76)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23)`, md:native(`mod(44, 4)`, \[44\])\], \[31, 0\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23)`, ?F76)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4)))), 23)`, 31)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4))))`, 23\], ?G76)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4))))`, 23\], \[54, 23\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4))))`, ?H76)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(44, 4))))`, 54)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(44, 4)))`\], ?I76)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(44, 4)))`\], \[32, 22\])

### md:eval(`mul(2, floor(div(44, 4)))`, ?J76)

- md:eval(`mul(2, floor(div(44, 4)))`, 22)

### md:eval\_args(\[2, `floor(div(44, 4))`\], ?K76)

- md:eval\_args(\[2, `floor(div(44, 4))`\], \[2, 11\])

### md:eval(`floor(div(44, 4))`, ?L76)

- md:eval(`floor(div(44, 4))`, 11)

### md:eval\_args(\[`div(44, 4)`\], ?M76)

- md:eval\_args(\[`div(44, 4)`\], \[11\])

### md:eval(`div(44, 4)`, ?N76)

- md:eval(`div(44, 4)`, 11)

### md:eval\_args(\[44, 4\], ?O76)

- md:eval\_args(\[44, 4\], \[44, 4\])

### md:apply(div, \[44, 4\], ?P76)

- md:apply(div, \[44, 4\], 11)

### md:calculate(div, \[44, 4\], ?Q76)

- md:calculate(div, \[44, 4\], 11)

### md:srl\_calculate(div, `decimal(44, 0)`, `decimal(4, 0)`, `decimal(R76, S76)`)

- md:srl\_calculate(div, `decimal(44, 0)`, `decimal(4, 0)`, `decimal(11, 0)`)

### md:srl\_decimal\_places(1, 11, ?T76)

- md:srl\_decimal\_places(1, 11, 0)

### md:srl\_decimal\_precision(1, 11, 1, 0, 0, ?U76)

- md:srl\_decimal\_precision(1, 11, 1, 0, 0, 0)

### md:srl\_decimal\_round(11, 0, 1, ?V76)

- md:srl\_decimal\_round(11, 0, 1, 11)

### md:srl\_decimal\_round\_(-1, 11, ?W76)

- md:srl\_decimal\_round\_(-1, 11, 11)

### md:srl\_decimal\_quotient\_sign(44, 4, 11, ?X76)

- md:srl\_decimal\_quotient\_sign(44, 4, 11, 11)

### md:srl\_float\_operand(`decimal(44, 0)`)

No.

### md:shortest(11, 0, ?Y76)

- md:shortest(11, 0, 11)

### md:apply(floor, \[11\], ?Z76)

- md:apply(floor, \[11\], 11)

### md:calculate(floor, \[11\], ?A77)

- md:calculate(floor, \[11\], 11)

### md:srl\_unary(floor, 11, ?B77)

- md:srl\_unary(floor, 11, 11)

### md:srl\_float\_operand(11)

Yes.

### md:apply(mul, \[2, 11\], ?C77)

- md:apply(mul, \[2, 11\], 22)

### md:calculate(mul, \[2, 11\], ?D77)

- md:calculate(mul, \[2, 11\], 22)

### md:shortest(22, 0, ?E77)

- md:shortest(22, 0, 22)

### md:apply(add, \[32, 22\], ?F77)

- md:apply(add, \[32, 22\], 54)

### md:calculate(add, \[32, 22\], ?G77)

- md:calculate(add, \[32, 22\], 54)

### md:shortest(54, 0, ?H77)

- md:shortest(54, 0, 54)

### md:apply(sub, \[54, 23\], ?I77)

- md:apply(sub, \[54, 23\], 31)

### md:calculate(sub, \[54, 23\], ?J77)

- md:calculate(sub, \[54, 23\], 31)

### md:shortest(31, 0, ?K77)

- md:shortest(31, 0, 31)

### md:eval(md:native(`mod(44, 4)`, \[44\]), ?L77)

- md:eval(md:native(`mod(44, 4)`, \[44\]), 0)

### md:all\_native(\[44\])

Yes.

### md:apply(sub, \[31, 0\], ?M77)

- md:apply(sub, \[31, 0\], 31)

### md:calculate(sub, \[31, 0\], ?N77)

- md:calculate(sub, \[31, 0\], 31)

### md:apply(mod, \[31, 7\], ?O77)

- md:apply(mod, \[31, 7\], 3)

### md:parts(31, ?P77, ?Q77)

- md:parts(31, 31, 0)

### md:number(45)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45])), 7)`)

- md:is(6, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45])), 7)`, ?R77)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45])), 7)`, 6)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45]))`, 7\], ?S77)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45]))`, 7\], \[41, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45]))`, ?T77)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12), struct('md:native', mod(45, 4), [45]))`, 41)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12)`, md:native(`mod(45, 4)`, \[45\])\], ?U77)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12)`, md:native(`mod(45, 4)`, \[45\])\], \[42, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12)`, ?V77)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4)))), 12)`, 42)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4))))`, 12\], ?W77)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4))))`, 12\], \[54, 12\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4))))`, ?X77)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(45, 4))))`, 54)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(45, 4)))`\], ?Y77)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(45, 4)))`\], \[32, 22\])

### md:eval(`mul(2, floor(div(45, 4)))`, ?Z77)

- md:eval(`mul(2, floor(div(45, 4)))`, 22)

### md:eval\_args(\[2, `floor(div(45, 4))`\], ?A78)

- md:eval\_args(\[2, `floor(div(45, 4))`\], \[2, 11\])

### md:eval(`floor(div(45, 4))`, ?B78)

- md:eval(`floor(div(45, 4))`, 11)

### md:eval\_args(\[`div(45, 4)`\], ?C78)

- md:eval\_args(\[`div(45, 4)`\], \[11.25\])

### md:eval(`div(45, 4)`, ?D78)

- md:eval(`div(45, 4)`, 11.25)

### md:eval\_args(\[45, 4\], ?E78)

- md:eval\_args(\[45, 4\], \[45, 4\])

### md:apply(div, \[45, 4\], ?F78)

- md:apply(div, \[45, 4\], 11.25)

### md:calculate(div, \[45, 4\], ?G78)

- md:calculate(div, \[45, 4\], 11.25)

### md:srl\_calculate(div, `decimal(45, 0)`, `decimal(4, 0)`, `decimal(H78, I78)`)

- md:srl\_calculate(div, `decimal(45, 0)`, `decimal(4, 0)`, 11.25)

### md:srl\_decimal\_places(4, 45, ?J78)

- md:srl\_decimal\_places(4, 45, 2)

### md:srl\_decimal\_precision(1, 45, 4, 2, 0, ?K78)

- md:srl\_decimal\_precision(1, 45, 4, 2, 0, 2)

### md:srl\_decimal\_round(1125, 0, 4, ?L78)

- md:srl\_decimal\_round(1125, 0, 4, 1125)

### md:srl\_decimal\_round\_(-4, 1125, ?M78)

- md:srl\_decimal\_round\_(-4, 1125, 1125)

### md:srl\_decimal\_quotient\_sign(45, 4, 1125, ?N78)

- md:srl\_decimal\_quotient\_sign(45, 4, 1125, 1125)

### md:srl\_float\_operand(`decimal(45, 0)`)

No.

### md:shortest(1125, 2, ?O78)

- md:shortest(1125, 2, 11.25)

### md:apply(floor, \[11.25\], ?P78)

- md:apply(floor, \[11.25\], 11)

### md:calculate(floor, \[11.25\], ?Q78)

- md:calculate(floor, \[11.25\], 11)

### md:srl\_unary(floor, 11.25, ?R78)

- md:srl\_unary(floor, 11.25, 11)

### md:srl\_float\_operand(11.25)

No.

### md:apply(sub, \[54, 12\], ?S78)

- md:apply(sub, \[54, 12\], 42)

### md:calculate(sub, \[54, 12\], ?T78)

- md:calculate(sub, \[54, 12\], 42)

### md:eval(md:native(`mod(45, 4)`, \[45\]), ?U78)

- md:eval(md:native(`mod(45, 4)`, \[45\]), 1)

### md:all\_native(\[45\])

Yes.

### md:apply(sub, \[42, 1\], ?V78)

- md:apply(sub, \[42, 1\], 41)

### md:calculate(sub, \[42, 1\], ?W78)

- md:calculate(sub, \[42, 1\], 41)

### md:shortest(41, 0, ?X78)

- md:shortest(41, 0, 41)

### md:apply(mod, \[41, 7\], ?Y78)

- md:apply(mod, \[41, 7\], 6)

### md:parts(41, ?Z78, ?A79)

- md:parts(41, 41, 0)

### md:number(46)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46])), 7)`)

- md:is(2, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46])), 7)`, ?B79)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46])), 7)`, 2)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46]))`, 7\], ?C79)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46]))`, 7\], \[51, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46]))`, ?D79)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1), struct('md:native', mod(46, 4), [46]))`, 51)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1)`, md:native(`mod(46, 4)`, \[46\])\], ?E79)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1)`, md:native(`mod(46, 4)`, \[46\])\], \[53, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1)`, ?F79)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4)))), 1)`, 53)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4))))`, 1\], ?G79)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4))))`, 1\], \[54, 1\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4))))`, ?H79)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(46, 4))))`, 54)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(46, 4)))`\], ?I79)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(46, 4)))`\], \[32, 22\])

### md:eval(`mul(2, floor(div(46, 4)))`, ?J79)

- md:eval(`mul(2, floor(div(46, 4)))`, 22)

### md:eval\_args(\[2, `floor(div(46, 4))`\], ?K79)

- md:eval\_args(\[2, `floor(div(46, 4))`\], \[2, 11\])

### md:eval(`floor(div(46, 4))`, ?L79)

- md:eval(`floor(div(46, 4))`, 11)

### md:eval\_args(\[`div(46, 4)`\], ?M79)

- md:eval\_args(\[`div(46, 4)`\], \[11.5\])

### md:eval(`div(46, 4)`, ?N79)

- md:eval(`div(46, 4)`, 11.5)

### md:eval\_args(\[46, 4\], ?O79)

- md:eval\_args(\[46, 4\], \[46, 4\])

### md:apply(div, \[46, 4\], ?P79)

- md:apply(div, \[46, 4\], 11.5)

### md:calculate(div, \[46, 4\], ?Q79)

- md:calculate(div, \[46, 4\], 11.5)

### md:srl\_calculate(div, `decimal(46, 0)`, `decimal(4, 0)`, `decimal(R79, S79)`)

- md:srl\_calculate(div, `decimal(46, 0)`, `decimal(4, 0)`, 11.5)

### md:srl\_decimal\_places(2, 23, ?T79)

- md:srl\_decimal\_places(2, 23, 1)

### md:srl\_decimal\_precision(1, 23, 2, 1, 0, ?U79)

- md:srl\_decimal\_precision(1, 23, 2, 1, 0, 1)

### md:srl\_decimal\_round(115, 0, 2, ?V79)

- md:srl\_decimal\_round(115, 0, 2, 115)

### md:srl\_decimal\_round\_(-2, 115, ?W79)

- md:srl\_decimal\_round\_(-2, 115, 115)

### md:srl\_decimal\_quotient\_sign(46, 4, 115, ?X79)

- md:srl\_decimal\_quotient\_sign(46, 4, 115, 115)

### md:shortest(115, 1, ?Y79)

- md:shortest(115, 1, 11.5)

### md:apply(floor, \[11.5\], ?Z79)

- md:apply(floor, \[11.5\], 11)

### md:calculate(floor, \[11.5\], ?A80)

- md:calculate(floor, \[11.5\], 11)

### md:srl\_unary(floor, 11.5, ?B80)

- md:srl\_unary(floor, 11.5, 11)

### md:srl\_float\_operand(11.5)

No.

### md:apply(sub, \[54, 1\], ?C80)

- md:apply(sub, \[54, 1\], 53)

### md:calculate(sub, \[54, 1\], ?D80)

- md:calculate(sub, \[54, 1\], 53)

### md:shortest(53, 0, ?E80)

- md:shortest(53, 0, 53)

### md:eval(md:native(`mod(46, 4)`, \[46\]), ?F80)

- md:eval(md:native(`mod(46, 4)`, \[46\]), 2)

### md:all\_native(\[46\])

Yes.

### md:apply(sub, \[53, 2\], ?G80)

- md:apply(sub, \[53, 2\], 51)

### md:calculate(sub, \[53, 2\], ?H80)

- md:calculate(sub, \[53, 2\], 51)

### md:shortest(51, 0, ?I80)

- md:shortest(51, 0, 51)

### md:apply(mod, \[51, 7\], ?J80)

- md:apply(mod, \[51, 7\], 2)

### md:parts(51, ?K80, ?L80)

- md:parts(51, 51, 0)

### md:number(47)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47])), 7)`)

- md:is(3, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47])), 7)`, ?M80)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47])), 7)`, 3)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47]))`, 7\], ?N80)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47]))`, 7\], \[31, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47]))`, ?O80)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20), struct('md:native', mod(47, 4), [47]))`, 31)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20)`, md:native(`mod(47, 4)`, \[47\])\], ?P80)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20)`, md:native(`mod(47, 4)`, \[47\])\], \[34, 3\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20)`, ?Q80)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4)))), 20)`, 34)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4))))`, 20\], ?R80)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4))))`, 20\], \[54, 20\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4))))`, ?S80)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(47, 4))))`, 54)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(47, 4)))`\], ?T80)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(47, 4)))`\], \[32, 22\])

### md:eval(`mul(2, floor(div(47, 4)))`, ?U80)

- md:eval(`mul(2, floor(div(47, 4)))`, 22)

### md:eval\_args(\[2, `floor(div(47, 4))`\], ?V80)

- md:eval\_args(\[2, `floor(div(47, 4))`\], \[2, 11\])

### md:eval(`floor(div(47, 4))`, ?W80)

- md:eval(`floor(div(47, 4))`, 11)

### md:eval\_args(\[`div(47, 4)`\], ?X80)

- md:eval\_args(\[`div(47, 4)`\], \[11.75\])

### md:eval(`div(47, 4)`, ?Y80)

- md:eval(`div(47, 4)`, 11.75)

### md:eval\_args(\[47, 4\], ?Z80)

- md:eval\_args(\[47, 4\], \[47, 4\])

### md:apply(div, \[47, 4\], ?A81)

- md:apply(div, \[47, 4\], 11.75)

### md:calculate(div, \[47, 4\], ?B81)

- md:calculate(div, \[47, 4\], 11.75)

### md:srl\_calculate(div, `decimal(47, 0)`, `decimal(4, 0)`, `decimal(C81, D81)`)

- md:srl\_calculate(div, `decimal(47, 0)`, `decimal(4, 0)`, 11.75)

### md:srl\_decimal\_places(4, 47, ?E81)

- md:srl\_decimal\_places(4, 47, 2)

### md:srl\_decimal\_precision(1, 47, 4, 2, 0, ?F81)

- md:srl\_decimal\_precision(1, 47, 4, 2, 0, 2)

### md:srl\_decimal\_round(1175, 0, 4, ?G81)

- md:srl\_decimal\_round(1175, 0, 4, 1175)

### md:srl\_decimal\_round\_(-4, 1175, ?H81)

- md:srl\_decimal\_round\_(-4, 1175, 1175)

### md:srl\_decimal\_quotient\_sign(47, 4, 1175, ?I81)

- md:srl\_decimal\_quotient\_sign(47, 4, 1175, 1175)

### md:srl\_float\_operand(`decimal(47, 0)`)

No.

### md:shortest(1175, 2, ?J81)

- md:shortest(1175, 2, 11.75)

### md:apply(floor, \[11.75\], ?K81)

- md:apply(floor, \[11.75\], 11)

### md:calculate(floor, \[11.75\], ?L81)

- md:calculate(floor, \[11.75\], 11)

### md:srl\_unary(floor, 11.75, ?M81)

- md:srl\_unary(floor, 11.75, 11)

### md:srl\_float\_operand(11.75)

No.

### md:apply(sub, \[54, 20\], ?N81)

- md:apply(sub, \[54, 20\], 34)

### md:calculate(sub, \[54, 20\], ?O81)

- md:calculate(sub, \[54, 20\], 34)

### md:eval(md:native(`mod(47, 4)`, \[47\]), ?P81)

- md:eval(md:native(`mod(47, 4)`, \[47\]), 3)

### md:all\_native(\[47\])

Yes.

### md:apply(sub, \[34, 3\], ?Q81)

- md:apply(sub, \[34, 3\], 31)

### md:calculate(sub, \[34, 3\], ?R81)

- md:calculate(sub, \[34, 3\], 31)

### md:number(48)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48])), 7)`)

- md:is(5, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48])), 7)`, ?S81)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48])), 7)`, 5)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48]))`, 7\], ?T81)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48]))`, 7\], \[47, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48]))`, ?U81)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9), struct('md:native', mod(48, 4), [48]))`, 47)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9)`, md:native(`mod(48, 4)`, \[48\])\], ?V81)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9)`, md:native(`mod(48, 4)`, \[48\])\], \[47, 0\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9)`, ?W81)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4)))), 9)`, 47)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4))))`, 9\], ?X81)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4))))`, 9\], \[56, 9\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4))))`, ?Y81)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(48, 4))))`, 56)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(48, 4)))`\], ?Z81)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(48, 4)))`\], \[32, 24\])

### md:eval(`mul(2, floor(div(48, 4)))`, ?A82)

- md:eval(`mul(2, floor(div(48, 4)))`, 24)

### md:eval\_args(\[2, `floor(div(48, 4))`\], ?B82)

- md:eval\_args(\[2, `floor(div(48, 4))`\], \[2, 12\])

### md:eval(`floor(div(48, 4))`, ?C82)

- md:eval(`floor(div(48, 4))`, 12)

### md:eval\_args(\[`div(48, 4)`\], ?D82)

- md:eval\_args(\[`div(48, 4)`\], \[12\])

### md:eval(`div(48, 4)`, ?E82)

- md:eval(`div(48, 4)`, 12)

### md:eval\_args(\[48, 4\], ?F82)

- md:eval\_args(\[48, 4\], \[48, 4\])

### md:apply(div, \[48, 4\], ?G82)

- md:apply(div, \[48, 4\], 12)

### md:calculate(div, \[48, 4\], ?H82)

- md:calculate(div, \[48, 4\], 12)

### md:srl\_calculate(div, `decimal(48, 0)`, `decimal(4, 0)`, `decimal(I82, J82)`)

- md:srl\_calculate(div, `decimal(48, 0)`, `decimal(4, 0)`, `decimal(12, 0)`)

### md:srl\_decimal\_places(1, 12, ?K82)

- md:srl\_decimal\_places(1, 12, 0)

### md:srl\_decimal\_precision(1, 12, 1, 0, 0, ?L82)

- md:srl\_decimal\_precision(1, 12, 1, 0, 0, 0)

### md:srl\_decimal\_round(12, 0, 1, ?M82)

- md:srl\_decimal\_round(12, 0, 1, 12)

### md:srl\_decimal\_round\_(-1, 12, ?N82)

- md:srl\_decimal\_round\_(-1, 12, 12)

### md:srl\_decimal\_quotient\_sign(48, 4, 12, ?O82)

- md:srl\_decimal\_quotient\_sign(48, 4, 12, 12)

### md:srl\_float\_operand(`decimal(48, 0)`)

No.

### md:apply(floor, \[12\], ?P82)

- md:apply(floor, \[12\], 12)

### md:calculate(floor, \[12\], ?Q82)

- md:calculate(floor, \[12\], 12)

### md:srl\_unary(floor, 12, ?R82)

- md:srl\_unary(floor, 12, 12)

### md:srl\_float\_operand(12)

Yes.

### md:apply(mul, \[2, 12\], ?S82)

- md:apply(mul, \[2, 12\], 24)

### md:calculate(mul, \[2, 12\], ?T82)

- md:calculate(mul, \[2, 12\], 24)

### md:apply(add, \[32, 24\], ?U82)

- md:apply(add, \[32, 24\], 56)

### md:calculate(add, \[32, 24\], ?V82)

- md:calculate(add, \[32, 24\], 56)

### md:shortest(56, 0, ?W82)

- md:shortest(56, 0, 56)

### md:apply(sub, \[56, 9\], ?X82)

- md:apply(sub, \[56, 9\], 47)

### md:calculate(sub, \[56, 9\], ?Y82)

- md:calculate(sub, \[56, 9\], 47)

### md:shortest(47, 0, ?Z82)

- md:shortest(47, 0, 47)

### md:eval(md:native(`mod(48, 4)`, \[48\]), ?A83)

- md:eval(md:native(`mod(48, 4)`, \[48\]), 0)

### md:all\_native(\[48\])

Yes.

### md:apply(sub, \[47, 0\], ?B83)

- md:apply(sub, \[47, 0\], 47)

### md:calculate(sub, \[47, 0\], ?C83)

- md:calculate(sub, \[47, 0\], 47)

### md:apply(mod, \[47, 7\], ?D83)

- md:apply(mod, \[47, 7\], 5)

### md:parts(47, ?E83, ?F83)

- md:parts(47, 47, 0)

### md:number(49)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49])), 7)`)

- md:is(6, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49])), 7)`, ?G83)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49])), 7)`, 6)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49]))`, 7\], ?H83)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49]))`, 7\], \[27, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49]))`, ?I83)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28), struct('md:native', mod(49, 4), [49]))`, 27)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28)`, md:native(`mod(49, 4)`, \[49\])\], ?J83)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28)`, md:native(`mod(49, 4)`, \[49\])\], \[28, 1\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28)`, ?K83)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4)))), 28)`, 28)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4))))`, 28\], ?L83)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4))))`, 28\], \[56, 28\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4))))`, ?M83)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(49, 4))))`, 56)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(49, 4)))`\], ?N83)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(49, 4)))`\], \[32, 24\])

### md:eval(`mul(2, floor(div(49, 4)))`, ?O83)

- md:eval(`mul(2, floor(div(49, 4)))`, 24)

### md:eval\_args(\[2, `floor(div(49, 4))`\], ?P83)

- md:eval\_args(\[2, `floor(div(49, 4))`\], \[2, 12\])

### md:eval(`floor(div(49, 4))`, ?Q83)

- md:eval(`floor(div(49, 4))`, 12)

### md:eval\_args(\[`div(49, 4)`\], ?R83)

- md:eval\_args(\[`div(49, 4)`\], \[12.25\])

### md:eval(`div(49, 4)`, ?S83)

- md:eval(`div(49, 4)`, 12.25)

### md:eval\_args(\[49, 4\], ?T83)

- md:eval\_args(\[49, 4\], \[49, 4\])

### md:apply(div, \[49, 4\], ?U83)

- md:apply(div, \[49, 4\], 12.25)

### md:calculate(div, \[49, 4\], ?V83)

- md:calculate(div, \[49, 4\], 12.25)

### md:srl\_calculate(div, `decimal(49, 0)`, `decimal(4, 0)`, `decimal(W83, X83)`)

- md:srl\_calculate(div, `decimal(49, 0)`, `decimal(4, 0)`, 12.25)

### md:srl\_decimal\_places(4, 49, ?Y83)

- md:srl\_decimal\_places(4, 49, 2)

### md:srl\_decimal\_precision(1, 49, 4, 2, 0, ?Z83)

- md:srl\_decimal\_precision(1, 49, 4, 2, 0, 2)

### md:srl\_decimal\_round(1225, 0, 4, ?A84)

- md:srl\_decimal\_round(1225, 0, 4, 1225)

### md:srl\_decimal\_round\_(-4, 1225, ?B84)

- md:srl\_decimal\_round\_(-4, 1225, 1225)

### md:srl\_decimal\_quotient\_sign(49, 4, 1225, ?C84)

- md:srl\_decimal\_quotient\_sign(49, 4, 1225, 1225)

### md:srl\_float\_operand(`decimal(49, 0)`)

No.

### md:shortest(1225, 2, ?D84)

- md:shortest(1225, 2, 12.25)

### md:apply(floor, \[12.25\], ?E84)

- md:apply(floor, \[12.25\], 12)

### md:calculate(floor, \[12.25\], ?F84)

- md:calculate(floor, \[12.25\], 12)

### md:srl\_unary(floor, 12.25, ?G84)

- md:srl\_unary(floor, 12.25, 12)

### md:srl\_float\_operand(12.25)

No.

### md:apply(sub, \[56, 28\], ?H84)

- md:apply(sub, \[56, 28\], 28)

### md:calculate(sub, \[56, 28\], ?I84)

- md:calculate(sub, \[56, 28\], 28)

### md:shortest(28, 0, ?J84)

- md:shortest(28, 0, 28)

### md:eval(md:native(`mod(49, 4)`, \[49\]), ?K84)

- md:eval(md:native(`mod(49, 4)`, \[49\]), 1)

### md:all\_native(\[49\])

Yes.

### md:apply(sub, \[28, 1\], ?L84)

- md:apply(sub, \[28, 1\], 27)

### md:calculate(sub, \[28, 1\], ?M84)

- md:calculate(sub, \[28, 1\], 27)

### md:apply(mod, \[27, 7\], ?N84)

- md:apply(mod, \[27, 7\], 6)

### md:parts(27, ?O84, ?P84)

- md:parts(27, 27, 0)

### md:number(50)

Yes.

### md:is(?P42, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50])), 7)`)

- md:is(2, `mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50])), 7)`)

### md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50])), 7)`, ?Q84)

- md:eval(`mod(sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50])), 7)`, 2)

### md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50]))`, 7\], ?R84)

- md:eval\_args(\[`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50]))`, 7\], \[37, 7\])

### md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50]))`, ?S84)

- md:eval(`sub(sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17), struct('md:native', mod(50, 4), [50]))`, 37)

### md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17)`, md:native(`mod(50, 4)`, \[50\])\], ?T84)

- md:eval\_args(\[`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17)`, md:native(`mod(50, 4)`, \[50\])\], \[39, 2\])

### md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17)`, ?U84)

- md:eval(`sub(add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4)))), 17)`, 39)

### md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4))))`, 17\], ?V84)

- md:eval\_args(\[`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4))))`, 17\], \[56, 17\])

### md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4))))`, ?W84)

- md:eval(`add(struct('md:native', add(32, mul(2, mod(20, 4))), [20]), mul(2, floor(div(50, 4))))`, 56)

### md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(50, 4)))`\], ?X84)

- md:eval\_args(\[md:native(`add(32, mul(2, mod(20, 4)))`, \[20\]), `mul(2, floor(div(50, 4)))`\], \[32, 24\])

### md:eval(`mul(2, floor(div(50, 4)))`, ?Y84)

- md:eval(`mul(2, floor(div(50, 4)))`, 24)

### md:eval\_args(\[2, `floor(div(50, 4))`\], ?Z84)

- md:eval\_args(\[2, `floor(div(50, 4))`\], \[2, 12\])

### md:eval(`floor(div(50, 4))`, ?A85)

- md:eval(`floor(div(50, 4))`, 12)

### md:eval\_args(\[`div(50, 4)`\], ?B85)

- md:eval\_args(\[`div(50, 4)`\], \[12.5\])

### md:eval(`div(50, 4)`, ?C85)

- md:eval(`div(50, 4)`, 12.5)

### md:eval\_args(\[50, 4\], ?D85)

- md:eval\_args(\[50, 4\], \[50, 4\])

### md:apply(div, \[50, 4\], ?E85)

- md:apply(div, \[50, 4\], 12.5)

### md:calculate(div, \[50, 4\], ?F85)

- md:calculate(div, \[50, 4\], 12.5)

### md:srl\_calculate(div, `decimal(50, 0)`, `decimal(4, 0)`, `decimal(G85, H85)`)

- md:srl\_calculate(div, `decimal(50, 0)`, `decimal(4, 0)`, 12.5)

### md:srl\_decimal\_places(2, 25, ?I85)

- md:srl\_decimal\_places(2, 25, 1)

### md:srl\_decimal\_precision(1, 25, 2, 1, 0, ?J85)

- md:srl\_decimal\_precision(1, 25, 2, 1, 0, 1)

### md:srl\_decimal\_round(125, 0, 2, ?K85)

- md:srl\_decimal\_round(125, 0, 2, 125)

### md:srl\_decimal\_round\_(-2, 125, ?L85)

- md:srl\_decimal\_round\_(-2, 125, 125)

### md:srl\_decimal\_quotient\_sign(50, 4, 125, ?M85)

- md:srl\_decimal\_quotient\_sign(50, 4, 125, 125)

### md:srl\_float\_operand(`decimal(50, 0)`)

No.

### md:shortest(125, 1, ?N85)

- md:shortest(125, 1, 12.5)

### md:apply(floor, \[12.5\], ?O85)

- md:apply(floor, \[12.5\], 12)

### md:calculate(floor, \[12.5\], ?P85)

- md:calculate(floor, \[12.5\], 12)

### md:srl\_unary(floor, 12.5, ?Q85)

- md:srl\_unary(floor, 12.5, 12)

### md:srl\_float\_operand(12.5)

No.

### md:apply(sub, \[56, 17\], ?R85)

- md:apply(sub, \[56, 17\], 39)

### md:calculate(sub, \[56, 17\], ?S85)

- md:calculate(sub, \[56, 17\], 39)

### md:eval(md:native(`mod(50, 4)`, \[50\]), ?T85)

- md:eval(md:native(`mod(50, 4)`, \[50\]), 2)

### md:all\_native(\[50\])

Yes.

### md:apply(sub, \[39, 2\], ?U85)

- md:apply(sub, \[39, 2\], 37)

### md:calculate(sub, \[39, 2\], ?V85)

- md:calculate(sub, \[39, 2\], 37)

### md:apply(mod, \[37, 7\], ?W85)

- md:apply(mod, \[37, 7\], 2)

### md:parts(37, ?X85, ?Y85)

- md:parts(37, 37, 0)

### year(?Z85)

- year(2021)
- year(2022)
- year(2023)
- year(2024)
- year(2025)
- year(2026)
- year(2027)
- year(2028)
- year(2029)
- year(2030)
- year(2031)
- year(2032)
- year(2033)
- year(2034)
- year(2035)
- year(2036)
- year(2037)
- year(2038)
- year(2039)
- year(2040)
- year(2041)
- year(2042)
- year(2043)
- year(2044)
- year(2045)
- year(2046)
- year(2047)
- year(2048)
- year(2049)
- year(2050)

### md:is(?A86, md:native(`mod(2021, 100)`, \[2021\]))

- md:is(21, md:native(`mod(2021, 100)`, \[2021\]))

### md:eval(md:native(`mod(2021, 100)`, \[2021\]), ?B86)

- md:eval(md:native(`mod(2021, 100)`, \[2021\]), 21)

### md:all\_native(\[2021\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2021, 21), [2021, 21]), 100)`)

- md:is(20, `div(struct('md:native', sub(2021, 21), [2021, 21]), 100)`)

### md:eval(`div(struct('md:native', sub(2021, 21), [2021, 21]), 100)`, ?D86)

- md:eval(`div(struct('md:native', sub(2021, 21), [2021, 21]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2021, 21)`, \[2021, 21\]), 100\], ?E86)

- md:eval\_args(\[md:native(`sub(2021, 21)`, \[2021, 21\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2021, 21)`, \[2021, 21\]), ?F86)

- md:eval(md:native(`sub(2021, 21)`, \[2021, 21\]), 2000)

### md:all\_native(\[2021, 21\])

Yes.

### md:all\_native("\[\]")

Yes.

### md:apply(div, \[2000, 100\], ?G86)

- md:apply(div, \[2000, 100\], 20)

### md:calculate(div, \[2000, 100\], ?H86)

- md:calculate(div, \[2000, 100\], 20)

### md:srl\_calculate(div, `decimal(2000, 0)`, `decimal(100, 0)`, `decimal(I86, J86)`)

- md:srl\_calculate(div, `decimal(2000, 0)`, `decimal(100, 0)`, `decimal(20, 0)`)

### md:srl\_decimal\_places(1, 20, ?K86)

- md:srl\_decimal\_places(1, 20, 0)

### md:srl\_decimal\_precision(1, 20, 1, 0, 0, ?L86)

- md:srl\_decimal\_precision(1, 20, 1, 0, 0, 0)

### md:srl\_decimal\_round(20, 0, 1, ?M86)

- md:srl\_decimal\_round(20, 0, 1, 20)

### md:srl\_decimal\_round\_(-1, 20, ?N86)

- md:srl\_decimal\_round\_(-1, 20, 20)

### md:srl\_decimal\_quotient\_sign(2000, 100, 20, ?O86)

- md:srl\_decimal\_quotient\_sign(2000, 100, 20, 20)

### md:srl\_float\_operand(`decimal(2000, 0)`)

No.

### md:is(?P86, `div(struct('md:native', sub(20, mod(20, 4)), [20]), 4)`)

- md:is(5, `div(struct('md:native', sub(20, mod(20, 4)), [20]), 4)`)

### md:eval(`div(struct('md:native', sub(20, mod(20, 4)), [20]), 4)`, ?Q86)

- md:eval(`div(struct('md:native', sub(20, mod(20, 4)), [20]), 4)`, 5)

### md:eval\_args(\[md:native(`sub(20, mod(20, 4))`, \[20\]), 4\], ?R86)

- md:eval\_args(\[md:native(`sub(20, mod(20, 4))`, \[20\]), 4\], \[20, 4\])

### md:eval(md:native(`sub(20, mod(20, 4))`, \[20\]), ?S86)

- md:eval(md:native(`sub(20, mod(20, 4))`, \[20\]), 20)

### md:apply(div, \[20, 4\], ?T86)

- md:apply(div, \[20, 4\], 5)

### md:calculate(div, \[20, 4\], ?U86)

- md:calculate(div, \[20, 4\], 5)

### md:srl\_calculate(div, `decimal(20, 0)`, `decimal(4, 0)`, `decimal(V86, W86)`)

- md:srl\_calculate(div, `decimal(20, 0)`, `decimal(4, 0)`, `decimal(5, 0)`)

### md:srl\_decimal\_places(1, 5, ?X86)

- md:srl\_decimal\_places(1, 5, 0)

### md:srl\_decimal\_precision(1, 5, 1, 0, 0, ?Y86)

- md:srl\_decimal\_precision(1, 5, 1, 0, 0, 0)

### md:srl\_decimal\_round(5, 0, 1, ?Z86)

- md:srl\_decimal\_round(5, 0, 1, 5)

### md:srl\_decimal\_round\_(-1, 5, ?A87)

- md:srl\_decimal\_round\_(-1, 5, 5)

### md:srl\_decimal\_quotient\_sign(20, 4, 5, ?B87)

- md:srl\_decimal\_quotient\_sign(20, 4, 5, 5)

### md:srl\_float\_operand(`decimal(20, 0)`)

No.

### md:is(?C87, `floor(div(struct('md:native', add(20, 8), [20]), 25))`)

- md:is(1, `floor(div(struct('md:native', add(20, 8), [20]), 25))`)

### md:eval(`floor(div(struct('md:native', add(20, 8), [20]), 25))`, ?D87)

- md:eval(`floor(div(struct('md:native', add(20, 8), [20]), 25))`, 1)

### md:eval\_args(\[`div(struct('md:native', add(20, 8), [20]), 25)`\], ?E87)

- md:eval\_args(\[`div(struct('md:native', add(20, 8), [20]), 25)`\], \[1.12\])

### md:eval(`div(struct('md:native', add(20, 8), [20]), 25)`, ?F87)

- md:eval(`div(struct('md:native', add(20, 8), [20]), 25)`, 1.12)

### md:eval\_args(\[md:native(`add(20, 8)`, \[20\]), 25\], ?G87)

- md:eval\_args(\[md:native(`add(20, 8)`, \[20\]), 25\], \[28, 25\])

### md:eval(md:native(`add(20, 8)`, \[20\]), ?H87)

- md:eval(md:native(`add(20, 8)`, \[20\]), 28)

### md:apply(div, \[28, 25\], ?I87)

- md:apply(div, \[28, 25\], 1.12)

### md:calculate(div, \[28, 25\], ?J87)

- md:calculate(div, \[28, 25\], 1.12)

### md:srl\_calculate(div, `decimal(28, 0)`, `decimal(25, 0)`, `decimal(K87, L87)`)

- md:srl\_calculate(div, `decimal(28, 0)`, `decimal(25, 0)`, 1.12)

### md:srl\_decimal\_places(25, 28, ?M87)

- md:srl\_decimal\_places(25, 28, 2)

### md:srl\_decimal\_factors(25, 2, 0, ?N87, ?O87)

- md:srl\_decimal\_factors(25, 2, 0, 25, 0)

### md:srl\_decimal\_factors\_(25, 2, 0, ?P87, ?Q87)

- md:srl\_decimal\_factors\_(25, 2, 0, 25, 0)

### md:srl\_decimal\_factors(25, 5, 0, ?R87, ?S87)

- md:srl\_decimal\_factors(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(25, 5, 0, ?T87, ?U87)

- md:srl\_decimal\_factors\_(25, 5, 0, 1, 2)

### md:srl\_decimal\_factors\_(5, 5, 1, ?V87, ?W87)

- md:srl\_decimal\_factors\_(5, 5, 1, 1, 2)

### md:srl\_decimal\_factors\_(1, 5, 2, ?X87, ?Y87)

- md:srl\_decimal\_factors\_(1, 5, 2, 1, 2)

### md:srl\_decimal\_precision(1, 28, 25, 0, 2, ?Z87)

- md:srl\_decimal\_precision(1, 28, 25, 0, 2, 2)

### md:srl\_decimal\_round(112, 0, 25, ?A88)

- md:srl\_decimal\_round(112, 0, 25, 112)

### md:srl\_decimal\_round\_(-25, 112, ?B88)

- md:srl\_decimal\_round\_(-25, 112, 112)

### md:srl\_decimal\_quotient\_sign(28, 25, 112, ?C88)

- md:srl\_decimal\_quotient\_sign(28, 25, 112, 112)

### md:shortest(112, 2, ?D88)

- md:shortest(112, 2, 1.12)

### md:apply(floor, \[1.12\], ?E88)

- md:apply(floor, \[1.12\], 1)

### md:calculate(floor, \[1.12\], ?F88)

- md:calculate(floor, \[1.12\], 1)

### md:srl\_unary(floor, 1.12, ?G88)

- md:srl\_unary(floor, 1.12, 1)

### md:srl\_float\_operand(1.12)

No.

### md:is(?H88, `floor(div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3))`)

- md:is(6, `floor(div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3))`)

### md:eval(`floor(div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3))`, ?I88)

- md:eval(`floor(div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3))`, 6)

### md:eval\_args(\[`div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3)`\], ?J88)

- md:eval\_args(\[`div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3)`\], \[6.666666666666666666666666666666667\])

### md:eval(`div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3)`, ?K88)

- md:eval(`div(struct('md:native', add(sub(20, 1), 1), [20, 1]), 3)`, 6.666666666666666666666666666666667)

### md:eval\_args(\[md:native(`add(sub(20, 1), 1)`, \[20, 1\]), 3\], ?L88)

- md:eval\_args(\[md:native(`add(sub(20, 1), 1)`, \[20, 1\]), 3\], \[20, 3\])

### md:eval(md:native(`add(sub(20, 1), 1)`, \[20, 1\]), ?M88)

- md:eval(md:native(`add(sub(20, 1), 1)`, \[20, 1\]), 20)

### md:all\_native(\[20, 1\])

Yes.

### md:apply(div, \[20, 3\], ?N88)

- md:apply(div, \[20, 3\], 6.666666666666666666666666666666667)

### md:calculate(div, \[20, 3\], ?O88)

- md:calculate(div, \[20, 3\], 6.666666666666666666666666666666667)

### md:srl\_calculate(div, `decimal(20, 0)`, `decimal(3, 0)`, `decimal(P88, Q88)`)

- md:srl\_calculate(div, `decimal(20, 0)`, `decimal(3, 0)`, 6.666666666666666666666666666666667)

### md:srl\_decimal\_places(3, 20, ?R88)

- md:srl\_decimal\_places(3, 20, 33)

### md:srl\_decimal\_factors(3, 2, 0, ?S88, ?T88)

- md:srl\_decimal\_factors(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 2, 0, ?U88, ?V88)

- md:srl\_decimal\_factors\_(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors(3, 5, 0, ?W88, ?X88)

- md:srl\_decimal\_factors(3, 5, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 5, 0, ?Y88, ?Z88)

- md:srl\_decimal\_factors\_(3, 5, 0, 3, 0)

### md:srl\_decimal\_precision(3, 20, 3, 0, 0, ?A89)

- md:srl\_decimal\_precision(3, 20, 3, 0, 0, 33)

### md:srl\_length(\["2", "0"\], ?B89)

- md:srl\_length(\["2", "0"\], 2)

### md:srl\_length\_(\["2", "0"\], 0, ?C89)

- md:srl\_length\_(\["2", "0"\], 0, 2)

### md:srl\_length(\["3"\], ?D89)

- md:srl\_length(\["3"\], 1)

### md:srl\_length\_(\["3"\], 0, ?E89)

- md:srl\_length\_(\["3"\], 0, 1)

### md:srl\_decimal\_round(6666666666666666666666666666666666, 2, 3, ?F89)

- md:srl\_decimal\_round(6666666666666666666666666666666666, 2, 3, 6666666666666666666666666666666667)

### md:srl\_decimal\_round\_(1, 6666666666666666666666666666666666, ?G89)

- md:srl\_decimal\_round\_(1, 6666666666666666666666666666666666, 6666666666666666666666666666666667)

### md:srl\_decimal\_quotient\_sign(20, 3, 6666666666666666666666666666666667, ?H89)

- md:srl\_decimal\_quotient\_sign(20, 3, 6666666666666666666666666666666667, 6666666666666666666666666666666667)

### md:shortest(6666666666666666666666666666666667, 33, ?I89)

- md:shortest(6666666666666666666666666666666667, 33, 6.666666666666666666666666666666667)

### md:apply(floor, \[6.666666666666666666666666666666667\], ?J89)

- md:apply(floor, \[6.666666666666666666666666666666667\], 6)

### md:calculate(floor, \[6.666666666666666666666666666666667\], ?K89)

- md:calculate(floor, \[6.666666666666666666666666666666667\], 6)

### md:srl\_unary(floor, 6.666666666666666666666666666666667, ?L89)

- md:srl\_unary(floor, 6.666666666666666666666666666666667, 6)

### md:srl\_float\_operand(6.666666666666666666666666666666667)

No.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2021, 19)), 20), 5), 6), 15), 30)`, \[2021, 20, 5, 6\]))

- md:is(7, md:native(`mod(add(sub(sub(add(mul(19, mod(2021, 19)), 20), 5), 6), 15), 30)`, \[2021, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2021, 19)), 20), 5), 6), 15), 30)`, \[2021, 20, 5, 6\]), ?N89)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2021, 19)), 20), 5), 6), 15), 30)`, \[2021, 20, 5, 6\]), 7)

### md:all\_native(\[2021, 20, 5, 6\])

Yes.

### md:all\_native(\[5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2022, 100)`, \[2022\]))

- md:is(22, md:native(`mod(2022, 100)`, \[2022\]))

### md:eval(md:native(`mod(2022, 100)`, \[2022\]), ?O89)

- md:eval(md:native(`mod(2022, 100)`, \[2022\]), 22)

### md:all\_native(\[2022\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2022, 22), [2022, 22]), 100)`)

- md:is(20, `div(struct('md:native', sub(2022, 22), [2022, 22]), 100)`)

### md:eval(`div(struct('md:native', sub(2022, 22), [2022, 22]), 100)`, ?P89)

- md:eval(`div(struct('md:native', sub(2022, 22), [2022, 22]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2022, 22)`, \[2022, 22\]), 100\], ?Q89)

- md:eval\_args(\[md:native(`sub(2022, 22)`, \[2022, 22\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2022, 22)`, \[2022, 22\]), ?R89)

- md:eval(md:native(`sub(2022, 22)`, \[2022, 22\]), 2000)

### md:all\_native(\[2022, 22\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2022, 19)), 20), 5), 6), 15), 30)`, \[2022, 20, 5, 6\]))

- md:is(26, md:native(`mod(add(sub(sub(add(mul(19, mod(2022, 19)), 20), 5), 6), 15), 30)`, \[2022, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2022, 19)), 20), 5), 6), 15), 30)`, \[2022, 20, 5, 6\]), ?S89)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2022, 19)), 20), 5), 6), 15), 30)`, \[2022, 20, 5, 6\]), 26)

### md:all\_native(\[2022, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2023, 100)`, \[2023\]))

- md:is(23, md:native(`mod(2023, 100)`, \[2023\]))

### md:eval(md:native(`mod(2023, 100)`, \[2023\]), ?T89)

- md:eval(md:native(`mod(2023, 100)`, \[2023\]), 23)

### md:all\_native(\[2023\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2023, 23), [2023, 23]), 100)`)

- md:is(20, `div(struct('md:native', sub(2023, 23), [2023, 23]), 100)`)

### md:eval(`div(struct('md:native', sub(2023, 23), [2023, 23]), 100)`, ?U89)

- md:eval(`div(struct('md:native', sub(2023, 23), [2023, 23]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2023, 23)`, \[2023, 23\]), 100\], ?V89)

- md:eval\_args(\[md:native(`sub(2023, 23)`, \[2023, 23\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2023, 23)`, \[2023, 23\]), ?W89)

- md:eval(md:native(`sub(2023, 23)`, \[2023, 23\]), 2000)

### md:all\_native(\[2023, 23\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2023, 19)), 20), 5), 6), 15), 30)`, \[2023, 20, 5, 6\]))

- md:is(15, md:native(`mod(add(sub(sub(add(mul(19, mod(2023, 19)), 20), 5), 6), 15), 30)`, \[2023, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2023, 19)), 20), 5), 6), 15), 30)`, \[2023, 20, 5, 6\]), ?X89)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2023, 19)), 20), 5), 6), 15), 30)`, \[2023, 20, 5, 6\]), 15)

### md:all\_native(\[2023, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2024, 100)`, \[2024\]))

- md:is(24, md:native(`mod(2024, 100)`, \[2024\]))

### md:eval(md:native(`mod(2024, 100)`, \[2024\]), ?Y89)

- md:eval(md:native(`mod(2024, 100)`, \[2024\]), 24)

### md:all\_native(\[2024\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2024, 24), [2024, 24]), 100)`)

- md:is(20, `div(struct('md:native', sub(2024, 24), [2024, 24]), 100)`)

### md:eval(`div(struct('md:native', sub(2024, 24), [2024, 24]), 100)`, ?Z89)

- md:eval(`div(struct('md:native', sub(2024, 24), [2024, 24]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2024, 24)`, \[2024, 24\]), 100\], ?A90)

- md:eval\_args(\[md:native(`sub(2024, 24)`, \[2024, 24\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2024, 24)`, \[2024, 24\]), ?B90)

- md:eval(md:native(`sub(2024, 24)`, \[2024, 24\]), 2000)

### md:all\_native(\[2024, 24\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2024, 19)), 20), 5), 6), 15), 30)`, \[2024, 20, 5, 6\]))

- md:is(4, md:native(`mod(add(sub(sub(add(mul(19, mod(2024, 19)), 20), 5), 6), 15), 30)`, \[2024, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2024, 19)), 20), 5), 6), 15), 30)`, \[2024, 20, 5, 6\]), ?C90)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2024, 19)), 20), 5), 6), 15), 30)`, \[2024, 20, 5, 6\]), 4)

### md:all\_native(\[2024, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2025, 100)`, \[2025\]))

- md:is(25, md:native(`mod(2025, 100)`, \[2025\]))

### md:eval(md:native(`mod(2025, 100)`, \[2025\]), ?D90)

- md:eval(md:native(`mod(2025, 100)`, \[2025\]), 25)

### md:all\_native(\[2025\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2025, 25), [2025, 25]), 100)`)

- md:is(20, `div(struct('md:native', sub(2025, 25), [2025, 25]), 100)`)

### md:eval(`div(struct('md:native', sub(2025, 25), [2025, 25]), 100)`, ?E90)

- md:eval(`div(struct('md:native', sub(2025, 25), [2025, 25]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2025, 25)`, \[2025, 25\]), 100\], ?F90)

- md:eval\_args(\[md:native(`sub(2025, 25)`, \[2025, 25\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2025, 25)`, \[2025, 25\]), ?G90)

- md:eval(md:native(`sub(2025, 25)`, \[2025, 25\]), 2000)

### md:all\_native(\[2025, 25\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2025, 19)), 20), 5), 6), 15), 30)`, \[2025, 20, 5, 6\]))

- md:is(23, md:native(`mod(add(sub(sub(add(mul(19, mod(2025, 19)), 20), 5), 6), 15), 30)`, \[2025, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2025, 19)), 20), 5), 6), 15), 30)`, \[2025, 20, 5, 6\]), ?H90)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2025, 19)), 20), 5), 6), 15), 30)`, \[2025, 20, 5, 6\]), 23)

### md:all\_native(\[2025, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2026, 100)`, \[2026\]))

- md:is(26, md:native(`mod(2026, 100)`, \[2026\]))

### md:eval(md:native(`mod(2026, 100)`, \[2026\]), ?I90)

- md:eval(md:native(`mod(2026, 100)`, \[2026\]), 26)

### md:all\_native(\[2026\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2026, 26), [2026, 26]), 100)`)

- md:is(20, `div(struct('md:native', sub(2026, 26), [2026, 26]), 100)`)

### md:eval(`div(struct('md:native', sub(2026, 26), [2026, 26]), 100)`, ?J90)

- md:eval(`div(struct('md:native', sub(2026, 26), [2026, 26]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2026, 26)`, \[2026, 26\]), 100\], ?K90)

- md:eval\_args(\[md:native(`sub(2026, 26)`, \[2026, 26\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2026, 26)`, \[2026, 26\]), ?L90)

- md:eval(md:native(`sub(2026, 26)`, \[2026, 26\]), 2000)

### md:all\_native(\[2026, 26\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2026, 19)), 20), 5), 6), 15), 30)`, \[2026, 20, 5, 6\]))

- md:is(12, md:native(`mod(add(sub(sub(add(mul(19, mod(2026, 19)), 20), 5), 6), 15), 30)`, \[2026, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2026, 19)), 20), 5), 6), 15), 30)`, \[2026, 20, 5, 6\]), ?M90)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2026, 19)), 20), 5), 6), 15), 30)`, \[2026, 20, 5, 6\]), 12)

### md:all\_native(\[2026, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2027, 100)`, \[2027\]))

- md:is(27, md:native(`mod(2027, 100)`, \[2027\]))

### md:eval(md:native(`mod(2027, 100)`, \[2027\]), ?N90)

- md:eval(md:native(`mod(2027, 100)`, \[2027\]), 27)

### md:all\_native(\[2027\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2027, 27), [2027, 27]), 100)`)

- md:is(20, `div(struct('md:native', sub(2027, 27), [2027, 27]), 100)`)

### md:eval(`div(struct('md:native', sub(2027, 27), [2027, 27]), 100)`, ?O90)

- md:eval(`div(struct('md:native', sub(2027, 27), [2027, 27]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2027, 27)`, \[2027, 27\]), 100\], ?P90)

- md:eval\_args(\[md:native(`sub(2027, 27)`, \[2027, 27\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2027, 27)`, \[2027, 27\]), ?Q90)

- md:eval(md:native(`sub(2027, 27)`, \[2027, 27\]), 2000)

### md:all\_native(\[2027, 27\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2027, 19)), 20), 5), 6), 15), 30)`, \[2027, 20, 5, 6\]))

- md:is(1, md:native(`mod(add(sub(sub(add(mul(19, mod(2027, 19)), 20), 5), 6), 15), 30)`, \[2027, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2027, 19)), 20), 5), 6), 15), 30)`, \[2027, 20, 5, 6\]), ?R90)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2027, 19)), 20), 5), 6), 15), 30)`, \[2027, 20, 5, 6\]), 1)

### md:all\_native(\[2027, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2028, 100)`, \[2028\]))

- md:is(28, md:native(`mod(2028, 100)`, \[2028\]))

### md:eval(md:native(`mod(2028, 100)`, \[2028\]), ?S90)

- md:eval(md:native(`mod(2028, 100)`, \[2028\]), 28)

### md:all\_native(\[2028\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2028, 28), [2028, 28]), 100)`)

- md:is(20, `div(struct('md:native', sub(2028, 28), [2028, 28]), 100)`)

### md:eval(`div(struct('md:native', sub(2028, 28), [2028, 28]), 100)`, ?T90)

- md:eval(`div(struct('md:native', sub(2028, 28), [2028, 28]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2028, 28)`, \[2028, 28\]), 100\], ?U90)

- md:eval\_args(\[md:native(`sub(2028, 28)`, \[2028, 28\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2028, 28)`, \[2028, 28\]), ?V90)

- md:eval(md:native(`sub(2028, 28)`, \[2028, 28\]), 2000)

### md:all\_native(\[2028, 28\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2028, 19)), 20), 5), 6), 15), 30)`, \[2028, 20, 5, 6\]))

- md:is(20, md:native(`mod(add(sub(sub(add(mul(19, mod(2028, 19)), 20), 5), 6), 15), 30)`, \[2028, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2028, 19)), 20), 5), 6), 15), 30)`, \[2028, 20, 5, 6\]), ?W90)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2028, 19)), 20), 5), 6), 15), 30)`, \[2028, 20, 5, 6\]), 20)

### md:all\_native(\[2028, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2029, 100)`, \[2029\]))

- md:is(29, md:native(`mod(2029, 100)`, \[2029\]))

### md:eval(md:native(`mod(2029, 100)`, \[2029\]), ?X90)

- md:eval(md:native(`mod(2029, 100)`, \[2029\]), 29)

### md:all\_native(\[2029\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2029, 29), [2029, 29]), 100)`)

- md:is(20, `div(struct('md:native', sub(2029, 29), [2029, 29]), 100)`)

### md:eval(`div(struct('md:native', sub(2029, 29), [2029, 29]), 100)`, ?Y90)

- md:eval(`div(struct('md:native', sub(2029, 29), [2029, 29]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2029, 29)`, \[2029, 29\]), 100\], ?Z90)

- md:eval\_args(\[md:native(`sub(2029, 29)`, \[2029, 29\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2029, 29)`, \[2029, 29\]), ?A91)

- md:eval(md:native(`sub(2029, 29)`, \[2029, 29\]), 2000)

### md:all\_native(\[2029, 29\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2029, 19)), 20), 5), 6), 15), 30)`, \[2029, 20, 5, 6\]))

- md:is(9, md:native(`mod(add(sub(sub(add(mul(19, mod(2029, 19)), 20), 5), 6), 15), 30)`, \[2029, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2029, 19)), 20), 5), 6), 15), 30)`, \[2029, 20, 5, 6\]), ?B91)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2029, 19)), 20), 5), 6), 15), 30)`, \[2029, 20, 5, 6\]), 9)

### md:all\_native(\[2029, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2030, 100)`, \[2030\]))

- md:is(30, md:native(`mod(2030, 100)`, \[2030\]))

### md:eval(md:native(`mod(2030, 100)`, \[2030\]), ?C91)

- md:eval(md:native(`mod(2030, 100)`, \[2030\]), 30)

### md:all\_native(\[2030\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2030, 30), [2030, 30]), 100)`)

- md:is(20, `div(struct('md:native', sub(2030, 30), [2030, 30]), 100)`)

### md:eval(`div(struct('md:native', sub(2030, 30), [2030, 30]), 100)`, ?D91)

- md:eval(`div(struct('md:native', sub(2030, 30), [2030, 30]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2030, 30)`, \[2030, 30\]), 100\], ?E91)

- md:eval\_args(\[md:native(`sub(2030, 30)`, \[2030, 30\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2030, 30)`, \[2030, 30\]), ?F91)

- md:eval(md:native(`sub(2030, 30)`, \[2030, 30\]), 2000)

### md:all\_native(\[2030, 30\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2030, 19)), 20), 5), 6), 15), 30)`, \[2030, 20, 5, 6\]))

- md:is(28, md:native(`mod(add(sub(sub(add(mul(19, mod(2030, 19)), 20), 5), 6), 15), 30)`, \[2030, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2030, 19)), 20), 5), 6), 15), 30)`, \[2030, 20, 5, 6\]), ?G91)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2030, 19)), 20), 5), 6), 15), 30)`, \[2030, 20, 5, 6\]), 28)

### md:all\_native(\[2030, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2031, 100)`, \[2031\]))

- md:is(31, md:native(`mod(2031, 100)`, \[2031\]))

### md:eval(md:native(`mod(2031, 100)`, \[2031\]), ?H91)

- md:eval(md:native(`mod(2031, 100)`, \[2031\]), 31)

### md:all\_native(\[2031\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2031, 31), [2031, 31]), 100)`)

- md:is(20, `div(struct('md:native', sub(2031, 31), [2031, 31]), 100)`)

### md:eval(`div(struct('md:native', sub(2031, 31), [2031, 31]), 100)`, ?I91)

- md:eval(`div(struct('md:native', sub(2031, 31), [2031, 31]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2031, 31)`, \[2031, 31\]), 100\], ?J91)

- md:eval\_args(\[md:native(`sub(2031, 31)`, \[2031, 31\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2031, 31)`, \[2031, 31\]), ?K91)

- md:eval(md:native(`sub(2031, 31)`, \[2031, 31\]), 2000)

### md:all\_native(\[2031, 31\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2031, 19)), 20), 5), 6), 15), 30)`, \[2031, 20, 5, 6\]))

- md:is(17, md:native(`mod(add(sub(sub(add(mul(19, mod(2031, 19)), 20), 5), 6), 15), 30)`, \[2031, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2031, 19)), 20), 5), 6), 15), 30)`, \[2031, 20, 5, 6\]), ?L91)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2031, 19)), 20), 5), 6), 15), 30)`, \[2031, 20, 5, 6\]), 17)

### md:all\_native(\[2031, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2032, 100)`, \[2032\]))

- md:is(32, md:native(`mod(2032, 100)`, \[2032\]))

### md:eval(md:native(`mod(2032, 100)`, \[2032\]), ?M91)

- md:eval(md:native(`mod(2032, 100)`, \[2032\]), 32)

### md:all\_native(\[2032\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2032, 32), [2032, 32]), 100)`)

- md:is(20, `div(struct('md:native', sub(2032, 32), [2032, 32]), 100)`)

### md:eval(`div(struct('md:native', sub(2032, 32), [2032, 32]), 100)`, ?N91)

- md:eval(`div(struct('md:native', sub(2032, 32), [2032, 32]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2032, 32)`, \[2032, 32\]), 100\], ?O91)

- md:eval\_args(\[md:native(`sub(2032, 32)`, \[2032, 32\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2032, 32)`, \[2032, 32\]), ?P91)

- md:eval(md:native(`sub(2032, 32)`, \[2032, 32\]), 2000)

### md:all\_native(\[2032, 32\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2032, 19)), 20), 5), 6), 15), 30)`, \[2032, 20, 5, 6\]))

- md:is(6, md:native(`mod(add(sub(sub(add(mul(19, mod(2032, 19)), 20), 5), 6), 15), 30)`, \[2032, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2032, 19)), 20), 5), 6), 15), 30)`, \[2032, 20, 5, 6\]), ?Q91)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2032, 19)), 20), 5), 6), 15), 30)`, \[2032, 20, 5, 6\]), 6)

### md:all\_native(\[2032, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2033, 100)`, \[2033\]))

- md:is(33, md:native(`mod(2033, 100)`, \[2033\]))

### md:eval(md:native(`mod(2033, 100)`, \[2033\]), ?R91)

- md:eval(md:native(`mod(2033, 100)`, \[2033\]), 33)

### md:all\_native(\[2033\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2033, 33), [2033, 33]), 100)`)

- md:is(20, `div(struct('md:native', sub(2033, 33), [2033, 33]), 100)`)

### md:eval(`div(struct('md:native', sub(2033, 33), [2033, 33]), 100)`, ?S91)

- md:eval(`div(struct('md:native', sub(2033, 33), [2033, 33]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2033, 33)`, \[2033, 33\]), 100\], ?T91)

- md:eval\_args(\[md:native(`sub(2033, 33)`, \[2033, 33\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2033, 33)`, \[2033, 33\]), ?U91)

- md:eval(md:native(`sub(2033, 33)`, \[2033, 33\]), 2000)

### md:all\_native(\[2033, 33\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2033, 19)), 20), 5), 6), 15), 30)`, \[2033, 20, 5, 6\]))

- md:is(24, md:native(`mod(add(sub(sub(add(mul(19, mod(2033, 19)), 20), 5), 6), 15), 30)`, \[2033, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2033, 19)), 20), 5), 6), 15), 30)`, \[2033, 20, 5, 6\]), ?V91)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2033, 19)), 20), 5), 6), 15), 30)`, \[2033, 20, 5, 6\]), 24)

### md:all\_native(\[2033, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2034, 100)`, \[2034\]))

- md:is(34, md:native(`mod(2034, 100)`, \[2034\]))

### md:eval(md:native(`mod(2034, 100)`, \[2034\]), ?W91)

- md:eval(md:native(`mod(2034, 100)`, \[2034\]), 34)

### md:all\_native(\[2034\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2034, 34), [2034, 34]), 100)`)

- md:is(20, `div(struct('md:native', sub(2034, 34), [2034, 34]), 100)`)

### md:eval(`div(struct('md:native', sub(2034, 34), [2034, 34]), 100)`, ?X91)

- md:eval(`div(struct('md:native', sub(2034, 34), [2034, 34]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2034, 34)`, \[2034, 34\]), 100\], ?Y91)

- md:eval\_args(\[md:native(`sub(2034, 34)`, \[2034, 34\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2034, 34)`, \[2034, 34\]), ?Z91)

- md:eval(md:native(`sub(2034, 34)`, \[2034, 34\]), 2000)

### md:all\_native(\[2034, 34\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2034, 19)), 20), 5), 6), 15), 30)`, \[2034, 20, 5, 6\]))

- md:is(13, md:native(`mod(add(sub(sub(add(mul(19, mod(2034, 19)), 20), 5), 6), 15), 30)`, \[2034, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2034, 19)), 20), 5), 6), 15), 30)`, \[2034, 20, 5, 6\]), ?A92)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2034, 19)), 20), 5), 6), 15), 30)`, \[2034, 20, 5, 6\]), 13)

### md:all\_native(\[2034, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2035, 100)`, \[2035\]))

- md:is(35, md:native(`mod(2035, 100)`, \[2035\]))

### md:eval(md:native(`mod(2035, 100)`, \[2035\]), ?B92)

- md:eval(md:native(`mod(2035, 100)`, \[2035\]), 35)

### md:all\_native(\[2035\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2035, 35), [2035, 35]), 100)`)

- md:is(20, `div(struct('md:native', sub(2035, 35), [2035, 35]), 100)`)

### md:eval(`div(struct('md:native', sub(2035, 35), [2035, 35]), 100)`, ?C92)

- md:eval(`div(struct('md:native', sub(2035, 35), [2035, 35]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2035, 35)`, \[2035, 35\]), 100\], ?D92)

- md:eval\_args(\[md:native(`sub(2035, 35)`, \[2035, 35\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2035, 35)`, \[2035, 35\]), ?E92)

- md:eval(md:native(`sub(2035, 35)`, \[2035, 35\]), 2000)

### md:all\_native(\[2035, 35\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2035, 19)), 20), 5), 6), 15), 30)`, \[2035, 20, 5, 6\]))

- md:is(2, md:native(`mod(add(sub(sub(add(mul(19, mod(2035, 19)), 20), 5), 6), 15), 30)`, \[2035, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2035, 19)), 20), 5), 6), 15), 30)`, \[2035, 20, 5, 6\]), ?F92)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2035, 19)), 20), 5), 6), 15), 30)`, \[2035, 20, 5, 6\]), 2)

### md:all\_native(\[2035, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2036, 100)`, \[2036\]))

- md:is(36, md:native(`mod(2036, 100)`, \[2036\]))

### md:eval(md:native(`mod(2036, 100)`, \[2036\]), ?G92)

- md:eval(md:native(`mod(2036, 100)`, \[2036\]), 36)

### md:all\_native(\[2036\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2036, 36), [2036, 36]), 100)`)

- md:is(20, `div(struct('md:native', sub(2036, 36), [2036, 36]), 100)`)

### md:eval(`div(struct('md:native', sub(2036, 36), [2036, 36]), 100)`, ?H92)

- md:eval(`div(struct('md:native', sub(2036, 36), [2036, 36]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2036, 36)`, \[2036, 36\]), 100\], ?I92)

- md:eval\_args(\[md:native(`sub(2036, 36)`, \[2036, 36\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2036, 36)`, \[2036, 36\]), ?J92)

- md:eval(md:native(`sub(2036, 36)`, \[2036, 36\]), 2000)

### md:all\_native(\[2036, 36\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2036, 19)), 20), 5), 6), 15), 30)`, \[2036, 20, 5, 6\]))

- md:is(21, md:native(`mod(add(sub(sub(add(mul(19, mod(2036, 19)), 20), 5), 6), 15), 30)`, \[2036, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2036, 19)), 20), 5), 6), 15), 30)`, \[2036, 20, 5, 6\]), ?K92)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2036, 19)), 20), 5), 6), 15), 30)`, \[2036, 20, 5, 6\]), 21)

### md:all\_native(\[2036, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2037, 100)`, \[2037\]))

- md:is(37, md:native(`mod(2037, 100)`, \[2037\]))

### md:eval(md:native(`mod(2037, 100)`, \[2037\]), ?L92)

- md:eval(md:native(`mod(2037, 100)`, \[2037\]), 37)

### md:all\_native(\[2037\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2037, 37), [2037, 37]), 100)`)

- md:is(20, `div(struct('md:native', sub(2037, 37), [2037, 37]), 100)`)

### md:eval(`div(struct('md:native', sub(2037, 37), [2037, 37]), 100)`, ?M92)

- md:eval(`div(struct('md:native', sub(2037, 37), [2037, 37]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2037, 37)`, \[2037, 37\]), 100\], ?N92)

- md:eval\_args(\[md:native(`sub(2037, 37)`, \[2037, 37\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2037, 37)`, \[2037, 37\]), ?O92)

- md:eval(md:native(`sub(2037, 37)`, \[2037, 37\]), 2000)

### md:all\_native(\[2037, 37\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2037, 19)), 20), 5), 6), 15), 30)`, \[2037, 20, 5, 6\]))

- md:is(10, md:native(`mod(add(sub(sub(add(mul(19, mod(2037, 19)), 20), 5), 6), 15), 30)`, \[2037, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2037, 19)), 20), 5), 6), 15), 30)`, \[2037, 20, 5, 6\]), ?P92)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2037, 19)), 20), 5), 6), 15), 30)`, \[2037, 20, 5, 6\]), 10)

### md:all\_native(\[2037, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2038, 100)`, \[2038\]))

- md:is(38, md:native(`mod(2038, 100)`, \[2038\]))

### md:eval(md:native(`mod(2038, 100)`, \[2038\]), ?Q92)

- md:eval(md:native(`mod(2038, 100)`, \[2038\]), 38)

### md:all\_native(\[2038\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2038, 38), [2038, 38]), 100)`)

- md:is(20, `div(struct('md:native', sub(2038, 38), [2038, 38]), 100)`)

### md:eval(`div(struct('md:native', sub(2038, 38), [2038, 38]), 100)`, ?R92)

- md:eval(`div(struct('md:native', sub(2038, 38), [2038, 38]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2038, 38)`, \[2038, 38\]), 100\], ?S92)

- md:eval\_args(\[md:native(`sub(2038, 38)`, \[2038, 38\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2038, 38)`, \[2038, 38\]), ?T92)

- md:eval(md:native(`sub(2038, 38)`, \[2038, 38\]), 2000)

### md:all\_native(\[2038, 38\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2038, 19)), 20), 5), 6), 15), 30)`, \[2038, 20, 5, 6\]))

- md:is(29, md:native(`mod(add(sub(sub(add(mul(19, mod(2038, 19)), 20), 5), 6), 15), 30)`, \[2038, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2038, 19)), 20), 5), 6), 15), 30)`, \[2038, 20, 5, 6\]), ?U92)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2038, 19)), 20), 5), 6), 15), 30)`, \[2038, 20, 5, 6\]), 29)

### md:all\_native(\[2038, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2039, 100)`, \[2039\]))

- md:is(39, md:native(`mod(2039, 100)`, \[2039\]))

### md:eval(md:native(`mod(2039, 100)`, \[2039\]), ?V92)

- md:eval(md:native(`mod(2039, 100)`, \[2039\]), 39)

### md:all\_native(\[2039\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2039, 39), [2039, 39]), 100)`)

- md:is(20, `div(struct('md:native', sub(2039, 39), [2039, 39]), 100)`)

### md:eval(`div(struct('md:native', sub(2039, 39), [2039, 39]), 100)`, ?W92)

- md:eval(`div(struct('md:native', sub(2039, 39), [2039, 39]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2039, 39)`, \[2039, 39\]), 100\], ?X92)

- md:eval\_args(\[md:native(`sub(2039, 39)`, \[2039, 39\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2039, 39)`, \[2039, 39\]), ?Y92)

- md:eval(md:native(`sub(2039, 39)`, \[2039, 39\]), 2000)

### md:all\_native(\[2039, 39\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2039, 19)), 20), 5), 6), 15), 30)`, \[2039, 20, 5, 6\]))

- md:is(18, md:native(`mod(add(sub(sub(add(mul(19, mod(2039, 19)), 20), 5), 6), 15), 30)`, \[2039, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2039, 19)), 20), 5), 6), 15), 30)`, \[2039, 20, 5, 6\]), ?Z92)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2039, 19)), 20), 5), 6), 15), 30)`, \[2039, 20, 5, 6\]), 18)

### md:all\_native(\[2039, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2040, 100)`, \[2040\]))

- md:is(40, md:native(`mod(2040, 100)`, \[2040\]))

### md:eval(md:native(`mod(2040, 100)`, \[2040\]), ?A93)

- md:eval(md:native(`mod(2040, 100)`, \[2040\]), 40)

### md:all\_native(\[2040\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2040, 40), [2040, 40]), 100)`)

- md:is(20, `div(struct('md:native', sub(2040, 40), [2040, 40]), 100)`)

### md:eval(`div(struct('md:native', sub(2040, 40), [2040, 40]), 100)`, ?B93)

- md:eval(`div(struct('md:native', sub(2040, 40), [2040, 40]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2040, 40)`, \[2040, 40\]), 100\], ?C93)

- md:eval\_args(\[md:native(`sub(2040, 40)`, \[2040, 40\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2040, 40)`, \[2040, 40\]), ?D93)

- md:eval(md:native(`sub(2040, 40)`, \[2040, 40\]), 2000)

### md:all\_native(\[2040, 40\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2040, 19)), 20), 5), 6), 15), 30)`, \[2040, 20, 5, 6\]))

- md:is(7, md:native(`mod(add(sub(sub(add(mul(19, mod(2040, 19)), 20), 5), 6), 15), 30)`, \[2040, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2040, 19)), 20), 5), 6), 15), 30)`, \[2040, 20, 5, 6\]), ?E93)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2040, 19)), 20), 5), 6), 15), 30)`, \[2040, 20, 5, 6\]), 7)

### md:all\_native(\[2040, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2041, 100)`, \[2041\]))

- md:is(41, md:native(`mod(2041, 100)`, \[2041\]))

### md:eval(md:native(`mod(2041, 100)`, \[2041\]), ?F93)

- md:eval(md:native(`mod(2041, 100)`, \[2041\]), 41)

### md:all\_native(\[2041\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2041, 41), [2041, 41]), 100)`)

- md:is(20, `div(struct('md:native', sub(2041, 41), [2041, 41]), 100)`)

### md:eval(`div(struct('md:native', sub(2041, 41), [2041, 41]), 100)`, ?G93)

- md:eval(`div(struct('md:native', sub(2041, 41), [2041, 41]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2041, 41)`, \[2041, 41\]), 100\], ?H93)

- md:eval\_args(\[md:native(`sub(2041, 41)`, \[2041, 41\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2041, 41)`, \[2041, 41\]), ?I93)

- md:eval(md:native(`sub(2041, 41)`, \[2041, 41\]), 2000)

### md:all\_native(\[2041, 41\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2041, 19)), 20), 5), 6), 15), 30)`, \[2041, 20, 5, 6\]))

- md:is(26, md:native(`mod(add(sub(sub(add(mul(19, mod(2041, 19)), 20), 5), 6), 15), 30)`, \[2041, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2041, 19)), 20), 5), 6), 15), 30)`, \[2041, 20, 5, 6\]), ?J93)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2041, 19)), 20), 5), 6), 15), 30)`, \[2041, 20, 5, 6\]), 26)

### md:all\_native(\[2041, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2042, 100)`, \[2042\]))

- md:is(42, md:native(`mod(2042, 100)`, \[2042\]))

### md:eval(md:native(`mod(2042, 100)`, \[2042\]), ?K93)

- md:eval(md:native(`mod(2042, 100)`, \[2042\]), 42)

### md:all\_native(\[2042\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2042, 42), [2042, 42]), 100)`)

- md:is(20, `div(struct('md:native', sub(2042, 42), [2042, 42]), 100)`)

### md:eval(`div(struct('md:native', sub(2042, 42), [2042, 42]), 100)`, ?L93)

- md:eval(`div(struct('md:native', sub(2042, 42), [2042, 42]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2042, 42)`, \[2042, 42\]), 100\], ?M93)

- md:eval\_args(\[md:native(`sub(2042, 42)`, \[2042, 42\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2042, 42)`, \[2042, 42\]), ?N93)

- md:eval(md:native(`sub(2042, 42)`, \[2042, 42\]), 2000)

### md:all\_native(\[2042, 42\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2042, 19)), 20), 5), 6), 15), 30)`, \[2042, 20, 5, 6\]))

- md:is(15, md:native(`mod(add(sub(sub(add(mul(19, mod(2042, 19)), 20), 5), 6), 15), 30)`, \[2042, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2042, 19)), 20), 5), 6), 15), 30)`, \[2042, 20, 5, 6\]), ?O93)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2042, 19)), 20), 5), 6), 15), 30)`, \[2042, 20, 5, 6\]), 15)

### md:all\_native(\[2042, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2043, 100)`, \[2043\]))

- md:is(43, md:native(`mod(2043, 100)`, \[2043\]))

### md:eval(md:native(`mod(2043, 100)`, \[2043\]), ?P93)

- md:eval(md:native(`mod(2043, 100)`, \[2043\]), 43)

### md:all\_native(\[2043\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2043, 43), [2043, 43]), 100)`)

- md:is(20, `div(struct('md:native', sub(2043, 43), [2043, 43]), 100)`)

### md:eval(`div(struct('md:native', sub(2043, 43), [2043, 43]), 100)`, ?Q93)

- md:eval(`div(struct('md:native', sub(2043, 43), [2043, 43]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2043, 43)`, \[2043, 43\]), 100\], ?R93)

- md:eval\_args(\[md:native(`sub(2043, 43)`, \[2043, 43\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2043, 43)`, \[2043, 43\]), ?S93)

- md:eval(md:native(`sub(2043, 43)`, \[2043, 43\]), 2000)

### md:all\_native(\[2043, 43\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2043, 19)), 20), 5), 6), 15), 30)`, \[2043, 20, 5, 6\]))

- md:is(4, md:native(`mod(add(sub(sub(add(mul(19, mod(2043, 19)), 20), 5), 6), 15), 30)`, \[2043, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2043, 19)), 20), 5), 6), 15), 30)`, \[2043, 20, 5, 6\]), ?T93)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2043, 19)), 20), 5), 6), 15), 30)`, \[2043, 20, 5, 6\]), 4)

### md:all\_native(\[2043, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2044, 100)`, \[2044\]))

- md:is(44, md:native(`mod(2044, 100)`, \[2044\]))

### md:eval(md:native(`mod(2044, 100)`, \[2044\]), ?U93)

- md:eval(md:native(`mod(2044, 100)`, \[2044\]), 44)

### md:all\_native(\[2044\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2044, 44), [2044, 44]), 100)`)

- md:is(20, `div(struct('md:native', sub(2044, 44), [2044, 44]), 100)`)

### md:eval(`div(struct('md:native', sub(2044, 44), [2044, 44]), 100)`, ?V93)

- md:eval(`div(struct('md:native', sub(2044, 44), [2044, 44]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2044, 44)`, \[2044, 44\]), 100\], ?W93)

- md:eval\_args(\[md:native(`sub(2044, 44)`, \[2044, 44\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2044, 44)`, \[2044, 44\]), ?X93)

- md:eval(md:native(`sub(2044, 44)`, \[2044, 44\]), 2000)

### md:all\_native(\[2044, 44\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2044, 19)), 20), 5), 6), 15), 30)`, \[2044, 20, 5, 6\]))

- md:is(23, md:native(`mod(add(sub(sub(add(mul(19, mod(2044, 19)), 20), 5), 6), 15), 30)`, \[2044, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2044, 19)), 20), 5), 6), 15), 30)`, \[2044, 20, 5, 6\]), ?Y93)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2044, 19)), 20), 5), 6), 15), 30)`, \[2044, 20, 5, 6\]), 23)

### md:all\_native(\[2044, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2045, 100)`, \[2045\]))

- md:is(45, md:native(`mod(2045, 100)`, \[2045\]))

### md:eval(md:native(`mod(2045, 100)`, \[2045\]), ?Z93)

- md:eval(md:native(`mod(2045, 100)`, \[2045\]), 45)

### md:all\_native(\[2045\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2045, 45), [2045, 45]), 100)`)

- md:is(20, `div(struct('md:native', sub(2045, 45), [2045, 45]), 100)`)

### md:eval(`div(struct('md:native', sub(2045, 45), [2045, 45]), 100)`, ?A94)

- md:eval(`div(struct('md:native', sub(2045, 45), [2045, 45]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2045, 45)`, \[2045, 45\]), 100\], ?B94)

- md:eval\_args(\[md:native(`sub(2045, 45)`, \[2045, 45\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2045, 45)`, \[2045, 45\]), ?C94)

- md:eval(md:native(`sub(2045, 45)`, \[2045, 45\]), 2000)

### md:all\_native(\[2045, 45\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2045, 19)), 20), 5), 6), 15), 30)`, \[2045, 20, 5, 6\]))

- md:is(12, md:native(`mod(add(sub(sub(add(mul(19, mod(2045, 19)), 20), 5), 6), 15), 30)`, \[2045, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2045, 19)), 20), 5), 6), 15), 30)`, \[2045, 20, 5, 6\]), ?D94)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2045, 19)), 20), 5), 6), 15), 30)`, \[2045, 20, 5, 6\]), 12)

### md:all\_native(\[2045, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2046, 100)`, \[2046\]))

- md:is(46, md:native(`mod(2046, 100)`, \[2046\]))

### md:eval(md:native(`mod(2046, 100)`, \[2046\]), ?E94)

- md:eval(md:native(`mod(2046, 100)`, \[2046\]), 46)

### md:all\_native(\[2046\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2046, 46), [2046, 46]), 100)`)

- md:is(20, `div(struct('md:native', sub(2046, 46), [2046, 46]), 100)`)

### md:eval(`div(struct('md:native', sub(2046, 46), [2046, 46]), 100)`, ?F94)

- md:eval(`div(struct('md:native', sub(2046, 46), [2046, 46]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2046, 46)`, \[2046, 46\]), 100\], ?G94)

- md:eval\_args(\[md:native(`sub(2046, 46)`, \[2046, 46\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2046, 46)`, \[2046, 46\]), ?H94)

- md:eval(md:native(`sub(2046, 46)`, \[2046, 46\]), 2000)

### md:all\_native(\[2046, 46\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2046, 19)), 20), 5), 6), 15), 30)`, \[2046, 20, 5, 6\]))

- md:is(1, md:native(`mod(add(sub(sub(add(mul(19, mod(2046, 19)), 20), 5), 6), 15), 30)`, \[2046, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2046, 19)), 20), 5), 6), 15), 30)`, \[2046, 20, 5, 6\]), ?I94)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2046, 19)), 20), 5), 6), 15), 30)`, \[2046, 20, 5, 6\]), 1)

### md:all\_native(\[2046, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2047, 100)`, \[2047\]))

- md:is(47, md:native(`mod(2047, 100)`, \[2047\]))

### md:eval(md:native(`mod(2047, 100)`, \[2047\]), ?J94)

- md:eval(md:native(`mod(2047, 100)`, \[2047\]), 47)

### md:all\_native(\[2047\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2047, 47), [2047, 47]), 100)`)

- md:is(20, `div(struct('md:native', sub(2047, 47), [2047, 47]), 100)`)

### md:eval(`div(struct('md:native', sub(2047, 47), [2047, 47]), 100)`, ?K94)

- md:eval(`div(struct('md:native', sub(2047, 47), [2047, 47]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2047, 47)`, \[2047, 47\]), 100\], ?L94)

- md:eval\_args(\[md:native(`sub(2047, 47)`, \[2047, 47\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2047, 47)`, \[2047, 47\]), ?M94)

- md:eval(md:native(`sub(2047, 47)`, \[2047, 47\]), 2000)

### md:all\_native(\[2047, 47\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2047, 19)), 20), 5), 6), 15), 30)`, \[2047, 20, 5, 6\]))

- md:is(20, md:native(`mod(add(sub(sub(add(mul(19, mod(2047, 19)), 20), 5), 6), 15), 30)`, \[2047, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2047, 19)), 20), 5), 6), 15), 30)`, \[2047, 20, 5, 6\]), ?N94)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2047, 19)), 20), 5), 6), 15), 30)`, \[2047, 20, 5, 6\]), 20)

### md:all\_native(\[2047, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2048, 100)`, \[2048\]))

- md:is(48, md:native(`mod(2048, 100)`, \[2048\]))

### md:eval(md:native(`mod(2048, 100)`, \[2048\]), ?O94)

- md:eval(md:native(`mod(2048, 100)`, \[2048\]), 48)

### md:all\_native(\[2048\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2048, 48), [2048, 48]), 100)`)

- md:is(20, `div(struct('md:native', sub(2048, 48), [2048, 48]), 100)`)

### md:eval(`div(struct('md:native', sub(2048, 48), [2048, 48]), 100)`, ?P94)

- md:eval(`div(struct('md:native', sub(2048, 48), [2048, 48]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2048, 48)`, \[2048, 48\]), 100\], ?Q94)

- md:eval\_args(\[md:native(`sub(2048, 48)`, \[2048, 48\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2048, 48)`, \[2048, 48\]), ?R94)

- md:eval(md:native(`sub(2048, 48)`, \[2048, 48\]), 2000)

### md:all\_native(\[2048, 48\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2048, 19)), 20), 5), 6), 15), 30)`, \[2048, 20, 5, 6\]))

- md:is(9, md:native(`mod(add(sub(sub(add(mul(19, mod(2048, 19)), 20), 5), 6), 15), 30)`, \[2048, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2048, 19)), 20), 5), 6), 15), 30)`, \[2048, 20, 5, 6\]), ?S94)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2048, 19)), 20), 5), 6), 15), 30)`, \[2048, 20, 5, 6\]), 9)

### md:all\_native(\[2048, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2049, 100)`, \[2049\]))

- md:is(49, md:native(`mod(2049, 100)`, \[2049\]))

### md:eval(md:native(`mod(2049, 100)`, \[2049\]), ?T94)

- md:eval(md:native(`mod(2049, 100)`, \[2049\]), 49)

### md:all\_native(\[2049\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2049, 49), [2049, 49]), 100)`)

- md:is(20, `div(struct('md:native', sub(2049, 49), [2049, 49]), 100)`)

### md:eval(`div(struct('md:native', sub(2049, 49), [2049, 49]), 100)`, ?U94)

- md:eval(`div(struct('md:native', sub(2049, 49), [2049, 49]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2049, 49)`, \[2049, 49\]), 100\], ?V94)

- md:eval\_args(\[md:native(`sub(2049, 49)`, \[2049, 49\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2049, 49)`, \[2049, 49\]), ?W94)

- md:eval(md:native(`sub(2049, 49)`, \[2049, 49\]), 2000)

### md:all\_native(\[2049, 49\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2049, 19)), 20), 5), 6), 15), 30)`, \[2049, 20, 5, 6\]))

- md:is(28, md:native(`mod(add(sub(sub(add(mul(19, mod(2049, 19)), 20), 5), 6), 15), 30)`, \[2049, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2049, 19)), 20), 5), 6), 15), 30)`, \[2049, 20, 5, 6\]), ?X94)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2049, 19)), 20), 5), 6), 15), 30)`, \[2049, 20, 5, 6\]), 28)

### md:all\_native(\[2049, 20, 5, 6\])

Yes.

### md:is(?A86, md:native(`mod(2050, 100)`, \[2050\]))

- md:is(50, md:native(`mod(2050, 100)`, \[2050\]))

### md:eval(md:native(`mod(2050, 100)`, \[2050\]), ?Y94)

- md:eval(md:native(`mod(2050, 100)`, \[2050\]), 50)

### md:all\_native(\[2050\])

Yes.

### md:is(?C86, `div(struct('md:native', sub(2050, 50), [2050, 50]), 100)`)

- md:is(20, `div(struct('md:native', sub(2050, 50), [2050, 50]), 100)`)

### md:eval(`div(struct('md:native', sub(2050, 50), [2050, 50]), 100)`, ?Z94)

- md:eval(`div(struct('md:native', sub(2050, 50), [2050, 50]), 100)`, 20)

### md:eval\_args(\[md:native(`sub(2050, 50)`, \[2050, 50\]), 100\], ?A95)

- md:eval\_args(\[md:native(`sub(2050, 50)`, \[2050, 50\]), 100\], \[2000, 100\])

### md:eval(md:native(`sub(2050, 50)`, \[2050, 50\]), ?B95)

- md:eval(md:native(`sub(2050, 50)`, \[2050, 50\]), 2000)

### md:all\_native(\[2050, 50\])

Yes.

### md:is(?M89, md:native(`mod(add(sub(sub(add(mul(19, mod(2050, 19)), 20), 5), 6), 15), 30)`, \[2050, 20, 5, 6\]))

- md:is(17, md:native(`mod(add(sub(sub(add(mul(19, mod(2050, 19)), 20), 5), 6), 15), 30)`, \[2050, 20, 5, 6\]))

### md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2050, 19)), 20), 5), 6), 15), 30)`, \[2050, 20, 5, 6\]), ?C95)

- md:eval(md:native(`mod(add(sub(sub(add(mul(19, mod(2050, 19)), 20), 5), 6), 15), 30)`, \[2050, 20, 5, 6\]), 17)

### md:all\_native(\[2050, 20, 5, 6\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 0)`, \[2021, 0, 0\]))

- md:is(2021, md:native(`add(add(2021, mul(10, 0)), 0)`, \[2021, 0, 0\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 0)`, \[2021, 0, 0\]), ?E95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 0)`, \[2021, 0, 0\]), 2021)

### md:all\_native(\[2021, 0, 0\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 1)`, \[2021, 0, 1\]))

- md:is(2022, md:native(`add(add(2021, mul(10, 0)), 1)`, \[2021, 0, 1\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 1)`, \[2021, 0, 1\]), ?F95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 1)`, \[2021, 0, 1\]), 2022)

### md:all\_native(\[2021, 0, 1\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 2)`, \[2021, 0, 2\]))

- md:is(2023, md:native(`add(add(2021, mul(10, 0)), 2)`, \[2021, 0, 2\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 2)`, \[2021, 0, 2\]), ?G95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 2)`, \[2021, 0, 2\]), 2023)

### md:all\_native(\[2021, 0, 2\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 3)`, \[2021, 0, 3\]))

- md:is(2024, md:native(`add(add(2021, mul(10, 0)), 3)`, \[2021, 0, 3\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 3)`, \[2021, 0, 3\]), ?H95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 3)`, \[2021, 0, 3\]), 2024)

### md:all\_native(\[2021, 0, 3\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 4)`, \[2021, 0, 4\]))

- md:is(2025, md:native(`add(add(2021, mul(10, 0)), 4)`, \[2021, 0, 4\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 4)`, \[2021, 0, 4\]), ?I95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 4)`, \[2021, 0, 4\]), 2025)

### md:all\_native(\[2021, 0, 4\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 5)`, \[2021, 0, 5\]))

- md:is(2026, md:native(`add(add(2021, mul(10, 0)), 5)`, \[2021, 0, 5\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 5)`, \[2021, 0, 5\]), ?J95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 5)`, \[2021, 0, 5\]), 2026)

### md:all\_native(\[2021, 0, 5\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 6)`, \[2021, 0, 6\]))

- md:is(2027, md:native(`add(add(2021, mul(10, 0)), 6)`, \[2021, 0, 6\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 6)`, \[2021, 0, 6\]), ?K95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 6)`, \[2021, 0, 6\]), 2027)

### md:all\_native(\[2021, 0, 6\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 7)`, \[2021, 0, 7\]))

- md:is(2028, md:native(`add(add(2021, mul(10, 0)), 7)`, \[2021, 0, 7\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 7)`, \[2021, 0, 7\]), ?L95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 7)`, \[2021, 0, 7\]), 2028)

### md:all\_native(\[2021, 0, 7\])

Yes.

### md:all\_native(\[7\])

Yes.

### md:number(8)

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 8)`, \[2021, 0, 8\]))

- md:is(2029, md:native(`add(add(2021, mul(10, 0)), 8)`, \[2021, 0, 8\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 8)`, \[2021, 0, 8\]), ?M95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 8)`, \[2021, 0, 8\]), 2029)

### md:all\_native(\[2021, 0, 8\])

Yes.

### md:all\_native(\[8\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 0)), 9)`, \[2021, 0, 9\]))

- md:is(2030, md:native(`add(add(2021, mul(10, 0)), 9)`, \[2021, 0, 9\]))

### md:eval(md:native(`add(add(2021, mul(10, 0)), 9)`, \[2021, 0, 9\]), ?N95)

- md:eval(md:native(`add(add(2021, mul(10, 0)), 9)`, \[2021, 0, 9\]), 2030)

### md:all\_native(\[2021, 0, 9\])

Yes.

### md:all\_native(\[9\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 0)`, \[2021, 1, 0\]))

- md:is(2031, md:native(`add(add(2021, mul(10, 1)), 0)`, \[2021, 1, 0\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 0)`, \[2021, 1, 0\]), ?O95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 0)`, \[2021, 1, 0\]), 2031)

### md:all\_native(\[2021, 1, 0\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 1)`, \[2021, 1, 1\]))

- md:is(2032, md:native(`add(add(2021, mul(10, 1)), 1)`, \[2021, 1, 1\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 1)`, \[2021, 1, 1\]), ?P95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 1)`, \[2021, 1, 1\]), 2032)

### md:all\_native(\[2021, 1, 1\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 2)`, \[2021, 1, 2\]))

- md:is(2033, md:native(`add(add(2021, mul(10, 1)), 2)`, \[2021, 1, 2\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 2)`, \[2021, 1, 2\]), ?Q95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 2)`, \[2021, 1, 2\]), 2033)

### md:all\_native(\[2021, 1, 2\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 3)`, \[2021, 1, 3\]))

- md:is(2034, md:native(`add(add(2021, mul(10, 1)), 3)`, \[2021, 1, 3\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 3)`, \[2021, 1, 3\]), ?R95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 3)`, \[2021, 1, 3\]), 2034)

### md:all\_native(\[2021, 1, 3\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 4)`, \[2021, 1, 4\]))

- md:is(2035, md:native(`add(add(2021, mul(10, 1)), 4)`, \[2021, 1, 4\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 4)`, \[2021, 1, 4\]), ?S95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 4)`, \[2021, 1, 4\]), 2035)

### md:all\_native(\[2021, 1, 4\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 5)`, \[2021, 1, 5\]))

- md:is(2036, md:native(`add(add(2021, mul(10, 1)), 5)`, \[2021, 1, 5\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 5)`, \[2021, 1, 5\]), ?T95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 5)`, \[2021, 1, 5\]), 2036)

### md:all\_native(\[2021, 1, 5\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 6)`, \[2021, 1, 6\]))

- md:is(2037, md:native(`add(add(2021, mul(10, 1)), 6)`, \[2021, 1, 6\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 6)`, \[2021, 1, 6\]), ?U95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 6)`, \[2021, 1, 6\]), 2037)

### md:all\_native(\[2021, 1, 6\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 7)`, \[2021, 1, 7\]))

- md:is(2038, md:native(`add(add(2021, mul(10, 1)), 7)`, \[2021, 1, 7\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 7)`, \[2021, 1, 7\]), ?V95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 7)`, \[2021, 1, 7\]), 2038)

### md:all\_native(\[2021, 1, 7\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 8)`, \[2021, 1, 8\]))

- md:is(2039, md:native(`add(add(2021, mul(10, 1)), 8)`, \[2021, 1, 8\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 8)`, \[2021, 1, 8\]), ?W95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 8)`, \[2021, 1, 8\]), 2039)

### md:all\_native(\[2021, 1, 8\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 1)), 9)`, \[2021, 1, 9\]))

- md:is(2040, md:native(`add(add(2021, mul(10, 1)), 9)`, \[2021, 1, 9\]))

### md:eval(md:native(`add(add(2021, mul(10, 1)), 9)`, \[2021, 1, 9\]), ?X95)

- md:eval(md:native(`add(add(2021, mul(10, 1)), 9)`, \[2021, 1, 9\]), 2040)

### md:all\_native(\[2021, 1, 9\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 0)`, \[2021, 2, 0\]))

- md:is(2041, md:native(`add(add(2021, mul(10, 2)), 0)`, \[2021, 2, 0\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 0)`, \[2021, 2, 0\]), ?Y95)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 0)`, \[2021, 2, 0\]), 2041)

### md:all\_native(\[2021, 2, 0\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 1)`, \[2021, 2, 1\]))

- md:is(2042, md:native(`add(add(2021, mul(10, 2)), 1)`, \[2021, 2, 1\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 1)`, \[2021, 2, 1\]), ?Z95)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 1)`, \[2021, 2, 1\]), 2042)

### md:all\_native(\[2021, 2, 1\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 2)`, \[2021, 2, 2\]))

- md:is(2043, md:native(`add(add(2021, mul(10, 2)), 2)`, \[2021, 2, 2\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 2)`, \[2021, 2, 2\]), ?A96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 2)`, \[2021, 2, 2\]), 2043)

### md:all\_native(\[2021, 2, 2\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 3)`, \[2021, 2, 3\]))

- md:is(2044, md:native(`add(add(2021, mul(10, 2)), 3)`, \[2021, 2, 3\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 3)`, \[2021, 2, 3\]), ?B96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 3)`, \[2021, 2, 3\]), 2044)

### md:all\_native(\[2021, 2, 3\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 4)`, \[2021, 2, 4\]))

- md:is(2045, md:native(`add(add(2021, mul(10, 2)), 4)`, \[2021, 2, 4\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 4)`, \[2021, 2, 4\]), ?C96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 4)`, \[2021, 2, 4\]), 2045)

### md:all\_native(\[2021, 2, 4\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 5)`, \[2021, 2, 5\]))

- md:is(2046, md:native(`add(add(2021, mul(10, 2)), 5)`, \[2021, 2, 5\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 5)`, \[2021, 2, 5\]), ?D96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 5)`, \[2021, 2, 5\]), 2046)

### md:all\_native(\[2021, 2, 5\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 6)`, \[2021, 2, 6\]))

- md:is(2047, md:native(`add(add(2021, mul(10, 2)), 6)`, \[2021, 2, 6\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 6)`, \[2021, 2, 6\]), ?E96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 6)`, \[2021, 2, 6\]), 2047)

### md:all\_native(\[2021, 2, 6\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 7)`, \[2021, 2, 7\]))

- md:is(2048, md:native(`add(add(2021, mul(10, 2)), 7)`, \[2021, 2, 7\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 7)`, \[2021, 2, 7\]), ?F96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 7)`, \[2021, 2, 7\]), 2048)

### md:all\_native(\[2021, 2, 7\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 8)`, \[2021, 2, 8\]))

- md:is(2049, md:native(`add(add(2021, mul(10, 2)), 8)`, \[2021, 2, 8\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 8)`, \[2021, 2, 8\]), ?G96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 8)`, \[2021, 2, 8\]), 2049)

### md:all\_native(\[2021, 2, 8\])

Yes.

### md:is(?D95, md:native(`add(add(2021, mul(10, 2)), 9)`, \[2021, 2, 9\]))

- md:is(2050, md:native(`add(add(2021, mul(10, 2)), 9)`, \[2021, 2, 9\]))

### md:eval(md:native(`add(add(2021, mul(10, 2)), 9)`, \[2021, 2, 9\]), ?H96)

- md:eval(md:native(`add(add(2021, mul(10, 2)), 9)`, \[2021, 2, 9\]), 2050)

### md:all\_native(\[2021, 2, 9\])

Yes.

### check 1 holds(?I96, ?J96, ?K96)

- check 1 holds(2021, 4, 4)
- check 1 holds(2022, 4, 17)
- check 1 holds(2023, 4, 9)
- check 1 holds(2024, 3, 31)
- check 1 holds(2025, 4, 20)
- check 1 holds(2026, 4, 5)
- check 1 holds(2027, 3, 28)
- check 1 holds(2028, 4, 16)
- check 1 holds(2029, 4, 1)
- check 1 holds(2030, 4, 21)
- check 1 holds(2031, 4, 13)
- check 1 holds(2032, 3, 28)
- check 1 holds(2033, 4, 17)
- check 1 holds(2034, 4, 9)
- check 1 holds(2035, 3, 25)
- check 1 holds(2036, 4, 13)
- check 1 holds(2037, 4, 5)
- check 1 holds(2038, 4, 25)
- check 1 holds(2039, 4, 10)
- check 1 holds(2040, 4, 1)
- check 1 holds(2041, 4, 21)
- check 1 holds(2042, 4, 6)
- check 1 holds(2043, 3, 29)
- check 1 holds(2044, 4, 17)
- check 1 holds(2045, 4, 9)
- check 1 holds(2046, 3, 25)
- check 1 holds(2047, 4, 14)
- check 1 holds(2048, 4, 5)
- check 1 holds(2049, 4, 18)
- check 1 holds(2050, 4, 10)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 4)`, \[4, 4\]))

- md:is(35, md:native(`add(mul(31, sub(4, 3)), 4)`, \[4, 4\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 4)`, \[4, 4\]), ?M96)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 4)`, \[4, 4\]), 35)

### md:all\_native(\[4, 4\])

Yes.

### md:compare(ge, 35, 22)

Yes.

### md:order(35, 22, ?N96)

- md:order(35, 22, "\>")

### md:srl\_compare(35, 22, ?O96)

- md:srl\_compare(35, 22, "\>")

### md:compare(le, 35, 56)

Yes.

### md:order(35, 56, ?P96)

- md:order(35, 56, "\<")

### md:srl\_compare(35, 56, ?Q96)

- md:srl\_compare(35, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35), 1), 7)`, ?R96)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35), 1)`, 7\], ?S96)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35), 1)`, 7\], \[34, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35), 1)`, ?T96)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35), 1)`, 34)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35)`, 1\], ?U96)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35)`, 1\], \[35, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35)`, ?V96)

- md:eval(`add(add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))), 35)`, 35)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4)))`, 35\], ?W96)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4)))`, 35\], \[0, 35\])

### md:eval(`add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4)))`, ?X96)

- md:eval(`add(struct('md:native', mul(sub(2021, 2021), 365), [2021, 2021]), floor(div(struct('md:native', sub(2021, 2020), [2021]), 4)))`, 0)

### md:eval\_args(\[md:native(`mul(sub(2021, 2021), 365)`, \[2021, 2021\]), `floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))`\], ?Y96)

- md:eval\_args(\[md:native(`mul(sub(2021, 2021), 365)`, \[2021, 2021\]), `floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))`\], \[0, 0\])

### md:eval(md:native(`mul(sub(2021, 2021), 365)`, \[2021, 2021\]), ?Z96)

- md:eval(md:native(`mul(sub(2021, 2021), 365)`, \[2021, 2021\]), 0)

### md:all\_native(\[2021, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))`, ?A97)

- md:eval(`floor(div(struct('md:native', sub(2021, 2020), [2021]), 4))`, 0)

### md:eval\_args(\[`div(struct('md:native', sub(2021, 2020), [2021]), 4)`\], ?B97)

- md:eval\_args(\[`div(struct('md:native', sub(2021, 2020), [2021]), 4)`\], \[0.25\])

### md:eval(`div(struct('md:native', sub(2021, 2020), [2021]), 4)`, ?C97)

- md:eval(`div(struct('md:native', sub(2021, 2020), [2021]), 4)`, 0.25)

### md:eval\_args(\[md:native(`sub(2021, 2020)`, \[2021\]), 4\], ?D97)

- md:eval\_args(\[md:native(`sub(2021, 2020)`, \[2021\]), 4\], \[1, 4\])

### md:eval(md:native(`sub(2021, 2020)`, \[2021\]), ?E97)

- md:eval(md:native(`sub(2021, 2020)`, \[2021\]), 1)

### md:apply(div, \[1, 4\], ?F97)

- md:apply(div, \[1, 4\], 0.25)

### md:calculate(div, \[1, 4\], ?G97)

- md:calculate(div, \[1, 4\], 0.25)

### md:srl\_calculate(div, `decimal(1, 0)`, `decimal(4, 0)`, `decimal(H97, I97)`)

- md:srl\_calculate(div, `decimal(1, 0)`, `decimal(4, 0)`, 0.25)

### md:srl\_decimal\_places(4, 1, ?J97)

- md:srl\_decimal\_places(4, 1, 2)

### md:srl\_decimal\_precision(1, 1, 4, 2, 0, ?K97)

- md:srl\_decimal\_precision(1, 1, 4, 2, 0, 2)

### md:srl\_decimal\_round(25, 0, 4, ?L97)

- md:srl\_decimal\_round(25, 0, 4, 25)

### md:srl\_decimal\_round\_(-4, 25, ?M97)

- md:srl\_decimal\_round\_(-4, 25, 25)

### md:srl\_decimal\_quotient\_sign(1, 4, 25, ?N97)

- md:srl\_decimal\_quotient\_sign(1, 4, 25, 25)

### md:srl\_float\_operand(`decimal(1, 0)`)

No.

### md:shortest(25, 2, ?O97)

- md:shortest(25, 2, 0.25)

### md:apply(floor, \[0.25\], ?P97)

- md:apply(floor, \[0.25\], 0)

### md:calculate(floor, \[0.25\], ?Q97)

- md:calculate(floor, \[0.25\], 0)

### md:srl\_unary(floor, 0.25, ?R97)

- md:srl\_unary(floor, 0.25, 0)

### md:srl\_float\_operand(0.25)

No.

### md:apply(add, \[0, 0\], ?S97)

- md:apply(add, \[0, 0\], 0)

### md:calculate(add, \[0, 0\], ?T97)

- md:calculate(add, \[0, 0\], 0)

### md:apply(add, \[0, 35\], ?U97)

- md:apply(add, \[0, 35\], 35)

### md:calculate(add, \[0, 35\], ?V97)

- md:calculate(add, \[0, 35\], 35)

### md:order(6, 6, ?W97)

- md:order(6, 6, "=")

### md:srl\_compare(6, 6, ?X97)

- md:srl\_compare(6, 6, "=")

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 17)`, \[4, 17\]))

- md:is(48, md:native(`add(mul(31, sub(4, 3)), 17)`, \[4, 17\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 17)`, \[4, 17\]), ?Y97)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 17)`, \[4, 17\]), 48)

### md:all\_native(\[4, 17\])

Yes.

### md:compare(ge, 48, 22)

Yes.

### md:order(48, 22, ?Z97)

- md:order(48, 22, "\>")

### md:srl\_compare(48, 22, ?A98)

- md:srl\_compare(48, 22, "\>")

### md:compare(le, 48, 56)

Yes.

### md:order(48, 56, ?B98)

- md:order(48, 56, "\<")

### md:srl\_compare(48, 56, ?C98)

- md:srl\_compare(48, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48), 1), 7)`, ?D98)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48), 1)`, 7\], ?E98)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48), 1)`, 7\], \[412, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48), 1)`, ?F98)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48), 1)`, 412)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48)`, 1\], ?G98)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48)`, 1\], \[413, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48)`, ?H98)

- md:eval(`add(add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))), 48)`, 413)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4)))`, 48\], ?I98)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4)))`, 48\], \[365, 48\])

### md:eval(`add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4)))`, ?J98)

- md:eval(`add(struct('md:native', mul(sub(2022, 2021), 365), [2022, 2021]), floor(div(struct('md:native', sub(2022, 2020), [2022]), 4)))`, 365)

### md:eval\_args(\[md:native(`mul(sub(2022, 2021), 365)`, \[2022, 2021\]), `floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))`\], ?K98)

- md:eval\_args(\[md:native(`mul(sub(2022, 2021), 365)`, \[2022, 2021\]), `floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))`\], \[365, 0\])

### md:eval(md:native(`mul(sub(2022, 2021), 365)`, \[2022, 2021\]), ?L98)

- md:eval(md:native(`mul(sub(2022, 2021), 365)`, \[2022, 2021\]), 365)

### md:all\_native(\[2022, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))`, ?M98)

- md:eval(`floor(div(struct('md:native', sub(2022, 2020), [2022]), 4))`, 0)

### md:eval\_args(\[`div(struct('md:native', sub(2022, 2020), [2022]), 4)`\], ?N98)

- md:eval\_args(\[`div(struct('md:native', sub(2022, 2020), [2022]), 4)`\], \[0.5\])

### md:eval(`div(struct('md:native', sub(2022, 2020), [2022]), 4)`, ?O98)

- md:eval(`div(struct('md:native', sub(2022, 2020), [2022]), 4)`, 0.5)

### md:eval\_args(\[md:native(`sub(2022, 2020)`, \[2022\]), 4\], ?P98)

- md:eval\_args(\[md:native(`sub(2022, 2020)`, \[2022\]), 4\], \[2, 4\])

### md:eval(md:native(`sub(2022, 2020)`, \[2022\]), ?Q98)

- md:eval(md:native(`sub(2022, 2020)`, \[2022\]), 2)

### md:apply(div, \[2, 4\], ?R98)

- md:apply(div, \[2, 4\], 0.5)

### md:calculate(div, \[2, 4\], ?S98)

- md:calculate(div, \[2, 4\], 0.5)

### md:srl\_calculate(div, `decimal(2, 0)`, `decimal(4, 0)`, `decimal(T98, U98)`)

- md:srl\_calculate(div, `decimal(2, 0)`, `decimal(4, 0)`, 0.5)

### md:srl\_decimal\_places(2, 1, ?V98)

- md:srl\_decimal\_places(2, 1, 1)

### md:srl\_decimal\_precision(1, 1, 2, 1, 0, ?W98)

- md:srl\_decimal\_precision(1, 1, 2, 1, 0, 1)

### md:srl\_decimal\_round(5, 0, 2, ?X98)

- md:srl\_decimal\_round(5, 0, 2, 5)

### md:srl\_decimal\_round\_(-2, 5, ?Y98)

- md:srl\_decimal\_round\_(-2, 5, 5)

### md:srl\_decimal\_quotient\_sign(2, 4, 5, ?Z98)

- md:srl\_decimal\_quotient\_sign(2, 4, 5, 5)

### md:srl\_float\_operand(`decimal(2, 0)`)

No.

### md:shortest(5, 1, ?A99)

- md:shortest(5, 1, 0.5)

### md:apply(floor, \[0.5\], ?B99)

- md:apply(floor, \[0.5\], 0)

### md:calculate(floor, \[0.5\], ?C99)

- md:calculate(floor, \[0.5\], 0)

### md:srl\_unary(floor, 0.5, ?D99)

- md:srl\_unary(floor, 0.5, 0)

### md:srl\_float\_operand(0.5)

No.

### md:apply(add, \[365, 0\], ?E99)

- md:apply(add, \[365, 0\], 365)

### md:calculate(add, \[365, 0\], ?F99)

- md:calculate(add, \[365, 0\], 365)

### md:shortest(365, 0, ?G99)

- md:shortest(365, 0, 365)

### md:apply(add, \[365, 48\], ?H99)

- md:apply(add, \[365, 48\], 413)

### md:calculate(add, \[365, 48\], ?I99)

- md:calculate(add, \[365, 48\], 413)

### md:shortest(413, 0, ?J99)

- md:shortest(413, 0, 413)

### md:apply(sub, \[413, 1\], ?K99)

- md:apply(sub, \[413, 1\], 412)

### md:calculate(sub, \[413, 1\], ?L99)

- md:calculate(sub, \[413, 1\], 412)

### md:shortest(412, 0, ?M99)

- md:shortest(412, 0, 412)

### md:apply(mod, \[412, 7\], ?N99)

- md:apply(mod, \[412, 7\], 6)

### md:parts(412, ?O99, ?P99)

- md:parts(412, 412, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 9)`, \[4, 9\]))

- md:is(40, md:native(`add(mul(31, sub(4, 3)), 9)`, \[4, 9\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 9)`, \[4, 9\]), ?Q99)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 9)`, \[4, 9\]), 40)

### md:all\_native(\[4, 9\])

Yes.

### md:compare(ge, 40, 22)

Yes.

### md:order(40, 22, ?R99)

- md:order(40, 22, "\>")

### md:srl\_compare(40, 22, ?S99)

- md:srl\_compare(40, 22, "\>")

### md:compare(le, 40, 56)

Yes.

### md:order(40, 56, ?T99)

- md:order(40, 56, "\<")

### md:srl\_compare(40, 56, ?U99)

- md:srl\_compare(40, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40), 1), 7)`, ?V99)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40), 1)`, 7\], ?W99)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40), 1)`, 7\], \[769, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40), 1)`, ?X99)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40), 1)`, 769)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40)`, 1\], ?Y99)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40)`, 1\], \[770, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40)`, ?Z99)

- md:eval(`add(add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))), 40)`, 770)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4)))`, 40\], ?A100)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4)))`, 40\], \[730, 40\])

### md:eval(`add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4)))`, ?B100)

- md:eval(`add(struct('md:native', mul(sub(2023, 2021), 365), [2023, 2021]), floor(div(struct('md:native', sub(2023, 2020), [2023]), 4)))`, 730)

### md:eval\_args(\[md:native(`mul(sub(2023, 2021), 365)`, \[2023, 2021\]), `floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))`\], ?C100)

- md:eval\_args(\[md:native(`mul(sub(2023, 2021), 365)`, \[2023, 2021\]), `floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))`\], \[730, 0\])

### md:eval(md:native(`mul(sub(2023, 2021), 365)`, \[2023, 2021\]), ?D100)

- md:eval(md:native(`mul(sub(2023, 2021), 365)`, \[2023, 2021\]), 730)

### md:all\_native(\[2023, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))`, ?E100)

- md:eval(`floor(div(struct('md:native', sub(2023, 2020), [2023]), 4))`, 0)

### md:eval\_args(\[`div(struct('md:native', sub(2023, 2020), [2023]), 4)`\], ?F100)

- md:eval\_args(\[`div(struct('md:native', sub(2023, 2020), [2023]), 4)`\], \[0.75\])

### md:eval(`div(struct('md:native', sub(2023, 2020), [2023]), 4)`, ?G100)

- md:eval(`div(struct('md:native', sub(2023, 2020), [2023]), 4)`, 0.75)

### md:eval\_args(\[md:native(`sub(2023, 2020)`, \[2023\]), 4\], ?H100)

- md:eval\_args(\[md:native(`sub(2023, 2020)`, \[2023\]), 4\], \[3, 4\])

### md:eval(md:native(`sub(2023, 2020)`, \[2023\]), ?I100)

- md:eval(md:native(`sub(2023, 2020)`, \[2023\]), 3)

### md:apply(div, \[3, 4\], ?J100)

- md:apply(div, \[3, 4\], 0.75)

### md:calculate(div, \[3, 4\], ?K100)

- md:calculate(div, \[3, 4\], 0.75)

### md:srl\_calculate(div, `decimal(3, 0)`, `decimal(4, 0)`, `decimal(L100, M100)`)

- md:srl\_calculate(div, `decimal(3, 0)`, `decimal(4, 0)`, 0.75)

### md:srl\_decimal\_places(4, 3, ?N100)

- md:srl\_decimal\_places(4, 3, 2)

### md:srl\_decimal\_precision(1, 3, 4, 2, 0, ?O100)

- md:srl\_decimal\_precision(1, 3, 4, 2, 0, 2)

### md:srl\_decimal\_round(75, 0, 4, ?P100)

- md:srl\_decimal\_round(75, 0, 4, 75)

### md:srl\_decimal\_round\_(-4, 75, ?Q100)

- md:srl\_decimal\_round\_(-4, 75, 75)

### md:srl\_decimal\_quotient\_sign(3, 4, 75, ?R100)

- md:srl\_decimal\_quotient\_sign(3, 4, 75, 75)

### md:srl\_float\_operand(`decimal(3, 0)`)

No.

### md:shortest(75, 2, ?S100)

- md:shortest(75, 2, 0.75)

### md:apply(floor, \[0.75\], ?T100)

- md:apply(floor, \[0.75\], 0)

### md:calculate(floor, \[0.75\], ?U100)

- md:calculate(floor, \[0.75\], 0)

### md:srl\_unary(floor, 0.75, ?V100)

- md:srl\_unary(floor, 0.75, 0)

### md:srl\_float\_operand(0.75)

No.

### md:apply(add, \[730, 0\], ?W100)

- md:apply(add, \[730, 0\], 730)

### md:calculate(add, \[730, 0\], ?X100)

- md:calculate(add, \[730, 0\], 730)

### md:shortest(730, 0, ?Y100)

- md:shortest(730, 0, 730)

### md:apply(add, \[730, 40\], ?Z100)

- md:apply(add, \[730, 40\], 770)

### md:calculate(add, \[730, 40\], ?A101)

- md:calculate(add, \[730, 40\], 770)

### md:shortest(770, 0, ?B101)

- md:shortest(770, 0, 770)

### md:apply(sub, \[770, 1\], ?C101)

- md:apply(sub, \[770, 1\], 769)

### md:calculate(sub, \[770, 1\], ?D101)

- md:calculate(sub, \[770, 1\], 769)

### md:shortest(769, 0, ?E101)

- md:shortest(769, 0, 769)

### md:apply(mod, \[769, 7\], ?F101)

- md:apply(mod, \[769, 7\], 6)

### md:parts(769, ?G101, ?H101)

- md:parts(769, 769, 0)

### md:is(?L96, md:native(`add(mul(31, sub(3, 3)), 31)`, \[3, 31\]))

- md:is(31, md:native(`add(mul(31, sub(3, 3)), 31)`, \[3, 31\]))

### md:eval(md:native(`add(mul(31, sub(3, 3)), 31)`, \[3, 31\]), ?I101)

- md:eval(md:native(`add(mul(31, sub(3, 3)), 31)`, \[3, 31\]), 31)

### md:all\_native(\[3, 31\])

Yes.

### md:compare(ge, 31, 22)

Yes.

### md:order(31, 22, ?J101)

- md:order(31, 22, "\>")

### md:srl\_compare(31, 22, ?K101)

- md:srl\_compare(31, 22, "\>")

### md:compare(le, 31, 56)

Yes.

### md:order(31, 56, ?L101)

- md:order(31, 56, "\<")

### md:srl\_compare(31, 56, ?M101)

- md:srl\_compare(31, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31), 1), 7)`, ?N101)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31), 1)`, 7\], ?O101)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31), 1)`, 7\], \[1126, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31), 1)`, ?P101)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31), 1)`, 1126)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31)`, 1\], ?Q101)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31)`, 1\], \[1127, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31)`, ?R101)

- md:eval(`add(add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))), 31)`, 1127)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4)))`, 31\], ?S101)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4)))`, 31\], \[1096, 31\])

### md:eval(`add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4)))`, ?T101)

- md:eval(`add(struct('md:native', mul(sub(2024, 2021), 365), [2024, 2021]), floor(div(struct('md:native', sub(2024, 2020), [2024]), 4)))`, 1096)

### md:eval\_args(\[md:native(`mul(sub(2024, 2021), 365)`, \[2024, 2021\]), `floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))`\], ?U101)

- md:eval\_args(\[md:native(`mul(sub(2024, 2021), 365)`, \[2024, 2021\]), `floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))`\], \[1095, 1\])

### md:eval(md:native(`mul(sub(2024, 2021), 365)`, \[2024, 2021\]), ?V101)

- md:eval(md:native(`mul(sub(2024, 2021), 365)`, \[2024, 2021\]), 1095)

### md:all\_native(\[2024, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))`, ?W101)

- md:eval(`floor(div(struct('md:native', sub(2024, 2020), [2024]), 4))`, 1)

### md:eval\_args(\[`div(struct('md:native', sub(2024, 2020), [2024]), 4)`\], ?X101)

- md:eval\_args(\[`div(struct('md:native', sub(2024, 2020), [2024]), 4)`\], \[1\])

### md:eval(`div(struct('md:native', sub(2024, 2020), [2024]), 4)`, ?Y101)

- md:eval(`div(struct('md:native', sub(2024, 2020), [2024]), 4)`, 1)

### md:eval\_args(\[md:native(`sub(2024, 2020)`, \[2024\]), 4\], ?Z101)

- md:eval\_args(\[md:native(`sub(2024, 2020)`, \[2024\]), 4\], \[4, 4\])

### md:eval(md:native(`sub(2024, 2020)`, \[2024\]), ?A102)

- md:eval(md:native(`sub(2024, 2020)`, \[2024\]), 4)

### md:apply(div, \[4, 4\], ?B102)

- md:apply(div, \[4, 4\], 1)

### md:calculate(div, \[4, 4\], ?C102)

- md:calculate(div, \[4, 4\], 1)

### md:srl\_calculate(div, `decimal(4, 0)`, `decimal(4, 0)`, `decimal(D102, E102)`)

- md:srl\_calculate(div, `decimal(4, 0)`, `decimal(4, 0)`, `decimal(1, 0)`)

### md:srl\_decimal\_places(1, 1, ?F102)

- md:srl\_decimal\_places(1, 1, 0)

### md:srl\_decimal\_precision(1, 1, 1, 0, 0, ?G102)

- md:srl\_decimal\_precision(1, 1, 1, 0, 0, 0)

### md:srl\_decimal\_round(1, 0, 1, ?H102)

- md:srl\_decimal\_round(1, 0, 1, 1)

### md:srl\_decimal\_round\_(-1, 1, ?I102)

- md:srl\_decimal\_round\_(-1, 1, 1)

### md:srl\_decimal\_quotient\_sign(4, 4, 1, ?J102)

- md:srl\_decimal\_quotient\_sign(4, 4, 1, 1)

### md:srl\_float\_operand(`decimal(4, 0)`)

No.

### md:apply(floor, \[1\], ?K102)

- md:apply(floor, \[1\], 1)

### md:calculate(floor, \[1\], ?L102)

- md:calculate(floor, \[1\], 1)

### md:srl\_unary(floor, 1, ?M102)

- md:srl\_unary(floor, 1, 1)

### md:srl\_float\_operand(1)

Yes.

### md:apply(add, \[1095, 1\], ?N102)

- md:apply(add, \[1095, 1\], 1096)

### md:calculate(add, \[1095, 1\], ?O102)

- md:calculate(add, \[1095, 1\], 1096)

### md:shortest(1096, 0, ?P102)

- md:shortest(1096, 0, 1096)

### md:apply(add, \[1096, 31\], ?Q102)

- md:apply(add, \[1096, 31\], 1127)

### md:calculate(add, \[1096, 31\], ?R102)

- md:calculate(add, \[1096, 31\], 1127)

### md:shortest(1127, 0, ?S102)

- md:shortest(1127, 0, 1127)

### md:apply(sub, \[1127, 1\], ?T102)

- md:apply(sub, \[1127, 1\], 1126)

### md:calculate(sub, \[1127, 1\], ?U102)

- md:calculate(sub, \[1127, 1\], 1126)

### md:shortest(1126, 0, ?V102)

- md:shortest(1126, 0, 1126)

### md:apply(mod, \[1126, 7\], ?W102)

- md:apply(mod, \[1126, 7\], 6)

### md:parts(1126, ?X102, ?Y102)

- md:parts(1126, 1126, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 20)`, \[4, 20\]))

- md:is(51, md:native(`add(mul(31, sub(4, 3)), 20)`, \[4, 20\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 20)`, \[4, 20\]), ?Z102)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 20)`, \[4, 20\]), 51)

### md:all\_native(\[4, 20\])

Yes.

### md:compare(ge, 51, 22)

Yes.

### md:order(51, 22, ?A103)

- md:order(51, 22, "\>")

### md:srl\_compare(51, 22, ?B103)

- md:srl\_compare(51, 22, "\>")

### md:compare(le, 51, 56)

Yes.

### md:order(51, 56, ?C103)

- md:order(51, 56, "\<")

### md:srl\_compare(51, 56, ?D103)

- md:srl\_compare(51, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51), 1), 7)`, ?E103)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51), 1)`, 7\], ?F103)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51), 1)`, 7\], \[1511, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51), 1)`, ?G103)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51), 1)`, 1511)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51)`, 1\], ?H103)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51)`, 1\], \[1512, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51)`, ?I103)

- md:eval(`add(add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))), 51)`, 1512)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4)))`, 51\], ?J103)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4)))`, 51\], \[1461, 51\])

### md:eval(`add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4)))`, ?K103)

- md:eval(`add(struct('md:native', mul(sub(2025, 2021), 365), [2025, 2021]), floor(div(struct('md:native', sub(2025, 2020), [2025]), 4)))`, 1461)

### md:eval\_args(\[md:native(`mul(sub(2025, 2021), 365)`, \[2025, 2021\]), `floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))`\], ?L103)

- md:eval\_args(\[md:native(`mul(sub(2025, 2021), 365)`, \[2025, 2021\]), `floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))`\], \[1460, 1\])

### md:eval(md:native(`mul(sub(2025, 2021), 365)`, \[2025, 2021\]), ?M103)

- md:eval(md:native(`mul(sub(2025, 2021), 365)`, \[2025, 2021\]), 1460)

### md:all\_native(\[2025, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))`, ?N103)

- md:eval(`floor(div(struct('md:native', sub(2025, 2020), [2025]), 4))`, 1)

### md:eval\_args(\[`div(struct('md:native', sub(2025, 2020), [2025]), 4)`\], ?O103)

- md:eval\_args(\[`div(struct('md:native', sub(2025, 2020), [2025]), 4)`\], \[1.25\])

### md:eval(`div(struct('md:native', sub(2025, 2020), [2025]), 4)`, ?P103)

- md:eval(`div(struct('md:native', sub(2025, 2020), [2025]), 4)`, 1.25)

### md:eval\_args(\[md:native(`sub(2025, 2020)`, \[2025\]), 4\], ?Q103)

- md:eval\_args(\[md:native(`sub(2025, 2020)`, \[2025\]), 4\], \[5, 4\])

### md:eval(md:native(`sub(2025, 2020)`, \[2025\]), ?R103)

- md:eval(md:native(`sub(2025, 2020)`, \[2025\]), 5)

### md:apply(div, \[5, 4\], ?S103)

- md:apply(div, \[5, 4\], 1.25)

### md:calculate(div, \[5, 4\], ?T103)

- md:calculate(div, \[5, 4\], 1.25)

### md:srl\_calculate(div, `decimal(5, 0)`, `decimal(4, 0)`, `decimal(U103, V103)`)

- md:srl\_calculate(div, `decimal(5, 0)`, `decimal(4, 0)`, 1.25)

### md:srl\_decimal\_places(4, 5, ?W103)

- md:srl\_decimal\_places(4, 5, 2)

### md:srl\_decimal\_precision(1, 5, 4, 2, 0, ?X103)

- md:srl\_decimal\_precision(1, 5, 4, 2, 0, 2)

### md:srl\_decimal\_round(125, 0, 4, ?Y103)

- md:srl\_decimal\_round(125, 0, 4, 125)

### md:srl\_decimal\_round\_(-4, 125, ?Z103)

- md:srl\_decimal\_round\_(-4, 125, 125)

### md:srl\_decimal\_quotient\_sign(5, 4, 125, ?A104)

- md:srl\_decimal\_quotient\_sign(5, 4, 125, 125)

### md:srl\_float\_operand(`decimal(5, 0)`)

No.

### md:shortest(125, 2, ?B104)

- md:shortest(125, 2, 1.25)

### md:apply(floor, \[1.25\], ?C104)

- md:apply(floor, \[1.25\], 1)

### md:calculate(floor, \[1.25\], ?D104)

- md:calculate(floor, \[1.25\], 1)

### md:srl\_unary(floor, 1.25, ?E104)

- md:srl\_unary(floor, 1.25, 1)

### md:srl\_float\_operand(1.25)

No.

### md:apply(add, \[1460, 1\], ?F104)

- md:apply(add, \[1460, 1\], 1461)

### md:calculate(add, \[1460, 1\], ?G104)

- md:calculate(add, \[1460, 1\], 1461)

### md:shortest(1461, 0, ?H104)

- md:shortest(1461, 0, 1461)

### md:apply(add, \[1461, 51\], ?I104)

- md:apply(add, \[1461, 51\], 1512)

### md:calculate(add, \[1461, 51\], ?J104)

- md:calculate(add, \[1461, 51\], 1512)

### md:shortest(1512, 0, ?K104)

- md:shortest(1512, 0, 1512)

### md:apply(sub, \[1512, 1\], ?L104)

- md:apply(sub, \[1512, 1\], 1511)

### md:calculate(sub, \[1512, 1\], ?M104)

- md:calculate(sub, \[1512, 1\], 1511)

### md:shortest(1511, 0, ?N104)

- md:shortest(1511, 0, 1511)

### md:apply(mod, \[1511, 7\], ?O104)

- md:apply(mod, \[1511, 7\], 6)

### md:parts(1511, ?P104, ?Q104)

- md:parts(1511, 1511, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 5)`, \[4, 5\]))

- md:is(36, md:native(`add(mul(31, sub(4, 3)), 5)`, \[4, 5\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 5)`, \[4, 5\]), ?R104)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 5)`, \[4, 5\]), 36)

### md:all\_native(\[4, 5\])

Yes.

### md:compare(ge, 36, 22)

Yes.

### md:order(36, 22, ?S104)

- md:order(36, 22, "\>")

### md:srl\_compare(36, 22, ?T104)

- md:srl\_compare(36, 22, "\>")

### md:compare(le, 36, 56)

Yes.

### md:order(36, 56, ?U104)

- md:order(36, 56, "\<")

### md:srl\_compare(36, 56, ?V104)

- md:srl\_compare(36, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36), 1), 7)`, ?W104)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36), 1)`, 7\], ?X104)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36), 1)`, 7\], \[1861, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36), 1)`, ?Y104)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36), 1)`, 1861)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36)`, 1\], ?Z104)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36)`, 1\], \[1862, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36)`, ?A105)

- md:eval(`add(add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))), 36)`, 1862)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4)))`, 36\], ?B105)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4)))`, 36\], \[1826, 36\])

### md:eval(`add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4)))`, ?C105)

- md:eval(`add(struct('md:native', mul(sub(2026, 2021), 365), [2026, 2021]), floor(div(struct('md:native', sub(2026, 2020), [2026]), 4)))`, 1826)

### md:eval\_args(\[md:native(`mul(sub(2026, 2021), 365)`, \[2026, 2021\]), `floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))`\], ?D105)

- md:eval\_args(\[md:native(`mul(sub(2026, 2021), 365)`, \[2026, 2021\]), `floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))`\], \[1825, 1\])

### md:eval(md:native(`mul(sub(2026, 2021), 365)`, \[2026, 2021\]), ?E105)

- md:eval(md:native(`mul(sub(2026, 2021), 365)`, \[2026, 2021\]), 1825)

### md:all\_native(\[2026, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))`, ?F105)

- md:eval(`floor(div(struct('md:native', sub(2026, 2020), [2026]), 4))`, 1)

### md:eval\_args(\[`div(struct('md:native', sub(2026, 2020), [2026]), 4)`\], ?G105)

- md:eval\_args(\[`div(struct('md:native', sub(2026, 2020), [2026]), 4)`\], \[1.5\])

### md:eval(`div(struct('md:native', sub(2026, 2020), [2026]), 4)`, ?H105)

- md:eval(`div(struct('md:native', sub(2026, 2020), [2026]), 4)`, 1.5)

### md:eval\_args(\[md:native(`sub(2026, 2020)`, \[2026\]), 4\], ?I105)

- md:eval\_args(\[md:native(`sub(2026, 2020)`, \[2026\]), 4\], \[6, 4\])

### md:eval(md:native(`sub(2026, 2020)`, \[2026\]), ?J105)

- md:eval(md:native(`sub(2026, 2020)`, \[2026\]), 6)

### md:apply(div, \[6, 4\], ?K105)

- md:apply(div, \[6, 4\], 1.5)

### md:calculate(div, \[6, 4\], ?L105)

- md:calculate(div, \[6, 4\], 1.5)

### md:srl\_calculate(div, `decimal(6, 0)`, `decimal(4, 0)`, `decimal(M105, N105)`)

- md:srl\_calculate(div, `decimal(6, 0)`, `decimal(4, 0)`, 1.5)

### md:srl\_decimal\_places(2, 3, ?O105)

- md:srl\_decimal\_places(2, 3, 1)

### md:srl\_decimal\_precision(1, 3, 2, 1, 0, ?P105)

- md:srl\_decimal\_precision(1, 3, 2, 1, 0, 1)

### md:srl\_decimal\_round(15, 0, 2, ?Q105)

- md:srl\_decimal\_round(15, 0, 2, 15)

### md:srl\_decimal\_round\_(-2, 15, ?R105)

- md:srl\_decimal\_round\_(-2, 15, 15)

### md:srl\_decimal\_quotient\_sign(6, 4, 15, ?S105)

- md:srl\_decimal\_quotient\_sign(6, 4, 15, 15)

### md:srl\_float\_operand(`decimal(6, 0)`)

No.

### md:shortest(15, 1, ?T105)

- md:shortest(15, 1, 1.5)

### md:apply(floor, \[1.5\], ?U105)

- md:apply(floor, \[1.5\], 1)

### md:calculate(floor, \[1.5\], ?V105)

- md:calculate(floor, \[1.5\], 1)

### md:srl\_unary(floor, 1.5, ?W105)

- md:srl\_unary(floor, 1.5, 1)

### md:srl\_float\_operand(1.5)

No.

### md:apply(add, \[1825, 1\], ?X105)

- md:apply(add, \[1825, 1\], 1826)

### md:calculate(add, \[1825, 1\], ?Y105)

- md:calculate(add, \[1825, 1\], 1826)

### md:shortest(1826, 0, ?Z105)

- md:shortest(1826, 0, 1826)

### md:apply(add, \[1826, 36\], ?A106)

- md:apply(add, \[1826, 36\], 1862)

### md:calculate(add, \[1826, 36\], ?B106)

- md:calculate(add, \[1826, 36\], 1862)

### md:shortest(1862, 0, ?C106)

- md:shortest(1862, 0, 1862)

### md:apply(sub, \[1862, 1\], ?D106)

- md:apply(sub, \[1862, 1\], 1861)

### md:calculate(sub, \[1862, 1\], ?E106)

- md:calculate(sub, \[1862, 1\], 1861)

### md:shortest(1861, 0, ?F106)

- md:shortest(1861, 0, 1861)

### md:apply(mod, \[1861, 7\], ?G106)

- md:apply(mod, \[1861, 7\], 6)

### md:parts(1861, ?H106, ?I106)

- md:parts(1861, 1861, 0)

### md:is(?L96, md:native(`add(mul(31, sub(3, 3)), 28)`, \[3, 28\]))

- md:is(28, md:native(`add(mul(31, sub(3, 3)), 28)`, \[3, 28\]))

### md:eval(md:native(`add(mul(31, sub(3, 3)), 28)`, \[3, 28\]), ?J106)

- md:eval(md:native(`add(mul(31, sub(3, 3)), 28)`, \[3, 28\]), 28)

### md:all\_native(\[3, 28\])

Yes.

### md:compare(ge, 28, 22)

Yes.

### md:order(28, 22, ?K106)

- md:order(28, 22, "\>")

### md:srl\_compare(28, 22, ?L106)

- md:srl\_compare(28, 22, "\>")

### md:compare(le, 28, 56)

Yes.

### md:order(28, 56, ?M106)

- md:order(28, 56, "\<")

### md:srl\_compare(28, 56, ?N106)

- md:srl\_compare(28, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28), 1), 7)`, ?O106)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28), 1)`, 7\], ?P106)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28), 1)`, 7\], \[2218, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28), 1)`, ?Q106)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28), 1)`, 2218)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28)`, 1\], ?R106)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28)`, 1\], \[2219, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28)`, ?S106)

- md:eval(`add(add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))), 28)`, 2219)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4)))`, 28\], ?T106)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4)))`, 28\], \[2191, 28\])

### md:eval(`add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4)))`, ?U106)

- md:eval(`add(struct('md:native', mul(sub(2027, 2021), 365), [2027, 2021]), floor(div(struct('md:native', sub(2027, 2020), [2027]), 4)))`, 2191)

### md:eval\_args(\[md:native(`mul(sub(2027, 2021), 365)`, \[2027, 2021\]), `floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))`\], ?V106)

- md:eval\_args(\[md:native(`mul(sub(2027, 2021), 365)`, \[2027, 2021\]), `floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))`\], \[2190, 1\])

### md:eval(md:native(`mul(sub(2027, 2021), 365)`, \[2027, 2021\]), ?W106)

- md:eval(md:native(`mul(sub(2027, 2021), 365)`, \[2027, 2021\]), 2190)

### md:all\_native(\[2027, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))`, ?X106)

- md:eval(`floor(div(struct('md:native', sub(2027, 2020), [2027]), 4))`, 1)

### md:eval\_args(\[`div(struct('md:native', sub(2027, 2020), [2027]), 4)`\], ?Y106)

- md:eval\_args(\[`div(struct('md:native', sub(2027, 2020), [2027]), 4)`\], \[1.75\])

### md:eval(`div(struct('md:native', sub(2027, 2020), [2027]), 4)`, ?Z106)

- md:eval(`div(struct('md:native', sub(2027, 2020), [2027]), 4)`, 1.75)

### md:eval\_args(\[md:native(`sub(2027, 2020)`, \[2027\]), 4\], ?A107)

- md:eval\_args(\[md:native(`sub(2027, 2020)`, \[2027\]), 4\], \[7, 4\])

### md:eval(md:native(`sub(2027, 2020)`, \[2027\]), ?B107)

- md:eval(md:native(`sub(2027, 2020)`, \[2027\]), 7)

### md:apply(div, \[7, 4\], ?C107)

- md:apply(div, \[7, 4\], 1.75)

### md:calculate(div, \[7, 4\], ?D107)

- md:calculate(div, \[7, 4\], 1.75)

### md:srl\_calculate(div, `decimal(7, 0)`, `decimal(4, 0)`, `decimal(E107, F107)`)

- md:srl\_calculate(div, `decimal(7, 0)`, `decimal(4, 0)`, 1.75)

### md:srl\_decimal\_places(4, 7, ?G107)

- md:srl\_decimal\_places(4, 7, 2)

### md:srl\_decimal\_precision(1, 7, 4, 2, 0, ?H107)

- md:srl\_decimal\_precision(1, 7, 4, 2, 0, 2)

### md:srl\_decimal\_round(175, 0, 4, ?I107)

- md:srl\_decimal\_round(175, 0, 4, 175)

### md:srl\_decimal\_round\_(-4, 175, ?J107)

- md:srl\_decimal\_round\_(-4, 175, 175)

### md:srl\_decimal\_quotient\_sign(7, 4, 175, ?K107)

- md:srl\_decimal\_quotient\_sign(7, 4, 175, 175)

### md:srl\_float\_operand(`decimal(7, 0)`)

No.

### md:shortest(175, 2, ?L107)

- md:shortest(175, 2, 1.75)

### md:apply(floor, \[1.75\], ?M107)

- md:apply(floor, \[1.75\], 1)

### md:calculate(floor, \[1.75\], ?N107)

- md:calculate(floor, \[1.75\], 1)

### md:srl\_unary(floor, 1.75, ?O107)

- md:srl\_unary(floor, 1.75, 1)

### md:srl\_float\_operand(1.75)

No.

### md:apply(add, \[2190, 1\], ?P107)

- md:apply(add, \[2190, 1\], 2191)

### md:calculate(add, \[2190, 1\], ?Q107)

- md:calculate(add, \[2190, 1\], 2191)

### md:shortest(2191, 0, ?R107)

- md:shortest(2191, 0, 2191)

### md:apply(add, \[2191, 28\], ?S107)

- md:apply(add, \[2191, 28\], 2219)

### md:calculate(add, \[2191, 28\], ?T107)

- md:calculate(add, \[2191, 28\], 2219)

### md:shortest(2219, 0, ?U107)

- md:shortest(2219, 0, 2219)

### md:apply(sub, \[2219, 1\], ?V107)

- md:apply(sub, \[2219, 1\], 2218)

### md:calculate(sub, \[2219, 1\], ?W107)

- md:calculate(sub, \[2219, 1\], 2218)

### md:shortest(2218, 0, ?X107)

- md:shortest(2218, 0, 2218)

### md:apply(mod, \[2218, 7\], ?Y107)

- md:apply(mod, \[2218, 7\], 6)

### md:parts(2218, ?Z107, ?A108)

- md:parts(2218, 2218, 0)

### md:number(16)

Yes.

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 16)`, \[4, 16\]))

- md:is(47, md:native(`add(mul(31, sub(4, 3)), 16)`, \[4, 16\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 16)`, \[4, 16\]), ?B108)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 16)`, \[4, 16\]), 47)

### md:all\_native(\[4, 16\])

Yes.

### md:compare(ge, 47, 22)

Yes.

### md:order(47, 22, ?C108)

- md:order(47, 22, "\>")

### md:srl\_compare(47, 22, ?D108)

- md:srl\_compare(47, 22, "\>")

### md:compare(le, 47, 56)

Yes.

### md:order(47, 56, ?E108)

- md:order(47, 56, "\<")

### md:srl\_compare(47, 56, ?F108)

- md:srl\_compare(47, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47), 1), 7)`, ?G108)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47), 1)`, 7\], ?H108)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47), 1)`, 7\], \[2603, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47), 1)`, ?I108)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47), 1)`, 2603)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47)`, 1\], ?J108)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47)`, 1\], \[2604, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47)`, ?K108)

- md:eval(`add(add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))), 47)`, 2604)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4)))`, 47\], ?L108)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4)))`, 47\], \[2557, 47\])

### md:eval(`add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4)))`, ?M108)

- md:eval(`add(struct('md:native', mul(sub(2028, 2021), 365), [2028, 2021]), floor(div(struct('md:native', sub(2028, 2020), [2028]), 4)))`, 2557)

### md:eval\_args(\[md:native(`mul(sub(2028, 2021), 365)`, \[2028, 2021\]), `floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))`\], ?N108)

- md:eval\_args(\[md:native(`mul(sub(2028, 2021), 365)`, \[2028, 2021\]), `floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))`\], \[2555, 2\])

### md:eval(md:native(`mul(sub(2028, 2021), 365)`, \[2028, 2021\]), ?O108)

- md:eval(md:native(`mul(sub(2028, 2021), 365)`, \[2028, 2021\]), 2555)

### md:all\_native(\[2028, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))`, ?P108)

- md:eval(`floor(div(struct('md:native', sub(2028, 2020), [2028]), 4))`, 2)

### md:eval\_args(\[`div(struct('md:native', sub(2028, 2020), [2028]), 4)`\], ?Q108)

- md:eval\_args(\[`div(struct('md:native', sub(2028, 2020), [2028]), 4)`\], \[2\])

### md:eval(`div(struct('md:native', sub(2028, 2020), [2028]), 4)`, ?R108)

- md:eval(`div(struct('md:native', sub(2028, 2020), [2028]), 4)`, 2)

### md:eval\_args(\[md:native(`sub(2028, 2020)`, \[2028\]), 4\], ?S108)

- md:eval\_args(\[md:native(`sub(2028, 2020)`, \[2028\]), 4\], \[8, 4\])

### md:eval(md:native(`sub(2028, 2020)`, \[2028\]), ?T108)

- md:eval(md:native(`sub(2028, 2020)`, \[2028\]), 8)

### md:apply(div, \[8, 4\], ?U108)

- md:apply(div, \[8, 4\], 2)

### md:calculate(div, \[8, 4\], ?V108)

- md:calculate(div, \[8, 4\], 2)

### md:srl\_calculate(div, `decimal(8, 0)`, `decimal(4, 0)`, `decimal(W108, X108)`)

- md:srl\_calculate(div, `decimal(8, 0)`, `decimal(4, 0)`, `decimal(2, 0)`)

### md:srl\_decimal\_places(1, 2, ?Y108)

- md:srl\_decimal\_places(1, 2, 0)

### md:srl\_decimal\_precision(1, 2, 1, 0, 0, ?Z108)

- md:srl\_decimal\_precision(1, 2, 1, 0, 0, 0)

### md:srl\_decimal\_round(2, 0, 1, ?A109)

- md:srl\_decimal\_round(2, 0, 1, 2)

### md:srl\_decimal\_round\_(-1, 2, ?B109)

- md:srl\_decimal\_round\_(-1, 2, 2)

### md:srl\_decimal\_quotient\_sign(8, 4, 2, ?C109)

- md:srl\_decimal\_quotient\_sign(8, 4, 2, 2)

### md:srl\_float\_operand(`decimal(8, 0)`)

No.

### md:apply(floor, \[2\], ?D109)

- md:apply(floor, \[2\], 2)

### md:calculate(floor, \[2\], ?E109)

- md:calculate(floor, \[2\], 2)

### md:srl\_unary(floor, 2, ?F109)

- md:srl\_unary(floor, 2, 2)

### md:srl\_float\_operand(2)

Yes.

### md:apply(add, \[2555, 2\], ?G109)

- md:apply(add, \[2555, 2\], 2557)

### md:calculate(add, \[2555, 2\], ?H109)

- md:calculate(add, \[2555, 2\], 2557)

### md:shortest(2557, 0, ?I109)

- md:shortest(2557, 0, 2557)

### md:apply(add, \[2557, 47\], ?J109)

- md:apply(add, \[2557, 47\], 2604)

### md:calculate(add, \[2557, 47\], ?K109)

- md:calculate(add, \[2557, 47\], 2604)

### md:shortest(2604, 0, ?L109)

- md:shortest(2604, 0, 2604)

### md:apply(sub, \[2604, 1\], ?M109)

- md:apply(sub, \[2604, 1\], 2603)

### md:calculate(sub, \[2604, 1\], ?N109)

- md:calculate(sub, \[2604, 1\], 2603)

### md:shortest(2603, 0, ?O109)

- md:shortest(2603, 0, 2603)

### md:apply(mod, \[2603, 7\], ?P109)

- md:apply(mod, \[2603, 7\], 6)

### md:parts(2603, ?Q109, ?R109)

- md:parts(2603, 2603, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 1)`, \[4, 1\]))

- md:is(32, md:native(`add(mul(31, sub(4, 3)), 1)`, \[4, 1\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 1)`, \[4, 1\]), ?S109)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 1)`, \[4, 1\]), 32)

### md:all\_native(\[4, 1\])

Yes.

### md:compare(ge, 32, 22)

Yes.

### md:order(32, 22, ?T109)

- md:order(32, 22, "\>")

### md:srl\_compare(32, 22, ?U109)

- md:srl\_compare(32, 22, "\>")

### md:compare(le, 32, 56)

Yes.

### md:order(32, 56, ?V109)

- md:order(32, 56, "\<")

### md:srl\_compare(32, 56, ?W109)

- md:srl\_compare(32, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32), 1), 7)`, ?X109)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32), 1)`, 7\], ?Y109)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32), 1)`, 7\], \[2953, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32), 1)`, ?Z109)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32), 1)`, 2953)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32)`, 1\], ?A110)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32)`, 1\], \[2954, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32)`, ?B110)

- md:eval(`add(add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))), 32)`, 2954)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4)))`, 32\], ?C110)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4)))`, 32\], \[2922, 32\])

### md:eval(`add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4)))`, ?D110)

- md:eval(`add(struct('md:native', mul(sub(2029, 2021), 365), [2029, 2021]), floor(div(struct('md:native', sub(2029, 2020), [2029]), 4)))`, 2922)

### md:eval\_args(\[md:native(`mul(sub(2029, 2021), 365)`, \[2029, 2021\]), `floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))`\], ?E110)

- md:eval\_args(\[md:native(`mul(sub(2029, 2021), 365)`, \[2029, 2021\]), `floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))`\], \[2920, 2\])

### md:eval(md:native(`mul(sub(2029, 2021), 365)`, \[2029, 2021\]), ?F110)

- md:eval(md:native(`mul(sub(2029, 2021), 365)`, \[2029, 2021\]), 2920)

### md:all\_native(\[2029, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))`, ?G110)

- md:eval(`floor(div(struct('md:native', sub(2029, 2020), [2029]), 4))`, 2)

### md:eval\_args(\[`div(struct('md:native', sub(2029, 2020), [2029]), 4)`\], ?H110)

- md:eval\_args(\[`div(struct('md:native', sub(2029, 2020), [2029]), 4)`\], \[2.25\])

### md:eval(`div(struct('md:native', sub(2029, 2020), [2029]), 4)`, ?I110)

- md:eval(`div(struct('md:native', sub(2029, 2020), [2029]), 4)`, 2.25)

### md:eval\_args(\[md:native(`sub(2029, 2020)`, \[2029\]), 4\], ?J110)

- md:eval\_args(\[md:native(`sub(2029, 2020)`, \[2029\]), 4\], \[9, 4\])

### md:eval(md:native(`sub(2029, 2020)`, \[2029\]), ?K110)

- md:eval(md:native(`sub(2029, 2020)`, \[2029\]), 9)

### md:apply(div, \[9, 4\], ?L110)

- md:apply(div, \[9, 4\], 2.25)

### md:calculate(div, \[9, 4\], ?M110)

- md:calculate(div, \[9, 4\], 2.25)

### md:srl\_calculate(div, `decimal(9, 0)`, `decimal(4, 0)`, `decimal(N110, O110)`)

- md:srl\_calculate(div, `decimal(9, 0)`, `decimal(4, 0)`, 2.25)

### md:srl\_decimal\_places(4, 9, ?P110)

- md:srl\_decimal\_places(4, 9, 2)

### md:srl\_decimal\_precision(1, 9, 4, 2, 0, ?Q110)

- md:srl\_decimal\_precision(1, 9, 4, 2, 0, 2)

### md:srl\_decimal\_round(225, 0, 4, ?R110)

- md:srl\_decimal\_round(225, 0, 4, 225)

### md:srl\_decimal\_round\_(-4, 225, ?S110)

- md:srl\_decimal\_round\_(-4, 225, 225)

### md:srl\_decimal\_quotient\_sign(9, 4, 225, ?T110)

- md:srl\_decimal\_quotient\_sign(9, 4, 225, 225)

### md:srl\_float\_operand(`decimal(9, 0)`)

No.

### md:shortest(225, 2, ?U110)

- md:shortest(225, 2, 2.25)

### md:apply(floor, \[2.25\], ?V110)

- md:apply(floor, \[2.25\], 2)

### md:calculate(floor, \[2.25\], ?W110)

- md:calculate(floor, \[2.25\], 2)

### md:srl\_unary(floor, 2.25, ?X110)

- md:srl\_unary(floor, 2.25, 2)

### md:srl\_float\_operand(2.25)

No.

### md:apply(add, \[2920, 2\], ?Y110)

- md:apply(add, \[2920, 2\], 2922)

### md:calculate(add, \[2920, 2\], ?Z110)

- md:calculate(add, \[2920, 2\], 2922)

### md:shortest(2922, 0, ?A111)

- md:shortest(2922, 0, 2922)

### md:apply(add, \[2922, 32\], ?B111)

- md:apply(add, \[2922, 32\], 2954)

### md:calculate(add, \[2922, 32\], ?C111)

- md:calculate(add, \[2922, 32\], 2954)

### md:shortest(2954, 0, ?D111)

- md:shortest(2954, 0, 2954)

### md:apply(sub, \[2954, 1\], ?E111)

- md:apply(sub, \[2954, 1\], 2953)

### md:calculate(sub, \[2954, 1\], ?F111)

- md:calculate(sub, \[2954, 1\], 2953)

### md:shortest(2953, 0, ?G111)

- md:shortest(2953, 0, 2953)

### md:apply(mod, \[2953, 7\], ?H111)

- md:apply(mod, \[2953, 7\], 6)

### md:parts(2953, ?I111, ?J111)

- md:parts(2953, 2953, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 21)`, \[4, 21\]))

- md:is(52, md:native(`add(mul(31, sub(4, 3)), 21)`, \[4, 21\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 21)`, \[4, 21\]), ?K111)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 21)`, \[4, 21\]), 52)

### md:all\_native(\[4, 21\])

Yes.

### md:compare(ge, 52, 22)

Yes.

### md:order(52, 22, ?L111)

- md:order(52, 22, "\>")

### md:srl\_compare(52, 22, ?M111)

- md:srl\_compare(52, 22, "\>")

### md:compare(le, 52, 56)

Yes.

### md:order(52, 56, ?N111)

- md:order(52, 56, "\<")

### md:srl\_compare(52, 56, ?O111)

- md:srl\_compare(52, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52), 1), 7)`, ?P111)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52), 1)`, 7\], ?Q111)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52), 1)`, 7\], \[3338, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52), 1)`, ?R111)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52), 1)`, 3338)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52)`, 1\], ?S111)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52)`, 1\], \[3339, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52)`, ?T111)

- md:eval(`add(add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))), 52)`, 3339)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4)))`, 52\], ?U111)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4)))`, 52\], \[3287, 52\])

### md:eval(`add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4)))`, ?V111)

- md:eval(`add(struct('md:native', mul(sub(2030, 2021), 365), [2030, 2021]), floor(div(struct('md:native', sub(2030, 2020), [2030]), 4)))`, 3287)

### md:eval\_args(\[md:native(`mul(sub(2030, 2021), 365)`, \[2030, 2021\]), `floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))`\], ?W111)

- md:eval\_args(\[md:native(`mul(sub(2030, 2021), 365)`, \[2030, 2021\]), `floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))`\], \[3285, 2\])

### md:eval(md:native(`mul(sub(2030, 2021), 365)`, \[2030, 2021\]), ?X111)

- md:eval(md:native(`mul(sub(2030, 2021), 365)`, \[2030, 2021\]), 3285)

### md:all\_native(\[2030, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))`, ?Y111)

- md:eval(`floor(div(struct('md:native', sub(2030, 2020), [2030]), 4))`, 2)

### md:eval\_args(\[`div(struct('md:native', sub(2030, 2020), [2030]), 4)`\], ?Z111)

- md:eval\_args(\[`div(struct('md:native', sub(2030, 2020), [2030]), 4)`\], \[2.5\])

### md:eval(`div(struct('md:native', sub(2030, 2020), [2030]), 4)`, ?A112)

- md:eval(`div(struct('md:native', sub(2030, 2020), [2030]), 4)`, 2.5)

### md:eval\_args(\[md:native(`sub(2030, 2020)`, \[2030\]), 4\], ?B112)

- md:eval\_args(\[md:native(`sub(2030, 2020)`, \[2030\]), 4\], \[10, 4\])

### md:eval(md:native(`sub(2030, 2020)`, \[2030\]), ?C112)

- md:eval(md:native(`sub(2030, 2020)`, \[2030\]), 10)

### md:apply(div, \[10, 4\], ?D112)

- md:apply(div, \[10, 4\], 2.5)

### md:calculate(div, \[10, 4\], ?E112)

- md:calculate(div, \[10, 4\], 2.5)

### md:srl\_calculate(div, `decimal(10, 0)`, `decimal(4, 0)`, `decimal(F112, G112)`)

- md:srl\_calculate(div, `decimal(10, 0)`, `decimal(4, 0)`, 2.5)

### md:srl\_decimal\_places(2, 5, ?H112)

- md:srl\_decimal\_places(2, 5, 1)

### md:srl\_decimal\_precision(1, 5, 2, 1, 0, ?I112)

- md:srl\_decimal\_precision(1, 5, 2, 1, 0, 1)

### md:srl\_decimal\_round(25, 0, 2, ?J112)

- md:srl\_decimal\_round(25, 0, 2, 25)

### md:srl\_decimal\_round\_(-2, 25, ?K112)

- md:srl\_decimal\_round\_(-2, 25, 25)

### md:srl\_decimal\_quotient\_sign(10, 4, 25, ?L112)

- md:srl\_decimal\_quotient\_sign(10, 4, 25, 25)

### md:srl\_float\_operand(`decimal(10, 0)`)

No.

### md:shortest(25, 1, ?M112)

- md:shortest(25, 1, 2.5)

### md:apply(floor, \[2.5\], ?N112)

- md:apply(floor, \[2.5\], 2)

### md:calculate(floor, \[2.5\], ?O112)

- md:calculate(floor, \[2.5\], 2)

### md:srl\_unary(floor, 2.5, ?P112)

- md:srl\_unary(floor, 2.5, 2)

### md:srl\_float\_operand(2.5)

No.

### md:apply(add, \[3285, 2\], ?Q112)

- md:apply(add, \[3285, 2\], 3287)

### md:calculate(add, \[3285, 2\], ?R112)

- md:calculate(add, \[3285, 2\], 3287)

### md:shortest(3287, 0, ?S112)

- md:shortest(3287, 0, 3287)

### md:apply(add, \[3287, 52\], ?T112)

- md:apply(add, \[3287, 52\], 3339)

### md:calculate(add, \[3287, 52\], ?U112)

- md:calculate(add, \[3287, 52\], 3339)

### md:shortest(3339, 0, ?V112)

- md:shortest(3339, 0, 3339)

### md:apply(sub, \[3339, 1\], ?W112)

- md:apply(sub, \[3339, 1\], 3338)

### md:calculate(sub, \[3339, 1\], ?X112)

- md:calculate(sub, \[3339, 1\], 3338)

### md:shortest(3338, 0, ?Y112)

- md:shortest(3338, 0, 3338)

### md:apply(mod, \[3338, 7\], ?Z112)

- md:apply(mod, \[3338, 7\], 6)

### md:parts(3338, ?A113, ?B113)

- md:parts(3338, 3338, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 13)`, \[4, 13\]))

- md:is(44, md:native(`add(mul(31, sub(4, 3)), 13)`, \[4, 13\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 13)`, \[4, 13\]), ?C113)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 13)`, \[4, 13\]), 44)

### md:all\_native(\[4, 13\])

Yes.

### md:compare(ge, 44, 22)

Yes.

### md:order(44, 22, ?D113)

- md:order(44, 22, "\>")

### md:srl\_compare(44, 22, ?E113)

- md:srl\_compare(44, 22, "\>")

### md:compare(le, 44, 56)

Yes.

### md:order(44, 56, ?F113)

- md:order(44, 56, "\<")

### md:srl\_compare(44, 56, ?G113)

- md:srl\_compare(44, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44), 1), 7)`, ?H113)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44), 1)`, 7\], ?I113)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44), 1)`, 7\], \[3695, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44), 1)`, ?J113)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44), 1)`, 3695)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44)`, 1\], ?K113)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44)`, 1\], \[3696, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44)`, ?L113)

- md:eval(`add(add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))), 44)`, 3696)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4)))`, 44\], ?M113)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4)))`, 44\], \[3652, 44\])

### md:eval(`add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4)))`, ?N113)

- md:eval(`add(struct('md:native', mul(sub(2031, 2021), 365), [2031, 2021]), floor(div(struct('md:native', sub(2031, 2020), [2031]), 4)))`, 3652)

### md:eval\_args(\[md:native(`mul(sub(2031, 2021), 365)`, \[2031, 2021\]), `floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))`\], ?O113)

- md:eval\_args(\[md:native(`mul(sub(2031, 2021), 365)`, \[2031, 2021\]), `floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))`\], \[3650, 2\])

### md:eval(md:native(`mul(sub(2031, 2021), 365)`, \[2031, 2021\]), ?P113)

- md:eval(md:native(`mul(sub(2031, 2021), 365)`, \[2031, 2021\]), 3650)

### md:all\_native(\[2031, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))`, ?Q113)

- md:eval(`floor(div(struct('md:native', sub(2031, 2020), [2031]), 4))`, 2)

### md:eval\_args(\[`div(struct('md:native', sub(2031, 2020), [2031]), 4)`\], ?R113)

- md:eval\_args(\[`div(struct('md:native', sub(2031, 2020), [2031]), 4)`\], \[2.75\])

### md:eval(`div(struct('md:native', sub(2031, 2020), [2031]), 4)`, ?S113)

- md:eval(`div(struct('md:native', sub(2031, 2020), [2031]), 4)`, 2.75)

### md:eval\_args(\[md:native(`sub(2031, 2020)`, \[2031\]), 4\], ?T113)

- md:eval\_args(\[md:native(`sub(2031, 2020)`, \[2031\]), 4\], \[11, 4\])

### md:eval(md:native(`sub(2031, 2020)`, \[2031\]), ?U113)

- md:eval(md:native(`sub(2031, 2020)`, \[2031\]), 11)

### md:apply(div, \[11, 4\], ?V113)

- md:apply(div, \[11, 4\], 2.75)

### md:calculate(div, \[11, 4\], ?W113)

- md:calculate(div, \[11, 4\], 2.75)

### md:srl\_calculate(div, `decimal(11, 0)`, `decimal(4, 0)`, `decimal(X113, Y113)`)

- md:srl\_calculate(div, `decimal(11, 0)`, `decimal(4, 0)`, 2.75)

### md:srl\_decimal\_places(4, 11, ?Z113)

- md:srl\_decimal\_places(4, 11, 2)

### md:srl\_decimal\_precision(1, 11, 4, 2, 0, ?A114)

- md:srl\_decimal\_precision(1, 11, 4, 2, 0, 2)

### md:srl\_decimal\_round(275, 0, 4, ?B114)

- md:srl\_decimal\_round(275, 0, 4, 275)

### md:srl\_decimal\_round\_(-4, 275, ?C114)

- md:srl\_decimal\_round\_(-4, 275, 275)

### md:srl\_decimal\_quotient\_sign(11, 4, 275, ?D114)

- md:srl\_decimal\_quotient\_sign(11, 4, 275, 275)

### md:srl\_float\_operand(`decimal(11, 0)`)

No.

### md:shortest(275, 2, ?E114)

- md:shortest(275, 2, 2.75)

### md:apply(floor, \[2.75\], ?F114)

- md:apply(floor, \[2.75\], 2)

### md:calculate(floor, \[2.75\], ?G114)

- md:calculate(floor, \[2.75\], 2)

### md:srl\_unary(floor, 2.75, ?H114)

- md:srl\_unary(floor, 2.75, 2)

### md:srl\_float\_operand(2.75)

No.

### md:apply(add, \[3650, 2\], ?I114)

- md:apply(add, \[3650, 2\], 3652)

### md:calculate(add, \[3650, 2\], ?J114)

- md:calculate(add, \[3650, 2\], 3652)

### md:shortest(3652, 0, ?K114)

- md:shortest(3652, 0, 3652)

### md:apply(add, \[3652, 44\], ?L114)

- md:apply(add, \[3652, 44\], 3696)

### md:calculate(add, \[3652, 44\], ?M114)

- md:calculate(add, \[3652, 44\], 3696)

### md:shortest(3696, 0, ?N114)

- md:shortest(3696, 0, 3696)

### md:apply(sub, \[3696, 1\], ?O114)

- md:apply(sub, \[3696, 1\], 3695)

### md:calculate(sub, \[3696, 1\], ?P114)

- md:calculate(sub, \[3696, 1\], 3695)

### md:shortest(3695, 0, ?Q114)

- md:shortest(3695, 0, 3695)

### md:apply(mod, \[3695, 7\], ?R114)

- md:apply(mod, \[3695, 7\], 6)

### md:parts(3695, ?S114, ?T114)

- md:parts(3695, 3695, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28), 1), 7)`, ?U114)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28), 1)`, 7\], ?V114)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28), 1)`, 7\], \[4045, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28), 1)`, ?W114)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28), 1)`, 4045)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28)`, 1\], ?X114)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28)`, 1\], \[4046, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28)`, ?Y114)

- md:eval(`add(add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))), 28)`, 4046)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4)))`, 28\], ?Z114)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4)))`, 28\], \[4018, 28\])

### md:eval(`add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4)))`, ?A115)

- md:eval(`add(struct('md:native', mul(sub(2032, 2021), 365), [2032, 2021]), floor(div(struct('md:native', sub(2032, 2020), [2032]), 4)))`, 4018)

### md:eval\_args(\[md:native(`mul(sub(2032, 2021), 365)`, \[2032, 2021\]), `floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))`\], ?B115)

- md:eval\_args(\[md:native(`mul(sub(2032, 2021), 365)`, \[2032, 2021\]), `floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))`\], \[4015, 3\])

### md:eval(md:native(`mul(sub(2032, 2021), 365)`, \[2032, 2021\]), ?C115)

- md:eval(md:native(`mul(sub(2032, 2021), 365)`, \[2032, 2021\]), 4015)

### md:all\_native(\[2032, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))`, ?D115)

- md:eval(`floor(div(struct('md:native', sub(2032, 2020), [2032]), 4))`, 3)

### md:eval\_args(\[`div(struct('md:native', sub(2032, 2020), [2032]), 4)`\], ?E115)

- md:eval\_args(\[`div(struct('md:native', sub(2032, 2020), [2032]), 4)`\], \[3\])

### md:eval(`div(struct('md:native', sub(2032, 2020), [2032]), 4)`, ?F115)

- md:eval(`div(struct('md:native', sub(2032, 2020), [2032]), 4)`, 3)

### md:eval\_args(\[md:native(`sub(2032, 2020)`, \[2032\]), 4\], ?G115)

- md:eval\_args(\[md:native(`sub(2032, 2020)`, \[2032\]), 4\], \[12, 4\])

### md:eval(md:native(`sub(2032, 2020)`, \[2032\]), ?H115)

- md:eval(md:native(`sub(2032, 2020)`, \[2032\]), 12)

### md:apply(div, \[12, 4\], ?I115)

- md:apply(div, \[12, 4\], 3)

### md:calculate(div, \[12, 4\], ?J115)

- md:calculate(div, \[12, 4\], 3)

### md:srl\_calculate(div, `decimal(12, 0)`, `decimal(4, 0)`, `decimal(K115, L115)`)

- md:srl\_calculate(div, `decimal(12, 0)`, `decimal(4, 0)`, `decimal(3, 0)`)

### md:srl\_decimal\_places(1, 3, ?M115)

- md:srl\_decimal\_places(1, 3, 0)

### md:srl\_decimal\_precision(1, 3, 1, 0, 0, ?N115)

- md:srl\_decimal\_precision(1, 3, 1, 0, 0, 0)

### md:srl\_decimal\_round(3, 0, 1, ?O115)

- md:srl\_decimal\_round(3, 0, 1, 3)

### md:srl\_decimal\_round\_(-1, 3, ?P115)

- md:srl\_decimal\_round\_(-1, 3, 3)

### md:srl\_decimal\_quotient\_sign(12, 4, 3, ?Q115)

- md:srl\_decimal\_quotient\_sign(12, 4, 3, 3)

### md:srl\_float\_operand(`decimal(12, 0)`)

No.

### md:apply(floor, \[3\], ?R115)

- md:apply(floor, \[3\], 3)

### md:calculate(floor, \[3\], ?S115)

- md:calculate(floor, \[3\], 3)

### md:srl\_unary(floor, 3, ?T115)

- md:srl\_unary(floor, 3, 3)

### md:srl\_float\_operand(3)

Yes.

### md:apply(add, \[4015, 3\], ?U115)

- md:apply(add, \[4015, 3\], 4018)

### md:calculate(add, \[4015, 3\], ?V115)

- md:calculate(add, \[4015, 3\], 4018)

### md:shortest(4018, 0, ?W115)

- md:shortest(4018, 0, 4018)

### md:apply(add, \[4018, 28\], ?X115)

- md:apply(add, \[4018, 28\], 4046)

### md:calculate(add, \[4018, 28\], ?Y115)

- md:calculate(add, \[4018, 28\], 4046)

### md:shortest(4046, 0, ?Z115)

- md:shortest(4046, 0, 4046)

### md:apply(sub, \[4046, 1\], ?A116)

- md:apply(sub, \[4046, 1\], 4045)

### md:calculate(sub, \[4046, 1\], ?B116)

- md:calculate(sub, \[4046, 1\], 4045)

### md:shortest(4045, 0, ?C116)

- md:shortest(4045, 0, 4045)

### md:apply(mod, \[4045, 7\], ?D116)

- md:apply(mod, \[4045, 7\], 6)

### md:parts(4045, ?E116, ?F116)

- md:parts(4045, 4045, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48), 1), 7)`, ?G116)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48), 1)`, 7\], ?H116)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48), 1)`, 7\], \[4430, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48), 1)`, ?I116)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48), 1)`, 4430)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48)`, 1\], ?J116)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48)`, 1\], \[4431, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48)`, ?K116)

- md:eval(`add(add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))), 48)`, 4431)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4)))`, 48\], ?L116)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4)))`, 48\], \[4383, 48\])

### md:eval(`add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4)))`, ?M116)

- md:eval(`add(struct('md:native', mul(sub(2033, 2021), 365), [2033, 2021]), floor(div(struct('md:native', sub(2033, 2020), [2033]), 4)))`, 4383)

### md:eval\_args(\[md:native(`mul(sub(2033, 2021), 365)`, \[2033, 2021\]), `floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))`\], ?N116)

- md:eval\_args(\[md:native(`mul(sub(2033, 2021), 365)`, \[2033, 2021\]), `floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))`\], \[4380, 3\])

### md:eval(md:native(`mul(sub(2033, 2021), 365)`, \[2033, 2021\]), ?O116)

- md:eval(md:native(`mul(sub(2033, 2021), 365)`, \[2033, 2021\]), 4380)

### md:all\_native(\[2033, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))`, ?P116)

- md:eval(`floor(div(struct('md:native', sub(2033, 2020), [2033]), 4))`, 3)

### md:eval\_args(\[`div(struct('md:native', sub(2033, 2020), [2033]), 4)`\], ?Q116)

- md:eval\_args(\[`div(struct('md:native', sub(2033, 2020), [2033]), 4)`\], \[3.25\])

### md:eval(`div(struct('md:native', sub(2033, 2020), [2033]), 4)`, ?R116)

- md:eval(`div(struct('md:native', sub(2033, 2020), [2033]), 4)`, 3.25)

### md:eval\_args(\[md:native(`sub(2033, 2020)`, \[2033\]), 4\], ?S116)

- md:eval\_args(\[md:native(`sub(2033, 2020)`, \[2033\]), 4\], \[13, 4\])

### md:eval(md:native(`sub(2033, 2020)`, \[2033\]), ?T116)

- md:eval(md:native(`sub(2033, 2020)`, \[2033\]), 13)

### md:apply(div, \[13, 4\], ?U116)

- md:apply(div, \[13, 4\], 3.25)

### md:calculate(div, \[13, 4\], ?V116)

- md:calculate(div, \[13, 4\], 3.25)

### md:srl\_calculate(div, `decimal(13, 0)`, `decimal(4, 0)`, `decimal(W116, X116)`)

- md:srl\_calculate(div, `decimal(13, 0)`, `decimal(4, 0)`, 3.25)

### md:srl\_decimal\_places(4, 13, ?Y116)

- md:srl\_decimal\_places(4, 13, 2)

### md:srl\_decimal\_precision(1, 13, 4, 2, 0, ?Z116)

- md:srl\_decimal\_precision(1, 13, 4, 2, 0, 2)

### md:srl\_decimal\_round(325, 0, 4, ?A117)

- md:srl\_decimal\_round(325, 0, 4, 325)

### md:srl\_decimal\_round\_(-4, 325, ?B117)

- md:srl\_decimal\_round\_(-4, 325, 325)

### md:srl\_decimal\_quotient\_sign(13, 4, 325, ?C117)

- md:srl\_decimal\_quotient\_sign(13, 4, 325, 325)

### md:srl\_float\_operand(`decimal(13, 0)`)

No.

### md:shortest(325, 2, ?D117)

- md:shortest(325, 2, 3.25)

### md:apply(floor, \[3.25\], ?E117)

- md:apply(floor, \[3.25\], 3)

### md:calculate(floor, \[3.25\], ?F117)

- md:calculate(floor, \[3.25\], 3)

### md:srl\_unary(floor, 3.25, ?G117)

- md:srl\_unary(floor, 3.25, 3)

### md:srl\_float\_operand(3.25)

No.

### md:apply(add, \[4380, 3\], ?H117)

- md:apply(add, \[4380, 3\], 4383)

### md:calculate(add, \[4380, 3\], ?I117)

- md:calculate(add, \[4380, 3\], 4383)

### md:shortest(4383, 0, ?J117)

- md:shortest(4383, 0, 4383)

### md:apply(add, \[4383, 48\], ?K117)

- md:apply(add, \[4383, 48\], 4431)

### md:calculate(add, \[4383, 48\], ?L117)

- md:calculate(add, \[4383, 48\], 4431)

### md:shortest(4431, 0, ?M117)

- md:shortest(4431, 0, 4431)

### md:apply(sub, \[4431, 1\], ?N117)

- md:apply(sub, \[4431, 1\], 4430)

### md:calculate(sub, \[4431, 1\], ?O117)

- md:calculate(sub, \[4431, 1\], 4430)

### md:shortest(4430, 0, ?P117)

- md:shortest(4430, 0, 4430)

### md:apply(mod, \[4430, 7\], ?Q117)

- md:apply(mod, \[4430, 7\], 6)

### md:parts(4430, ?R117, ?S117)

- md:parts(4430, 4430, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40), 1), 7)`, ?T117)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40), 1)`, 7\], ?U117)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40), 1)`, 7\], \[4787, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40), 1)`, ?V117)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40), 1)`, 4787)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40)`, 1\], ?W117)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40)`, 1\], \[4788, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40)`, ?X117)

- md:eval(`add(add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))), 40)`, 4788)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4)))`, 40\], ?Y117)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4)))`, 40\], \[4748, 40\])

### md:eval(`add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4)))`, ?Z117)

- md:eval(`add(struct('md:native', mul(sub(2034, 2021), 365), [2034, 2021]), floor(div(struct('md:native', sub(2034, 2020), [2034]), 4)))`, 4748)

### md:eval\_args(\[md:native(`mul(sub(2034, 2021), 365)`, \[2034, 2021\]), `floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))`\], ?A118)

- md:eval\_args(\[md:native(`mul(sub(2034, 2021), 365)`, \[2034, 2021\]), `floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))`\], \[4745, 3\])

### md:eval(md:native(`mul(sub(2034, 2021), 365)`, \[2034, 2021\]), ?B118)

- md:eval(md:native(`mul(sub(2034, 2021), 365)`, \[2034, 2021\]), 4745)

### md:all\_native(\[2034, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))`, ?C118)

- md:eval(`floor(div(struct('md:native', sub(2034, 2020), [2034]), 4))`, 3)

### md:eval\_args(\[`div(struct('md:native', sub(2034, 2020), [2034]), 4)`\], ?D118)

- md:eval\_args(\[`div(struct('md:native', sub(2034, 2020), [2034]), 4)`\], \[3.5\])

### md:eval(`div(struct('md:native', sub(2034, 2020), [2034]), 4)`, ?E118)

- md:eval(`div(struct('md:native', sub(2034, 2020), [2034]), 4)`, 3.5)

### md:eval\_args(\[md:native(`sub(2034, 2020)`, \[2034\]), 4\], ?F118)

- md:eval\_args(\[md:native(`sub(2034, 2020)`, \[2034\]), 4\], \[14, 4\])

### md:eval(md:native(`sub(2034, 2020)`, \[2034\]), ?G118)

- md:eval(md:native(`sub(2034, 2020)`, \[2034\]), 14)

### md:apply(div, \[14, 4\], ?H118)

- md:apply(div, \[14, 4\], 3.5)

### md:calculate(div, \[14, 4\], ?I118)

- md:calculate(div, \[14, 4\], 3.5)

### md:srl\_calculate(div, `decimal(14, 0)`, `decimal(4, 0)`, `decimal(J118, K118)`)

- md:srl\_calculate(div, `decimal(14, 0)`, `decimal(4, 0)`, 3.5)

### md:srl\_decimal\_places(2, 7, ?L118)

- md:srl\_decimal\_places(2, 7, 1)

### md:srl\_decimal\_precision(1, 7, 2, 1, 0, ?M118)

- md:srl\_decimal\_precision(1, 7, 2, 1, 0, 1)

### md:srl\_decimal\_round(35, 0, 2, ?N118)

- md:srl\_decimal\_round(35, 0, 2, 35)

### md:srl\_decimal\_round\_(-2, 35, ?O118)

- md:srl\_decimal\_round\_(-2, 35, 35)

### md:srl\_decimal\_quotient\_sign(14, 4, 35, ?P118)

- md:srl\_decimal\_quotient\_sign(14, 4, 35, 35)

### md:srl\_float\_operand(`decimal(14, 0)`)

No.

### md:shortest(35, 1, ?Q118)

- md:shortest(35, 1, 3.5)

### md:apply(floor, \[3.5\], ?R118)

- md:apply(floor, \[3.5\], 3)

### md:calculate(floor, \[3.5\], ?S118)

- md:calculate(floor, \[3.5\], 3)

### md:srl\_unary(floor, 3.5, ?T118)

- md:srl\_unary(floor, 3.5, 3)

### md:srl\_float\_operand(3.5)

No.

### md:apply(add, \[4745, 3\], ?U118)

- md:apply(add, \[4745, 3\], 4748)

### md:calculate(add, \[4745, 3\], ?V118)

- md:calculate(add, \[4745, 3\], 4748)

### md:shortest(4748, 0, ?W118)

- md:shortest(4748, 0, 4748)

### md:apply(add, \[4748, 40\], ?X118)

- md:apply(add, \[4748, 40\], 4788)

### md:calculate(add, \[4748, 40\], ?Y118)

- md:calculate(add, \[4748, 40\], 4788)

### md:shortest(4788, 0, ?Z118)

- md:shortest(4788, 0, 4788)

### md:apply(sub, \[4788, 1\], ?A119)

- md:apply(sub, \[4788, 1\], 4787)

### md:calculate(sub, \[4788, 1\], ?B119)

- md:calculate(sub, \[4788, 1\], 4787)

### md:shortest(4787, 0, ?C119)

- md:shortest(4787, 0, 4787)

### md:apply(mod, \[4787, 7\], ?D119)

- md:apply(mod, \[4787, 7\], 6)

### md:parts(4787, ?E119, ?F119)

- md:parts(4787, 4787, 0)

### md:is(?L96, md:native(`add(mul(31, sub(3, 3)), 25)`, \[3, 25\]))

- md:is(25, md:native(`add(mul(31, sub(3, 3)), 25)`, \[3, 25\]))

### md:eval(md:native(`add(mul(31, sub(3, 3)), 25)`, \[3, 25\]), ?G119)

- md:eval(md:native(`add(mul(31, sub(3, 3)), 25)`, \[3, 25\]), 25)

### md:all\_native(\[3, 25\])

Yes.

### md:compare(ge, 25, 22)

Yes.

### md:order(25, 22, ?H119)

- md:order(25, 22, "\>")

### md:srl\_compare(25, 22, ?I119)

- md:srl\_compare(25, 22, "\>")

### md:compare(le, 25, 56)

Yes.

### md:order(25, 56, ?J119)

- md:order(25, 56, "\<")

### md:srl\_compare(25, 56, ?K119)

- md:srl\_compare(25, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25), 1), 7)`, ?L119)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25), 1)`, 7\], ?M119)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25), 1)`, 7\], \[5137, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25), 1)`, ?N119)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25), 1)`, 5137)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25)`, 1\], ?O119)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25)`, 1\], \[5138, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25)`, ?P119)

- md:eval(`add(add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))), 25)`, 5138)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4)))`, 25\], ?Q119)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4)))`, 25\], \[5113, 25\])

### md:eval(`add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4)))`, ?R119)

- md:eval(`add(struct('md:native', mul(sub(2035, 2021), 365), [2035, 2021]), floor(div(struct('md:native', sub(2035, 2020), [2035]), 4)))`, 5113)

### md:eval\_args(\[md:native(`mul(sub(2035, 2021), 365)`, \[2035, 2021\]), `floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))`\], ?S119)

- md:eval\_args(\[md:native(`mul(sub(2035, 2021), 365)`, \[2035, 2021\]), `floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))`\], \[5110, 3\])

### md:eval(md:native(`mul(sub(2035, 2021), 365)`, \[2035, 2021\]), ?T119)

- md:eval(md:native(`mul(sub(2035, 2021), 365)`, \[2035, 2021\]), 5110)

### md:all\_native(\[2035, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))`, ?U119)

- md:eval(`floor(div(struct('md:native', sub(2035, 2020), [2035]), 4))`, 3)

### md:eval\_args(\[`div(struct('md:native', sub(2035, 2020), [2035]), 4)`\], ?V119)

- md:eval\_args(\[`div(struct('md:native', sub(2035, 2020), [2035]), 4)`\], \[3.75\])

### md:eval(`div(struct('md:native', sub(2035, 2020), [2035]), 4)`, ?W119)

- md:eval(`div(struct('md:native', sub(2035, 2020), [2035]), 4)`, 3.75)

### md:eval\_args(\[md:native(`sub(2035, 2020)`, \[2035\]), 4\], ?X119)

- md:eval\_args(\[md:native(`sub(2035, 2020)`, \[2035\]), 4\], \[15, 4\])

### md:eval(md:native(`sub(2035, 2020)`, \[2035\]), ?Y119)

- md:eval(md:native(`sub(2035, 2020)`, \[2035\]), 15)

### md:apply(div, \[15, 4\], ?Z119)

- md:apply(div, \[15, 4\], 3.75)

### md:calculate(div, \[15, 4\], ?A120)

- md:calculate(div, \[15, 4\], 3.75)

### md:srl\_calculate(div, `decimal(15, 0)`, `decimal(4, 0)`, `decimal(B120, C120)`)

- md:srl\_calculate(div, `decimal(15, 0)`, `decimal(4, 0)`, 3.75)

### md:srl\_decimal\_places(4, 15, ?D120)

- md:srl\_decimal\_places(4, 15, 2)

### md:srl\_decimal\_precision(1, 15, 4, 2, 0, ?E120)

- md:srl\_decimal\_precision(1, 15, 4, 2, 0, 2)

### md:srl\_decimal\_round(375, 0, 4, ?F120)

- md:srl\_decimal\_round(375, 0, 4, 375)

### md:srl\_decimal\_round\_(-4, 375, ?G120)

- md:srl\_decimal\_round\_(-4, 375, 375)

### md:srl\_decimal\_quotient\_sign(15, 4, 375, ?H120)

- md:srl\_decimal\_quotient\_sign(15, 4, 375, 375)

### md:srl\_float\_operand(`decimal(15, 0)`)

No.

### md:shortest(375, 2, ?I120)

- md:shortest(375, 2, 3.75)

### md:apply(floor, \[3.75\], ?J120)

- md:apply(floor, \[3.75\], 3)

### md:calculate(floor, \[3.75\], ?K120)

- md:calculate(floor, \[3.75\], 3)

### md:srl\_unary(floor, 3.75, ?L120)

- md:srl\_unary(floor, 3.75, 3)

### md:srl\_float\_operand(3.75)

No.

### md:apply(add, \[5110, 3\], ?M120)

- md:apply(add, \[5110, 3\], 5113)

### md:calculate(add, \[5110, 3\], ?N120)

- md:calculate(add, \[5110, 3\], 5113)

### md:shortest(5113, 0, ?O120)

- md:shortest(5113, 0, 5113)

### md:apply(add, \[5113, 25\], ?P120)

- md:apply(add, \[5113, 25\], 5138)

### md:calculate(add, \[5113, 25\], ?Q120)

- md:calculate(add, \[5113, 25\], 5138)

### md:shortest(5138, 0, ?R120)

- md:shortest(5138, 0, 5138)

### md:apply(sub, \[5138, 1\], ?S120)

- md:apply(sub, \[5138, 1\], 5137)

### md:calculate(sub, \[5138, 1\], ?T120)

- md:calculate(sub, \[5138, 1\], 5137)

### md:shortest(5137, 0, ?U120)

- md:shortest(5137, 0, 5137)

### md:apply(mod, \[5137, 7\], ?V120)

- md:apply(mod, \[5137, 7\], 6)

### md:parts(5137, ?W120, ?X120)

- md:parts(5137, 5137, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44), 1), 7)`, ?Y120)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44), 1)`, 7\], ?Z120)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44), 1)`, 7\], \[5522, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44), 1)`, ?A121)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44), 1)`, 5522)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44)`, 1\], ?B121)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44)`, 1\], \[5523, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44)`, ?C121)

- md:eval(`add(add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))), 44)`, 5523)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4)))`, 44\], ?D121)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4)))`, 44\], \[5479, 44\])

### md:eval(`add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4)))`, ?E121)

- md:eval(`add(struct('md:native', mul(sub(2036, 2021), 365), [2036, 2021]), floor(div(struct('md:native', sub(2036, 2020), [2036]), 4)))`, 5479)

### md:eval\_args(\[md:native(`mul(sub(2036, 2021), 365)`, \[2036, 2021\]), `floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))`\], ?F121)

- md:eval\_args(\[md:native(`mul(sub(2036, 2021), 365)`, \[2036, 2021\]), `floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))`\], \[5475, 4\])

### md:eval(md:native(`mul(sub(2036, 2021), 365)`, \[2036, 2021\]), ?G121)

- md:eval(md:native(`mul(sub(2036, 2021), 365)`, \[2036, 2021\]), 5475)

### md:all\_native(\[2036, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))`, ?H121)

- md:eval(`floor(div(struct('md:native', sub(2036, 2020), [2036]), 4))`, 4)

### md:eval\_args(\[`div(struct('md:native', sub(2036, 2020), [2036]), 4)`\], ?I121)

- md:eval\_args(\[`div(struct('md:native', sub(2036, 2020), [2036]), 4)`\], \[4\])

### md:eval(`div(struct('md:native', sub(2036, 2020), [2036]), 4)`, ?J121)

- md:eval(`div(struct('md:native', sub(2036, 2020), [2036]), 4)`, 4)

### md:eval\_args(\[md:native(`sub(2036, 2020)`, \[2036\]), 4\], ?K121)

- md:eval\_args(\[md:native(`sub(2036, 2020)`, \[2036\]), 4\], \[16, 4\])

### md:eval(md:native(`sub(2036, 2020)`, \[2036\]), ?L121)

- md:eval(md:native(`sub(2036, 2020)`, \[2036\]), 16)

### md:apply(div, \[16, 4\], ?M121)

- md:apply(div, \[16, 4\], 4)

### md:calculate(div, \[16, 4\], ?N121)

- md:calculate(div, \[16, 4\], 4)

### md:srl\_calculate(div, `decimal(16, 0)`, `decimal(4, 0)`, `decimal(O121, P121)`)

- md:srl\_calculate(div, `decimal(16, 0)`, `decimal(4, 0)`, `decimal(4, 0)`)

### md:srl\_decimal\_quotient\_sign(16, 4, 4, ?Q121)

- md:srl\_decimal\_quotient\_sign(16, 4, 4, 4)

### md:srl\_float\_operand(`decimal(16, 0)`)

No.

### md:apply(add, \[5475, 4\], ?R121)

- md:apply(add, \[5475, 4\], 5479)

### md:calculate(add, \[5475, 4\], ?S121)

- md:calculate(add, \[5475, 4\], 5479)

### md:shortest(5479, 0, ?T121)

- md:shortest(5479, 0, 5479)

### md:apply(add, \[5479, 44\], ?U121)

- md:apply(add, \[5479, 44\], 5523)

### md:calculate(add, \[5479, 44\], ?V121)

- md:calculate(add, \[5479, 44\], 5523)

### md:shortest(5523, 0, ?W121)

- md:shortest(5523, 0, 5523)

### md:apply(sub, \[5523, 1\], ?X121)

- md:apply(sub, \[5523, 1\], 5522)

### md:calculate(sub, \[5523, 1\], ?Y121)

- md:calculate(sub, \[5523, 1\], 5522)

### md:shortest(5522, 0, ?Z121)

- md:shortest(5522, 0, 5522)

### md:apply(mod, \[5522, 7\], ?A122)

- md:apply(mod, \[5522, 7\], 6)

### md:parts(5522, ?B122, ?C122)

- md:parts(5522, 5522, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36), 1), 7)`, ?D122)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36), 1)`, 7\], ?E122)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36), 1)`, 7\], \[5879, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36), 1)`, ?F122)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36), 1)`, 5879)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36)`, 1\], ?G122)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36)`, 1\], \[5880, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36)`, ?H122)

- md:eval(`add(add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))), 36)`, 5880)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4)))`, 36\], ?I122)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4)))`, 36\], \[5844, 36\])

### md:eval(`add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4)))`, ?J122)

- md:eval(`add(struct('md:native', mul(sub(2037, 2021), 365), [2037, 2021]), floor(div(struct('md:native', sub(2037, 2020), [2037]), 4)))`, 5844)

### md:eval\_args(\[md:native(`mul(sub(2037, 2021), 365)`, \[2037, 2021\]), `floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))`\], ?K122)

- md:eval\_args(\[md:native(`mul(sub(2037, 2021), 365)`, \[2037, 2021\]), `floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))`\], \[5840, 4\])

### md:eval(md:native(`mul(sub(2037, 2021), 365)`, \[2037, 2021\]), ?L122)

- md:eval(md:native(`mul(sub(2037, 2021), 365)`, \[2037, 2021\]), 5840)

### md:all\_native(\[2037, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))`, ?M122)

- md:eval(`floor(div(struct('md:native', sub(2037, 2020), [2037]), 4))`, 4)

### md:eval\_args(\[`div(struct('md:native', sub(2037, 2020), [2037]), 4)`\], ?N122)

- md:eval\_args(\[`div(struct('md:native', sub(2037, 2020), [2037]), 4)`\], \[4.25\])

### md:eval(`div(struct('md:native', sub(2037, 2020), [2037]), 4)`, ?O122)

- md:eval(`div(struct('md:native', sub(2037, 2020), [2037]), 4)`, 4.25)

### md:eval\_args(\[md:native(`sub(2037, 2020)`, \[2037\]), 4\], ?P122)

- md:eval\_args(\[md:native(`sub(2037, 2020)`, \[2037\]), 4\], \[17, 4\])

### md:eval(md:native(`sub(2037, 2020)`, \[2037\]), ?Q122)

- md:eval(md:native(`sub(2037, 2020)`, \[2037\]), 17)

### md:apply(div, \[17, 4\], ?R122)

- md:apply(div, \[17, 4\], 4.25)

### md:calculate(div, \[17, 4\], ?S122)

- md:calculate(div, \[17, 4\], 4.25)

### md:srl\_calculate(div, `decimal(17, 0)`, `decimal(4, 0)`, `decimal(T122, U122)`)

- md:srl\_calculate(div, `decimal(17, 0)`, `decimal(4, 0)`, 4.25)

### md:srl\_decimal\_places(4, 17, ?V122)

- md:srl\_decimal\_places(4, 17, 2)

### md:srl\_decimal\_precision(1, 17, 4, 2, 0, ?W122)

- md:srl\_decimal\_precision(1, 17, 4, 2, 0, 2)

### md:srl\_decimal\_round(425, 0, 4, ?X122)

- md:srl\_decimal\_round(425, 0, 4, 425)

### md:srl\_decimal\_round\_(-4, 425, ?Y122)

- md:srl\_decimal\_round\_(-4, 425, 425)

### md:srl\_decimal\_quotient\_sign(17, 4, 425, ?Z122)

- md:srl\_decimal\_quotient\_sign(17, 4, 425, 425)

### md:srl\_float\_operand(`decimal(17, 0)`)

No.

### md:shortest(425, 2, ?A123)

- md:shortest(425, 2, 4.25)

### md:apply(floor, \[4.25\], ?B123)

- md:apply(floor, \[4.25\], 4)

### md:calculate(floor, \[4.25\], ?C123)

- md:calculate(floor, \[4.25\], 4)

### md:srl\_unary(floor, 4.25, ?D123)

- md:srl\_unary(floor, 4.25, 4)

### md:srl\_float\_operand(4.25)

No.

### md:apply(add, \[5840, 4\], ?E123)

- md:apply(add, \[5840, 4\], 5844)

### md:calculate(add, \[5840, 4\], ?F123)

- md:calculate(add, \[5840, 4\], 5844)

### md:shortest(5844, 0, ?G123)

- md:shortest(5844, 0, 5844)

### md:apply(add, \[5844, 36\], ?H123)

- md:apply(add, \[5844, 36\], 5880)

### md:calculate(add, \[5844, 36\], ?I123)

- md:calculate(add, \[5844, 36\], 5880)

### md:shortest(5880, 0, ?J123)

- md:shortest(5880, 0, 5880)

### md:apply(sub, \[5880, 1\], ?K123)

- md:apply(sub, \[5880, 1\], 5879)

### md:calculate(sub, \[5880, 1\], ?L123)

- md:calculate(sub, \[5880, 1\], 5879)

### md:shortest(5879, 0, ?M123)

- md:shortest(5879, 0, 5879)

### md:apply(mod, \[5879, 7\], ?N123)

- md:apply(mod, \[5879, 7\], 6)

### md:parts(5879, ?O123, ?P123)

- md:parts(5879, 5879, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 25)`, \[4, 25\]))

- md:is(56, md:native(`add(mul(31, sub(4, 3)), 25)`, \[4, 25\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 25)`, \[4, 25\]), ?Q123)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 25)`, \[4, 25\]), 56)

### md:all\_native(\[4, 25\])

Yes.

### md:compare(ge, 56, 22)

Yes.

### md:order(56, 22, ?R123)

- md:order(56, 22, "\>")

### md:srl\_compare(56, 22, ?S123)

- md:srl\_compare(56, 22, "\>")

### md:compare(le, 56, 56)

Yes.

### md:order(56, 56, ?T123)

- md:order(56, 56, "=")

### md:srl\_compare(56, 56, ?U123)

- md:srl\_compare(56, 56, "=")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56), 1), 7)`, ?V123)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56), 1)`, 7\], ?W123)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56), 1)`, 7\], \[6264, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56), 1)`, ?X123)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56), 1)`, 6264)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56)`, 1\], ?Y123)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56)`, 1\], \[6265, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56)`, ?Z123)

- md:eval(`add(add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))), 56)`, 6265)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4)))`, 56\], ?A124)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4)))`, 56\], \[6209, 56\])

### md:eval(`add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4)))`, ?B124)

- md:eval(`add(struct('md:native', mul(sub(2038, 2021), 365), [2038, 2021]), floor(div(struct('md:native', sub(2038, 2020), [2038]), 4)))`, 6209)

### md:eval\_args(\[md:native(`mul(sub(2038, 2021), 365)`, \[2038, 2021\]), `floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))`\], ?C124)

- md:eval\_args(\[md:native(`mul(sub(2038, 2021), 365)`, \[2038, 2021\]), `floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))`\], \[6205, 4\])

### md:eval(md:native(`mul(sub(2038, 2021), 365)`, \[2038, 2021\]), ?D124)

- md:eval(md:native(`mul(sub(2038, 2021), 365)`, \[2038, 2021\]), 6205)

### md:all\_native(\[2038, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))`, ?E124)

- md:eval(`floor(div(struct('md:native', sub(2038, 2020), [2038]), 4))`, 4)

### md:eval\_args(\[`div(struct('md:native', sub(2038, 2020), [2038]), 4)`\], ?F124)

- md:eval\_args(\[`div(struct('md:native', sub(2038, 2020), [2038]), 4)`\], \[4.5\])

### md:eval(`div(struct('md:native', sub(2038, 2020), [2038]), 4)`, ?G124)

- md:eval(`div(struct('md:native', sub(2038, 2020), [2038]), 4)`, 4.5)

### md:eval\_args(\[md:native(`sub(2038, 2020)`, \[2038\]), 4\], ?H124)

- md:eval\_args(\[md:native(`sub(2038, 2020)`, \[2038\]), 4\], \[18, 4\])

### md:eval(md:native(`sub(2038, 2020)`, \[2038\]), ?I124)

- md:eval(md:native(`sub(2038, 2020)`, \[2038\]), 18)

### md:apply(div, \[18, 4\], ?J124)

- md:apply(div, \[18, 4\], 4.5)

### md:calculate(div, \[18, 4\], ?K124)

- md:calculate(div, \[18, 4\], 4.5)

### md:srl\_calculate(div, `decimal(18, 0)`, `decimal(4, 0)`, `decimal(L124, M124)`)

- md:srl\_calculate(div, `decimal(18, 0)`, `decimal(4, 0)`, 4.5)

### md:srl\_decimal\_places(2, 9, ?N124)

- md:srl\_decimal\_places(2, 9, 1)

### md:srl\_decimal\_precision(1, 9, 2, 1, 0, ?O124)

- md:srl\_decimal\_precision(1, 9, 2, 1, 0, 1)

### md:srl\_decimal\_round(45, 0, 2, ?P124)

- md:srl\_decimal\_round(45, 0, 2, 45)

### md:srl\_decimal\_round\_(-2, 45, ?Q124)

- md:srl\_decimal\_round\_(-2, 45, 45)

### md:srl\_decimal\_quotient\_sign(18, 4, 45, ?R124)

- md:srl\_decimal\_quotient\_sign(18, 4, 45, 45)

### md:srl\_float\_operand(`decimal(18, 0)`)

No.

### md:shortest(45, 1, ?S124)

- md:shortest(45, 1, 4.5)

### md:apply(floor, \[4.5\], ?T124)

- md:apply(floor, \[4.5\], 4)

### md:calculate(floor, \[4.5\], ?U124)

- md:calculate(floor, \[4.5\], 4)

### md:srl\_unary(floor, 4.5, ?V124)

- md:srl\_unary(floor, 4.5, 4)

### md:srl\_float\_operand(4.5)

No.

### md:apply(add, \[6205, 4\], ?W124)

- md:apply(add, \[6205, 4\], 6209)

### md:calculate(add, \[6205, 4\], ?X124)

- md:calculate(add, \[6205, 4\], 6209)

### md:shortest(6209, 0, ?Y124)

- md:shortest(6209, 0, 6209)

### md:apply(add, \[6209, 56\], ?Z124)

- md:apply(add, \[6209, 56\], 6265)

### md:calculate(add, \[6209, 56\], ?A125)

- md:calculate(add, \[6209, 56\], 6265)

### md:shortest(6265, 0, ?B125)

- md:shortest(6265, 0, 6265)

### md:apply(sub, \[6265, 1\], ?C125)

- md:apply(sub, \[6265, 1\], 6264)

### md:calculate(sub, \[6265, 1\], ?D125)

- md:calculate(sub, \[6265, 1\], 6264)

### md:shortest(6264, 0, ?E125)

- md:shortest(6264, 0, 6264)

### md:apply(mod, \[6264, 7\], ?F125)

- md:apply(mod, \[6264, 7\], 6)

### md:parts(6264, ?G125, ?H125)

- md:parts(6264, 6264, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 10)`, \[4, 10\]))

- md:is(41, md:native(`add(mul(31, sub(4, 3)), 10)`, \[4, 10\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 10)`, \[4, 10\]), ?I125)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 10)`, \[4, 10\]), 41)

### md:all\_native(\[4, 10\])

Yes.

### md:compare(ge, 41, 22)

Yes.

### md:order(41, 22, ?J125)

- md:order(41, 22, "\>")

### md:srl\_compare(41, 22, ?K125)

- md:srl\_compare(41, 22, "\>")

### md:compare(le, 41, 56)

Yes.

### md:order(41, 56, ?L125)

- md:order(41, 56, "\<")

### md:srl\_compare(41, 56, ?M125)

- md:srl\_compare(41, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41), 1), 7)`, ?N125)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41), 1)`, 7\], ?O125)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41), 1)`, 7\], \[6614, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41), 1)`, ?P125)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41), 1)`, 6614)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41)`, 1\], ?Q125)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41)`, 1\], \[6615, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41)`, ?R125)

- md:eval(`add(add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))), 41)`, 6615)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4)))`, 41\], ?S125)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4)))`, 41\], \[6574, 41\])

### md:eval(`add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4)))`, ?T125)

- md:eval(`add(struct('md:native', mul(sub(2039, 2021), 365), [2039, 2021]), floor(div(struct('md:native', sub(2039, 2020), [2039]), 4)))`, 6574)

### md:eval\_args(\[md:native(`mul(sub(2039, 2021), 365)`, \[2039, 2021\]), `floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))`\], ?U125)

- md:eval\_args(\[md:native(`mul(sub(2039, 2021), 365)`, \[2039, 2021\]), `floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))`\], \[6570, 4\])

### md:eval(md:native(`mul(sub(2039, 2021), 365)`, \[2039, 2021\]), ?V125)

- md:eval(md:native(`mul(sub(2039, 2021), 365)`, \[2039, 2021\]), 6570)

### md:all\_native(\[2039, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))`, ?W125)

- md:eval(`floor(div(struct('md:native', sub(2039, 2020), [2039]), 4))`, 4)

### md:eval\_args(\[`div(struct('md:native', sub(2039, 2020), [2039]), 4)`\], ?X125)

- md:eval\_args(\[`div(struct('md:native', sub(2039, 2020), [2039]), 4)`\], \[4.75\])

### md:eval(`div(struct('md:native', sub(2039, 2020), [2039]), 4)`, ?Y125)

- md:eval(`div(struct('md:native', sub(2039, 2020), [2039]), 4)`, 4.75)

### md:eval\_args(\[md:native(`sub(2039, 2020)`, \[2039\]), 4\], ?Z125)

- md:eval\_args(\[md:native(`sub(2039, 2020)`, \[2039\]), 4\], \[19, 4\])

### md:eval(md:native(`sub(2039, 2020)`, \[2039\]), ?A126)

- md:eval(md:native(`sub(2039, 2020)`, \[2039\]), 19)

### md:apply(div, \[19, 4\], ?B126)

- md:apply(div, \[19, 4\], 4.75)

### md:calculate(div, \[19, 4\], ?C126)

- md:calculate(div, \[19, 4\], 4.75)

### md:srl\_calculate(div, `decimal(19, 0)`, `decimal(4, 0)`, `decimal(D126, E126)`)

- md:srl\_calculate(div, `decimal(19, 0)`, `decimal(4, 0)`, 4.75)

### md:srl\_decimal\_places(4, 19, ?F126)

- md:srl\_decimal\_places(4, 19, 2)

### md:srl\_decimal\_precision(1, 19, 4, 2, 0, ?G126)

- md:srl\_decimal\_precision(1, 19, 4, 2, 0, 2)

### md:srl\_decimal\_round(475, 0, 4, ?H126)

- md:srl\_decimal\_round(475, 0, 4, 475)

### md:srl\_decimal\_round\_(-4, 475, ?I126)

- md:srl\_decimal\_round\_(-4, 475, 475)

### md:srl\_decimal\_quotient\_sign(19, 4, 475, ?J126)

- md:srl\_decimal\_quotient\_sign(19, 4, 475, 475)

### md:srl\_float\_operand(`decimal(19, 0)`)

No.

### md:shortest(475, 2, ?K126)

- md:shortest(475, 2, 4.75)

### md:apply(floor, \[4.75\], ?L126)

- md:apply(floor, \[4.75\], 4)

### md:calculate(floor, \[4.75\], ?M126)

- md:calculate(floor, \[4.75\], 4)

### md:srl\_unary(floor, 4.75, ?N126)

- md:srl\_unary(floor, 4.75, 4)

### md:srl\_float\_operand(4.75)

No.

### md:apply(add, \[6570, 4\], ?O126)

- md:apply(add, \[6570, 4\], 6574)

### md:calculate(add, \[6570, 4\], ?P126)

- md:calculate(add, \[6570, 4\], 6574)

### md:shortest(6574, 0, ?Q126)

- md:shortest(6574, 0, 6574)

### md:apply(add, \[6574, 41\], ?R126)

- md:apply(add, \[6574, 41\], 6615)

### md:calculate(add, \[6574, 41\], ?S126)

- md:calculate(add, \[6574, 41\], 6615)

### md:shortest(6615, 0, ?T126)

- md:shortest(6615, 0, 6615)

### md:apply(sub, \[6615, 1\], ?U126)

- md:apply(sub, \[6615, 1\], 6614)

### md:calculate(sub, \[6615, 1\], ?V126)

- md:calculate(sub, \[6615, 1\], 6614)

### md:shortest(6614, 0, ?W126)

- md:shortest(6614, 0, 6614)

### md:apply(mod, \[6614, 7\], ?X126)

- md:apply(mod, \[6614, 7\], 6)

### md:parts(6614, ?Y126, ?Z126)

- md:parts(6614, 6614, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32), 1), 7)`, ?A127)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32), 1)`, 7\], ?B127)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32), 1)`, 7\], \[6971, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32), 1)`, ?C127)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32), 1)`, 6971)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32)`, 1\], ?D127)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32)`, 1\], \[6972, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32)`, ?E127)

- md:eval(`add(add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))), 32)`, 6972)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4)))`, 32\], ?F127)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4)))`, 32\], \[6940, 32\])

### md:eval(`add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4)))`, ?G127)

- md:eval(`add(struct('md:native', mul(sub(2040, 2021), 365), [2040, 2021]), floor(div(struct('md:native', sub(2040, 2020), [2040]), 4)))`, 6940)

### md:eval\_args(\[md:native(`mul(sub(2040, 2021), 365)`, \[2040, 2021\]), `floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))`\], ?H127)

- md:eval\_args(\[md:native(`mul(sub(2040, 2021), 365)`, \[2040, 2021\]), `floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))`\], \[6935, 5\])

### md:eval(md:native(`mul(sub(2040, 2021), 365)`, \[2040, 2021\]), ?I127)

- md:eval(md:native(`mul(sub(2040, 2021), 365)`, \[2040, 2021\]), 6935)

### md:all\_native(\[2040, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))`, ?J127)

- md:eval(`floor(div(struct('md:native', sub(2040, 2020), [2040]), 4))`, 5)

### md:eval\_args(\[`div(struct('md:native', sub(2040, 2020), [2040]), 4)`\], ?K127)

- md:eval\_args(\[`div(struct('md:native', sub(2040, 2020), [2040]), 4)`\], \[5\])

### md:eval(`div(struct('md:native', sub(2040, 2020), [2040]), 4)`, ?L127)

- md:eval(`div(struct('md:native', sub(2040, 2020), [2040]), 4)`, 5)

### md:eval\_args(\[md:native(`sub(2040, 2020)`, \[2040\]), 4\], ?M127)

- md:eval\_args(\[md:native(`sub(2040, 2020)`, \[2040\]), 4\], \[20, 4\])

### md:eval(md:native(`sub(2040, 2020)`, \[2040\]), ?N127)

- md:eval(md:native(`sub(2040, 2020)`, \[2040\]), 20)

### md:apply(floor, \[5\], ?O127)

- md:apply(floor, \[5\], 5)

### md:calculate(floor, \[5\], ?P127)

- md:calculate(floor, \[5\], 5)

### md:srl\_unary(floor, 5, ?Q127)

- md:srl\_unary(floor, 5, 5)

### md:srl\_float\_operand(5)

Yes.

### md:apply(add, \[6935, 5\], ?R127)

- md:apply(add, \[6935, 5\], 6940)

### md:calculate(add, \[6935, 5\], ?S127)

- md:calculate(add, \[6935, 5\], 6940)

### md:shortest(6940, 0, ?T127)

- md:shortest(6940, 0, 6940)

### md:apply(add, \[6940, 32\], ?U127)

- md:apply(add, \[6940, 32\], 6972)

### md:calculate(add, \[6940, 32\], ?V127)

- md:calculate(add, \[6940, 32\], 6972)

### md:shortest(6972, 0, ?W127)

- md:shortest(6972, 0, 6972)

### md:apply(sub, \[6972, 1\], ?X127)

- md:apply(sub, \[6972, 1\], 6971)

### md:calculate(sub, \[6972, 1\], ?Y127)

- md:calculate(sub, \[6972, 1\], 6971)

### md:shortest(6971, 0, ?Z127)

- md:shortest(6971, 0, 6971)

### md:apply(mod, \[6971, 7\], ?A128)

- md:apply(mod, \[6971, 7\], 6)

### md:parts(6971, ?B128, ?C128)

- md:parts(6971, 6971, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52), 1), 7)`, ?D128)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52), 1)`, 7\], ?E128)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52), 1)`, 7\], \[7356, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52), 1)`, ?F128)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52), 1)`, 7356)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52)`, 1\], ?G128)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52)`, 1\], \[7357, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52)`, ?H128)

- md:eval(`add(add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))), 52)`, 7357)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4)))`, 52\], ?I128)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4)))`, 52\], \[7305, 52\])

### md:eval(`add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4)))`, ?J128)

- md:eval(`add(struct('md:native', mul(sub(2041, 2021), 365), [2041, 2021]), floor(div(struct('md:native', sub(2041, 2020), [2041]), 4)))`, 7305)

### md:eval\_args(\[md:native(`mul(sub(2041, 2021), 365)`, \[2041, 2021\]), `floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))`\], ?K128)

- md:eval\_args(\[md:native(`mul(sub(2041, 2021), 365)`, \[2041, 2021\]), `floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))`\], \[7300, 5\])

### md:eval(md:native(`mul(sub(2041, 2021), 365)`, \[2041, 2021\]), ?L128)

- md:eval(md:native(`mul(sub(2041, 2021), 365)`, \[2041, 2021\]), 7300)

### md:all\_native(\[2041, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))`, ?M128)

- md:eval(`floor(div(struct('md:native', sub(2041, 2020), [2041]), 4))`, 5)

### md:eval\_args(\[`div(struct('md:native', sub(2041, 2020), [2041]), 4)`\], ?N128)

- md:eval\_args(\[`div(struct('md:native', sub(2041, 2020), [2041]), 4)`\], \[5.25\])

### md:eval(`div(struct('md:native', sub(2041, 2020), [2041]), 4)`, ?O128)

- md:eval(`div(struct('md:native', sub(2041, 2020), [2041]), 4)`, 5.25)

### md:eval\_args(\[md:native(`sub(2041, 2020)`, \[2041\]), 4\], ?P128)

- md:eval\_args(\[md:native(`sub(2041, 2020)`, \[2041\]), 4\], \[21, 4\])

### md:eval(md:native(`sub(2041, 2020)`, \[2041\]), ?Q128)

- md:eval(md:native(`sub(2041, 2020)`, \[2041\]), 21)

### md:apply(add, \[7300, 5\], ?R128)

- md:apply(add, \[7300, 5\], 7305)

### md:calculate(add, \[7300, 5\], ?S128)

- md:calculate(add, \[7300, 5\], 7305)

### md:shortest(7305, 0, ?T128)

- md:shortest(7305, 0, 7305)

### md:apply(add, \[7305, 52\], ?U128)

- md:apply(add, \[7305, 52\], 7357)

### md:calculate(add, \[7305, 52\], ?V128)

- md:calculate(add, \[7305, 52\], 7357)

### md:shortest(7357, 0, ?W128)

- md:shortest(7357, 0, 7357)

### md:apply(sub, \[7357, 1\], ?X128)

- md:apply(sub, \[7357, 1\], 7356)

### md:calculate(sub, \[7357, 1\], ?Y128)

- md:calculate(sub, \[7357, 1\], 7356)

### md:shortest(7356, 0, ?Z128)

- md:shortest(7356, 0, 7356)

### md:apply(mod, \[7356, 7\], ?A129)

- md:apply(mod, \[7356, 7\], 6)

### md:parts(7356, ?B129, ?C129)

- md:parts(7356, 7356, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 6)`, \[4, 6\]))

- md:is(37, md:native(`add(mul(31, sub(4, 3)), 6)`, \[4, 6\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 6)`, \[4, 6\]), ?D129)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 6)`, \[4, 6\]), 37)

### md:all\_native(\[4, 6\])

Yes.

### md:compare(ge, 37, 22)

Yes.

### md:order(37, 22, ?E129)

- md:order(37, 22, "\>")

### md:srl\_compare(37, 22, ?F129)

- md:srl\_compare(37, 22, "\>")

### md:compare(le, 37, 56)

Yes.

### md:order(37, 56, ?G129)

- md:order(37, 56, "\<")

### md:srl\_compare(37, 56, ?H129)

- md:srl\_compare(37, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37), 1), 7)`, ?I129)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37), 1)`, 7\], ?J129)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37), 1)`, 7\], \[7706, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37), 1)`, ?K129)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37), 1)`, 7706)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37)`, 1\], ?L129)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37)`, 1\], \[7707, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37)`, ?M129)

- md:eval(`add(add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))), 37)`, 7707)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4)))`, 37\], ?N129)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4)))`, 37\], \[7670, 37\])

### md:eval(`add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4)))`, ?O129)

- md:eval(`add(struct('md:native', mul(sub(2042, 2021), 365), [2042, 2021]), floor(div(struct('md:native', sub(2042, 2020), [2042]), 4)))`, 7670)

### md:eval\_args(\[md:native(`mul(sub(2042, 2021), 365)`, \[2042, 2021\]), `floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))`\], ?P129)

- md:eval\_args(\[md:native(`mul(sub(2042, 2021), 365)`, \[2042, 2021\]), `floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))`\], \[7665, 5\])

### md:eval(md:native(`mul(sub(2042, 2021), 365)`, \[2042, 2021\]), ?Q129)

- md:eval(md:native(`mul(sub(2042, 2021), 365)`, \[2042, 2021\]), 7665)

### md:all\_native(\[2042, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))`, ?R129)

- md:eval(`floor(div(struct('md:native', sub(2042, 2020), [2042]), 4))`, 5)

### md:eval\_args(\[`div(struct('md:native', sub(2042, 2020), [2042]), 4)`\], ?S129)

- md:eval\_args(\[`div(struct('md:native', sub(2042, 2020), [2042]), 4)`\], \[5.5\])

### md:eval(`div(struct('md:native', sub(2042, 2020), [2042]), 4)`, ?T129)

- md:eval(`div(struct('md:native', sub(2042, 2020), [2042]), 4)`, 5.5)

### md:eval\_args(\[md:native(`sub(2042, 2020)`, \[2042\]), 4\], ?U129)

- md:eval\_args(\[md:native(`sub(2042, 2020)`, \[2042\]), 4\], \[22, 4\])

### md:eval(md:native(`sub(2042, 2020)`, \[2042\]), ?V129)

- md:eval(md:native(`sub(2042, 2020)`, \[2042\]), 22)

### md:apply(add, \[7665, 5\], ?W129)

- md:apply(add, \[7665, 5\], 7670)

### md:calculate(add, \[7665, 5\], ?X129)

- md:calculate(add, \[7665, 5\], 7670)

### md:shortest(7670, 0, ?Y129)

- md:shortest(7670, 0, 7670)

### md:apply(add, \[7670, 37\], ?Z129)

- md:apply(add, \[7670, 37\], 7707)

### md:calculate(add, \[7670, 37\], ?A130)

- md:calculate(add, \[7670, 37\], 7707)

### md:shortest(7707, 0, ?B130)

- md:shortest(7707, 0, 7707)

### md:apply(sub, \[7707, 1\], ?C130)

- md:apply(sub, \[7707, 1\], 7706)

### md:calculate(sub, \[7707, 1\], ?D130)

- md:calculate(sub, \[7707, 1\], 7706)

### md:shortest(7706, 0, ?E130)

- md:shortest(7706, 0, 7706)

### md:apply(mod, \[7706, 7\], ?F130)

- md:apply(mod, \[7706, 7\], 6)

### md:parts(7706, ?G130, ?H130)

- md:parts(7706, 7706, 0)

### md:is(?L96, md:native(`add(mul(31, sub(3, 3)), 29)`, \[3, 29\]))

- md:is(29, md:native(`add(mul(31, sub(3, 3)), 29)`, \[3, 29\]))

### md:eval(md:native(`add(mul(31, sub(3, 3)), 29)`, \[3, 29\]), ?I130)

- md:eval(md:native(`add(mul(31, sub(3, 3)), 29)`, \[3, 29\]), 29)

### md:all\_native(\[3, 29\])

Yes.

### md:compare(ge, 29, 22)

Yes.

### md:order(29, 22, ?J130)

- md:order(29, 22, "\>")

### md:srl\_compare(29, 22, ?K130)

- md:srl\_compare(29, 22, "\>")

### md:compare(le, 29, 56)

Yes.

### md:order(29, 56, ?L130)

- md:order(29, 56, "\<")

### md:srl\_compare(29, 56, ?M130)

- md:srl\_compare(29, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29), 1), 7)`, ?N130)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29), 1)`, 7\], ?O130)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29), 1)`, 7\], \[8063, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29), 1)`, ?P130)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29), 1)`, 8063)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29)`, 1\], ?Q130)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29)`, 1\], \[8064, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29)`, ?R130)

- md:eval(`add(add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))), 29)`, 8064)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4)))`, 29\], ?S130)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4)))`, 29\], \[8035, 29\])

### md:eval(`add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4)))`, ?T130)

- md:eval(`add(struct('md:native', mul(sub(2043, 2021), 365), [2043, 2021]), floor(div(struct('md:native', sub(2043, 2020), [2043]), 4)))`, 8035)

### md:eval\_args(\[md:native(`mul(sub(2043, 2021), 365)`, \[2043, 2021\]), `floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))`\], ?U130)

- md:eval\_args(\[md:native(`mul(sub(2043, 2021), 365)`, \[2043, 2021\]), `floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))`\], \[8030, 5\])

### md:eval(md:native(`mul(sub(2043, 2021), 365)`, \[2043, 2021\]), ?V130)

- md:eval(md:native(`mul(sub(2043, 2021), 365)`, \[2043, 2021\]), 8030)

### md:all\_native(\[2043, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))`, ?W130)

- md:eval(`floor(div(struct('md:native', sub(2043, 2020), [2043]), 4))`, 5)

### md:eval\_args(\[`div(struct('md:native', sub(2043, 2020), [2043]), 4)`\], ?X130)

- md:eval\_args(\[`div(struct('md:native', sub(2043, 2020), [2043]), 4)`\], \[5.75\])

### md:eval(`div(struct('md:native', sub(2043, 2020), [2043]), 4)`, ?Y130)

- md:eval(`div(struct('md:native', sub(2043, 2020), [2043]), 4)`, 5.75)

### md:eval\_args(\[md:native(`sub(2043, 2020)`, \[2043\]), 4\], ?Z130)

- md:eval\_args(\[md:native(`sub(2043, 2020)`, \[2043\]), 4\], \[23, 4\])

### md:eval(md:native(`sub(2043, 2020)`, \[2043\]), ?A131)

- md:eval(md:native(`sub(2043, 2020)`, \[2043\]), 23)

### md:apply(add, \[8030, 5\], ?B131)

- md:apply(add, \[8030, 5\], 8035)

### md:calculate(add, \[8030, 5\], ?C131)

- md:calculate(add, \[8030, 5\], 8035)

### md:shortest(8035, 0, ?D131)

- md:shortest(8035, 0, 8035)

### md:apply(add, \[8035, 29\], ?E131)

- md:apply(add, \[8035, 29\], 8064)

### md:calculate(add, \[8035, 29\], ?F131)

- md:calculate(add, \[8035, 29\], 8064)

### md:shortest(8064, 0, ?G131)

- md:shortest(8064, 0, 8064)

### md:apply(sub, \[8064, 1\], ?H131)

- md:apply(sub, \[8064, 1\], 8063)

### md:calculate(sub, \[8064, 1\], ?I131)

- md:calculate(sub, \[8064, 1\], 8063)

### md:shortest(8063, 0, ?J131)

- md:shortest(8063, 0, 8063)

### md:apply(mod, \[8063, 7\], ?K131)

- md:apply(mod, \[8063, 7\], 6)

### md:parts(8063, ?L131, ?M131)

- md:parts(8063, 8063, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48), 1), 7)`, ?N131)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48), 1)`, 7\], ?O131)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48), 1)`, 7\], \[8448, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48), 1)`, ?P131)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48), 1)`, 8448)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48)`, 1\], ?Q131)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48)`, 1\], \[8449, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48)`, ?R131)

- md:eval(`add(add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))), 48)`, 8449)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4)))`, 48\], ?S131)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4)))`, 48\], \[8401, 48\])

### md:eval(`add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4)))`, ?T131)

- md:eval(`add(struct('md:native', mul(sub(2044, 2021), 365), [2044, 2021]), floor(div(struct('md:native', sub(2044, 2020), [2044]), 4)))`, 8401)

### md:eval\_args(\[md:native(`mul(sub(2044, 2021), 365)`, \[2044, 2021\]), `floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))`\], ?U131)

- md:eval\_args(\[md:native(`mul(sub(2044, 2021), 365)`, \[2044, 2021\]), `floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))`\], \[8395, 6\])

### md:eval(md:native(`mul(sub(2044, 2021), 365)`, \[2044, 2021\]), ?V131)

- md:eval(md:native(`mul(sub(2044, 2021), 365)`, \[2044, 2021\]), 8395)

### md:all\_native(\[2044, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))`, ?W131)

- md:eval(`floor(div(struct('md:native', sub(2044, 2020), [2044]), 4))`, 6)

### md:eval\_args(\[`div(struct('md:native', sub(2044, 2020), [2044]), 4)`\], ?X131)

- md:eval\_args(\[`div(struct('md:native', sub(2044, 2020), [2044]), 4)`\], \[6\])

### md:eval(`div(struct('md:native', sub(2044, 2020), [2044]), 4)`, ?Y131)

- md:eval(`div(struct('md:native', sub(2044, 2020), [2044]), 4)`, 6)

### md:eval\_args(\[md:native(`sub(2044, 2020)`, \[2044\]), 4\], ?Z131)

- md:eval\_args(\[md:native(`sub(2044, 2020)`, \[2044\]), 4\], \[24, 4\])

### md:eval(md:native(`sub(2044, 2020)`, \[2044\]), ?A132)

- md:eval(md:native(`sub(2044, 2020)`, \[2044\]), 24)

### md:apply(add, \[8395, 6\], ?B132)

- md:apply(add, \[8395, 6\], 8401)

### md:calculate(add, \[8395, 6\], ?C132)

- md:calculate(add, \[8395, 6\], 8401)

### md:shortest(8401, 0, ?D132)

- md:shortest(8401, 0, 8401)

### md:apply(add, \[8401, 48\], ?E132)

- md:apply(add, \[8401, 48\], 8449)

### md:calculate(add, \[8401, 48\], ?F132)

- md:calculate(add, \[8401, 48\], 8449)

### md:shortest(8449, 0, ?G132)

- md:shortest(8449, 0, 8449)

### md:apply(sub, \[8449, 1\], ?H132)

- md:apply(sub, \[8449, 1\], 8448)

### md:calculate(sub, \[8449, 1\], ?I132)

- md:calculate(sub, \[8449, 1\], 8448)

### md:shortest(8448, 0, ?J132)

- md:shortest(8448, 0, 8448)

### md:apply(mod, \[8448, 7\], ?K132)

- md:apply(mod, \[8448, 7\], 6)

### md:parts(8448, ?L132, ?M132)

- md:parts(8448, 8448, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40), 1), 7)`, ?N132)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40), 1)`, 7\], ?O132)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40), 1)`, 7\], \[8805, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40), 1)`, ?P132)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40), 1)`, 8805)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40)`, 1\], ?Q132)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40)`, 1\], \[8806, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40)`, ?R132)

- md:eval(`add(add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))), 40)`, 8806)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4)))`, 40\], ?S132)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4)))`, 40\], \[8766, 40\])

### md:eval(`add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4)))`, ?T132)

- md:eval(`add(struct('md:native', mul(sub(2045, 2021), 365), [2045, 2021]), floor(div(struct('md:native', sub(2045, 2020), [2045]), 4)))`, 8766)

### md:eval\_args(\[md:native(`mul(sub(2045, 2021), 365)`, \[2045, 2021\]), `floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))`\], ?U132)

- md:eval\_args(\[md:native(`mul(sub(2045, 2021), 365)`, \[2045, 2021\]), `floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))`\], \[8760, 6\])

### md:eval(md:native(`mul(sub(2045, 2021), 365)`, \[2045, 2021\]), ?V132)

- md:eval(md:native(`mul(sub(2045, 2021), 365)`, \[2045, 2021\]), 8760)

### md:all\_native(\[2045, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))`, ?W132)

- md:eval(`floor(div(struct('md:native', sub(2045, 2020), [2045]), 4))`, 6)

### md:eval\_args(\[`div(struct('md:native', sub(2045, 2020), [2045]), 4)`\], ?X132)

- md:eval\_args(\[`div(struct('md:native', sub(2045, 2020), [2045]), 4)`\], \[6.25\])

### md:eval(`div(struct('md:native', sub(2045, 2020), [2045]), 4)`, ?Y132)

- md:eval(`div(struct('md:native', sub(2045, 2020), [2045]), 4)`, 6.25)

### md:eval\_args(\[md:native(`sub(2045, 2020)`, \[2045\]), 4\], ?Z132)

- md:eval\_args(\[md:native(`sub(2045, 2020)`, \[2045\]), 4\], \[25, 4\])

### md:eval(md:native(`sub(2045, 2020)`, \[2045\]), ?A133)

- md:eval(md:native(`sub(2045, 2020)`, \[2045\]), 25)

### md:apply(add, \[8760, 6\], ?B133)

- md:apply(add, \[8760, 6\], 8766)

### md:calculate(add, \[8760, 6\], ?C133)

- md:calculate(add, \[8760, 6\], 8766)

### md:shortest(8766, 0, ?D133)

- md:shortest(8766, 0, 8766)

### md:apply(add, \[8766, 40\], ?E133)

- md:apply(add, \[8766, 40\], 8806)

### md:calculate(add, \[8766, 40\], ?F133)

- md:calculate(add, \[8766, 40\], 8806)

### md:shortest(8806, 0, ?G133)

- md:shortest(8806, 0, 8806)

### md:apply(sub, \[8806, 1\], ?H133)

- md:apply(sub, \[8806, 1\], 8805)

### md:calculate(sub, \[8806, 1\], ?I133)

- md:calculate(sub, \[8806, 1\], 8805)

### md:shortest(8805, 0, ?J133)

- md:shortest(8805, 0, 8805)

### md:apply(mod, \[8805, 7\], ?K133)

- md:apply(mod, \[8805, 7\], 6)

### md:parts(8805, ?L133, ?M133)

- md:parts(8805, 8805, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25), 1), 7)`, ?N133)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25), 1)`, 7\], ?O133)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25), 1)`, 7\], \[9155, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25), 1)`, ?P133)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25), 1)`, 9155)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25)`, 1\], ?Q133)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25)`, 1\], \[9156, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25)`, ?R133)

- md:eval(`add(add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))), 25)`, 9156)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4)))`, 25\], ?S133)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4)))`, 25\], \[9131, 25\])

### md:eval(`add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4)))`, ?T133)

- md:eval(`add(struct('md:native', mul(sub(2046, 2021), 365), [2046, 2021]), floor(div(struct('md:native', sub(2046, 2020), [2046]), 4)))`, 9131)

### md:eval\_args(\[md:native(`mul(sub(2046, 2021), 365)`, \[2046, 2021\]), `floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))`\], ?U133)

- md:eval\_args(\[md:native(`mul(sub(2046, 2021), 365)`, \[2046, 2021\]), `floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))`\], \[9125, 6\])

### md:eval(md:native(`mul(sub(2046, 2021), 365)`, \[2046, 2021\]), ?V133)

- md:eval(md:native(`mul(sub(2046, 2021), 365)`, \[2046, 2021\]), 9125)

### md:all\_native(\[2046, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))`, ?W133)

- md:eval(`floor(div(struct('md:native', sub(2046, 2020), [2046]), 4))`, 6)

### md:eval\_args(\[`div(struct('md:native', sub(2046, 2020), [2046]), 4)`\], ?X133)

- md:eval\_args(\[`div(struct('md:native', sub(2046, 2020), [2046]), 4)`\], \[6.5\])

### md:eval(`div(struct('md:native', sub(2046, 2020), [2046]), 4)`, ?Y133)

- md:eval(`div(struct('md:native', sub(2046, 2020), [2046]), 4)`, 6.5)

### md:eval\_args(\[md:native(`sub(2046, 2020)`, \[2046\]), 4\], ?Z133)

- md:eval\_args(\[md:native(`sub(2046, 2020)`, \[2046\]), 4\], \[26, 4\])

### md:eval(md:native(`sub(2046, 2020)`, \[2046\]), ?A134)

- md:eval(md:native(`sub(2046, 2020)`, \[2046\]), 26)

### md:apply(add, \[9125, 6\], ?B134)

- md:apply(add, \[9125, 6\], 9131)

### md:calculate(add, \[9125, 6\], ?C134)

- md:calculate(add, \[9125, 6\], 9131)

### md:shortest(9131, 0, ?D134)

- md:shortest(9131, 0, 9131)

### md:apply(add, \[9131, 25\], ?E134)

- md:apply(add, \[9131, 25\], 9156)

### md:calculate(add, \[9131, 25\], ?F134)

- md:calculate(add, \[9131, 25\], 9156)

### md:shortest(9156, 0, ?G134)

- md:shortest(9156, 0, 9156)

### md:apply(sub, \[9156, 1\], ?H134)

- md:apply(sub, \[9156, 1\], 9155)

### md:calculate(sub, \[9156, 1\], ?I134)

- md:calculate(sub, \[9156, 1\], 9155)

### md:shortest(9155, 0, ?J134)

- md:shortest(9155, 0, 9155)

### md:apply(mod, \[9155, 7\], ?K134)

- md:apply(mod, \[9155, 7\], 6)

### md:parts(9155, ?L134, ?M134)

- md:parts(9155, 9155, 0)

### md:number(14)

Yes.

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 14)`, \[4, 14\]))

- md:is(45, md:native(`add(mul(31, sub(4, 3)), 14)`, \[4, 14\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 14)`, \[4, 14\]), ?N134)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 14)`, \[4, 14\]), 45)

### md:all\_native(\[4, 14\])

Yes.

### md:compare(ge, 45, 22)

Yes.

### md:order(45, 22, ?O134)

- md:order(45, 22, "\>")

### md:srl\_compare(45, 22, ?P134)

- md:srl\_compare(45, 22, "\>")

### md:compare(le, 45, 56)

Yes.

### md:order(45, 56, ?Q134)

- md:order(45, 56, "\<")

### md:srl\_compare(45, 56, ?R134)

- md:srl\_compare(45, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45), 1), 7)`, ?S134)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45), 1)`, 7\], ?T134)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45), 1)`, 7\], \[9540, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45), 1)`, ?U134)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45), 1)`, 9540)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45)`, 1\], ?V134)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45)`, 1\], \[9541, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45)`, ?W134)

- md:eval(`add(add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))), 45)`, 9541)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4)))`, 45\], ?X134)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4)))`, 45\], \[9496, 45\])

### md:eval(`add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4)))`, ?Y134)

- md:eval(`add(struct('md:native', mul(sub(2047, 2021), 365), [2047, 2021]), floor(div(struct('md:native', sub(2047, 2020), [2047]), 4)))`, 9496)

### md:eval\_args(\[md:native(`mul(sub(2047, 2021), 365)`, \[2047, 2021\]), `floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))`\], ?Z134)

- md:eval\_args(\[md:native(`mul(sub(2047, 2021), 365)`, \[2047, 2021\]), `floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))`\], \[9490, 6\])

### md:eval(md:native(`mul(sub(2047, 2021), 365)`, \[2047, 2021\]), ?A135)

- md:eval(md:native(`mul(sub(2047, 2021), 365)`, \[2047, 2021\]), 9490)

### md:all\_native(\[2047, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))`, ?B135)

- md:eval(`floor(div(struct('md:native', sub(2047, 2020), [2047]), 4))`, 6)

### md:eval\_args(\[`div(struct('md:native', sub(2047, 2020), [2047]), 4)`\], ?C135)

- md:eval\_args(\[`div(struct('md:native', sub(2047, 2020), [2047]), 4)`\], \[6.75\])

### md:eval(`div(struct('md:native', sub(2047, 2020), [2047]), 4)`, ?D135)

- md:eval(`div(struct('md:native', sub(2047, 2020), [2047]), 4)`, 6.75)

### md:eval\_args(\[md:native(`sub(2047, 2020)`, \[2047\]), 4\], ?E135)

- md:eval\_args(\[md:native(`sub(2047, 2020)`, \[2047\]), 4\], \[27, 4\])

### md:eval(md:native(`sub(2047, 2020)`, \[2047\]), ?F135)

- md:eval(md:native(`sub(2047, 2020)`, \[2047\]), 27)

### md:apply(add, \[9490, 6\], ?G135)

- md:apply(add, \[9490, 6\], 9496)

### md:calculate(add, \[9490, 6\], ?H135)

- md:calculate(add, \[9490, 6\], 9496)

### md:shortest(9496, 0, ?I135)

- md:shortest(9496, 0, 9496)

### md:apply(add, \[9496, 45\], ?J135)

- md:apply(add, \[9496, 45\], 9541)

### md:calculate(add, \[9496, 45\], ?K135)

- md:calculate(add, \[9496, 45\], 9541)

### md:shortest(9541, 0, ?L135)

- md:shortest(9541, 0, 9541)

### md:apply(sub, \[9541, 1\], ?M135)

- md:apply(sub, \[9541, 1\], 9540)

### md:calculate(sub, \[9541, 1\], ?N135)

- md:calculate(sub, \[9541, 1\], 9540)

### md:shortest(9540, 0, ?O135)

- md:shortest(9540, 0, 9540)

### md:apply(mod, \[9540, 7\], ?P135)

- md:apply(mod, \[9540, 7\], 6)

### md:parts(9540, ?Q135, ?R135)

- md:parts(9540, 9540, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36), 1), 7)`, ?S135)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36), 1)`, 7\], ?T135)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36), 1)`, 7\], \[9897, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36), 1)`, ?U135)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36), 1)`, 9897)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36)`, 1\], ?V135)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36)`, 1\], \[9898, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36)`, ?W135)

- md:eval(`add(add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))), 36)`, 9898)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4)))`, 36\], ?X135)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4)))`, 36\], \[9862, 36\])

### md:eval(`add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4)))`, ?Y135)

- md:eval(`add(struct('md:native', mul(sub(2048, 2021), 365), [2048, 2021]), floor(div(struct('md:native', sub(2048, 2020), [2048]), 4)))`, 9862)

### md:eval\_args(\[md:native(`mul(sub(2048, 2021), 365)`, \[2048, 2021\]), `floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))`\], ?Z135)

- md:eval\_args(\[md:native(`mul(sub(2048, 2021), 365)`, \[2048, 2021\]), `floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))`\], \[9855, 7\])

### md:eval(md:native(`mul(sub(2048, 2021), 365)`, \[2048, 2021\]), ?A136)

- md:eval(md:native(`mul(sub(2048, 2021), 365)`, \[2048, 2021\]), 9855)

### md:all\_native(\[2048, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))`, ?B136)

- md:eval(`floor(div(struct('md:native', sub(2048, 2020), [2048]), 4))`, 7)

### md:eval\_args(\[`div(struct('md:native', sub(2048, 2020), [2048]), 4)`\], ?C136)

- md:eval\_args(\[`div(struct('md:native', sub(2048, 2020), [2048]), 4)`\], \[7\])

### md:eval(`div(struct('md:native', sub(2048, 2020), [2048]), 4)`, ?D136)

- md:eval(`div(struct('md:native', sub(2048, 2020), [2048]), 4)`, 7)

### md:eval\_args(\[md:native(`sub(2048, 2020)`, \[2048\]), 4\], ?E136)

- md:eval\_args(\[md:native(`sub(2048, 2020)`, \[2048\]), 4\], \[28, 4\])

### md:eval(md:native(`sub(2048, 2020)`, \[2048\]), ?F136)

- md:eval(md:native(`sub(2048, 2020)`, \[2048\]), 28)

### md:apply(add, \[9855, 7\], ?G136)

- md:apply(add, \[9855, 7\], 9862)

### md:calculate(add, \[9855, 7\], ?H136)

- md:calculate(add, \[9855, 7\], 9862)

### md:shortest(9862, 0, ?I136)

- md:shortest(9862, 0, 9862)

### md:apply(add, \[9862, 36\], ?J136)

- md:apply(add, \[9862, 36\], 9898)

### md:calculate(add, \[9862, 36\], ?K136)

- md:calculate(add, \[9862, 36\], 9898)

### md:shortest(9898, 0, ?L136)

- md:shortest(9898, 0, 9898)

### md:apply(sub, \[9898, 1\], ?M136)

- md:apply(sub, \[9898, 1\], 9897)

### md:calculate(sub, \[9898, 1\], ?N136)

- md:calculate(sub, \[9898, 1\], 9897)

### md:shortest(9897, 0, ?O136)

- md:shortest(9897, 0, 9897)

### md:apply(mod, \[9897, 7\], ?P136)

- md:apply(mod, \[9897, 7\], 6)

### md:parts(9897, ?Q136, ?R136)

- md:parts(9897, 9897, 0)

### md:is(?L96, md:native(`add(mul(31, sub(4, 3)), 18)`, \[4, 18\]))

- md:is(49, md:native(`add(mul(31, sub(4, 3)), 18)`, \[4, 18\]))

### md:eval(md:native(`add(mul(31, sub(4, 3)), 18)`, \[4, 18\]), ?S136)

- md:eval(md:native(`add(mul(31, sub(4, 3)), 18)`, \[4, 18\]), 49)

### md:all\_native(\[4, 18\])

Yes.

### md:compare(ge, 49, 22)

Yes.

### md:order(49, 22, ?T136)

- md:order(49, 22, "\>")

### md:srl\_compare(49, 22, ?U136)

- md:srl\_compare(49, 22, "\>")

### md:compare(le, 49, 56)

Yes.

### md:order(49, 56, ?V136)

- md:order(49, 56, "\<")

### md:srl\_compare(49, 56, ?W136)

- md:srl\_compare(49, 56, "\<")

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49), 1), 7)`, ?X136)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49), 1)`, 7\], ?Y136)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49), 1)`, 7\], \[10275, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49), 1)`, ?Z136)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49), 1)`, 10275)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49)`, 1\], ?A137)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49)`, 1\], \[10276, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49)`, ?B137)

- md:eval(`add(add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))), 49)`, 10276)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4)))`, 49\], ?C137)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4)))`, 49\], \[10227, 49\])

### md:eval(`add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4)))`, ?D137)

- md:eval(`add(struct('md:native', mul(sub(2049, 2021), 365), [2049, 2021]), floor(div(struct('md:native', sub(2049, 2020), [2049]), 4)))`, 10227)

### md:eval\_args(\[md:native(`mul(sub(2049, 2021), 365)`, \[2049, 2021\]), `floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))`\], ?E137)

- md:eval\_args(\[md:native(`mul(sub(2049, 2021), 365)`, \[2049, 2021\]), `floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))`\], \[10220, 7\])

### md:eval(md:native(`mul(sub(2049, 2021), 365)`, \[2049, 2021\]), ?F137)

- md:eval(md:native(`mul(sub(2049, 2021), 365)`, \[2049, 2021\]), 10220)

### md:all\_native(\[2049, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))`, ?G137)

- md:eval(`floor(div(struct('md:native', sub(2049, 2020), [2049]), 4))`, 7)

### md:eval\_args(\[`div(struct('md:native', sub(2049, 2020), [2049]), 4)`\], ?H137)

- md:eval\_args(\[`div(struct('md:native', sub(2049, 2020), [2049]), 4)`\], \[7.25\])

### md:eval(`div(struct('md:native', sub(2049, 2020), [2049]), 4)`, ?I137)

- md:eval(`div(struct('md:native', sub(2049, 2020), [2049]), 4)`, 7.25)

### md:eval\_args(\[md:native(`sub(2049, 2020)`, \[2049\]), 4\], ?J137)

- md:eval\_args(\[md:native(`sub(2049, 2020)`, \[2049\]), 4\], \[29, 4\])

### md:eval(md:native(`sub(2049, 2020)`, \[2049\]), ?K137)

- md:eval(md:native(`sub(2049, 2020)`, \[2049\]), 29)

### md:apply(add, \[10220, 7\], ?L137)

- md:apply(add, \[10220, 7\], 10227)

### md:calculate(add, \[10220, 7\], ?M137)

- md:calculate(add, \[10220, 7\], 10227)

### md:shortest(10227, 0, ?N137)

- md:shortest(10227, 0, 10227)

### md:apply(add, \[10227, 49\], ?O137)

- md:apply(add, \[10227, 49\], 10276)

### md:calculate(add, \[10227, 49\], ?P137)

- md:calculate(add, \[10227, 49\], 10276)

### md:shortest(10276, 0, ?Q137)

- md:shortest(10276, 0, 10276)

### md:apply(sub, \[10276, 1\], ?R137)

- md:apply(sub, \[10276, 1\], 10275)

### md:calculate(sub, \[10276, 1\], ?S137)

- md:calculate(sub, \[10276, 1\], 10275)

### md:shortest(10275, 0, ?T137)

- md:shortest(10275, 0, 10275)

### md:apply(mod, \[10275, 7\], ?U137)

- md:apply(mod, \[10275, 7\], 6)

### md:parts(10275, ?V137, ?W137)

- md:parts(10275, 10275, 0)

### md:compare(eq, `mod(sub(add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41), 1), 7)`, 6)

Yes.

### md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41), 1), 7)`, ?X137)

- md:eval(`mod(sub(add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41), 1), 7)`, 6)

### md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41), 1)`, 7\], ?Y137)

- md:eval\_args(\[`sub(add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41), 1)`, 7\], \[10632, 7\])

### md:eval(`sub(add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41), 1)`, ?Z137)

- md:eval(`sub(add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41), 1)`, 10632)

### md:eval\_args(\[`add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41)`, 1\], ?A138)

- md:eval\_args(\[`add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41)`, 1\], \[10633, 1\])

### md:eval(`add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41)`, ?B138)

- md:eval(`add(add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))), 41)`, 10633)

### md:eval\_args(\[`add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4)))`, 41\], ?C138)

- md:eval\_args(\[`add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4)))`, 41\], \[10592, 41\])

### md:eval(`add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4)))`, ?D138)

- md:eval(`add(struct('md:native', mul(sub(2050, 2021), 365), [2050, 2021]), floor(div(struct('md:native', sub(2050, 2020), [2050]), 4)))`, 10592)

### md:eval\_args(\[md:native(`mul(sub(2050, 2021), 365)`, \[2050, 2021\]), `floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))`\], ?E138)

- md:eval\_args(\[md:native(`mul(sub(2050, 2021), 365)`, \[2050, 2021\]), `floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))`\], \[10585, 7\])

### md:eval(md:native(`mul(sub(2050, 2021), 365)`, \[2050, 2021\]), ?F138)

- md:eval(md:native(`mul(sub(2050, 2021), 365)`, \[2050, 2021\]), 10585)

### md:all\_native(\[2050, 2021\])

Yes.

### md:eval(`floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))`, ?G138)

- md:eval(`floor(div(struct('md:native', sub(2050, 2020), [2050]), 4))`, 7)

### md:eval\_args(\[`div(struct('md:native', sub(2050, 2020), [2050]), 4)`\], ?H138)

- md:eval\_args(\[`div(struct('md:native', sub(2050, 2020), [2050]), 4)`\], \[7.5\])

### md:eval(`div(struct('md:native', sub(2050, 2020), [2050]), 4)`, ?I138)

- md:eval(`div(struct('md:native', sub(2050, 2020), [2050]), 4)`, 7.5)

### md:eval\_args(\[md:native(`sub(2050, 2020)`, \[2050\]), 4\], ?J138)

- md:eval\_args(\[md:native(`sub(2050, 2020)`, \[2050\]), 4\], \[30, 4\])

### md:eval(md:native(`sub(2050, 2020)`, \[2050\]), ?K138)

- md:eval(md:native(`sub(2050, 2020)`, \[2050\]), 30)

### md:apply(add, \[10585, 7\], ?L138)

- md:apply(add, \[10585, 7\], 10592)

### md:calculate(add, \[10585, 7\], ?M138)

- md:calculate(add, \[10585, 7\], 10592)

### md:shortest(10592, 0, ?N138)

- md:shortest(10592, 0, 10592)

### md:apply(add, \[10592, 41\], ?O138)

- md:apply(add, \[10592, 41\], 10633)

### md:calculate(add, \[10592, 41\], ?P138)

- md:calculate(add, \[10592, 41\], 10633)

### md:shortest(10633, 0, ?Q138)

- md:shortest(10633, 0, 10633)

### md:apply(sub, \[10633, 1\], ?R138)

- md:apply(sub, \[10633, 1\], 10632)

### md:calculate(sub, \[10633, 1\], ?S138)

- md:calculate(sub, \[10633, 1\], 10632)

### md:shortest(10632, 0, ?T138)

- md:shortest(10632, 0, 10632)

### md:apply(mod, \[10632, 7\], ?U138)

- md:apply(mod, \[10632, 7\], 6)

### md:parts(10632, ?V138, ?W138)

- md:parts(10632, 10632, 0)

### check 1 fails(?X138, ?Y138, ?Z138)

No answers.

### check 1 holds(2021, 4, 4)

Yes.

### check 1 holds(2022, 4, 17)

Yes.

### check 1 holds(2023, 4, 9)

Yes.

### check 1 holds(2024, 3, 31)

Yes.

### check 1 holds(2025, 4, 20)

Yes.

### check 1 holds(2026, 4, 5)

Yes.

### check 1 holds(2027, 3, 28)

Yes.

### check 1 holds(2028, 4, 16)

Yes.

### check 1 holds(2029, 4, 1)

Yes.

### check 1 holds(2030, 4, 21)

Yes.

### check 1 holds(2031, 4, 13)

Yes.

### check 1 holds(2032, 3, 28)

Yes.

### check 1 holds(2033, 4, 17)

Yes.

### check 1 holds(2034, 4, 9)

Yes.

### check 1 holds(2035, 3, 25)

Yes.

### check 1 holds(2036, 4, 13)

Yes.

### check 1 holds(2037, 4, 5)

Yes.

### check 1 holds(2038, 4, 25)

Yes.

### check 1 holds(2039, 4, 10)

Yes.

### check 1 holds(2040, 4, 1)

Yes.

### check 1 holds(2041, 4, 21)

Yes.

### check 1 holds(2042, 4, 6)

Yes.

### check 1 holds(2043, 3, 29)

Yes.

### check 1 holds(2044, 4, 17)

Yes.

### check 1 holds(2045, 4, 9)

Yes.

### check 1 holds(2046, 3, 25)

Yes.

### check 1 holds(2047, 4, 14)

Yes.

### check 1 holds(2048, 4, 5)

Yes.

### check 1 holds(2049, 4, 18)

Yes.

### check 1 holds(2050, 4, 10)

Yes.

### check 2 holds(?A139, ?B139, ?C139)

- check 2 holds(2021, 4, 4)
- check 2 holds(2022, 4, 17)
- check 2 holds(2023, 4, 9)
- check 2 holds(2024, 3, 31)
- check 2 holds(2025, 4, 20)
- check 2 holds(2026, 4, 5)
- check 2 holds(2027, 3, 28)
- check 2 holds(2028, 4, 16)
- check 2 holds(2029, 4, 1)
- check 2 holds(2030, 4, 21)
- check 2 holds(2031, 4, 13)
- check 2 holds(2032, 3, 28)
- check 2 holds(2033, 4, 17)
- check 2 holds(2034, 4, 9)
- check 2 holds(2035, 3, 25)
- check 2 holds(2036, 4, 13)
- check 2 holds(2037, 4, 5)
- check 2 holds(2038, 4, 25)
- check 2 holds(2039, 4, 10)
- check 2 holds(2040, 4, 1)
- check 2 holds(2041, 4, 21)
- check 2 holds(2042, 4, 6)
- check 2 holds(2043, 3, 29)
- check 2 holds(2044, 4, 17)
- check 2 holds(2045, 4, 9)
- check 2 holds(2046, 3, 25)
- check 2 holds(2047, 4, 14)
- check 2 holds(2048, 4, 5)
- check 2 holds(2049, 4, 18)
- check 2 holds(2050, 4, 10)

### md:ordered(2021)

Yes.

### md:compare(ge, 2021, 2021)

Yes.

### md:order(2021, 2021, ?D139)

- md:order(2021, 2021, "=")

### md:srl\_compare(2021, 2021, ?E139)

- md:srl\_compare(2021, 2021, "=")

### md:compare(lt, 2021, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:eval(md:native(`add(2021, 30)`, \[2021\]), ?F139)

- md:eval(md:native(`add(2021, 30)`, \[2021\]), 2051)

### md:order(2021, 2051, ?G139)

- md:order(2021, 2051, "\<")

### md:srl\_compare(2021, 2051, ?H139)

- md:srl\_compare(2021, 2051, "\<")

### md:ordered(2022)

Yes.

### md:compare(ge, 2022, 2021)

Yes.

### md:order(2022, 2021, ?I139)

- md:order(2022, 2021, "\>")

### md:srl\_compare(2022, 2021, ?J139)

- md:srl\_compare(2022, 2021, "\>")

### md:compare(lt, 2022, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2022, 2051, ?K139)

- md:order(2022, 2051, "\<")

### md:srl\_compare(2022, 2051, ?L139)

- md:srl\_compare(2022, 2051, "\<")

### md:ordered(2023)

Yes.

### md:compare(ge, 2023, 2021)

Yes.

### md:order(2023, 2021, ?M139)

- md:order(2023, 2021, "\>")

### md:srl\_compare(2023, 2021, ?N139)

- md:srl\_compare(2023, 2021, "\>")

### md:compare(lt, 2023, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2023, 2051, ?O139)

- md:order(2023, 2051, "\<")

### md:srl\_compare(2023, 2051, ?P139)

- md:srl\_compare(2023, 2051, "\<")

### md:ordered(2024)

Yes.

### md:compare(ge, 2024, 2021)

Yes.

### md:order(2024, 2021, ?Q139)

- md:order(2024, 2021, "\>")

### md:srl\_compare(2024, 2021, ?R139)

- md:srl\_compare(2024, 2021, "\>")

### md:compare(lt, 2024, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2024, 2051, ?S139)

- md:order(2024, 2051, "\<")

### md:srl\_compare(2024, 2051, ?T139)

- md:srl\_compare(2024, 2051, "\<")

### md:ordered(2025)

Yes.

### md:compare(ge, 2025, 2021)

Yes.

### md:order(2025, 2021, ?U139)

- md:order(2025, 2021, "\>")

### md:srl\_compare(2025, 2021, ?V139)

- md:srl\_compare(2025, 2021, "\>")

### md:compare(lt, 2025, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2025, 2051, ?W139)

- md:order(2025, 2051, "\<")

### md:srl\_compare(2025, 2051, ?X139)

- md:srl\_compare(2025, 2051, "\<")

### md:ordered(2026)

Yes.

### md:compare(ge, 2026, 2021)

Yes.

### md:order(2026, 2021, ?Y139)

- md:order(2026, 2021, "\>")

### md:srl\_compare(2026, 2021, ?Z139)

- md:srl\_compare(2026, 2021, "\>")

### md:compare(lt, 2026, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2026, 2051, ?A140)

- md:order(2026, 2051, "\<")

### md:srl\_compare(2026, 2051, ?B140)

- md:srl\_compare(2026, 2051, "\<")

### md:ordered(2027)

Yes.

### md:compare(ge, 2027, 2021)

Yes.

### md:order(2027, 2021, ?C140)

- md:order(2027, 2021, "\>")

### md:srl\_compare(2027, 2021, ?D140)

- md:srl\_compare(2027, 2021, "\>")

### md:compare(lt, 2027, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2027, 2051, ?E140)

- md:order(2027, 2051, "\<")

### md:srl\_compare(2027, 2051, ?F140)

- md:srl\_compare(2027, 2051, "\<")

### md:ordered(2028)

Yes.

### md:compare(ge, 2028, 2021)

Yes.

### md:order(2028, 2021, ?G140)

- md:order(2028, 2021, "\>")

### md:srl\_compare(2028, 2021, ?H140)

- md:srl\_compare(2028, 2021, "\>")

### md:compare(lt, 2028, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2028, 2051, ?I140)

- md:order(2028, 2051, "\<")

### md:srl\_compare(2028, 2051, ?J140)

- md:srl\_compare(2028, 2051, "\<")

### md:ordered(2029)

Yes.

### md:compare(ge, 2029, 2021)

Yes.

### md:order(2029, 2021, ?K140)

- md:order(2029, 2021, "\>")

### md:srl\_compare(2029, 2021, ?L140)

- md:srl\_compare(2029, 2021, "\>")

### md:compare(lt, 2029, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2029, 2051, ?M140)

- md:order(2029, 2051, "\<")

### md:srl\_compare(2029, 2051, ?N140)

- md:srl\_compare(2029, 2051, "\<")

### md:ordered(2030)

Yes.

### md:compare(ge, 2030, 2021)

Yes.

### md:order(2030, 2021, ?O140)

- md:order(2030, 2021, "\>")

### md:srl\_compare(2030, 2021, ?P140)

- md:srl\_compare(2030, 2021, "\>")

### md:compare(lt, 2030, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2030, 2051, ?Q140)

- md:order(2030, 2051, "\<")

### md:srl\_compare(2030, 2051, ?R140)

- md:srl\_compare(2030, 2051, "\<")

### md:ordered(2031)

Yes.

### md:compare(ge, 2031, 2021)

Yes.

### md:order(2031, 2021, ?S140)

- md:order(2031, 2021, "\>")

### md:srl\_compare(2031, 2021, ?T140)

- md:srl\_compare(2031, 2021, "\>")

### md:compare(lt, 2031, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2031, 2051, ?U140)

- md:order(2031, 2051, "\<")

### md:srl\_compare(2031, 2051, ?V140)

- md:srl\_compare(2031, 2051, "\<")

### md:ordered(2032)

Yes.

### md:compare(ge, 2032, 2021)

Yes.

### md:order(2032, 2021, ?W140)

- md:order(2032, 2021, "\>")

### md:srl\_compare(2032, 2021, ?X140)

- md:srl\_compare(2032, 2021, "\>")

### md:compare(lt, 2032, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2032, 2051, ?Y140)

- md:order(2032, 2051, "\<")

### md:srl\_compare(2032, 2051, ?Z140)

- md:srl\_compare(2032, 2051, "\<")

### md:ordered(2033)

Yes.

### md:compare(ge, 2033, 2021)

Yes.

### md:order(2033, 2021, ?A141)

- md:order(2033, 2021, "\>")

### md:srl\_compare(2033, 2021, ?B141)

- md:srl\_compare(2033, 2021, "\>")

### md:compare(lt, 2033, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2033, 2051, ?C141)

- md:order(2033, 2051, "\<")

### md:srl\_compare(2033, 2051, ?D141)

- md:srl\_compare(2033, 2051, "\<")

### md:ordered(2034)

Yes.

### md:compare(ge, 2034, 2021)

Yes.

### md:order(2034, 2021, ?E141)

- md:order(2034, 2021, "\>")

### md:srl\_compare(2034, 2021, ?F141)

- md:srl\_compare(2034, 2021, "\>")

### md:compare(lt, 2034, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2034, 2051, ?G141)

- md:order(2034, 2051, "\<")

### md:srl\_compare(2034, 2051, ?H141)

- md:srl\_compare(2034, 2051, "\<")

### md:ordered(2035)

Yes.

### md:compare(ge, 2035, 2021)

Yes.

### md:order(2035, 2021, ?I141)

- md:order(2035, 2021, "\>")

### md:srl\_compare(2035, 2021, ?J141)

- md:srl\_compare(2035, 2021, "\>")

### md:compare(lt, 2035, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2035, 2051, ?K141)

- md:order(2035, 2051, "\<")

### md:srl\_compare(2035, 2051, ?L141)

- md:srl\_compare(2035, 2051, "\<")

### md:ordered(2036)

Yes.

### md:compare(ge, 2036, 2021)

Yes.

### md:order(2036, 2021, ?M141)

- md:order(2036, 2021, "\>")

### md:srl\_compare(2036, 2021, ?N141)

- md:srl\_compare(2036, 2021, "\>")

### md:compare(lt, 2036, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2036, 2051, ?O141)

- md:order(2036, 2051, "\<")

### md:srl\_compare(2036, 2051, ?P141)

- md:srl\_compare(2036, 2051, "\<")

### md:ordered(2037)

Yes.

### md:compare(ge, 2037, 2021)

Yes.

### md:order(2037, 2021, ?Q141)

- md:order(2037, 2021, "\>")

### md:srl\_compare(2037, 2021, ?R141)

- md:srl\_compare(2037, 2021, "\>")

### md:compare(lt, 2037, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2037, 2051, ?S141)

- md:order(2037, 2051, "\<")

### md:srl\_compare(2037, 2051, ?T141)

- md:srl\_compare(2037, 2051, "\<")

### md:ordered(2038)

Yes.

### md:compare(ge, 2038, 2021)

Yes.

### md:order(2038, 2021, ?U141)

- md:order(2038, 2021, "\>")

### md:srl\_compare(2038, 2021, ?V141)

- md:srl\_compare(2038, 2021, "\>")

### md:compare(lt, 2038, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2038, 2051, ?W141)

- md:order(2038, 2051, "\<")

### md:srl\_compare(2038, 2051, ?X141)

- md:srl\_compare(2038, 2051, "\<")

### md:ordered(2039)

Yes.

### md:compare(ge, 2039, 2021)

Yes.

### md:order(2039, 2021, ?Y141)

- md:order(2039, 2021, "\>")

### md:srl\_compare(2039, 2021, ?Z141)

- md:srl\_compare(2039, 2021, "\>")

### md:compare(lt, 2039, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2039, 2051, ?A142)

- md:order(2039, 2051, "\<")

### md:srl\_compare(2039, 2051, ?B142)

- md:srl\_compare(2039, 2051, "\<")

### md:ordered(2040)

Yes.

### md:compare(ge, 2040, 2021)

Yes.

### md:order(2040, 2021, ?C142)

- md:order(2040, 2021, "\>")

### md:srl\_compare(2040, 2021, ?D142)

- md:srl\_compare(2040, 2021, "\>")

### md:compare(lt, 2040, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2040, 2051, ?E142)

- md:order(2040, 2051, "\<")

### md:srl\_compare(2040, 2051, ?F142)

- md:srl\_compare(2040, 2051, "\<")

### md:ordered(2041)

Yes.

### md:compare(ge, 2041, 2021)

Yes.

### md:order(2041, 2021, ?G142)

- md:order(2041, 2021, "\>")

### md:srl\_compare(2041, 2021, ?H142)

- md:srl\_compare(2041, 2021, "\>")

### md:compare(lt, 2041, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2041, 2051, ?I142)

- md:order(2041, 2051, "\<")

### md:srl\_compare(2041, 2051, ?J142)

- md:srl\_compare(2041, 2051, "\<")

### md:ordered(2042)

Yes.

### md:compare(ge, 2042, 2021)

Yes.

### md:order(2042, 2021, ?K142)

- md:order(2042, 2021, "\>")

### md:srl\_compare(2042, 2021, ?L142)

- md:srl\_compare(2042, 2021, "\>")

### md:compare(lt, 2042, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2042, 2051, ?M142)

- md:order(2042, 2051, "\<")

### md:srl\_compare(2042, 2051, ?N142)

- md:srl\_compare(2042, 2051, "\<")

### md:ordered(2043)

Yes.

### md:compare(ge, 2043, 2021)

Yes.

### md:order(2043, 2021, ?O142)

- md:order(2043, 2021, "\>")

### md:srl\_compare(2043, 2021, ?P142)

- md:srl\_compare(2043, 2021, "\>")

### md:compare(lt, 2043, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2043, 2051, ?Q142)

- md:order(2043, 2051, "\<")

### md:srl\_compare(2043, 2051, ?R142)

- md:srl\_compare(2043, 2051, "\<")

### md:ordered(2044)

Yes.

### md:compare(ge, 2044, 2021)

Yes.

### md:order(2044, 2021, ?S142)

- md:order(2044, 2021, "\>")

### md:srl\_compare(2044, 2021, ?T142)

- md:srl\_compare(2044, 2021, "\>")

### md:compare(lt, 2044, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2044, 2051, ?U142)

- md:order(2044, 2051, "\<")

### md:srl\_compare(2044, 2051, ?V142)

- md:srl\_compare(2044, 2051, "\<")

### md:ordered(2045)

Yes.

### md:compare(ge, 2045, 2021)

Yes.

### md:order(2045, 2021, ?W142)

- md:order(2045, 2021, "\>")

### md:srl\_compare(2045, 2021, ?X142)

- md:srl\_compare(2045, 2021, "\>")

### md:compare(lt, 2045, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2045, 2051, ?Y142)

- md:order(2045, 2051, "\<")

### md:srl\_compare(2045, 2051, ?Z142)

- md:srl\_compare(2045, 2051, "\<")

### md:ordered(2046)

Yes.

### md:compare(ge, 2046, 2021)

Yes.

### md:order(2046, 2021, ?A143)

- md:order(2046, 2021, "\>")

### md:srl\_compare(2046, 2021, ?B143)

- md:srl\_compare(2046, 2021, "\>")

### md:compare(lt, 2046, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2046, 2051, ?C143)

- md:order(2046, 2051, "\<")

### md:srl\_compare(2046, 2051, ?D143)

- md:srl\_compare(2046, 2051, "\<")

### md:ordered(2047)

Yes.

### md:compare(ge, 2047, 2021)

Yes.

### md:order(2047, 2021, ?E143)

- md:order(2047, 2021, "\>")

### md:srl\_compare(2047, 2021, ?F143)

- md:srl\_compare(2047, 2021, "\>")

### md:compare(lt, 2047, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2047, 2051, ?G143)

- md:order(2047, 2051, "\<")

### md:srl\_compare(2047, 2051, ?H143)

- md:srl\_compare(2047, 2051, "\<")

### md:ordered(2048)

Yes.

### md:compare(ge, 2048, 2021)

Yes.

### md:order(2048, 2021, ?I143)

- md:order(2048, 2021, "\>")

### md:srl\_compare(2048, 2021, ?J143)

- md:srl\_compare(2048, 2021, "\>")

### md:compare(lt, 2048, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2048, 2051, ?K143)

- md:order(2048, 2051, "\<")

### md:srl\_compare(2048, 2051, ?L143)

- md:srl\_compare(2048, 2051, "\<")

### md:ordered(2049)

Yes.

### md:compare(ge, 2049, 2021)

Yes.

### md:order(2049, 2021, ?M143)

- md:order(2049, 2021, "\>")

### md:srl\_compare(2049, 2021, ?N143)

- md:srl\_compare(2049, 2021, "\>")

### md:compare(lt, 2049, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2049, 2051, ?O143)

- md:order(2049, 2051, "\<")

### md:srl\_compare(2049, 2051, ?P143)

- md:srl\_compare(2049, 2051, "\<")

### md:ordered(2050)

Yes.

### md:compare(ge, 2050, 2021)

Yes.

### md:order(2050, 2021, ?Q143)

- md:order(2050, 2021, "\>")

### md:srl\_compare(2050, 2021, ?R143)

- md:srl\_compare(2050, 2021, "\>")

### md:compare(lt, 2050, md:native(`add(2021, 30)`, \[2021\]))

Yes.

### md:order(2050, 2051, ?S143)

- md:order(2050, 2051, "\<")

### md:srl\_compare(2050, 2051, ?T143)

- md:srl\_compare(2050, 2051, "\<")

### check 2 fails(?U143, ?V143, ?W143)

No answers.

### check 2 holds(2021, 4, 4)

Yes.

### check 2 holds(2022, 4, 17)

Yes.

### check 2 holds(2023, 4, 9)

Yes.

### check 2 holds(2024, 3, 31)

Yes.

### check 2 holds(2025, 4, 20)

Yes.

### check 2 holds(2026, 4, 5)

Yes.

### check 2 holds(2027, 3, 28)

Yes.

### check 2 holds(2028, 4, 16)

Yes.

### check 2 holds(2029, 4, 1)

Yes.

### check 2 holds(2030, 4, 21)

Yes.

### check 2 holds(2031, 4, 13)

Yes.

### check 2 holds(2032, 3, 28)

Yes.

### check 2 holds(2033, 4, 17)

Yes.

### check 2 holds(2034, 4, 9)

Yes.

### check 2 holds(2035, 3, 25)

Yes.

### check 2 holds(2036, 4, 13)

Yes.

### check 2 holds(2037, 4, 5)

Yes.

### check 2 holds(2038, 4, 25)

Yes.

### check 2 holds(2039, 4, 10)

Yes.

### check 2 holds(2040, 4, 1)

Yes.

### check 2 holds(2041, 4, 21)

Yes.

### check 2 holds(2042, 4, 6)

Yes.

### check 2 holds(2043, 3, 29)

Yes.

### check 2 holds(2044, 4, 17)

Yes.

### check 2 holds(2045, 4, 9)

Yes.

### check 2 holds(2046, 3, 25)

Yes.

### check 2 holds(2047, 4, 14)

Yes.

### check 2 holds(2048, 4, 5)

Yes.

### check 2 holds(2049, 4, 18)

Yes.

### check 2 holds(2050, 4, 10)

Yes.

### easter(2024, 3, 31)

Yes.

### easter(2025, 4, 20)

Yes.

### easter(2049, 4, 18)

Yes.

### easter(2050, 4, 10)

Yes.
