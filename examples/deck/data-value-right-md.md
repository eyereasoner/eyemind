# A right to the value of personal data in Logic Markdown

*One building block of a right is missing in the law, and one way to add it meets no objection.*

[data-value-right-md.md](https://github.com/eyereasoner/eyemind/blob/main/examples/data-value-right-md.md) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/data-value-right-md.md) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/data-value-right-md.md) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/data-value-right-md.md) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=data-value-right-md)

## The question

AI systems are trained on, and earn money with, personal data. Do the people
the data is about (the *data subjects*) have a **right to the value** it
creates?

A researcher studying this combines two methods:

- **Legal analysis:** how would such a right fit within existing EU law?
  Which parts of it does the law already provide, fully or in part, and which
  parts does it not provide at all?
- **Policy evaluation:** of several ways to develop the right, which one
  covers what is missing, without treating personal data as a commodity that
  can be sold off (in tension with data protection as a fundamental right,
  art. 8 of the EU Charter), and while giving the data subject a claim of
  their own?

This example writes that research design down as a program, so that every
step from the law to the recommendation can be followed and checked.

**Which parts of the right are missing from existing law, and which way of
developing it meets no objection?**

*It is a model of a research design, with provisions summarized for
illustration, not legal advice.*

## Intuitive answer

Partly. Of its building blocks, two are in the law already, four can be read into it, and one is missing altogether: a
share of the value. Each way to develop the right is held against the same list of demands. One that leaves something
out, or treats personal data as merchandise, gets an objection. Only a right of its own gets none.

## Historical background

Article 8 of the EU Charter recognizes protection of personal data as a
fundamental right. Later legislation took up specific questions about access
to and use of data. The 2023 Data Act, for example, addresses users' access to
data from connected products. The example compares provisions from this
developing body of law as part of a proposed research design.
[EU Charter, Article 8](https://eur-lex.europa.eu/eli/treaty/char_2012/art_8/oj) · [EU Data Act](https://eur-lex.europa.eu/eli/reg/2023/2854/oj/eng)

## What we tell eyemind

First the page finds where each part of the right stands in the law. Then it holds five options against the same three demands, and writes down every objection.

```markdown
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
```

## What eyemind concludes

```text
### analysis(?part, ?fit, ?provisions)

- analysis(control, by interpretation, (GDPR art. 21, "GDPR art. 7(3)"))
- analysis(enforcement, in the law, (GDPR art. 79 and 82))
- analysis(mobility, by interpretation, ("DMA art. 6(9)", GDPR art. 20))
- analysis(recognition, in the law, ("Directive 2019/770 art. 3(1)"))
- analysis(share, missing, ())
- analysis(together, by interpretation, (DGA ch. III))
- analysis(transparency, by interpretation, ("AI Act art. 53(1)(d)", GDPR art. 13-15))

### objection(?option, ?why)

- objection(data dividend, gives people no claim of their own)
- objection(data dividend, (does not bring, control))
- objection(data dividend, (does not bring, mobility))
- objection(data dividend, (does not bring, transparency))
- objection(data ownership, sells personal data as goods)
- objection(data ownership, (does not bring, together))
- objection(data ownership, (does not bring, transparency))
- objection(more portability, (does not bring, control))
- objection(more portability, (does not bring, share))
- objection(more portability, (does not bring, together))
- objection(read it into the law, (does not bring, share))

### recommended(?option)

- recommended(a right of its own)
```

Two parts are in the law, four can be read into it, and the share of the value is missing. Only a right of its own gets no objection.

## What the proof establishes

The verdict is **checked**. The recommendation rests on an absence, and the checker confirms the complete list of objections. Whether the summaries of the law are right is for lawyers.

## Try it

```sh
node bin/eyemind.js examples/data-value-right-md.md
node bin/eyemind.js --prove-and-check --to md examples/data-value-right-md.md
```

Add `- law("a new act", share, fully)` and remove the expectations. With the share in the law, reading the rest into it is enough, and two options are left.
