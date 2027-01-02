<!-- A model of a research design: does the law give people a right to the value of their personal data? Shows a gap analysis
     with `not`, lists of what was found, and objections against each option. The provisions are summarized,
     and this is no legal advice. -->

# Who owns the value of your data?

Companies earn money with personal data. Do **you** have a right to a part of that? Take the right apart, and look for each part in the law.

## Facts

- part(transparency, "know how your data creates value")
- part(control, "decide on its use")
- part(mobility, "take your data elsewhere")
- part(recognition, "the law says that it has value")
- part(together, "act through an intermediary")
- part(enforcement, "go to court yourself")
- part(share, "receive a share of the value")

What the law already has, fully or in part.

- law("GDPR art. 13-15", transparency, partly)
- law("AI Act art. 53(1)(d)", transparency, partly)
- law("GDPR art. 7(3)", control, partly)
- law("GDPR art. 21", control, partly)
- law("GDPR art. 20", mobility, partly)
- law("DMA art. 6(9)", mobility, partly)
- law("Directive 2019/770 art. 3(1)", recognition, fully)
- law("DGA ch. III", together, partly)
- law("GDPR art. 79 and 82", enforcement, fully)

Ways to develop the right, and what kind of thing each one is.

- option("read it into the law", right)
- option("more portability", right)
- option("data dividend", levy)
- option("data ownership", property)
- option("a right of its own", "inalienable right")

- brings("more portability", (mobility, transparency))
- brings("data dividend", (share, together))
- brings("data ownership", (share, control, mobility, enforcement))
- brings("a right of its own", (transparency, control, mobility, recognition, together, enforcement, share))

- personal(right)
- personal(property)
- personal("inalienable right")

- sells(property)

## Rules

### found(?part) if

- law(?provision, ?part, ?how)

### complete(?part) if

- law(?provision, ?part, fully)

### fit(?part, "in the law") if

- complete(?part)

### fit(?part, "by interpretation") if

- found(?part)
- not complete(?part)

### fit(?part, "missing") if

- part(?part, ?meaning)
- not found(?part)

### analysis(?part, ?fit, ?provisions) if

- fit(?part, ?fit)
- ?provisions = list(?provision for law(?provision, ?part, ?how))

### delivers(?option, ?part) if

- brings(?option, ?parts)
- ?part in ?parts

### delivers("read it into the law", ?part) if

- found(?part)

Now hold each option against the same demands.

### objection(?option, ("does not bring", ?part)) if

- option(?option, ?kind)
- part(?part, ?meaning)
- not complete(?part)
- not delivers(?option, ?part)

### objection(?option, "sells personal data as goods") if

- option(?option, ?kind)
- sells(?kind)

### objection(?option, "gives people no claim of their own") if

- option(?option, ?kind)
- not personal(?kind)

### refused(?option) if

- objection(?option, ?why)

### recommended(?option) if

- option(?option, ?kind)
- not refused(?option)

## Questions

- analysis(?part, ?fit, ?provisions)
- objection(?option, ?why)
- recommended(?option)

## Checks

What we recommend brings everything that is not in the law yet, and the share as well.

### recommended(?option) only if

- delivers(?option, share)
- count(objection(?option, ?why)) = 0
- option(?option, ?kind)
- not sells(?kind)

Each part fits in one way, and only the missing ones have no provision.

### analysis(?part, missing, ?provisions) only if

- length(?provisions) = 0
- part(?part, ?meaning)

### analysis(?part, ?fit, ?provisions) only if

- count(fit(?part, ?any)) = 1
- part(?part, ?meaning)

## Expectations

- [x] analysis(share, missing, ())
- [x] analysis(recognition, "in the law", ("Directive 2019/770 art. 3(1)"))
- [x] analysis(control, "by interpretation", ("GDPR art. 21", "GDPR art. 7(3)"))
- [x] objection("read it into the law", ("does not bring", share))
- [x] objection("data ownership", "sells personal data as goods")
- [x] objection("data dividend", "gives people no claim of their own")
- [x] objection("more portability", ("does not bring", control))
- [ ] objection("read it into the law", ("does not bring", control))
- [ ] objection("more portability", ("does not bring", recognition))
- [x] recommended("a right of its own")
