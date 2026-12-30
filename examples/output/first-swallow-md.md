## Answers

### arrival(?year, ?first)

- arrival(2025, 2025-04-09)
- arrival(2026, 2026-04-03)

### firstSeenBy(?year, ?observer)

- firstSeenBy(2025, Bo)
- firstSeenBy(2026, Ada)

### stay(?year, ?days)

- stay(2025, 165)
- stay(2026, 178)

## Check results

- [x] seen(?observer, ?year, ?day): holds for 6 answers, shares only seen
- [x] stay(?year, ?days): holds for 2 answers, shares the rules of arrival
- [x] firstSeenBy(?year, ?observer): holds for 2 answers, shares only seen
