# Proof in Logic Markdown

## Answers

### playsFlute(?person)

- playsFlute(Sandy)

### solution(?doctor, ?lawyer, ?engineer, ?flute)

- solution(Pat, Chris, Sandy, Sandy)

## Check results

### solution(?doctor, ?lawyer, ?engineer, ?flute)

- [x] solution(Pat, Chris, Sandy, Sandy)

## Steps

### question 1(Sandy)

Clause 7, line 53:

?person = Sandy

- playsFlute(Sandy)

### playsFlute(Sandy)

Clause 6, line 47:

?doctor = Pat, ?lawyer = Chris, ?engineer = Sandy, ?person = Sandy

- solution(Pat, Chris, Sandy, Sandy)

### solution(Pat, Chris, Sandy, Sandy)

Clause 5, line 39:

?doctor = Pat, ?lawyer = Chris, ?engineer = Sandy, ?flute = Sandy

- different(Pat, Chris, Sandy)
- different(Chris, Pat, Sandy)
- Pat \!= Chris
- Sandy \!= Chris
- Pat \!= Sandy

### different(Pat, Chris, Sandy)

Clause 4, line 26:

?a = Pat, ?b = Chris, ?c = Sandy

- person(Pat)
- person(Chris)
- person(Sandy)
- Pat \!= Chris
- Pat \!= Sandy
- Chris \!= Sandy

### different(Chris, Pat, Sandy)

Clause 4, line 26:

?a = Chris, ?b = Pat, ?c = Sandy

- person(Chris)
- person(Pat)
- person(Sandy)
- Chris \!= Pat
- Chris \!= Sandy
- Pat \!= Sandy

### different(Chris, Sandy, Pat)

Clause 4, line 26:

?a = Chris, ?b = Sandy, ?c = Pat

- person(Chris)
- person(Sandy)
- person(Pat)
- Chris \!= Sandy
- Chris \!= Pat
- Sandy \!= Pat

### different(Sandy, Chris, Pat)

Clause 4, line 26:

?a = Sandy, ?b = Chris, ?c = Pat

- person(Sandy)
- person(Chris)
- person(Pat)
- Sandy \!= Chris
- Sandy \!= Pat
- Chris \!= Pat

### different(Sandy, Pat, Chris)

Clause 4, line 26:

?a = Sandy, ?b = Pat, ?c = Chris

- person(Sandy)
- person(Pat)
- person(Chris)
- Sandy \!= Pat
- Sandy \!= Chris
- Pat \!= Chris

### different(Pat, Sandy, Chris)

Clause 4, line 26:

?a = Pat, ?b = Sandy, ?c = Chris

- person(Pat)
- person(Sandy)
- person(Chris)
- Pat \!= Sandy
- Pat \!= Chris
- Sandy \!= Chris

### question 2(Pat, Chris, Sandy, Sandy)

Clause 9, line 54:

?doctor = Pat, ?lawyer = Chris, ?engineer = Sandy, ?flute = Sandy

- solution(Pat, Chris, Sandy, Sandy)

### check 1 holds(Pat, Chris, Sandy, Sandy)

Clause 11, line 60:

?doctor = Pat, ?lawyer = Chris, ?engineer = Sandy, ?flute = Sandy

- solution(Pat, Chris, Sandy, Sandy)
- person(Sandy)
- Sandy = Sandy

## Derived facts

### question 1(?A)

- question 1(Sandy)

### playsFlute(?A)

- playsFlute(Sandy)

### solution(?A, ?B, ?C, ?D)

- solution(Pat, Chris, Sandy, Sandy)

### different(?A, ?B, ?C)

- different(Chris, Sandy, Pat)
- different(Chris, Pat, Sandy)
- different(Sandy, Chris, Pat)
- different(Sandy, Pat, Chris)
- different(Pat, Chris, Sandy)
- different(Pat, Sandy, Chris)

### question 2(?A, ?B, ?C, ?D)

- question 2(Pat, Chris, Sandy, Sandy)

### check 1 holds(?A, ?B, ?C, ?D)

- check 1 holds(Pat, Chris, Sandy, Sandy)

### check 1 fails(?A, ?B, ?C, ?D)

No answers.

## Calls

### question 1(?A)

- question 1(Sandy)

### playsFlute(?B)

- playsFlute(Sandy)

### solution(?C, ?D, ?E, ?F)

- solution(Pat, Chris, Sandy, Sandy)

### different(?G, ?H, ?I)

- different(Chris, Sandy, Pat)
- different(Chris, Pat, Sandy)
- different(Sandy, Chris, Pat)
- different(Sandy, Pat, Chris)
- different(Pat, Chris, Sandy)
- different(Pat, Sandy, Chris)

### different(Sandy, Chris, ?J)

- different(Sandy, Chris, Pat)

### different(Pat, Chris, ?J)

- different(Pat, Chris, Sandy)

### different(Chris, Sandy, ?J)

- different(Chris, Sandy, Pat)

### different(Pat, Sandy, ?J)

- different(Pat, Sandy, Chris)

### different(Chris, Pat, ?J)

- different(Chris, Pat, Sandy)

### different(Sandy, Pat, ?J)

- different(Sandy, Pat, Chris)

### question 2(?K, ?L, ?M, ?N)

- question 2(Pat, Chris, Sandy, Sandy)

### check 1 holds(?O, ?P, ?Q, ?R)

- check 1 holds(Pat, Chris, Sandy, Sandy)

### check 1 fails(?S, ?T, ?U, ?V)

No answers.

### check 1 holds(Pat, Chris, Sandy, Sandy)

Yes.

### playsFlute(Sandy)

Yes.

### playsFlute(Chris)

No.

### playsFlute(Pat)

No.
