# Proof in Logic Markdown

## Answers

### message(shop, ?need)

- message(shop, low sugar)

## Check results

### message(?to, ?need)

- [x] message(shop, low sugar)

## Steps

### question 1(low sugar)

Clause 8, line 39:

?need = low sugar

- message(shop, low sugar)

### message(shop, low sugar)

Clause 7, line 32:

?household = Delfour, ?need = low sugar

- need(Delfour, low sugar)
- shares(Delfour, low sugar)

### need(Delfour, low sugar)

Clause 6, line 24:

?household = Delfour, ?condition = diabetes, ?need = low sugar

- household(Delfour)
- condition(Delfour, diabetes)
- asks(diabetes, low sugar)

### check 1 holds(shop, low sugar)

Clause 10, line 45:

?to = shop, ?need = low sugar, ?household = Delfour, `List0` = "\[\]", `Total0` = 0

- message(shop, low sugar)
- shares(Delfour, low sugar)
- every "\[\]" for condition(Delfour, low sugar): \[\]
- 0 = count(\[\])
- 0 = 0

## Derived facts

### question 1(?A)

- question 1(low sugar)

### message(?A, ?B)

- message(shop, low sugar)

### need(?A, ?B)

- need(Delfour, low sugar)

### check 1 holds(?A, ?B)

- check 1 holds(shop, low sugar)

### check 1 fails(?A, ?B)

No answers.

## Calls

### question 1(?A)

- question 1(low sugar)

### message(shop, ?B)

- message(shop, low sugar)

### need(?C, ?D)

- need(Delfour, low sugar)

### check 1 holds(?E, ?F)

- check 1 holds(shop, low sugar)

### message(?G, ?H)

- message(shop, low sugar)

### md:count("\[\]", ?I)

- md:count("\[\]", 0)

### check 1 fails(?J, ?K)

No answers.

### check 1 holds(shop, low sugar)

Yes.

### message(shop, low sugar)

Yes.

### message(shop, low salt)

No.
