# Proof in Logic Markdown

## Answers

### ask(?question, ?answer)

- ask(\[give examples of, [Study]\], a list of things)
- ask(\[give examples of, [Replication]\], a list of things)
- ask(\[give examples of, [Dataset]\], a list of things)
- ask(\[what makes, [Replication], different from, [Study]\], a definition)
- ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

## Check results

### class(?class)

- [x] class([Study])
- [x] class([Replication])
- [x] class([Dataset])

### ask(?question, ?answer)

- [x] ask(\[give examples of, [Study]\], a list of things)
- [x] ask(\[give examples of, [Replication]\], a list of things)
- [x] ask(\[give examples of, [Dataset]\], a list of things)
- [x] ask(\[what makes, [Replication], different from, [Study]\], a definition)
- [x] ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- [x] ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

## Steps

### question 1(\[give examples of, [Study]\], a list of things)

Clause 14, line 40:

?question = \[give examples of, [Study]\], ?answer = a list of things

- ask(\[give examples of, [Study]\], a list of things)

### ask(\[give examples of, [Study]\], a list of things)

Clause 10, line 20:

?class = [Study]

- class([Study])

### question 1(\[give examples of, [Replication]\], a list of things)

Clause 14, line 40:

?question = \[give examples of, [Replication]\], ?answer = a list of things

- ask(\[give examples of, [Replication]\], a list of things)

### ask(\[give examples of, [Replication]\], a list of things)

Clause 10, line 20:

?class = [Replication]

- class([Replication])

### question 1(\[give examples of, [Dataset]\], a list of things)

Clause 14, line 40:

?question = \[give examples of, [Dataset]\], ?answer = a list of things

- ask(\[give examples of, [Dataset]\], a list of things)

### ask(\[give examples of, [Dataset]\], a list of things)

Clause 10, line 20:

?class = [Dataset]

- class([Dataset])

### question 1(\[what makes, [Replication], different from, [Study]\], a definition)

Clause 14, line 40:

?question = \[what makes, [Replication], different from, [Study]\], ?answer = a definition

- ask(\[what makes, [Replication], different from, [Study]\], a definition)

### ask(\[what makes, [Replication], different from, [Study]\], a definition)

Clause 11, line 24:

?class = [Replication], ?wider = [Study]

- narrower([Replication], [Study])

### question 1(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)

Clause 14, line 40:

?question = \[which, [Study], is linked by, [uses], to which, [Dataset]\], ?answer = a list of pairs

- ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)

### ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)

Clause 12, line 28:

?property = [uses], ?from = [Study], ?to = [Dataset]

- property([uses])
- domain([uses], [Study])
- range([uses], [Dataset])

### question 1(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

Clause 14, line 40:

?question = \[does, [usedBy], turn around every link of, [uses]\], ?answer = the same pairs

- ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

### ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

Clause 13, line 34:

?property = [uses], ?other = [usedBy]

- opposite([uses], [usedBy])

### check 1 holds([Study])

Clause 16, line 46:

?class = [Study], ?answer = a list of things

- class([Study])
- ask(\[give examples of, [Study]\], a list of things)

### check 1 holds([Replication])

Clause 16, line 46:

?class = [Replication], ?answer = a list of things

- class([Replication])
- ask(\[give examples of, [Replication]\], a list of things)

### check 1 holds([Dataset])

Clause 16, line 46:

?class = [Dataset], ?answer = a list of things

- class([Dataset])
- ask(\[give examples of, [Dataset]\], a list of things)

### check 2 holds(\[give examples of, [Study]\], a list of things)

Clause 20, line 50:

?question = \[give examples of, [Study]\], ?answer = a list of things, `Length0` = 2, ?any = ?A, ?some = ?B, `List0` = \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], `Total0` = 6

- ask(\[give examples of, [Study]\], a list of things)
- 2 = length(\[give examples of, [Study]\])
- 2 \>= 2
- every \[?A, ?B\] for ask(?A, ?B): \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\]
- 6 = count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\])
- 6 = 6

### check 2 holds(\[give examples of, [Replication]\], a list of things)

Clause 20, line 50:

?question = \[give examples of, [Replication]\], ?answer = a list of things, `Length0` = 2, ?any = ?A, ?some = ?B, `List0` = \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], `Total0` = 6

- ask(\[give examples of, [Replication]\], a list of things)
- 2 = length(\[give examples of, [Replication]\])
- 2 \>= 2
- every \[?A, ?B\] for ask(?A, ?B): \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\]
- 6 = count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\])
- 6 = 6

### check 2 holds(\[give examples of, [Dataset]\], a list of things)

Clause 20, line 50:

?question = \[give examples of, [Dataset]\], ?answer = a list of things, `Length0` = 2, ?any = ?A, ?some = ?B, `List0` = \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], `Total0` = 6

- ask(\[give examples of, [Dataset]\], a list of things)
- 2 = length(\[give examples of, [Dataset]\])
- 2 \>= 2
- every \[?A, ?B\] for ask(?A, ?B): \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\]
- 6 = count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\])
- 6 = 6

### check 2 holds(\[what makes, [Replication], different from, [Study]\], a definition)

Clause 20, line 50:

?question = \[what makes, [Replication], different from, [Study]\], ?answer = a definition, `Length0` = 4, ?any = ?A, ?some = ?B, `List0` = \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], `Total0` = 6

- ask(\[what makes, [Replication], different from, [Study]\], a definition)
- 4 = length(\[what makes, [Replication], different from, [Study]\])
- 4 \>= 2
- every \[?A, ?B\] for ask(?A, ?B): \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\]
- 6 = count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\])
- 6 = 6

### check 2 holds(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)

Clause 20, line 50:

?question = \[which, [Study], is linked by, [uses], to which, [Dataset]\], ?answer = a list of pairs, `Length0` = 6, ?any = ?A, ?some = ?B, `List0` = \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], `Total0` = 6

- ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- 6 = length(\[which, [Study], is linked by, [uses], to which, [Dataset]\])
- 6 \>= 2
- every \[?A, ?B\] for ask(?A, ?B): \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\]
- 6 = count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\])
- 6 = 6

### check 2 holds(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

Clause 20, line 50:

?question = \[does, [usedBy], turn around every link of, [uses]\], ?answer = the same pairs, `Length0` = 4, ?any = ?A, ?some = ?B, `List0` = \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], `Total0` = 6

- ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)
- 4 = length(\[does, [usedBy], turn around every link of, [uses]\])
- 4 \>= 2
- every \[?A, ?B\] for ask(?A, ?B): \[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\]
- 6 = count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\])
- 6 = 6

## Derived facts

### question 1(?C, ?D)

- question 1(\[give examples of, [Study]\], a list of things)
- question 1(\[give examples of, [Replication]\], a list of things)
- question 1(\[give examples of, [Dataset]\], a list of things)
- question 1(\[what makes, [Replication], different from, [Study]\], a definition)
- question 1(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- question 1(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

### ask(?C, ?D)

- ask(\[give examples of, [Study]\], a list of things)
- ask(\[give examples of, [Replication]\], a list of things)
- ask(\[give examples of, [Dataset]\], a list of things)
- ask(\[what makes, [Replication], different from, [Study]\], a definition)
- ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

### check 1 holds(?C)

- check 1 holds([Study])
- check 1 holds([Replication])
- check 1 holds([Dataset])

### check 1 fails(?C)

No answers.

### check 2 holds(?C, ?D)

- check 2 holds(\[give examples of, [Study]\], a list of things)
- check 2 holds(\[give examples of, [Replication]\], a list of things)
- check 2 holds(\[give examples of, [Dataset]\], a list of things)
- check 2 holds(\[what makes, [Replication], different from, [Study]\], a definition)
- check 2 holds(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- check 2 holds(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

### check 2 fails(?C, ?D)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(\[give examples of, [Study]\], a list of things)
- question 1(\[give examples of, [Replication]\], a list of things)
- question 1(\[give examples of, [Dataset]\], a list of things)
- question 1(\[what makes, [Replication], different from, [Study]\], a definition)
- question 1(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- question 1(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

### ask(?C, ?D)

- ask(\[give examples of, [Study]\], a list of things)
- ask(\[give examples of, [Replication]\], a list of things)
- ask(\[give examples of, [Dataset]\], a list of things)
- ask(\[what makes, [Replication], different from, [Study]\], a definition)
- ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

### check 1 holds(?E)

- check 1 holds([Study])
- check 1 holds([Replication])
- check 1 holds([Dataset])

### ask(\[give examples of, [Study]\], ?F)

- ask(\[give examples of, [Study]\], a list of things)

### ask(\[give examples of, [Replication]\], ?F)

- ask(\[give examples of, [Replication]\], a list of things)

### ask(\[give examples of, [Dataset]\], ?F)

- ask(\[give examples of, [Dataset]\], a list of things)

### check 1 fails(?G)

No answers.

### check 1 holds([Study])

Yes.

### check 1 holds([Replication])

Yes.

### check 1 holds([Dataset])

Yes.

### check 2 holds(?H, ?I)

- check 2 holds(\[give examples of, [Study]\], a list of things)
- check 2 holds(\[give examples of, [Replication]\], a list of things)
- check 2 holds(\[give examples of, [Dataset]\], a list of things)
- check 2 holds(\[what makes, [Replication], different from, [Study]\], a definition)
- check 2 holds(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)
- check 2 holds(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

### md:length(\[give examples of, [Study]\], ?J)

- md:length(\[give examples of, [Study]\], 2)

### md:list(\[give examples of, [Study]\])

Yes.

### md:count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], ?K)

- md:count(\[\[\[does, [usedBy], turn around every link of, [uses]\], the same pairs\], \[\[give examples of, [Dataset]\], a list of things\], \[\[give examples of, [Replication]\], a list of things\], \[\[give examples of, [Study]\], a list of things\], \[\[what makes, [Replication], different from, [Study]\], a definition\], \[\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs\]\], 6)

### md:length(\[give examples of, [Replication]\], ?J)

- md:length(\[give examples of, [Replication]\], 2)

### md:list(\[give examples of, [Replication]\])

Yes.

### md:length(\[give examples of, [Dataset]\], ?J)

- md:length(\[give examples of, [Dataset]\], 2)

### md:list(\[give examples of, [Dataset]\])

Yes.

### md:length(\[what makes, [Replication], different from, [Study]\], ?J)

- md:length(\[what makes, [Replication], different from, [Study]\], 4)

### md:list(\[what makes, [Replication], different from, [Study]\])

Yes.

### md:length(\[which, [Study], is linked by, [uses], to which, [Dataset]\], ?J)

- md:length(\[which, [Study], is linked by, [uses], to which, [Dataset]\], 6)

### md:list(\[which, [Study], is linked by, [uses], to which, [Dataset]\])

Yes.

### md:length(\[does, [usedBy], turn around every link of, [uses]\], ?J)

- md:length(\[does, [usedBy], turn around every link of, [uses]\], 4)

### md:list(\[does, [usedBy], turn around every link of, [uses]\])

Yes.

### check 2 fails(?L, ?M)

No answers.

### check 2 holds(\[give examples of, [Study]\], a list of things)

Yes.

### check 2 holds(\[give examples of, [Replication]\], a list of things)

Yes.

### check 2 holds(\[give examples of, [Dataset]\], a list of things)

Yes.

### check 2 holds(\[what makes, [Replication], different from, [Study]\], a definition)

Yes.

### check 2 holds(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)

Yes.

### check 2 holds(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

Yes.

### ask(\[what makes, [Replication], different from, [Study]\], a definition)

Yes.

### ask(\[which, [Study], is linked by, [uses], to which, [Dataset]\], a list of pairs)

Yes.

### ask(\[does, [usedBy], turn around every link of, [uses]\], the same pairs)

Yes.

### ask(\[give examples of, [uses]\], a list of things)

No.

[Study]: https://example.org/research-catalog#Study
[Replication]: https://example.org/research-catalog#Replication
[Dataset]: https://example.org/research-catalog#Dataset
[uses]: https://example.org/research-catalog#uses
[usedBy]: https://example.org/research-catalog#usedBy
