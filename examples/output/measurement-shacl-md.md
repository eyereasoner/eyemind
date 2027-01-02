## Answers

### speed(?thing, ?value)

- speed([bicycle], 10.0e0)
- speed([car], 15.0e0)

### fast(?thing, ?text)

- fast([car], Speed must be at most 10 m/s.)

### fine(?thing)

- fine([bicycle])

### allowed(?kmh)

- allowed(36)

## Check results

- [x] fast(?thing, ?text): holds for 1 answer, shares nothing
- [x] fine(?thing): holds for 1 answer, shares the rules of speed

[bicycle]: https://example.org/readings#bicycle
[car]: https://example.org/readings#car
