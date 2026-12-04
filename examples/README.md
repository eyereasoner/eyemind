# Examples

Browse examples in Logic Script (LS), Logical English, Prolog, Notation3, SPARQL 1.2
queries, SPARQL 1.2 RL, SPARQL Update and RDF, or [run Socrates in the Playground](https://eyereasoner.github.io/eyemind/playground/#example=socrates-le).
Each deck explains the result and links to the source and Playground.

## Contents

- [Rules and proofs](#rules-and-proofs)
- [Operations and decisions](#operations-and-decisions)
- [Policy, rights and privacy](#policy-rights-and-privacy)
- [Puzzles, plans and routes](#puzzles-plans-and-routes)
- [Mathematics and computing](#mathematics-and-computing)
- [People and places](#people-and-places)
- [Linked data and evidence](#linked-data-and-evidence)
- [Science and measurements](#science-and-measurements)

## Rules and proofs

- [A policy that enables a rule](https://eyereasoner.github.io/eyemind/examples/deck/derived-rule-n3) (Notation3) — An active policy derives and reports a membership rule
- [An inconsistent door](https://eyereasoner.github.io/eyemind/examples/deck/fuse-n3) (Notation3) — A locked and open door triggers an integrity violation
- [Backward](https://eyereasoner.github.io/eyemind/examples/deck/backward) (Logic Script) — Backward definitions inside forward bodies
- [Beetle](https://eyereasoner.github.io/eyemind/examples/deck/beetle-le) (Logical English) — A car is green or blue, and proof by cases shows that the beetle is beautiful
- [Beetle with impossible alternatives](https://eyereasoner.github.io/eyemind/examples/deck/beetle6-le) (Logical English) — Ruling out beautiful cars eliminates blue and pretty in succession, so the beetle must be green and nice
- [Beetle with nested alternatives](https://eyereasoner.github.io/eyemind/examples/deck/beetle12-le) (Logical English) — Recursive proof by cases covers blue and all eight leaves of the green branch to show that the beetle is beautiful
- [Chain stratification](https://eyereasoner.github.io/eyemind/examples/deck/chain-stratification-n3) (Notation3) — Rules with no strata, whose negation every chain of rule applications reaching it breaks a constraint for
- [Deep Taxonomy (10 levels)](https://eyereasoner.github.io/eyemind/examples/deck/deep-taxonomy-10) (Logic Script) — A ten-level subclass chain with branches that lead nowhere
- [Deep taxonomy (100 levels)](https://eyereasoner.github.io/eyemind/examples/deck/deep-taxonomy-100) (Logic Script) — The same taxonomy benchmark at a hundred levels
- [Deep Taxonomy 1000](https://eyereasoner.github.io/eyemind/examples/deck/deep-taxonomy-1000) (Logic Script) — The same taxonomy benchmark at a thousand levels
- [Deep Taxonomy 10000](https://eyereasoner.github.io/eyemind/examples/deck/deep-taxonomy-10000) (Logic Script) — The same taxonomy benchmark at ten thousand levels
- [Deep Taxonomy 100000](https://eyereasoner.github.io/eyemind/examples/deck/deep-taxonomy-100000) (Logic Script) — The same taxonomy benchmark at a hundred thousand levels
- [Derived backward rule](https://eyereasoner.github.io/eyemind/examples/deck/derived-backward-rule) (Logic Script) — A captured inverse pair enables a reusable backward rule
- [Derived forward rule](https://eyereasoner.github.io/eyemind/examples/deck/derived-rule) (Logic Script) — An inline forward rule enabled by a cat and applied to a dog
- [Diamond property under reflexive closure](https://eyereasoner.github.io/eyemind/examples/deck/diamond-property-le) (Logical English) — Three finite relations check one-step joins before and after reflexive closure
- [Existential rules](https://eyereasoner.github.io/eyemind/examples/deck/existential-rules) (Logic Script) — Existential rules: a fresh witness per activation, never a clash
- [Explicit variables and Skolem mothers](https://eyereasoner.github.io/eyemind/examples/deck/explicit-existential-rule-n3) (Notation3) — Explicit @forAll variables and a computed Skolem mother IRI for each human
- [Flat Map](https://eyereasoner.github.io/eyemind/examples/deck/flat-map) (Logic Script) — Predicate-based mapping with multiple or missing values
- [Graph terms](https://eyereasoner.github.io/eyemind/examples/deck/graph-terms-n3) (Notation3) — Quoted formulas as opaque graph terms: unquoting, identity up to renaming, and universals inside quotes
- [Graphs](https://eyereasoner.github.io/eyemind/examples/deck/graphs) (Logic Script) — Base data, negation and collection
- [Guarded Skolem fathers](https://eyereasoner.github.io/eyemind/examples/deck/restricted-chase-n3) (Notation3) — Reuse supplied fathers and generate a Skolem father IRI only where none is supplied
- [Integrity](https://eyereasoner.github.io/eyemind/examples/deck/integrity) (Logic Script) — A provable integrity violation
- [Museum routes](https://eyereasoner.github.io/eyemind/examples/deck/museum-routes-le) (Logical English) — Nested route alternatives in rule conclusions guarantee that a day-pass holder can reach the exhibit when every branch ends at an open door
- [Nixon Diamond](https://eyereasoner.github.io/eyemind/examples/deck/nixon-diamond) (Logic Script) — A default guarded by negation, so a contrary rule takes priority
- [Paraconsistent Animals](https://eyereasoner.github.io/eyemind/examples/deck/paraconsistent-animals) (Logic Script) — Local summaries of conflicting observations
- [Quantifier scopes](https://eyereasoner.github.io/eyemind/examples/deck/quantifier-scopes-n3) (Notation3) — An @forSome of the document reaches into quoted formulas, and an inner declaration shadows it
- [Reasoning about a rule](https://eyereasoner.github.io/eyemind/examples/deck/rule-inspection) (Logic Script) — Inspecting a source rule as data while preserving its shared variable
- [Registration badges](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-le) (Logical English) — A rule gives each registered visitor an explicit badge witness built from their name
- [Schema Inference](https://eyereasoner.github.io/eyemind/examples/deck/schema-inference) (Logic Script) — Subclasses, subproperties, domains and ranges
- [Scoped audit](https://eyereasoner.github.io/eyemind/examples/deck/scoped-audit) (Logic Script) — Presence and absence within separate quoted graphs
- [Shared existential](https://eyereasoner.github.io/eyemind/examples/deck/shared-existential-n3) (Notation3) — A top-level @forSome witness is the one individual a universal conclusion talks about
- [Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates) (Logic Script) — Class membership derived through a subclass rule
- [Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates-le) (Logical English) — Logical English templates, a rule and a query conclude that Socrates is mortal
- [Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates-n3) (Notation3) — Class membership follows the subclass hierarchy in Notation3
- [Socrates](https://eyereasoner.github.io/eyemind/examples/deck/socrates-pl) (Prolog) — A Prolog fact, a forward rule, a query and a goal check conclude that Socrates is mortal
- [Socrates in SPARQL rules](https://eyereasoner.github.io/eyemind/examples/deck/socrates-srl) (SPARQL 1.2 RL) — Class membership follows the subclass hierarchy in SPARQL 1.2 RL
- [Terms](https://eyereasoner.github.io/eyemind/examples/deck/terms) (Logic Script) — Quoted graphs, triple terms and residual witnesses
- [Two derived backward rules](https://eyereasoner.github.io/eyemind/examples/deck/derived-backward-rule-2) (Logic Script) — A conjunction of backward templates supplies premises for forward reasoning
- [Two rules, two fresh witnesses](https://eyereasoner.github.io/eyemind/examples/deck/cat-koko-srl) (SPARQL 1.2 RL) — Separate head blank nodes create distinct witnesses that pass an identity filter
- [Unification](https://eyereasoner.github.io/eyemind/examples/deck/unification) (Logic Script) — Open lists and repeated-variable constraints
- [Universal instances](https://eyereasoner.github.io/eyemind/examples/deck/universal-instances-n3) (Notation3) — @forAll statements hold of every individual, and @forSome inside them gives each its own witness
- [Variable Predicates](https://eyereasoner.github.io/eyemind/examples/deck/variable-predicates) (Logic Script) — Relations selected and renamed through data bindings
- [Witnesses](https://eyereasoner.github.io/eyemind/examples/deck/witnesses) (Logic Script) — Structured witnesses and shared multi-head conclusions

## Operations and decisions

- [A school can look close on a map](https://eyereasoner.github.io/eyemind/examples/deck/school-placement-audit) (Logic Script) — Walking-route and preference scores audit provisional school placements
- [A text invoice](https://eyereasoner.github.io/eyemind/examples/deck/report-n3) (Notation3) — A formatted text report of fruit quantities, prices and costs
- [Adding invoice lines](https://eyereasoner.github.io/eyemind/examples/deck/invoice-totals-n3) (Notation3) — Collected line amounts produce invoice totals and a large-invoice classification
- [Can this component deploy?](https://eyereasoner.github.io/eyemind/examples/deck/deployment-srl) (SPARQL 1.2 RL) — Service dependencies propagate severe vulnerabilities and safe deployment decisions
- [Customer vouchers](https://eyereasoner.github.io/eyemind/examples/deck/customer-vouchers-pl) (Prolog) — An aggregate, a negation and a fresh witness give each eligible customer a voucher of their own
- [Does every machine have a passing inspection?](https://eyereasoner.github.io/eyemind/examples/deck/complete-inspections-rq) (SPARQL 1.2) — ASK finds that the workshop records lack a passing inspection for one machine
- [Election tally](https://eyereasoner.github.io/eyemind/examples/deck/election-tally-le) (Logical English) — Each eligible voter's first ballot counts, spoiled votes are excluded and a tie gives two winners
- [Exact invoice totals and floating measurements](https://eyereasoner.github.io/eyemind/examples/deck/exact-decimals-srl) (SPARQL 1.2 RL) — Exact decimal invoice totals and division alongside binary64 double arithmetic
- [Inventory Invoice](https://eyereasoner.github.io/eyemind/examples/deck/inventory) (Logic Script) — An invoice from collected line totals
- [Library fines](https://eyereasoner.github.io/eyemind/examples/deck/library-fines-le) (Logical English) — Late fees and replacement costs are summed, counted and maximized per member, charging a damaged and lost loan once
- [Library loans over RDF data](https://eyereasoner.github.io/eyemind/examples/deck/library-loans-le) (Logical English) — Logical English rules over a library's loans in RDF find the overdue loan and the member to remind, with RDF dates and names
- [N3 delivery witnesses](https://eyereasoner.github.io/eyemind/examples/deck/witnesses-n3) (Notation3) — Deterministic Skolem IRIs give each paid order its own ready delivery record
- [N3 invoice collection](https://eyereasoner.github.io/eyemind/examples/deck/invoice-n3) (Notation3) — Notation3 collection totals invoices, including an empty invoice
- [N3 scoped negation](https://eyereasoner.github.io/eyemind/examples/deck/scoped-negation-n3) (Notation3) — Notation3 scoped negation waits for a derived order hold
- [One invoice per order](https://eyereasoner.github.io/eyemind/examples/deck/orders-srl) (SPARQL 1.2 RL) — Each order gets its own invoice with a customer and total
- [Restoring checkout after an outage](https://eyereasoner.github.io/eyemind/examples/deck/service-outage-recovery) (Logic Script) — Least-cost repairs that restore checkout through redundant providers and a dependency cycle
- [Shipping without a hold](https://eyereasoner.github.io/eyemind/examples/deck/closed-world-n3) (Notation3) — Paid orders ship when no hold is on record
- [State transitions](https://eyereasoner.github.io/eyemind/examples/deck/state-transitions) (Logic Script) — Account balances from an ordered event log
- [Stock across locations](https://eyereasoner.github.io/eyemind/examples/deck/inventory-srl) (SPARQL 1.2 RL) — Grouped stock records yield location counts, totals, minimums and maximums
- [The critical path of a house build](https://eyereasoner.github.io/eyemind/examples/deck/critical-path-le) (Logical English) — The critical path of a house build: earliest and latest starts through a maximum and a minimum, slack and critical tasks
- [The critical path of a release](https://eyereasoner.github.io/eyemind/examples/deck/critical-path-pl) (Prolog) — Tabled recursion over task dependencies finds a 23-day release schedule and its seven critical tasks
- [Three out of five](https://eyereasoner.github.io/eyemind/examples/deck/three-out-of-five-le) (Logical English) — A checklist qualifies submissions that meet at least three of its five criteria and ignores extra criteria in the record
- [When should the battery charge?](https://eyereasoner.github.io/eyemind/examples/deck/battery-dispatch) (Logic Script) — Cheapest four-slot battery schedule under energy and power limits
- [Which tasks determine the launch date?](https://eyereasoner.github.io/eyemind/examples/deck/critical-path-schedule) (Logic Script) — Earliest task times and every critical predecessor in a launch schedule
- [Which temperature evidence drives a quarantine?](https://eyereasoner.github.io/eyemind/examples/deck/cold-chain-recall) (Logic Script) — Conflicting temperature evidence, checkpoint filtering and a witnessed inspection task

## Policy, rights and privacy

- [A package holiday under two rulebooks](https://eyereasoner.github.io/eyemind/examples/deck/package-holiday) (Logic Script) — Package holiday cancellations under the tour operator's ODRL terms and the 2015 and revised EU Package Travel Directive
- [A research portal policy with ODRL and OWL 2 RL](https://eyereasoner.github.io/eyemind/examples/deck/research-portal-odrl) (RDF) — The research portal's ODRL/DPV policy as a snapshot, with OWL 2 RL deriving where each recipient is established
- [A research portal under two rulebooks](https://eyereasoner.github.io/eyemind/examples/deck/research-portal) (Logic Script) — A hospital research portal combines ODRL/DPV policy decisions with Digital Omnibus device consent and breach plans
- [A right to the value of personal data](https://eyereasoner.github.io/eyemind/examples/deck/data-value-right) (Logic Script) — A right to the value of personal data in the age of AI: how it fits existing EU law, and how it could become an autonomous right
- [Audited grants](https://eyereasoner.github.io/eyemind/examples/deck/audited-grants) (Logic Script) — A grant policy whose own proof and check report are read back as facts and audited, in the same language
- [Badge requests streamed as Jelly](https://eyereasoner.github.io/eyemind/examples/deck/badge-requests-le) (Logical English) — Badge requests streamed as Jelly are granted or refused, message by message, by Logical English rules that compare clearances with department requirements
- [Bezwaartermijn](https://eyereasoner.github.io/eyemind/examples/deck/bezwaartermijn-ln) (Logisch Nederlands) — Een bezwaartermijn van vier of zes weken met een controleerbare afleiding van de regelwerkversie en de voorrang van het bijzondere artikel
- [Bijstand in Diemen](https://eyereasoner.github.io/eyemind/examples/deck/bijstand-diemen-ln) (Logisch Nederlands) — Diemen vult een verlaging van 30 procent voor één maand in en het model berekent de uitkering zonder tussentijdse afronding
- [Breach notification](https://eyereasoner.github.io/eyemind/examples/deck/breach-notification-le) (Logical English) — GDPR Articles 33 and 34 decide which of four breaches need notices, and who breaches which article
- [British citizenship](https://eyereasoner.github.io/eyemind/examples/deck/british-citizenship-le) (Logical English) — Section 1 of the British Nationality Act 1981 grants citizenship by birth to a citizen or settled parent, or to a foundling unless the contrary is shown
- [Deelvoorwaarden met bewijs](https://eyereasoner.github.io/eyemind/examples/deck/deelvoorwaarden-bewijs-ln) (Logisch Nederlands) — Een kortingspas accepteert voor elke deelvoorwaarde berekende gegevens of een passende externe bewijsbevestiging
- [Delfour](https://eyereasoner.github.io/eyemind/examples/deck/delfour) (Logic Script) — A store scanner gives low-sugar advice from a signed, scoped insight, without learning the household's diabetes
- [Deontic Logic](https://eyereasoner.github.io/eyemind/examples/deck/deontic-logic) (Logic Script) — Obligations, prohibitions and compensation that does not erase a violation
- [Dog license](https://eyereasoner.github.io/eyemind/examples/deck/dog-license) (Logic Script) — A licensing threshold based on collected dog counts
- [Erfgrens in Amsterdam](https://eyereasoner.github.io/eyemind/examples/deck/erfgrens-amsterdam-ln) (Logisch Nederlands) — Een fictieve Amsterdamse regel geeft één meter binnen het postcodegebied en de landelijke modelregel geeft twee meter erbuiten
- [Evolvable trust](https://eyereasoner.github.io/eyemind/examples/deck/evolvable-trust-le) (Logical English) — Each data request of a growing music-streaming relationship is justified just in time under its own GDPR legal basis, while the same requests on the first visit are refused
- [Handicap card](https://eyereasoner.github.io/eyemind/examples/deck/handicap-card) (RDF) — One ODRL and SOTW snapshot allows Alice's handicap card and reports the conflict that blocks Bob's
- [Inheritance without a will](https://eyereasoner.github.io/eyemind/examples/deck/intestate-succession-le) (Logical English) — French intestate succession divides two estates by branch through represented, renouncing and unworthy heirs, gives the spouse a usufruct or a quarter, and checks that every share adds up
- [International data transfers](https://eyereasoner.github.io/eyemind/examples/deck/data-transfers-le) (Logical English) — GDPR Chapter V allows transfers on adequacy, assessed clauses or explicit consent, and finds a prohibited, a pending and an unfounded one
- [Mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobiliteitsdossiers-ln) (Logisch Nederlands) — Drie fictieve mobiliteitsdossiers met scores en één beoordelingsmodel voor een parkeerplaats en een EU-handicaptenkaart
- [Onbekende feiten](https://eyereasoner.github.io/eyemind/examples/deck/onbekende-feiten-ln) (Logisch Nederlands) — Een proefregister onderscheidt bevestigde afwezigheid van onbekende huur en toont wanneer een bekende waarde de uitkomst al bepaalt
- [Package holiday terms with ODRL and SHACL](https://eyereasoner.github.io/eyemind/examples/deck/package-holiday-odrl) (RDF) — A tour operator's ODRL cancellation terms as a snapshot, with SHACL checking the state of the world it reads
- [Permissions](https://eyereasoner.github.io/eyemind/examples/deck/permissions) (Logic Script) — Role permissions with exclusions
- [Policy Risk](https://eyereasoner.github.io/eyemind/examples/deck/policy-risk) (Logic Script) — Ranked findings with explanations and suggested mitigations
- [Proeftegemoetkoming](https://eyereasoner.github.io/eyemind/examples/deck/proeftegemoetkoming-ln) (Logisch Nederlands) — Een fictieve tegemoetkoming vult het inkomen aan tot een vaste grens en rekent exact in honderdsten van een eurocent
- [Research access with ODRL, OWL 2 RL and SKOS](https://eyereasoner.github.io/eyemind/examples/deck/research-access-odrl) (RDF) — OWL 2 RL derives consent status and SKOS maps local purposes to DPV before an ODRL snapshot decides three research requests
- [Research requests streamed to ODRL](https://eyereasoner.github.io/eyemind/examples/deck/research-requests-odrl) (RDF) — Research requests streamed as Jelly each get an ODRL report against policies in a Turtle background: one allowed, one awaiting duty evidence, one not applicable
- [Research scope and duties in ODRL](https://eyereasoner.github.io/eyemind/examples/deck/research-snapshot-odrl) (RDF) — An ODRL snapshot in Turtle checks a compound constraint over DPV purpose and data categories and looks for request-local duty evidence
- [Right to erasure](https://eyereasoner.github.io/eyemind/examples/deck/right-to-erasure-le) (Logical English) — GDPR Article 17 erases on request unless a retention period or a litigation hold applies, and Article 19 tells the recipients
- [Temporal policy conflicts](https://eyereasoner.github.io/eyemind/examples/deck/temporal-policy-conflicts-le) (Logical English) — Date windows, recurring access and coupled duration bounds give conflict, unknown and compatible verdicts for a manuscript negotiation
- [Withdrawing from an online purchase](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-le) (Logical English) — The EU Consumer Rights Directive dates seven withdrawal periods, excludes personalised, unsealed and performed orders, and sets refunds and their deadlines
- [Zorgtoeslag 2025](https://eyereasoner.github.io/eyemind/examples/deck/zorgtoeslag-2025-ln) (Logisch Nederlands) — Een fictief dossier voor 2025 leidt toetsingsinkomen en zorgtoeslag af uit verzekerings-, relatie- en belastinggegevens

## Puzzles, plans and routes

- [Alternatives](https://eyereasoner.github.io/eyemind/examples/deck/alternatives) (Logic Script) — Alternative routes, disjunction and once
- [Dijkstra](https://eyereasoner.github.io/eyemind/examples/deck/dijkstra) (Logic Script) — Dijkstra's shortest route over a cost-ordered queue, with every step checked
- [Dining philosophers](https://eyereasoner.github.io/eyemind/examples/deck/dining-philosophers-le) (Logical English) — Three chopstick schedules replay to completion, circular deadlock or a state that can continue
- [Eight queens](https://eyereasoner.github.io/eyemind/examples/deck/queens) (Logic Script) — Configurable N-queens search with diagonal constraints
- [Eulerian circuit](https://eyereasoner.github.io/eyemind/examples/deck/eulerian-circuit-le) (Logical English) — Reachability and even degrees decide which of three graphs has an Eulerian circuit
- [Four colours](https://eyereasoner.github.io/eyemind/examples/deck/four-color) (Logic Script) — Four-colouring the map of the European Union
- [GPS: goal-driven routes](https://eyereasoner.github.io/eyemind/examples/deck/gps) (Logic Script) — Goal-driven parallel sequences: routes to a goal state within duration, cost, belief and comfort limits
- [Knapsack Optimization](https://eyereasoner.github.io/eyemind/examples/deck/knapsack-optimization) (Logic Script) — The 0/1 knapsack problem: the most valuable pack within a weight limit
- [Monkey and bananas](https://eyereasoner.github.io/eyemind/examples/deck/monkey-bananas) (Logic Script) — Every plan of up to five moves that gets the monkey the bananas
- [Path discovery](https://eyereasoner.github.io/eyemind/examples/deck/path-discovery) (Logic Script) — Full airport network with configurable endpoints and maximum stopovers
- [Reachability](https://eyereasoner.github.io/eyemind/examples/deck/reachability) (Logic Script) — Finite closure in a graph containing a cycle
- [River crossing](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-le) (Logical English) — States as lists and a safety rule find both seven-crossing wolf, goat and cabbage plans
- [River crossing](https://eyereasoner.github.io/eyemind/examples/deck/river-crossing-pl) (Prolog) — A search with a negation as its loop check finds both seven-crossing wolf, goat and cabbage plans
- [Shortest Path](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path) (Logic Script) — Weighted paths and stratified minimum selection
- [Shortest paths](https://eyereasoner.github.io/eyemind/examples/deck/shortest-path-le) (Logical English) — Recursive routes over lists, bounded in length, keep both cheapest routes through a graph containing a cycle
- [The cheapest listed routes](https://eyereasoner.github.io/eyemind/examples/deck/dijkstra-srl) (SPARQL 1.2 RL) — Listed candidate routes receive total costs and the cheapest alternatives survive stratified negation
- [Tower of Hanoi](https://eyereasoner.github.io/eyemind/examples/deck/hanoi) (Logic Script) — Recursive construction of a disk-move sequence
- [Who Killed Aunt Agatha?](https://eyereasoner.github.io/eyemind/examples/deck/aunt-agatha) (Logic Script) — Who killed Aunt Agatha? A conclusion entailed by holding in every model of the premises
- [Wolf, goat and cabbage](https://eyereasoner.github.io/eyemind/examples/deck/wolf-goat-cabbage) (Logic Script) — The river crossing, with seven crossings shown to be minimal
- [Zebra](https://eyereasoner.github.io/eyemind/examples/deck/zebra) (Logic Script) — The zebra puzzle solved by narrowing five partially known houses

## Mathematics and computing

- [A greatest common divisor with coefficients](https://eyereasoner.github.io/eyemind/examples/deck/gcd-bezout-identity) (Logic Script) — Exact extended Euclidean certificates for positive, negative and zero inputs
- [A Turing Machine](https://eyereasoner.github.io/eyemind/examples/deck/turing) (Logic Script) — A Turing machine interpreter running a binary incrementer
- [Ackermann](https://eyereasoner.github.io/eyemind/examples/deck/ackermann) (Logic Script) — The Ackermann function through the hyperoperation sequence, exactly
- [Boolean minimization](https://eyereasoner.github.io/eyemind/examples/deck/boolean-minimization-le) (Logical English) — Prime implicants cover a four-input truth table with two minimum covers and a canonical first answer
- [Collatz](https://eyereasoner.github.io/eyemind/examples/deck/collatz) (Logic Script) — Parity-based recursive trajectories over a range of starts
- [Complex numbers](https://eyereasoner.github.io/eyemind/examples/deck/complex-le) (Logical English) — Complex pairs give exact integer powers, polar powers and logarithms, and inverse-trigonometric round trips
- [Count the same selection in two ways](https://eyereasoner.github.io/eyemind/examples/deck/binomial-vandermonde) (Logic Script) — Exact binomial coefficients and finite checks of Vandermonde and Pascal row sums
- [Euclid's algorithm](https://eyereasoner.github.io/eyemind/examples/deck/euclid-le) (Logical English) — Euclid's algorithm gives greatest common divisors and least common multiples, finds coprime pairs and reduces fractions
- [Expression Evaluation](https://eyereasoner.github.io/eyemind/examples/deck/expression-eval) (Logic Script) — Recursive expression graphs used in forward inference
- [Fibonacci](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci) (Logic Script) — Fast doubling for exact Fibonacci numbers, and the golden ratio
- [Fibonacci numbers](https://eyereasoner.github.io/eyemind/examples/deck/fibonacci-pl) (Prolog) — A tabled Prolog predicate answers each Fibonacci call once and confirms Cassini's identity at 300
- [Fit a line and explain when fitting fails](https://eyereasoner.github.io/eyemind/examples/deck/least-squares-regression) (Logic Script) — Straight-line fits from exact sufficient statistics, with explicit degenerate cases
- [Gaussian integers](https://eyereasoner.github.io/eyemind/examples/deck/gaussian-integers-le) (Logical English) — Euclid's algorithm in the complex plane finds Gaussian greatest common divisors with Bézout coefficients and splits 1009 and 2029 into sums of two squares
- [Goldbach](https://eyereasoner.github.io/eyemind/examples/deck/goldbach) (Logic Script) — Goldbach splits of every power of two up to 2^25
- [Gray code counter](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-counter-le) (Logical English) — A three-bit circuit traces a Gray code cycle, checks one-bit transitions and holds its state on low clock signals
- [Gray-codeteller](https://eyereasoner.github.io/eyemind/examples/deck/gray-code-teller-ln) (Logisch Nederlands) — Een drie-bits schakeling doorloopt een Gray-codecyclus, controleert overgangen van één bit en houdt haar toestand vast bij een laag kloksignaal
- [Group Inverse Uniqueness](https://eyereasoner.github.io/eyemind/examples/deck/group-inverse-uniqueness) (Logic Script) — Uniqueness of group inverses derived from the associativity, identity and inverse laws
- [Heron's formula](https://eyereasoner.github.io/eyemind/examples/deck/heron-theorem-le) (Logical English) — Heron's formula computes areas from side lengths, distinguishes flat and invalid triples and checks a squared-area identity exactly
- [Het algoritme van Euclides](https://eyereasoner.github.io/eyemind/examples/deck/euclides-ln) (Logisch Nederlands) — Het algoritme van Euclides geeft grootste gemene delers en kleinste gemene veelvouden, vindt relatief priemparen en vereenvoudigt breuken
- [Interval Relations](https://eyereasoner.github.io/eyemind/examples/deck/interval-relations) (Logic Script) — All thirteen interval relations and endpoint completion
- [Kaprekar's 6174](https://eyereasoner.github.io/eyemind/examples/deck/kaprekar) (Logic Script) — Every four-digit Kaprekar routine reaches 6174 within seven steps
- [Lists](https://eyereasoner.github.io/eyemind/examples/deck/lists) (Logic Script) — Concatenation, mapping and summation
- [Markov-chain steps](https://eyereasoner.github.io/eyemind/examples/deck/markov-chain-le) (Logical English) — Three-state probability weights evolve exactly over three steps after the transition rows pass validation
- [Peano](https://eyereasoner.github.io/eyemind/examples/deck/peano) (Logic Script) — Symbolic arithmetic, relational addition and a chained derivation
- [Peasant Arithmetic](https://eyereasoner.github.io/eyemind/examples/deck/peasant) (Logic Script) — Peasant multiplication and exponentiation by halving and doubling
- [Pell solutions beyond machine-sized integers](https://eyereasoner.github.io/eyemind/examples/deck/pell-equation) (Logic Script) — Exact Pell solutions through step 50, checked against the defining equation
- [Polynomial Roots](https://eyereasoner.github.io/eyemind/examples/deck/polynomial) (Logic Script) — Complex roots of polynomials up to degree 4 by Cardan and Lagrange
- [Recover four data bits after one bit flips](https://eyereasoner.github.io/eyemind/examples/deck/hamming-code) (Logic Script) — Parity syndromes and correction of a single flipped bit in Hamming(7,4)
- [Squares](https://eyereasoner.github.io/eyemind/examples/deck/squares) (Logic Script) — A forward rule computes exact squares of three supplied integers
- [Strings](https://eyereasoner.github.io/eyemind/examples/deck/strings) (Logic Script) — Text construction and Unicode inspection
- [Symbolic Derivative](https://eyereasoner.github.io/eyemind/examples/deck/symbolic-derivative) (Logic Script) — Symbolic differentiation of structured formulas by the sum, product, quotient, power and chain rules
- [The fundamental theorem of algebra](https://eyereasoner.github.io/eyemind/examples/deck/fundamental-theorem-of-algebra-le) (Logical English) — Exact synthetic division counts roots with multiplicity, and Newton's method finds four floating-point approximations for x⁴ + 0.5
- [The fundamental theorem of arithmetic](https://eyereasoner.github.io/eyemind/examples/deck/fundamental-theorem-of-arithmetic-le) (Logical English) — Trial division finds prime powers, reconstructs the original integer and counts its positive divisors, including for 3⁴⁰
- [The Pythagorean theorem](https://eyereasoner.github.io/eyemind/examples/deck/pythagoras-le) (Logical English) — The Pythagorean theorem sorts triangles into right-angled, acute and obtuse, finds whole hypotenuses, and generates and counts primitive triples with Euclid's formula
- [The Sieve of Eratosthenes](https://eyereasoner.github.io/eyemind/examples/deck/sieve) (Logic Script) — The sieve of Eratosthenes over an explicit list of integers
- [The zeta function](https://eyereasoner.github.io/eyemind/examples/deck/zeta) (Logic Script) — Exact Bernoulli numbers give zeta at the negative and even integers, and Borwein's series over complex terms finds zeros on Riemann's critical line
- [Type Inference](https://eyereasoner.github.io/eyemind/examples/deck/type-inference) (Logic Script) — Typing rules for a small expression language, run as a checker
- [Zeros on the critical line](https://eyereasoner.github.io/eyemind/examples/deck/zeta-zeros) (Logic Script) — Exact interval arithmetic proves sign changes of Hardy's Z, so the first three zeros of zeta lie on Riemann's critical line

## People and places

- [A family with OWL 2 RL](https://eyereasoner.github.io/eyemind/examples/deck/family-owl2rl) (RDF) — OWL 2 RL chains infer grandparents and functional properties expose a sameAs/differentFrom conflict
- [A Skolem mother for each person](https://eyereasoner.github.io/eyemind/examples/deck/existential-n3) (Notation3) — Skolem mother IRIs and reciprocal child relations for each person
- [A trade inside a list](https://eyereasoner.github.io/eyemind/examples/deck/good-cobbler-srl) (SPARQL 1.2 RL) — RDF list patterns extract a trade from a structured description
- [A Unicode directory](https://eyereasoner.github.io/eyemind/examples/deck/strings-srl) (SPARQL 1.2 RL) — Directory listings, initials and language information from Unicode names
- [Age](https://eyereasoner.github.io/eyemind/examples/deck/age) (Logic Script) — Calendar-year and elapsed-day age checks at an explicit reference date
- [Ancestry by forward closure](https://eyereasoner.github.io/eyemind/examples/deck/family-srl) (SPARQL 1.2 RL) — Recursive forward ancestry over a three-generation family tree
- [Ancestry on demand](https://eyereasoner.github.io/eyemind/examples/deck/family-recursion-n3) (Notation3) — Recursive backward ancestry selected by a query
- [Completing route distances](https://eyereasoner.github.io/eyemind/examples/deck/distances-srl) (SPARQL 1.2 RL) — Missing kilometre distances are converted from miles without replacing base data
- [Counting airports with scheduled service](https://eyereasoner.github.io/eyemind/examples/deck/scheduled-airports-rq) (SPARQL 1.2) — California airports with scheduled service are counted by size in a public OurAirports dataset of more than 100,000 triples
- [Cousins across family branches](https://eyereasoner.github.io/eyemind/examples/deck/family-cousins-srl) (SPARQL 1.2 RL) — Bounded generations and inherited branch labels identify cousins across a family tree
- [Easter](https://eyereasoner.github.io/eyemind/examples/deck/easter) (Logic Script) — Easter Sunday by the anonymous Gregorian algorithm, 2021 to 2050
- [Family cousins](https://eyereasoner.github.io/eyemind/examples/deck/family-cousins) (Logic Script) — Generations, family branches and cousin relationships
- [French cities](https://eyereasoner.github.io/eyemind/examples/deck/french-cities-n3) (Notation3) — French cities that can reach Nantes through one-way links and explicit schema rules
- [Grandparents and reverse links](https://eyereasoner.github.io/eyemind/examples/deck/property-paths-srl) (SPARQL 1.2 RL) — Sequential and inverse property paths derive grandparent and child-to-parent links
- [N3 family queries](https://eyereasoner.github.io/eyemind/examples/deck/family-n3) (Notation3) — Notation3 backward ancestry and log:query compiled to Logic Script
- [People with OWL 2 RL](https://eyereasoner.github.io/eyemind/examples/deck/people-owl2rl) (RDF) — OWL 2 RL includes RDFS class and property rules to infer people's types and a broader contact relation
- [Ranking managers with a SPARQL query](https://eyereasoner.github.io/eyemind/examples/deck/org-chart-rq) (SPARQL 1.2) — A SPARQL 1.2 query counts the people under each manager through the reporting line and ranks the top three
- [Staffing a project with a SPARQL query](https://eyereasoner.github.io/eyemind/examples/deck/staffing-rq) (SPARQL 1.2) — A SPARQL 1.2 query finds the Rust developers available for a project, with their manager when recorded and their team
- [The Good Cobbler](https://eyereasoner.github.io/eyemind/examples/deck/good-cobbler) (Logic Script) — Trade-specific classification from structured descriptions
- [Validate a directory](https://eyereasoner.github.io/eyemind/examples/deck/people-shacl) (RDF) — SHACL reports a missing name and an underage directory entry with standard validation results

## Linked data and evidence

- [A named graph inside a message](https://eyereasoner.github.io/eyemind/examples/deck/message-provenance-n3) (Notation3) — Reporters and named-graph readings join within each message without crossing its boundary
- [A reviewed claim](https://eyereasoner.github.io/eyemind/examples/deck/nested-triple-term-n3) (Notation3) — Nested RDF 1.2 triple terms: one pattern reaches the triple inside a claim inside a review
- [A time and identifiers for each order](https://eyereasoner.github.io/eyemind/examples/deck/execution-identifiers-srl) (SPARQL 1.2 RL) — Orders share one execution time and receive distinct UUID IRIs and strings
- [A transport thesaurus](https://eyereasoner.github.io/eyemind/examples/deck/thesaurus-skos) (RDF) — SKOS closes concept hierarchies, exact mappings and ordered collection membership
- [Accepting a claim](https://eyereasoner.github.io/eyemind/examples/deck/triple-term-n3) (Notation3) — An RDF 1.2 triple term: a claim names a triple without asserting it, and accepting the claim asserts it
- [Accepting a named-graph claim](https://eyereasoner.github.io/eyemind/examples/deck/trig-triple-term-n3) (Notation3) — A triple term inside a named graph, asserted in a formula named for the graph that holds the claim
- [Ancestors in a named graph](https://eyereasoner.github.io/eyemind/examples/deck/trig-named-graph-n3) (Notation3) — Ancestors derived within a TriG named graph, each conclusion kept in its named-graph formula
- [Choosing between reports](https://eyereasoner.github.io/eyemind/examples/deck/annotated-claims-n3) (Notation3) — Conflicting RDF 1.2 annotated claims ranked by confidence and trust, with typed literals read as numbers
- [Counting species with a query over OWL 2 RL](https://eyereasoner.github.io/eyemind/examples/deck/species-rq) (SPARQL 1.2) — A SPARQL 1.2 query counts the animals of each class on the graph OWL 2 RL entails from a small taxonomy
- [Describing quoted graphs with lists](https://eyereasoner.github.io/eyemind/examples/deck/graph-term-emulation-srl) (SPARQL 1.2 RL) — Closed lists of quoted triples yield graph metadata through recursive list traversal
- [Exact OWL numeric values](https://eyereasoner.github.io/eyemind/examples/deck/datatypes-owl2rl) (RDF) — OWL exact numeric values substitute across lexical forms and an invalid byte range yields a conflict
- [In welke graaf staat Milans loopscore?](https://eyereasoner.github.io/eyemind/examples/deck/benoemde-grafen-ln) (Logisch Nederlands) — Logisch Nederlands leest de oorspronkelijke en gecorrigeerde loopscore met hun graafnamen uit TriG
- [Joining a graph and its reporter](https://eyereasoner.github.io/eyemind/examples/deck/trig-graph-join-n3) (Notation3) — Data about a named graph in the default graph joined with data inside that graph
- [Labels that keep their direction](https://eyereasoner.github.io/eyemind/examples/deck/directional-language-n3) (Notation3) — RDF 1.2 directional language strings keep their base direction through a display rule
- [Messages keep their boundaries](https://eyereasoner.github.io/eyemind/examples/deck/message-boundaries-n3) (Notation3) — Ordered RDF Messages preserve an empty heartbeat and distinguish reused blank-node labels
- [Ontology competency questions](https://eyereasoner.github.io/eyemind/examples/deck/ontology-questions-le) (Logical English) — Class and property declarations in RDF generate structured competency questions and expected answer shapes
- [OWL Property Chain](https://eyereasoner.github.io/eyemind/examples/deck/owl-property-chain) (Logic Script) — A property chain declared as data, followed by one general rule
- [Preparing a public library catalog](https://eyereasoner.github.io/eyemind/examples/deck/public-catalog-rq) (SPARQL 1.2) — CONSTRUCT publishes public library records as RDF and includes online copies where available
- [Reading a nested collection](https://eyereasoner.github.io/eyemind/examples/deck/collection-nesting-srl) (SPARQL 1.2 RL) — Property paths read nested RDF lists and a blank node property
- [Sliding-window message repair](https://eyereasoner.github.io/eyemind/examples/deck/sliding-window-repair-le) (Logical English) — Three-message windows track entry and expiry, retain a priority tie as unresolved and resolve a later conflict
- [Strong links and their sources](https://eyereasoner.github.io/eyemind/examples/deck/provenance-srl) (SPARQL 1.2 RL) — Strong annotated links yield connections and source-attributed triple terms
- [Wat beweert het rapport?](https://eyereasoner.github.io/eyemind/examples/deck/geciteerd-rapport-ln) (Logisch Nederlands) — Logisch Nederlands zoekt een bewering binnen een geciteerd rapport en leest de geregistreerde loopscore uit de gegevens buiten het citaat
- [What does the report claim?](https://eyereasoner.github.io/eyemind/examples/deck/quoted-report-le) (Logical English) — Logical English finds a claim inside a quoted report and reads the recorded score from the outer data
- [Which graph reported Milan's score?](https://eyereasoner.github.io/eyemind/examples/deck/named-graphs-le) (Logical English) — Logical English reads the original and corrected walking scores with their TriG graph names attached
- [Who borrowed which book?](https://eyereasoner.github.io/eyemind/examples/deck/library-n3) (Notation3) — A catalog in RDF/XML and loans in JSON-LD joined by N3 rules into who borrowed which title and which loans are overdue
- [Who stated it, and when?](https://eyereasoner.github.io/eyemind/examples/deck/annotation-n3) (Notation3) — An RDF 1.2 annotation: an asserted triple recovered with the reifier that records who stated it and when
- [Who supplied a statement?](https://eyereasoner.github.io/eyemind/examples/deck/annotation-evidence-srl) (SPARQL 1.2 RL) — A named reifier links an asserted statement to its author and recording date

## Science and measurements

- [ABO blood groups](https://eyereasoner.github.io/eyemind/examples/deck/blood-groups-le) (Logical English) — ABO blood groups give each person's possible genotypes and a child's possible types, and exclude the men who cannot be a child's father
- [An alert belongs to one observation](https://eyereasoner.github.io/eyemind/examples/deck/message-alerts-n3) (Notation3) — Independent sensor messages raise an alert only for the observation above the temperature threshold
- [Balkbuiging](https://eyereasoner.github.io/eyemind/examples/deck/balkbuiging-ln) (Logisch Nederlands) — Vier illustratieve balken vergelijken hun buigspanning exact met een grens door kruiselings te vermenigvuldigen
- [Bayes Diagnosis](https://eyereasoner.github.io/eyemind/examples/deck/bayes-diagnosis) (Logic Script) — Normalized probabilities for illustrative printer faults
- [Beam bending](https://eyereasoner.github.io/eyemind/examples/deck/beam-bending-le) (Logical English) — Four illustrative beams compare bending stresses with a limit using exact cross-multiplication
- [Checking for a reviewed temperature](https://eyereasoner.github.io/eyemind/examples/deck/reviewed-measurement-rq) (SPARQL 1.2) — ASK checks whether an accepted review names a recorded temperature using an RDF 1.2 triple term
- [Composed QUDT units](https://eyereasoner.github.io/eyemind/examples/deck/composed-units-qudt) (RDF) — QUDT composes units from factor units, prefixes and prefixed names, normalizes any dimension to SI and reports a currency
- [Control System](https://eyereasoner.github.io/eyemind/examples/deck/control-system) (Logic Script) — Feedforward and nonlinear feedback commands for two actuators
- [Correcting a published reading](https://eyereasoner.github.io/eyemind/examples/deck/correct-reading-ru) (SPARQL Update) — A station correction replaces a temperature in the current graph and records the previous reading in a history graph
- [Evolving research evidence](https://eyereasoner.github.io/eyemind/examples/deck/research-evidence-le) (Logical English) — Dated study reports and a correction change the assessment of a cool-roof hypothesis while preserving what each earlier review could conclude
- [Exoplanet validation](https://eyereasoner.github.io/eyemind/examples/deck/exoplanet-validation-le) (Logical English) — Four screening models compare fictional transit candidates and show how occurrence rates, false positives and stricter thresholds change verdicts
- [Field nitrogen balance](https://eyereasoner.github.io/eyemind/examples/deck/field-nitrogen-balance-le) (Logical English) — Four fields get nitrogen budgets and tolerance-band verdicts, with a higher loss fraction giving the sandy field the largest modeled leaching index
- [Leg Length Discrepancy](https://eyereasoner.github.io/eyemind/examples/deck/lldm) (Logic Script) — Leg length discrepancy measured from radiograph landmarks, with an alarm and its reason
- [Local units with QUDT](https://eyereasoner.github.io/eyemind/examples/deck/local-units-qudt) (RDF) — Units added in the input: a local alias of a QUDT unit by owl:sameAs and a Réaumur scale QUDT lacks
- [Molaire massa](https://eyereasoner.github.io/eyemind/examples/deck/molaire-massa-ln) (Logisch Nederlands) — Molaire massa’s exact opgeteld uit atoommassa’s, het aandeel van elk element in promille, en de zwaarste en lichtere verbindingen
- [Molar masses](https://eyereasoner.github.io/eyemind/examples/deck/molar-mass-le) (Logical English) — Molar masses summed exactly from atomic weights, each element's share per mille, and the heaviest and lighter compounds
- [Normalize, then validate](https://eyereasoner.github.io/eyemind/examples/deck/measurement-shacl) (RDF) — QUDT converts speed readings before SHACL checks a sequence path against a numeric limit
- [QUDT quantities](https://eyereasoner.github.io/eyemind/examples/deck/quantities-qudt) (RDF) — QUDT normalizes CDT literals, Fahrenheit, decibels and a locally defined length unit
- [Sensor messages become SOSA observations](https://eyereasoner.github.io/eyemind/examples/deck/observations-owl2rl) (RDF) — Streamed sensor messages each yield the SOSA triples an output contract asks for, through rules specialized once to the shape of the messages
- [Shapes plan the rules for sensor messages](https://eyereasoner.github.io/eyemind/examples/deck/shape-planning-owl2rl) (RDF) — SHACL input and output shapes let streamed sensor messages run rules specialized before the first message and yield only the SOSA triples asked for
- [Stikstofdioxide per uur](https://eyereasoner.github.io/eyemind/examples/deck/stikstofdioxide-ln) (Logisch Nederlands) — Uurwaarden van stikstofdioxide als SPARQL CDT-map met null voor een ontbrekend uur geven overschrijdingen van de uurgrenswaarde, de hoogste waarde en verklaarde en onverklaarde gaten
- [Superdense Coding](https://eyereasoner.github.io/eyemind/examples/deck/superdense-coding) (Logic Script) — Superdense coding in discrete quantum theory, with interference as odd path counts
- [Teleportation](https://eyereasoner.github.io/eyemind/examples/deck/teleportation) (Logic Script) — Quantum teleportation in discrete quantum theory, checked for every state and outcome
- [Weather readings in and out of Jelly](https://eyereasoner.github.io/eyemind/examples/deck/readings-skos-qudt) (RDF) — Weather readings streamed as Jelly are normalized to SI units and placed in a SKOS hierarchy by rules that SHACL shapes specialize, and written back as Jelly
