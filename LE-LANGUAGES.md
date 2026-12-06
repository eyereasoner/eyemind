# Languages of a Logical English document

The first sentence of a `.le` document selects its language. Match the opening
words without regard to case. Comments may precede the declaration. English
is the default for documents without a declaration.

| Language | Opening sentence |
| --- | --- |
| Logical English | `the target language is: prolog.` |
| Logisch Nederlands | `de doeltaal is: prolog.` |
| Português Lógico | `a linguagem alvo é: prolog.` |
| Español Lógico | `el lenguaje objetivo es: prolog.` |
| Français Logique | `la langue cible est: prolog.` |
| Italiano Logico | `il linguaggio obiettivo è: prolog.` |
| Logisches Deutsch | `die Zielsprache ist: prolog.` |

A run uses one language for all its `.le` documents, including its resources
and scenario files. Files without a declaration inherit that language. The
five localized grammars below use the [Logical English reference](https://eyereasoner.github.io/eyemind/LE-SPEC)
for term, template, rule, query and output semantics. The Dutch grammar
follows in [Logisch Nederlands](#logisch-nederlands).

The declarations and vocabulary follow the published program syntax of
Logical English 2. eyemind compiles the program to Logic Script. Logic Script
defines the meaning of the result, and its checker verifies a proof against
that compiled program. [Logical English 2 language guide](https://github.com/LogicalContractsOrg/LogicalEnglish2/blob/main/docs/user/guide/languages.md) ·
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC)

## Sections and sentences

These are the main section forms. Write a colon after a section heading and
a full stop after a sentence. A place in a template is a phrase between
asterisks. Authors supply the words of their templates.

| Section | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- |
| Templates | `os modelos são` | `las plantillas son` | `les modèles sont` | `i modelli sono` | `die Vorlagen sind` |
| Functions | `as funções são` | `las funciones son` | `les fonctions sont` | `le funzioni sono` | `die Funktionen sind` |
| Constants | `as constantes são` | `las constantes son` | `les constantes sont` | `le costanti sono` | `die Konstanten sind` |
| Knowledge base | `a base de conhecimento NAME inclui` | `la base de conocimiento NAME incluye` | `la base de connaissances NAME comprend` | `la base di conoscenza NAME include` | `die Wissensbasis NAME enthält` |
| Ontology | `a ontologia é` | `la ontología es` | `la taxonomie est` | `la tassonomia è` | `die Ontologie ist` |
| Scenario | `cenário NAME é` | `escenario NAME es` | `scénario NAME est` | `scenario NAME è` | `Szenario NAME ist` |
| Query | `consulta NAME é` | `consulta NAME es` | `requête NAME est` | `interrogazione NAME è` | `Abfrage NAME ist` |
| Expected answers | `NAME espera respostas` | `NAME espera respuestas` | `NAME attend les réponses` | `NAME attende risposte` | `NAME erwartet die Antworten` |

Expected answers are followed by a list of sentences in a scenario, as in
`aptos espera respostas ["Alice está apta"].`. A mismatch is reported under
that scenario's query. Query answers use the words of the query with the
values substituted for its variables.

| Rule form | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- |
| If | `se` | `si` | `si` | `se` | `wenn`, `falls` |
| Only if | `apenas se` | `solo si` | `seulement si` | `solo se` | `nur wenn` |
| And / or | `e` / `ou` | `y` / `o` | `et` / `ou` | `e` / `o` | `und` / `oder` |
| Negation | `não é o caso que` | `no es el caso que` | `il est faux que` | `non è il caso che` | `es ist nicht der Fall, dass` |
| Universal | `para todos os casos em que` … `é o caso que` | `para todos los casos en que` … `es el caso que` | `pour tous les cas où` … `il est avéré que` | `per tutti i casi in cui` … `è il caso che` | `für alle Fälle, in denen` … `gilt, dass` |
| Nested sentence marker | `que` | `que` | `que` | `che` | `dass` |

The same indentation rules apply in each language. An indefinite article
introduces a named variable phrase, a definite article refers back to it,
and a question word introduces a variable in a query.

| Example | Introduce | Refer back | Query |
| --- | --- | --- | --- |
| Português | `uma pessoa` | `a pessoa` | `qual pessoa` |
| Español | `una persona` | `la persona` | `qué persona` |
| Français | `une personne` | `la personne` | `quelle personne` |
| Italiano | `una persona` | `la persona` | `quale persona` |
| Deutsch | `eine Person` | `die Person` | `welche Person` |

In a fact or in a rule's conclusion, the word for *some* says that something
exists, as `some` does in English: `algum` or `alguma`, `algún` or `alguna`,
`quelque`, `qualche`, and `irgendein`, `irgendeine` or `einige`. A variable it
introduces that no condition binds is a witness of its own, and an answer
writes it with the same words, as in `quelque personne aime les chats.`
[Facts and rules](https://eyereasoner.github.io/eyemind/LE-SPEC#facts-and-rules)

For example, save this as `mortel.le` and run `eyemind mortel.le`.

```text
la langue cible est: prolog.

les modèles sont:
    *une personne* est humaine.
    *une personne* est mortelle.

la base de connaissances exemple comprend:
    une personne est mortelle
        si la personne est humaine.
    Hypatie est humaine.

requête mortels est: quelle personne est mortelle.
```

```text
% requête mortels
Hypatie est mortelle.
```

## Values and conditions

Portuguese, Spanish, French, Italian and German use a comma as the decimal
separator and periods in groups of three digits for thousands. Thus
`1.250,5` is one thousand two hundred fifty and a half. Use a space after
a list comma between numbers, as in `[1, 5]`. Numbers substituted into
answers omit thousands separators and use a decimal comma. Dates can be
written `2026-03-02`. German also reads `02.03.2026`. Dates substituted into
answers use the year-first form. English and Dutch follow the number
syntax of their own references.

The symbolic comparison and arithmetic operators are the same in all
languages. Localized built-in templates include equality, numeric and date
comparisons, days after a date and list membership. For example, write
`é superior a`, `es superior a`, `est supérieur à`, `è superiore a`, or
`ist größer als` for a numeric greater-than test. French reads elided
articles and prepositions such as `l'élève` and `d'une personne`; Italian
also reads forms such as `l'allievo` and `un'amica`.

| Sum example | Condition begins with |
| --- | --- |
| `um total é a soma de cada valor` | `tal que` |
| `un total es la suma de cada valor` | `tal que` |
| `un total est la somme de chaque valeur` | `tel que` |
| `un totale è la somma di ogni valore` | `tale che` |
| `eine Summe ist die Summe von jedem Betrag` | `so dass` |

Count, average, minimum, maximum and list collection use the same structure.
Collections and proof checking have the meaning defined by the Logical
English reference.

## German clauses

Write templates as main clauses. A condition can use the template's word
order or move the fixed verb immediately after its first place to the end.
For example, `*ein Kind* spielt an *einem Datum*` also matches
`das Kind an dem Datum spielt`. A supported separable prefix and the verb
are joined at the end of the condition, as in `die Nachricht ankommt` for
`*eine Nachricht* kommt an`. A comma before the rule's `wenn` or `falls`
is allowed. A `nicht` or `nicht mehr` that occupies a place can negate a
condition when removing it yields a template sentence.

Definite references can share a variable across changes in article and
case, as in `eine andere Person` and `der anderen Person`. The reader tries
the exact phrase first, then common qualifier and noun endings. A variable
id such as `P` makes a reference explicit. A genitive place such as
`*eines Kindes*` also accepts `von Ben`. Contractions such as `am` and
`im` can match their expanded forms. Before a date, `am` can fill
`an *einem Datum*`.

## Running a document

`eyemind source.le` writes answers in the declared language. The playground
uses the declaration for syntax coloring while editing and for the answer
pane. The example catalogue has programs and decks in the supported languages.
[Logical English examples](https://eyereasoner.github.io/eyemind/examples/#logical-english-in-several-languages)

The `--program`, `--proof`, `--check-proof` and `--prove-and-check`
options use the ordinary Logic Script program and proof formats for every
language. `--explain` fills the source templates with the values from the
checked proof.

## Logisch Nederlands

Logisch Nederlands (LN) is een gecontroleerde taal voor feiten, regels en
vragen. eyemind leest `.le`-bestanden die beginnen met
`de doeltaal is: prolog.` en compileert ze naar Logic Script
(LS) met dezelfde compiler als Logical English (LE). Deze referentie
beschrijft de Nederlandse schrijfwijzen die eyemind ondersteunt. De
betekenis van een gecompileerd programma ligt vast in de specificatie van
Logic Script. [Logical English](https://eyereasoner.github.io/eyemind/LE-SPEC)
· [Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC)

De Engelstalige gids [Logical English in seven languages](https://eyereasoner.github.io/eyemind/guides/logical-english)
volgt ook een Nederlands voorbeeld, de mobiliteitsdossiers.

- [Een eerste document](#een-eerste-document)
- [Documenten en secties](#documenten-en-secties)
- [Sjablonen en waarden](#sjablonen-en-waarden)
- [Feiten, regels en voorwaarden](#feiten-regels-en-voorwaarden)
- [Rekenen, datums en lijsten](#rekenen-datums-en-lijsten)
- [Scenario’s en vragen](#scenarios-en-vragen)
- [RDF-gegevens](#rdf-gegevens)
- [Bronnen, aannames en wijzigingen](#bronnen-aannames-en-wijzigingen)
- [Compilatie naar Logic Script](#compilatie-naar-logic-script)
- [Antwoorden, uitleg en bewijzen](#antwoorden-uitleg-en-bewijzen)
- [Gebruik vanuit JavaScript](#gebruik-vanuit-javascript)

### Een eerste document

Dit programma trekt uit één score een conclusie over dossier-Milan.

```text
de doeltaal is: prolog.

de sjablonen zijn:
    *een dossier* heeft een loopscore van *een score*.
    *een dossier* haalt de loopdrempel.

de kennisbank mobiliteit bevat:
    dossier-Milan heeft een loopscore van 4.

    een dossier haalt de loopdrempel
        als het dossier heeft een loopscore van een score
        en de score is groter dan of gelijk aan 3.

vraag loopdrempel is:
    welk dossier haalt de loopdrempel.
```

Bewaar het programma als `loopscore.le` en voer `eyemind loopscore.le` uit.
Het antwoord vult `welk dossier` in met de gevonden naam.

```text
% vraag loopdrempel
dossier-Milan haalt de loopdrempel.
```

### Documenten en secties

Een document bestaat uit secties. Een sectiekop eindigt op `:`, een zin
op een punt gevolgd door witruimte of het einde van het bestand. Zinnen mogen
over meerdere regels lopen. `%` en `#` beginnen commentaar tot het einde
van de regel. `/* ... */` markeert een blok commentaar.

| Sectiekop | Inhoud |
| --- | --- |
| `de sjablonen zijn:`, `de predicaten zijn:` | Sjablonen, gescheiden door punten of door komma’s aan het einde van een regel of vóór een plaats. |
| `de functies zijn:` | Sjablonen die eindigen op `is *een waarde*`. |
| `de kennisbank NAAM bevat:` | Feiten en regels die voor alle scenario’s gelden. |
| `de ontologie is:` | Soorten en hun relaties, zoals `een student is een persoon.` |
| `de constanten zijn:` | Benoemde waarden, zoals `het tarief is 5.` |
| `de kennisbank NAAM bevat deze bronnen:` | Bestanden die hun sjablonen, feiten, regels, ontologie en constanten leveren. |
| `de kennisbank NAAM bevat deze scenario-bestanden:` | Bestanden die ook hun scenario’s en vragen leveren. |
| `scenario NAAM is:` | Feiten, regels en verwachte antwoorden voor één scenario. |
| `vraag NAAM is:` | Eén zin met de voorwaarden van de vraag. |
| `de prefixen zijn:`, `de RDF-eigenschappen zijn:` | IRI-prefixen en koppelingen tussen RDF-eigenschappen en sjablonen. |

Secties mogen in elke volgorde staan. De compiler verzamelt eerst de
sjablonen. Meerdere `.le`-bestanden op de opdrachtregel vormen samen één
document. Een bron- of scenariolijst bevat bestandsnamen gescheiden door
komma’s en eindigt op een punt. Relatieve paden vertrekken vanuit het
bestand dat ze noemt. De extensie `.le` mag wegvallen. Een bron wordt één
keer gelezen en een keten van insluitingen mag maximaal vijf stappen lang
zijn. De opdrachtregel kan ook HTTP(S)-bronnen lezen. Een regel mag een
label krijgen met `regel NAAM:` ervoor.

### Sjablonen en waarden

Een sjabloon bestaat uit vaste woorden en plaatsen. Asterisken bakenen
een plaats af. Het sjabloon
`*een dossier* heeft voor *een onderdeel* een score van *een score*`
heeft drie plaatsen in de volgorde dossier, onderdeel en score. De
compiler maakt er een relatie van waarvan de naam de vaste
woorden met underscores verbindt. De woorden in een plaats geven alleen
haar naam. Een lidwoord vooraan, zoals `een` of `de`, telt niet mee.
Verschillende patronen die dezelfde
relatienaam met hetzelfde aantal argumenten opleveren, geven een fout.

Bij het kiezen van een sjabloon vergelijkt eyemind vaste woorden zonder
onderscheid tussen hoofdletters en kleine letters. Een plaats na `dat`
kan zelf een zin bevatten. Zulke sjablonen krijgen voorrang, gevolgd door
de sjablonen met de meeste vaste woorden. Bij gelijkstand komen de
gedeclareerde sjablonen vóór de ingebouwde. Elke plaats moet een geldige
waarde, variabele of zin bevatten. Een foutmelding geeft de bronregel van
een zin waarvoor de compiler geen sjabloon vindt.

| Schrijfwijze | Betekenis in een plaats |
| --- | --- |
| `een dossier`, `elk dossier`, `elke score`, `welk dossier`, `welke score` | Introduceert een variabele. Dezelfde woordgroep verwijst binnen de clausule naar dezelfde variabele. |
| `het dossier`, `de score` | Verwijst naar de variabele met die naam. Een bepaalde woordgroep zonder zo’n variabele is een naam, zoals `de blauwe kaart`. |
| `dossier` zonder lidwoord | Verwijst naar een variabele als de spelling overeenkomt met de introductie, inclusief hoofdletters en kleine letters. Spaties en underscores zijn uitwisselbaar in variabelenamen. |
| `een dossier D`, daarna `D` | Geeft de variabele een naam die ook op zichzelf bruikbaar is. Een losse hoofdletter, eventueel met cijfers, kan zelf een variabele zijn in een regel of vraag. |
| `*een dossier*`, daarna `*het dossier*` | Schrijft een variabele expliciet met asterisken. De vorm werkt overal waar een waarde past, ook in een vergelijking of formule, zoals `*de score* * 2 > 5`. |
| `enig persoon`, `enige score` | In een feit of in de conclusie van een regel: er bestaat er een. Een variabele die geen voorwaarde bindt, wordt een eigen getuige, en een antwoord schrijft die met dezelfde woorden, zoals `enig persoon houdt van katten.` |
| `wat`, `wie`, `wanneer`, `waar`, `welk`, `welke` | Introduceert op zichzelf een variabele. |
| `loopafstand`, `"gebruik van vervoer"` | Een naam of tekst. Aanhalingstekens maken de hele inhoud één waarde. |
| `4`, `-2`, `3.5`, `1e3` | Een geheel getal, een exact decimaal getal of een drijvendekommagetal. |
| `ja`, `nee` | Een booleaanse waarde. `"ja"` en `"nee"` zijn tekst. |
| `2026-03-04`, `[2, 3, 4]` | Een kalenderdatum of een lijst van waarden. |
| `het tarief` | De waarde van de gelijknamige constante, tenzij een variabele in de clausule die naam heeft. |

Een plaatsnaam zoals `een score` maakt de waarde leesbaar. Numerieke of
andere vereisten schrijf je als voorwaarden. In een document zonder
asterisken kan een sjabloon dat met `een` begint ook de korte vorm
`een dossier heeft een score` gebruiken. Elke `een` met het woord erna
vormt dan een plaats. Zodra één sjabloon van het document asterisken
heeft, is `een` in de andere sjablonen een gewoon woord. Een tweede formulering van hetzelfde sjabloon kan
volgen na `; synoniem`, met de plaatsen in dezelfde volgorde.

Het ingebouwde sjabloon `*een zaak* is een *soort*`, ook geschreven als
`*een zaak* is van het type *soort*`, gebruikt de relatie `is_a`. De
soort is een naam, tenzij een vraag haar opent met bijvoorbeeld
`welke soort`. In de ontologiesectie zegt `een student is een persoon.` iets
over de soorten `student` en `persoon`. Wie een student is, is daardoor
ook een persoon.

### Feiten, regels en voorwaarden

Een feit stelt een zin van een sjabloon. Een feit met een variabele geldt
voor elke waarde van die variabele. Een regel bestaat uit een conclusie,
`als` en een of meer voorwaarden. De conclusie volgt wanneer de
voorwaarden gelden. Afzonderlijke regels voor dezelfde conclusie geven
alternatieve manieren om haar af te leiden.

`en` en `of` verbinden voorwaarden. Diepere inspringing groepeert nauwer.
Op hetzelfde niveau leest eyemind van boven naar beneden. Twee opeenvolgende
regels tekst met elk een voorwaarde krijgen impliciet `en` als er geen
verbindingswoord staat. Een tab telt als vier spaties. `alle volgende:`
en `minstens één van:` groeperen de voorwaarden op de meest naar links
uitgelijnde regels eronder met respectievelijk `en` en `of`. `als:` opent
een genummerde lijst met voorwaarden, met bijvoorbeeld `1.` en `2.1.`
aan het begin van een regel. [Genummerde voorwaarden in LE](https://eyereasoner.github.io/eyemind/LE-SPEC#facts-and-rules)

| Voorwaarde | Betekenis |
| --- | --- |
| `het is niet zo dat A` | Slaagt als het programma geen oplossing voor `A` vindt. |
| `voor alle gevallen waarin A geldt dat B` | Slaagt als er geen oplossing voor `A` gevonden wordt waarbij `B` faalt. |
| `conclusie alleen als A.` | Maakt `A` noodzakelijk. Andere regels leveren de conclusie, die wegvalt zodra haar tegengestelde is afgeleid. |

Een negatie neemt de ingesprongen voorwaarden op totdat een verbindingswoord
op dezelfde of geringere inspringing een volgende voorwaarde begint.
Variabelen die alleen binnen de negatie voorkomen, staan daar voor een
willekeurige waarde. In de demoregel hieronder zijn dossier en onderdeel al
gebonden. De laatste voorwaarde zoekt of er voor die combinatie enige
score bekend is.

```text
een dossier mist voor een voorziening de score voor een onderdeel
    als het dossier wordt beoordeeld
    en de voorziening vereist voor het onderdeel minstens een grens punten
    en het is niet zo dat
        het dossier heeft voor het onderdeel een score van een score.
```

Een sjabloon kan een expliciete tegengestelde formulering krijgen via
`; tegengestelde:`. Die formulering benoemt een aparte relatie. Bij
`alleen als` kan het falen van de voorwaarde die relatie afleiden.
[Negatie en noodzakelijke voorwaarden in LE](https://eyereasoner.github.io/eyemind/LE-SPEC#facts-and-rules)

### Rekenen, datums en lijsten

Een voorwaarde mag een vergelijking bevatten met `=`, `==`, `!=`,
`\=`, `\==`, `<`, `>`, `<=`, `=<` of `>=`. Aan weerszijden kan een
waarde, variabele of formule staan. Een formule gebruikt `+`, `-`, `*`,
`/`, `//`, `mod`, haakjes en de functies `ceiling`, `floor`, `round`,
`truncate`, `integer`, `abs` en `sqrt`. `/` levert een geheel getal
bij een exacte deling van twee gehele getallen en een drijvendekommagetal
als die deling niet exact is. Met een decimaal getal rekent de deling
decimaal. `//` rondt de deling naar beneden af.

In formules ondersteunt eyemind ook de namen en aantallen argumenten van de
[rekenfuncties van Logic Script](https://eyereasoner.github.io/eyemind/LS-SPEC#52-functions-and-arities),
met minstens één argument per aanroep. `log(X)` geeft de natuurlijke
logaritme en `log(X, B)` gebruikt grondtal `B`.

Een getal met een decimaalpunt zonder exponent, of een RDF-waarde van
het type `xsd:decimal`, is exact. Daardoor geeft `0.1 + 0.2` precies
`0.3`. Wetenschappelijke notatie, `float(X)`, `xsd:float` en
`xsd:double` leveren binaire drijvendekommagetallen.

`round(X)` rondt een decimaal getal af op een geheel getal. Met
`round(X, 2)` kies je twee decimalen. Op een halve stap gaat de
afronding van nul weg. De optionele derde parameter kiest de regel.
`half_up` rondt op een halve stap van nul weg, `half_even` naar het even
getal, `down` naar nul en `up` van nul weg. Zo geeft
`round(-1.005, 2, half_up)` de waarde `-1.01`. Binaire
drijvendekommagetallen ronden standaard op een halve stap naar even af.

| Ingebouwde formulering | Betekenis |
| --- | --- |
| `A is gelijk aan B`, `A verschilt van B`, `A is niet gelijk aan B` | Gelijkheid of ongelijkheid. Bij twee termen verenigt gelijkheid de termen. Een formule kan een variabele aan de berekende waarde binden. |
| `A is groter dan B`, `A is kleiner dan B`, `A is groter dan of gelijk aan B`, `A is kleiner dan of gelijk aan B` | Numerieke vergelijking. `groter of gelijk aan` en `kleiner of gelijk aan` mogen ook. |
| `A valt voor B`, `A valt na B`, `A valt op of voor B`, `A valt op of na B`, `A valt niet voor B` | Volgorde van kalenderdatums. |
| `A valt N dagen na B` | Rekent de derde waarde uit twee bekende waarden. `dag` kan ook worden gebruikt. |
| `A zit in B`, `de lengte van A is B` | Lidmaatschap van een lijst en haar lengte. |
| `A is de omkering van B`, `A gevolgd door B geeft C` | Een lijst omkeren en twee lijsten aaneenschakelen. |
| `A heeft B als eerste element en C als rest` | Verbindt een lijst met haar eerste element en resterende lijst. |
| `A is bekend` | Test of `A` geen vrije variabele is. |
| `het minimum van A en B is C`, `het maximum van A en B is C` | Berekent de kleinste of grootste van twee waarden. |

Een functiesjabloon zoals `het dubbele van *een getal* is *een waarde*`
kan in een plaats of formule worden gebruikt zonder `is` en de
resultaatplaats. De functieaanroep bepaalt dan de gebruikte waarde.
[Functies in LE](https://eyereasoner.github.io/eyemind/LE-SPEC#functions)

Een aggregaat verzamelt een waarde per oplossing van de ingesprongen
voorwaarden. Dezelfde waarde kan meer dan één keer meetellen.

```text
een totaal is de som van elke score waarvoor
    het dossier heeft voor een onderdeel een score van de score
```

Schrijf op dezelfde manier `het aantal`, `het gemiddelde`,
`het minimum`, `het maximum` of `de lijst` na `is`. Zowel `elk` als
`elke` kan de te verzamelen variabele introduceren. Bij nul oplossingen
zijn som en aantal `0` en is de lijst leeg. Gemiddelde, minimum en
maximum geven dan geen resultaat. `de lijst` bewaart de volgorde waarin
de oplossingen zijn gevonden.

### Scenario’s en vragen

Een scenario geeft een situatie met eigen feiten en regels. De kennisbank
geldt in elk scenario. De feiten en regels die in een scenario staan,
gelden alleen in dat scenario. Elke vraag wordt per scenario uitgevoerd.
Een document zonder scenario voert elke vraag één keer uit.

Een vraag bestaat uit één zin met voorwaarden. `welk` of `welke` kan een
variabele introduceren. Het voorvoegsel `voor welk dossier:` doet dat
vóór de voorwaarden, die er daarna naar verwijzen met `het dossier`. Een zin zonder variabelen vraagt of de
voorwaarden gelden. Een scenario kan verwachte antwoordzinnen bevatten
met `NAAM verwacht antwoorden [...].`, waarbij `NAAM` de naam van de
vraag is. Laat de slotpunt weg in de verwachte antwoordzinnen. De
vergelijking gebruikt de verzameling antwoorden. Bij afwijkende
antwoorden verschijnt een opmerking onder de vraag.

```text
scenario dossier-Milan is:
    dossier-Milan heeft een loopscore van 4.
    loopscore verwacht antwoorden ["dossier-Milan heeft een loopscore van 4"].

vraag loopscore is:
    dossier-Milan heeft een loopscore van welke score.
```

Dit fragment gebruikt het sjabloon voor de loopscore uit het eerste
voorbeeld. Een lege verwachting `[]` zegt dat de vraag geen antwoorden
hoort te geven. Verwachtingen voegen geen feiten toe aan het dossier.

### RDF-gegevens

Een LN-programma kan naast zijn `.le`-bestanden RDF-data lezen. De
prefixsectie geeft IRI’s korte namen. De sectie met RDF-eigenschappen
koppelt een gedeclareerd sjabloon aan een eigenschap.
Het ingebouwde sjabloon `*een zaak* is een *soort*` kan ook worden
gekoppeld. Elke triple met een gebonden eigenschap vult het onderwerp
op de eerste plaats en het object op de tweede plaats in. Een sjabloon met
twee plaatsen leest uit alle grafen. Een sjabloon met drie plaatsen leest
uit benoemde grafen en zet de graafnaam op de derde plaats. Het feit geldt
in elk scenario.

```text
de doeltaal is: prolog.

de sjablonen zijn:
    *een dossier* heeft loopscore *een score*.

de prefixen zijn:
    ex is https://example.org/.

de RDF-eigenschappen zijn:
    *een dossier* heeft loopscore *een score* is ex:loopscore.

vraag scores is:
    welk dossier heeft loopscore welke score.
```

Schrijf de gegevens bijvoorbeeld als Turtle.

```turtle
@prefix ex: <https://example.org/> .
ex:milan ex:loopscore 4 .
```

Met die bestanden als `scores.le` en `scores.ttl` geeft
`eyemind scores.le scores.ttl` het antwoord
`ex:milan heeft loopscore 4.`. IRI’s blijven IRI’s. RDF-strings worden
tekst, getallen worden waarden en `xsd:date` wordt een datum. Een
`xsd:boolean` met `true` of `1` komt overeen met `ja` in een regel.
`false` en `0` komen overeen met `nee`. Met aanhalingstekens zijn
`"ja"` en `"nee"` tekst. Een goedgevormde `cdt:List`-literal van de
[SPARQL CDTs](https://awslabs.github.io/SPARQL-CDTs/spec/latest.html) wordt
de lijst van de waarden van zijn elementen. Een `cdt:Map`-literal wordt de
lijst van zijn `[sleutel, waarde]`-paren, en `null` de naam `null`. Een
regel leest ze met de lijstvoorwaarden, zoals `[T, W] zit in de tabel`.
[Voorbeeld met uurwaarden](https://eyereasoner.github.io/eyemind/examples/deck/stikstofdioxide-le) Dezelfde
dataconversie geldt in LN en LE. Met `--stream-messages` wordt elk
RDF-bericht afzonderlijk beoordeeld met de andere RDF-input als
achtergrond. Zijn antwoorden beginnen met `% bericht N`. RDF-profielen
zoals `--owl2rl` draaien in een afzonderlijke run.
[RDF-gegevens in LE](https://eyereasoner.github.io/eyemind/LE-SPEC#rdf-data)

#### Benoemde en geciteerde grafen

Gebruik een derde plaats om een gegeven samen met zijn graafnaam op te
vragen. [Voorbeeld met benoemde grafen](https://eyereasoner.github.io/eyemind/examples/deck/benoemde-grafen-le)

```text
de RDF-eigenschappen zijn:
    *een persoon* heeft een loopscore van *een score* in *een graaf* is ex:walkingScore.
```

Een LN-programma kan ook `.n3`-gegevens lezen. Een geciteerde graaf
`{ ... }` kan onderwerp of object zijn van een triple. Koppel de
eigenschap van die triple aan een sjabloon met twee plaatsen en zoek
zo de graaf op. Test dan een triple in de graaf met:

```text
de graaf bevat de triple (ex:milan, ex:walkingScore, 4)
```

Elke positie van de triple kan een variabele zijn. De inhoud blijft
binnen de geciteerde graaf. LN weigert N3-regels en N3-vragen op het
hoogste niveau van zo'n gegevensbestand.
[Voorbeeld met geciteerd rapport](https://eyereasoner.github.io/eyemind/examples/deck/geciteerd-rapport-le)

### Bronnen, aannames en wijzigingen

De uitbreidingen van Logical English 2 hebben in LN Nederlandse
woorden. Ze betekenen hetzelfde als in LE.
[Bronnen, aannames en wijzigingen in LE](https://eyereasoner.github.io/eyemind/LE-SPEC#abduction)

Een feit kan zijn bron en herkomst meekrijgen, elk na een komma.

| Schrijfwijze | Betekenis |
| --- | --- |
| `, volgens BRON` | De bron van het feit. |
| `, zoals vermeld in DOCUMENT op VINDPLAATS` | Het document van het feit. `op VINDPLAATS` mag wegvallen. |
| `, omdat "..."`, `, vergelijk "..."` | Een toelichting die niets aan het bewijs verandert. |
| `scenario NAAM is, zoals vermeld in DOCUMENT:` | Het standaarddocument van de feiten van het scenario. |
| `regel NAAM met herkomst DOCUMENT, vergelijk "...":` | De herkomst van een regel. Die verandert niets aan het bewijs. |
| `DOCUMENT is gepubliceerd op "..."`, `de tekst van DOCUMENT staat op "..."` | Waar een document staat. eyemind slaat de zin over. |

De bron van een feit is die na `volgens`, anders zijn document. Een
voorwaarde `C volgens S` slaagt als `C` volgt uit de kennisbank en uit
alleen die scenariofeiten waarvan de bron toelaatbaar is onder `S`. Het
ingebouwde sjabloon `*een bron* is toelaatbaar onder *een kader*` geldt
voor een bron onder zichzelf, en verder zoals de feiten en regels zeggen.
Een scenariofeit zonder bron is nooit toelaatbaar. Als de vaste woorden
van een sjabloon zelf `volgens` bevatten, leest eyemind de voorwaarde
eerst als dat sjabloon.

Een zin van een aanneembaar sjabloon mag worden aangenomen als het
programma hem niet kan bewijzen. Na `;` maakt een van deze woorden een
sjabloon aanneembaar: `aanneembaar`, `onbekend`, `aangenomen`,
`beoordeeld`, `open norm` of `evaluatief`. Ook de Engelse woorden van LE
blijven geldig. `het is onbekend of ZIN.` maakt de zinnen die `ZIN`
beschrijft aanneembaar, in de kennisbank of in één scenario.
`het mag niet waar zijn dat C.` is een integriteitsbeperking. Met de
aannames van een antwoord mag `C` niet gelden. Een scenario ontkent een
zin met `het is niet zo dat ZIN.`. Die zin wordt dan niet aangenomen.

```text
de doeltaal is: prolog.

de sjablonen zijn:
    *een dossier* heeft een verklaring van een arts; aanneembaar.
    *een dossier* is volledig.
    *een dossier* heeft een score.

de kennisbank mobiliteit bevat:
    een dossier is volledig
        als het dossier heeft een score
        en het dossier heeft een verklaring van een arts.

scenario dossier-Milan is:
    dossier-Milan heeft een score.
    volledig verwacht antwoorden ["dossier-Milan is volledig"]
        en onbekenden ["dossier-Milan heeft een verklaring van een arts"].

vraag volledig is:
    welk dossier is volledig.
```

Omdat de sjablonen asterisken gebruiken, is `een arts` hier gewone tekst.
Het antwoord rust op een aanname, die onder het antwoord staat.

```text
% vraag volledig bij scenario dossier-Milan
dossier-Milan is volledig.
% aangenomen dat dossier-Milan heeft een verklaring van een arts
```

Een antwoord met meer mogelijke aannames krijgt een regel per verzameling.
Elke volgende begint met `% of aangenomen dat`. Een verwachting met
`en onbekenden [...]` noemt ook de aannames waarop de antwoorden rusten.
Met `en eventuele onbekenden` vergelijkt eyemind alleen de antwoorden.
Zonder een van beide horen de antwoorden op geen enkele aanname te rusten.
`--explain` legt geen antwoorden uit die op aannames rusten.

Een vraag
`welke minimale wijziging van het scenario zorgt ervoor dat DOEL`
zoekt de kleinste verzamelingen wijzigingen aan de scenariofeiten
waarna `DOEL` zonder aannames geldt. Een wijziging voegt een feit toe of
verwijdert er een. Het feit hoort bij een sjabloon met `; beoordeeld`,
`; open norm` of `; evaluatief`. Zonder zulke markeringen hoort het bij
een sjabloon dat geen regel afleidt en geen functie is. Een verzameling
telt hoogstens drie wijzigingen. Elk antwoord noemt de wijzigingen,
verbonden met `en`, zoals `voeg toe: stern is geringd` of
`verwijder: stern is geringd`. Is er niets te wijzigen, dan luidt het
antwoord `geen wijziging nodig`. `NAAM verwacht wijzigingen [["voeg toe: ..."]].`
legt de verwachte verzamelingen vast.
[Wijzigingsvragen in LE](https://eyereasoner.github.io/eyemind/LE-SPEC#flip-queries)

Een voorwaarde `prolog DOEL` voert een Prolog-doel uit, zoals in LE.
`prolog` en de Prolog-syntaxis blijven onvertaald.

### Compilatie naar Logic Script

Vaste feiten zonder variabelen worden LS-feiten. Een feit met een
variabele wordt een achterwaartse regel met `true` als voorwaarde.
Gewone regels worden achterwaartse regels (`implied_by`).
Recursieve groepen kunnen voorwaarts worden uitgevoerd als de
voorwaarden alle variabelen van de conclusie binden. Met scenario’s
krijgen de relaties het scenario als eerste argument en kiest een
vraag dat scenario vóór haar voorwaarden.

Een vraag levert intern `struct('le:answer', Naam, Scenario, ...)`
met het scenarioargument wanneer er scenario’s zijn. De resterende
argumenten zijn de antwoordvariabelen van de vraag. De namen met
voorvoegsel `le:` komen van de gedeelde compiler. `--program` schrijft
het volledige gecompileerde LS-programma als JavaScript.
[Compilatie in LE](https://eyereasoner.github.io/eyemind/LE-SPEC#compilation-to-ls)

### Antwoorden, uitleg en bewijzen

Standaard schrijft de CLI antwoordzinnen met per vraag de kop
`% vraag NAAM` of `% vraag NAAM bij scenario SCENARIO`. De waarden
vervangen de variabele woordgroepen in de vraag. Een open
variabele verschijnt als `_`. Een vraag zonder resultaten krijgt de
regel `% geen antwoorden`. Als een verwachting verschilt van de
gevonden antwoorden, volgt een regel die begint met `% afwijking:`.

| Opdrachtregeloptie | Resultaat |
| --- | --- |
| `--to ln` | Schrijft de Nederlandse antwoordzinnen van een LN-programma. |
| `--to eyemind` | Schrijft de antwoordtermen in Logic Script-vorm. |
| `--explain` | Leest de afleiding uit een gecontroleerd bewijs en schrijft haar in het Nederlands. `omdat` begint de redenen, `en` voegt redenen toe en inspringing toont onderliggende afleidingen. |
| `--proof` | Schrijft een bewijsdocument in JavaScript-vorm voor de antwoorden van het gecompileerde programma. |
| `--check-proof BESTAND` | Controleert een bewijs tegen het programma dat uit dezelfde invoer wordt gecompileerd. |
| `--prove-and-check` | Maakt een bewijs en schrijft het controlerapport. |

De uitleg volgt de afleiding in het bewijs. Een regel die een voorwaarde
afleidt, kan haar verder toelichten. Binnen een ontkenning behoudt
een open variabele haar formulering uit de regel, zoals `een einddatum`
en daarna `de einddatum`, of haar naam, zoals `E`. Bij een eindfeit
stopt de inspringing. `--explain` is een eigen uitvoermodus, net als `--proof`
en `--check-proof`. De bewijscontrole bevestigt de antwoorden onder de
ingevoerde feiten en regels. Of die feiten en regels de bedoelde praktijk
weergeven, beoordelen de mensen die het programma opstellen.
[Bewijscontrole in de LS-specificatie](https://eyereasoner.github.io/eyemind/LS-SPEC#12-check-reports)

### Gebruik vanuit JavaScript

`compileLe(inputs, io)` neemt paren `[tekst, bestandsnaam]` aan en
levert onder meer `program` en `text`, de gecompileerde LS-bron.
`run(loaded.program)` beantwoordt de vragen. `writeLe(result, loaded)`
schrijft de antwoorden in de taal van het geladen document. Voor
insluitingen kan `io` de functies `readFile` en `readDocument` leveren.
De bestanden in de demo geven een compleet programma met opgeslagen
antwoorden, bewijs en controlerapport.
[Mobiliteitsdossiers](https://eyereasoner.github.io/eyemind/examples/deck/mobiliteitsdossiers-le)
