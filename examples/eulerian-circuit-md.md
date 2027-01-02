<!-- Three networks of points and lines. Shows recursion for what can be reached, a count of the lines at each point, and a verdict for each
     network. -->

# Can you walk every line once and come home?

Each time you visit a point, you use one line to come in and one to go out. So look for a point with an **odd** number of lines.

## Facts

Network and the two ends of each line.

- line(six, 1, 2)
- line(six, 1, 3)
- line(six, 1, 5)
- line(six, 1, 6)
- line(six, 2, 3)
- line(six, 2, 4)
- line(six, 2, 6)
- line(six, 3, 4)
- line(six, 3, 6)
- line(six, 4, 5)
- line(six, 4, 6)

- line(chain, 1, 2)
- line(chain, 2, 3)

- line(triangles, 1, 2)
- line(triangles, 2, 3)
- line(triangles, 3, 1)
- line(triangles, 4, 5)
- line(triangles, 5, 6)
- line(triangles, 6, 4)

- start(six, 1)
- start(chain, 1)
- start(triangles, 1)

## Rules

### joined(?network, ?a, ?b) if

- line(?network, ?a, ?b)

### joined(?network, ?b, ?a) if

- line(?network, ?a, ?b)

### point(?network, ?a) if

- joined(?network, ?a, ?b)

### reached(?network, ?a) if

- start(?network, ?a)

### reached(?network, ?b) if

- reached(?network, ?a)
- joined(?network, ?a, ?b)

### lines(?network, ?a, ?number) if

- point(?network, ?a)
- ?number = count(joined(?network, ?a, ?b))

Two things can go wrong.

### problem(?network, "odd point") if

- lines(?network, ?a, ?number)
- mod(?number, 2) = 1

### problem(?network, "not connected") if

- point(?network, ?a)
- not reached(?network, ?a)

### walk(?network) if

- start(?network, ?a)
- joined(?network, ?a, ?b)
- count(problem(?network, ?what)) = 0

For the check.

### odd(?network, ?a) if

- point(?network, ?a)
- mod(count(joined(?network, ?a, ?b)), 2) = 1

## Questions

- walk(?network)
- problem(?network, ?what)
- lines(?network, ?a, ?number)

## Checks

Every point of a network with a walk has an even number of lines.

### walk(?network) only if

- count(odd(?network, ?a)) = 0

Each line has two ends.

### start(?network, ?a) only if

- count(joined(?network, ?b, ?c)) = 2 * count(line(?network, ?b, ?c))

## Expectations

- [x] walk(six)
- [x] problem(chain, "odd point")
- [x] problem(triangles, "not connected")
- [ ] problem(chain, "not connected")
- [x] lines(six, 5, 2)
