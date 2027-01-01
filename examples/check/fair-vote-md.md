# Proof check

The proof is **checked**. These are all the answers, and they follow from the program.

## Answers

### certain unfair(voting)

Yes.

### open dictator(?voter)

- open dictator(Ann): dictator(Bob), unfair(voting), group(pasta, pizza, no, yes), group(pasta, pizza, yes, yes), group(pasta, soup, no, yes), group(pasta, soup, yes, yes), group(pizza, pasta, no, yes), group(pizza, pasta, yes, yes), group(pizza, soup, no, yes), group(pizza, soup, yes, yes), group(soup, pasta, no, yes), group(soup, pasta, yes, yes), group(soup, pizza, no, yes), group(soup, pizza, yes, yes), never dictator(Ann), never group(pasta, pizza, no, no), never group(pasta, pizza, yes, no), never group(pasta, soup, no, no), never group(pasta, soup, yes, no), never group(pizza, pasta, no, no), never group(pizza, pasta, yes, no), never group(pizza, soup, no, no), never group(pizza, soup, yes, no), never group(soup, pasta, no, no), never group(soup, pasta, yes, no), never group(soup, pizza, no, no), never group(soup, pizza, yes, no)
- open dictator(Bob): dictator(Ann), unfair(voting), group(pasta, pizza, yes, no), group(pasta, pizza, yes, yes), group(pasta, soup, yes, no), group(pasta, soup, yes, yes), group(pizza, pasta, yes, no), group(pizza, pasta, yes, yes), group(pizza, soup, yes, no), group(pizza, soup, yes, yes), group(soup, pasta, yes, no), group(soup, pasta, yes, yes), group(soup, pizza, yes, no), group(soup, pizza, yes, yes), never dictator(Bob), never group(pasta, pizza, no, no), never group(pasta, pizza, no, yes), never group(pasta, soup, no, no), never group(pasta, soup, no, yes), never group(pizza, pasta, no, no), never group(pizza, pasta, no, yes), never group(pizza, soup, no, no), never group(pizza, soup, no, yes), never group(soup, pasta, no, no), never group(soup, pasta, no, yes), never group(soup, pizza, no, no), never group(soup, pizza, no, yes)

## Check results

- [x] ranking(?first, ?second, ?third): holds for 6 answers, shares only ranking

## What was checked

- Every claim is an answer, and no answer is missing.
- Every call has exactly the answers that the rules give it.
- Every list of derived facts is complete under the rules.
- Every step was repeated, with its calculations, comparisons and conditions.
- Nothing in the proof is left unused.
- This check does not show whether the program derives a contradiction.
