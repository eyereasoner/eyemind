# Evolvable trust in Logical English

*Each data request of a growing relationship is justified when it comes, under its own GDPR legal basis.*

[evolvable-trust-le.le](https://github.com/eyereasoner/eyemind/blob/main/examples/evolvable-trust-le.le) · [output](https://github.com/eyereasoner/eyemind/blob/main/examples/output/evolvable-trust-le.le) · [proof](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/evolvable-trust-le.js) · [check](https://github.com/eyereasoner/eyemind/blob/main/examples/check/evolvable-trust-le.js) · [playground](https://eyereasoner.github.io/eyemind/playground/#example=evolvable-trust-le)

---

## The question

A person gets to know a music-streaming service. On the first visit nothing
is shared. They browse the catalog, then sign up for the free plan, buy the
paid plan, and later end it. Meanwhile the service asks for a genre
preference, an email address and a password, a card number, a billing
address, and the genre preference again, now for marketing. Which requests
are justified, under which legal basis of GDPR Article 6(1)? Who decides each
one, and which data may the service still use afterwards? And what changes
when the service asks for everything on the first visit, as a consent dialog
does?

---

## Historical background

Consent dialogs ask a person to decide everything before a relationship has
begun. In its 2019 Planet49 judgment the Court of Justice held that a pre-ticked checkbox
gives no valid consent. In 2026 Esteves and Verborgh called the dialog a
Brief Expression of Trust and proposed evolvable trust instead: no trust is
presumed at the start, trust can grow or shrink, and every exchange carries
its own context, under whichever legal basis fits it. This example follows
the music-streaming timeline of their Figure 6 and uses their Table 2.
[Court of Justice, C-673/17](https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX%3A62017CJ0673) · [Esteves and Verborgh, Lifting the Cage of Consent](https://doi.org/10.1016/j.dib.2026.113216)

---

## What we tell eyemind

The relationship is numbered in steps. A service the person requested at a
step needs certain data points for certain purposes. A request for a data
point is justified when a service requested by then needs it, and its purpose
rests on a legal basis:

- a purpose the law requires, such as invoicing, rests on legal obligation;
- a one-off transaction, such as one payment, rests on consent, as the paper
  keeps consent for one-off transactions;
- a purpose scoped to the browsing session, with a documented balancing test,
  rests on legitimate interest;
- any other purpose of a subscription rests on contract.

A data point is first needed at the earliest step at which a service the
person requested needs it, the minimum of those steps. A request that comes
before that step is too early; a request that no
service needs, such as reusing the genre preference for marketing, has no
context at all. The paper's Table 2 rates each of the six legal bases on
automation potential, data subject interaction and scalability. Its
automation potential decides how a justified request is handled: high means
an agent decides it, semi means an agent under human oversight, low means the
person decides in a dialog.

Use ends with its basis: legitimate interest with the session, consent with
its one payment, the contract when no running plan needs the data any more.
The legal obligation keeps the invoice data.

---

## What eyemind concludes

| Request | Step | Evolvable relationship | First visit dialog |
| --- | --- | --- | --- |
| genre preference for song selection | 2 / 1 | legitimate interest, agent under oversight | too early |
| email address and password for account login | 3 / 1 | contract, agent | too early |
| card number for payment | 5 / 1 | consent, the person decides | too early |
| billing address for invoicing | 5 / 1 | legal obligation, agent | too early |
| genre preference for marketing | 6 / 1 | no service needs it | no service needs it |
| location for advertising | – / 1 | | no service needs it |

A summary query counts each request once, so the dialog's empty outcomes
read as zeros rather than only as `% no answers`:

```text
% query summary with scenario evolvable relationship
by step 8 the company had 5 justified requests beside 1 refused requests leaving 3 data points in use.

% query summary with scenario first visit dialog
by step 8 the company had 0 justified requests beside 7 refused requests leaving 0 data points in use.

% query use with scenario evolvable relationship
the company may use the email address for account login at step 8.
the company may use the password for account login at step 8.
the company may use the billing address for invoicing at step 8.

% query use with scenario first visit dialog
% no answers
```

After the paid plan ends at step 7, the free plan still needs the login, and
the law still needs the invoice. The session ended at step 3 and the payment
was a single step, so the genre preference and the card number are no longer
used.

```js
struct('le:answer', 'justified', 'evolvable relationship', 'the card number', 'payment', 5, 'consent')
struct('le:answer', 'refused', 'first visit dialog', 'the card number', 'payment', 1, 'it comes before a requested service needs it')
```

---

## What the proof establishes

The saved proof is **checked** against the compiled LS program. Each
justified request rests on the step comparison that shows the service came
first, and each refusal on the checked absence of such a service. It does
not establish that a balancing test was carried out well, or that the
paper's ratings in Table 2 are right.

---

## Try it

```sh
node bin/eyemind.js examples/evolvable-trust-le.le
node bin/eyemind.js --proof examples/evolvable-trust-le.le
node bin/eyemind.js --check-proof examples/proof/evolvable-trust-le.js examples/evolvable-trust-le.le
node bin/eyemind.js --explain examples/evolvable-trust-le.le
```

Add `the person ended the free plan at step 7.` and only the billing address
remains in use at step 8. Move the marketing request into a new service the
person asks for, and it is justified under the basis its purpose rests on.
