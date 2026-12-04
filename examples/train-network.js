// Trains connect cities in both directions between Amsterdam, Brussels and
// Paris, and one way from Paris to Lyon and from London to Paris. A city
// reaches another when a single train links them, or when it reaches a city
// from which a train goes on. The program concludes every city Amsterdam
// reaches, Amsterdam itself by a round trip among them, and that London is
// the one city Amsterdam cannot reach.
//
// It shows tabled relations: the reaching rule calls itself first, which a
// depth-first search would follow forever around the cycles, and
// tabled('reaches', 2) makes each call collect its answers until no more
// follow (LS-SPEC Section 8.1).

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
