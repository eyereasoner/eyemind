# Train network

*Every city a train journey reaches, around the cycles of the network.*

[train-network.js](https://github.com/eyereasoner/eyemind/blob/main/examples/train-network.js) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/train-network.js) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/train-network.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/train-network.js) · [try it in the playground](https://eyereasoner.github.io/eyemind/playground/#example=train-network)

---

## The question

Trains run both ways between Amsterdam and Brussels and between Brussels and
Paris, and one way from Paris to Lyon and from London to Paris. A journey is
one train, or a shorter journey followed by one more train.

**Which cities can you reach from Amsterdam, and which can you not?**

---

## Historical background

Stephen Warshall published an algorithm for the transitive closure of a
graph, given as a Boolean matrix, in the Journal of the ACM in 1962. In logic
programming, Hisao Tamaki and Taisuke Sato presented "OLD resolution with
tabulation" in 1986, a refinement of SLD resolution that stores answers in
tables. Weidong Chen and David S. Warren's SLG resolution (1996) avoids
positive and negative loops, and XSB, from Stony Brook University, was the
first implementation of tabled resolution. `tabled('reaches', 2)` lets
the left-recursive rule compute that closure around the cycles.
[Floyd–Warshall algorithm](https://en.wikipedia.org/wiki/Floyd%E2%80%93Warshall_algorithm) · [Tabled logic programming](https://en.wikipedia.org/wiki/Tabled_logic_programming) · [Chen and Warren, J. ACM 43(1), 1996](https://projects.csail.mit.edu/jacm/References/chenw1996:20.html) · [XSB](https://en.wikipedia.org/wiki/XSB)

---

## What we tell eyemind

```js
tabled('reaches', 2)

fact(city('amsterdam'), city('brussels'), city('paris'), city('lyon'), city('london'))
fact(train('amsterdam', 'brussels'), train('brussels', 'amsterdam'))
fact(train('brussels', 'paris'), train('paris', 'brussels'))
fact(train('paris', 'lyon'), train('london', 'paris'))

// A journey is a shorter journey and one more train, or a single train.
implied_by(reaches(From, To), [reaches(From, Via), train(Via, To)])
implied_by(reaches(From, To), train(From, To))

// A negation of a tabled call asks its complete table.
implies([city(City), not(reaches('amsterdam', City))], unreachable(City))

query(reaches('amsterdam', City))
query(unreachable(City))
```

The first rule reads the way the question is put: you reach a city when you
reach a city `Via` from which a train goes on to it. It is a backward rule,
`implied_by`, so eyemind searches it when a question asks. Its first condition
asks `reaches` again, for the same `From`. A plain depth-first search would
ask that question, which asks it again, and again, without ever trying a
train: the search never ends.

`tabled('reaches', 2)` changes how a call to `reaches` with two arguments is
answered. The call gets a **table**: eyemind searches it, and when the search
meets the same call again it takes the answers the table has so far instead of
starting over. It repeats the search until the table gains no answer. The
table then holds every answer once, in the standard order of terms, and every
later call with the same arguments reads it.

---

## What eyemind concludes

```js
// Answers: each instance of a query() that holds.
reaches('amsterdam', 'amsterdam')
reaches('amsterdam', 'brussels')
reaches('amsterdam', 'lyon')
reaches('amsterdam', 'paris')
unreachable('london')
```

Amsterdam reaches itself, by going to Brussels and back. It reaches Lyon by
way of Brussels and Paris. London is unreachable: a train leaves London, but
none arrives there. The answers of `reaches` come in alphabetical order, the
order of the table, not the order in which the search found them.

The negation `not(reaches('amsterdam', City))` is decided only once each table
it asks is complete, so `unreachable` lists exactly the cities no journey
reaches.

---

## The proof, line by line

```js
// Steps: each derived fact and what it rests on: the clause or control that
// justifies it, the bindings and the goals it uses.
step(unreachable('london'), clause(14), {City: 'london'}, [city('london'), not(reaches('amsterdam', 'london'))])
step(reaches('amsterdam', 'amsterdam'), clause(12), {From: 'amsterdam', To: 'amsterdam', Via: 'brussels'}, [reaches('amsterdam', 'brussels'), train('brussels', 'amsterdam')])
step(reaches('amsterdam', 'brussels'), clause(13), {From: 'amsterdam', To: 'brussels'}, [train('amsterdam', 'brussels')])
step(reaches('amsterdam', 'lyon'), clause(12), {From: 'amsterdam', To: 'lyon', Via: 'paris'}, [reaches('amsterdam', 'paris'), train('paris', 'lyon')])
step(reaches('amsterdam', 'paris'), clause(12), {From: 'amsterdam', To: 'paris', Via: 'brussels'}, [reaches('amsterdam', 'brussels'), train('brussels', 'paris')])

// Certificate: the derived facts and every answer of each call the questions make.
derived(unreachable(A), [unreachable('london')])
called(reaches('amsterdam', A), [reaches('amsterdam', 'amsterdam'), reaches('amsterdam', 'brussels'), reaches('amsterdam', 'lyon'), reaches('amsterdam', 'paris')])
called(unreachable(B), [unreachable('london')])
called(reaches('amsterdam', 'amsterdam'), [reaches('amsterdam', 'amsterdam')])
called(reaches('amsterdam', 'brussels'), [reaches('amsterdam', 'brussels')])
called(reaches('amsterdam', 'paris'), [reaches('amsterdam', 'paris')])
called(reaches('amsterdam', 'lyon'), [reaches('amsterdam', 'lyon')])
called(reaches('amsterdam', 'london'), [])
```

The `tabled` statement is no clause, so the five `city` facts are clauses 1
to 5, the six `train` facts 6 to 11, and the two rules 12 and 13.

- **A step for every answer of the table.** Each journey says which train it
  ends with and which shorter journey comes before it: Lyon is Paris and the
  train to Lyon; Paris is Brussels and the train to Paris; Brussels is the
  single train from Amsterdam, clause 13. Each chain ends in a single train.
- **The table of `reaches('amsterdam', A)`** lists the four cities once each,
  in order.
- **One table per city** for the negation: `unreachable` asks
  `reaches('amsterdam', City)` with the city filled in, a call of its own.
  London's table is empty, which is why London is unreachable.

---

## Checked: what the report says

The table of `reaches('amsterdam', A)` is answered by its own call: the first
rule asks `reaches('amsterdam', Via)`, which is the same table. An ordinary
table may not rest on itself, but a tabled one may, and the check then takes
two steps:

- **The table is closed.** Searching the call one level against the program,
  with the table answering its own inner call, gives the four cities again,
  perhaps several times; put once each in order, they are exactly the table.
- **Each answer replays without resting on itself.** Closure alone would also
  accept a made-up city that rested only on its own journey. So every answer
  replays its step: Lyon rests on Paris, Paris on Brussels, Brussels on a
  train, and a step that met itself again would not replay.

Together these show that the table holds exactly the cities a journey
reaches, no more and no fewer. The verdict:

```js
// Checked answers: these follow from the input program and are every answer of its questions.
reaches('amsterdam', 'amsterdam')
reaches('amsterdam', 'brussels')
reaches('amsterdam', 'lyon')
reaches('amsterdam', 'paris')
unreachable('london')

verdict('checked')
```

---

## Try it

```sh
eyemind examples/train-network.js            # the answers
eyemind --proof examples/train-network.js    # answers with their proof
```

Remove `tabled('reaches', 2)` and run again: the search goes round the cycle
until it exceeds its bound. Add `fact(train('lyon', 'london'))`, and London is
reachable too, through Lyon.

---

## Takeaway

A rule written the way you would say it can call itself first. Tabling lets
it stand as written, and the proof still shows that every answer has a
journey that ends.
