# Choosing repairs that restore a service

*Updated 9 December 2026*

![Quill follows the closed checkout sign down to two requirements, a working catalog and a working payment service.](../assets/guides/recovery-plans/01-checkout.svg)

<p aria-hidden="true"><em>Quill follows the closed checkout sign down to two requirements, a working catalog and a working payment service.</em></p>

A shop’s website and app are up, but customers can’t place orders. Both
channels need checkout, and checkout needs a working catalog and payment
service. Both catalog servers and both bank connections are down. The
model asks which repairs restore ordering on both channels and what they
cost.
[Open the outage model in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=service-outage-recovery) ·
[Read the example deck](https://eyereasoner.github.io/eyemind/examples/deck/service-outage-recovery)

## Model what each service needs

Use one requirement group for each capability a service needs. For
checkout, `catalog` and `payment` are separate groups, and both must have
an operating provider. The catalog primary and replica belong to the same
group, so either can supply it. Payment needs a risk check and can use
either bank connection. The model also checks the hardware state of each
node.

```js
fact(node('checkout_api', 'up', ['catalog', 'payment']))
fact(provider('catalog', 'catalog_primary'), provider('catalog', 'catalog_replica'))
```

The program tries each subset of the listed repair candidates. It derives
which nodes operate under each repair plan. A plan is feasible when every
critical service operates, here the website and the app.

## Compare the plans that work

![Mind looks at two repair tickets that both reopen checkout. Checker points to the replica and bank backup ticket because it costs less.](../assets/guides/recovery-plans/02-repair-tickets.svg)

<p aria-hidden="true"><em>Mind looks at two repair tickets that both reopen checkout. Checker points to the replica and bank backup ticket because it costs less.</em></p>

From a repository checkout, list the feasible plans with their costs.

```sh
node bin/eyemind.js --goal 'feasible_repair(Plan, Cost)' examples/service-outage-recovery.js
```

The example’s ordinary queries also report which business functions are
affected, the best repair, and what it restores. The catalog replica and bank
backup cost 3 together. The catalog primary and bank backup also work, at cost
4. The rule for `best_repair` keeps a feasible plan if it can find no cheaper
feasible one.

```js
best_repair(['catalog_replica', 'bank_backup'], 3)
```

In the Playground, lower the catalog primary’s repair price from 3 to 2
and run again. Both plans now cost 3 and both appear as best repairs. A
constraint such as keeping a spare available would require a rule or
fact in the model before it could influence the result.

## Test one failure beyond the original outage

![The risk cache goes dark. Mind traces a loop where payment waits for a risk check and the risk check would have to get its signal from payment.](../assets/guides/recovery-plans/03-risk-cycle.svg)

<p aria-hidden="true"><em>The risk cache goes dark. Mind traces a loop where payment waits for a risk check and the risk check would have to get its signal from payment.</em></p>

Reload the original example and change `node('risk_cache', 'up', [])` to
`node('risk_cache', 'down', [])`. Payment needs the risk check. When the
cache is down, the risk check’s only potential source is payment
itself. There is no independent risk signal to start either one.

Run again. Both business functions still appear as affected, and this
time no `best_repair` or `restored_function` appears. The listed
candidates can restore a catalog and a bank connection but cannot restore
the missing risk signal. Check that the modeled candidates cover the
repairs people can actually make before relying on the proposed plan.

Use the saved proof to check the original result.

```sh
node bin/eyemind.js --check-proof examples/proof/service-outage-recovery.js examples/service-outage-recovery.js
```

The checker verifies both that the plan restores the required functions
and that no feasible plan in this model costs less.
[Writing Logic Script](logic-script.md) ·
[Proofs you can check](proofs.md)
