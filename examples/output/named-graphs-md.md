## Answers

### score([Milan], ?score, ?report)

- score([Milan], 4, [original])
- score([Milan], 6, [corrected])

### different(?who, ?one, ?other)

- different([Milan], [original], [corrected])

## Check results

- [x] score(?who, ?score, ?report): holds for 2 answers, shares only score
- [x] different(?who, ?one, ?other): holds for 1 answer, shares nothing

[Milan]: https://example.org/study/milan
[original]: https://example.org/study/original
[corrected]: https://example.org/study/corrected
