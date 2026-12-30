## Answers

### certain inspect(?vehicle)

- certain inspect(beetle)
- certain inspect(truck)
- certain inspect(van)

### open coating\_test(?vehicle)

- open coating\_test(beetle): green(beetle), inspect(beetle), matte(beetle), paint\_test(beetle), never blue(beetle), never coating\_test(beetle)
- open coating\_test(van): green(van), inspect(van), matte(van), paint\_test(van), never blue(van), never coating\_test(van), never glossy(van)

## Check results

- [x] kind(?vehicle, ?kind): holds for 3 answers, shares only kind
