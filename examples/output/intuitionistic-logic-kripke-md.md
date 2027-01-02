## Answers

### decided(?name, ?root, ?end)

- decided(not not (p or q), 1, 1)
- decided(p at the end, 0, 1)
- decided(p implies p or q, 1, 1)
- decided(p or not p, 0, 1)
- decided(p or q, 0, 1)

## Check results

- [x] truth(?n, ?formula, (?r, ?s, ?t, ?u)): holds for 34 answers, shares only levels
- [x] decided(?name, ?root, ?end): holds for 5 answers, shares only asked
