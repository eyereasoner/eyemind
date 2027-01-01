# A round-robin league table

[Rules](https://github.com/eyereasoner/eyemind/blob/main/examples/tournament-standings.jsonld) · [Data](https://github.com/eyereasoner/eyemind/blob/main/examples/data/tournament-standings.jsonld) · [Output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/tournament-standings.jsonld) · [Proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/tournament-standings.jsonld) · [Check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/tournament-standings.jsonld) · [Playground](https://eyereasoner.github.io/eyemind/playground/#example=tournament-standings)

## The question

Four clubs play a small round-robin cup, each meeting each other once. A
win earns three points, a draw one and a loss none, and clubs level on
points are separated by goal difference. What does the table look like
after the six matches, and who leads?

## Intuitive answer

Station Rovers lead, by a hair. They and Harbour FC both have 7 points, so the goals decide, and there the Rovers are
one better. To rank a club, count how many clubs are ahead of it. The leader is the one with nobody ahead.

## Historical background

Three points for a win was proposed for the English Football League by
Jimmy Hill and introduced in England in 1981. It drew little use elsewhere
until the 1994 World Cup finals, and FIFA formally adopted it in 1995. Its
purpose was to reward winning over drawing: a late winning goal is worth
two extra points rather than one. In this cup the rule decides the order:
Harbour FC draw once and win twice, as Station Rovers do, and both reach 7
points, ahead of Mill United's single win.
[Three points for a win](https://en.wikipedia.org/wiki/Three_points_for_a_win)

## What we tell eyemind

The JSON-LD data names the league, its four clubs and the six matches,
each with a home and an away club and their goals. Two backward rules read
a club's result from a match, one at home and one away, and three give the
points for a win, a draw and a loss. A forward rule collects, for each club
of the league, the points and the goal margin of each of its matches with
`findall_sorted`. The collection keeps one value per match, so Harbour's
two wins count twice, and `rdf_count` and `rdf_sum` give the matches
played, the points and the goal difference as RDF. A backward rule puts a
club ahead of another with more points, or with as many points and a
better goal difference. A club's position is one more than the number of
clubs ahead of it, and the leader is the club that `not` finds any club
ahead of. Three queries report the table, the positions and the leader as
RDF.

## What eyemind concludes

Station Rovers lead with 7 points and a goal difference of 3, ahead of
Harbour FC on 7 points and 2. Mill United are third with 3 points and
Castle Athletic last with none.

```js
result_rdf(iri('http://example.org/league#station'), iri('http://example.org/league#points'), 7, 'default_graph')
result_rdf(iri('http://example.org/league#harbour'), iri('http://example.org/league#points'), 7, 'default_graph')
result_rdf(iri('http://example.org/league#harbour'), iri('http://example.org/league#position'), 2, 'default_graph')
result_rdf(iri('http://example.org/league#league'), iri('http://example.org/league#leader'), iri('http://example.org/league#station'), 'default_graph')
```

## What the proof establishes

The proof lists the derived points, goal differences and matches played,
each with the firing that collected it from the match data. The checker
replays those collections, answers the calls for the clubs ahead of each
club, including the empty one under the leader's negation, and reports
`verdict('checked')`.

## Try it

```sh
node bin/eyemind.js examples/tournament-standings.jsonld examples/data/tournament-standings.jsonld
node bin/eyemind.js --proof examples/tournament-standings.jsonld examples/data/tournament-standings.jsonld
node bin/eyemind.js --check-proof examples/proof/tournament-standings.jsonld examples/tournament-standings.jsonld examples/data/tournament-standings.jsonld
```
