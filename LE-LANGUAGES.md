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

A run uses one language for all its `.le` documents, including resources
and scenario files. Files without a declaration inherit that language.
The [Logical English reference](https://eyereasoner.github.io/eyemind/LE-SPEC)
describes the shared semantics. The [Dutch reference](#logisch-nederlands)
gives an example and further details in Dutch.

The declarations and vocabulary follow Logical English 2. eyemind compiles
each document to Logic Script (LS) and checks proofs against that program.
[Logical English 2 language guide](https://github.com/LogicalContractsOrg/LogicalEnglish2/blob/main/docs/user/guide/languages.md) ·
[Logic Script specification](https://eyereasoner.github.io/eyemind/LS-SPEC)

## Sections and sentences

Write a colon after a section heading and a full stop after a sentence.
Replace `NAME` with the name of the section, rule or query. A place in a
template is a phrase between asterisks. Authors supply its words.

| Form | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Templates | `the templates are:` | `de sjablonen zijn:` | `os modelos são:` | `las plantillas son:` | `les modèles sont:` | `i modelli sono:` | `die Vorlagen sind:`, `die Satzmuster sind:` |
| Predicates | `the predicates are:` | `de predicaten zijn:` | `os predicados são:` | `los predicados son:` | `les prédicats sont:` | `i predicati sono:` | `die Prädikate sind:` |
| Functions | `the functions are:` | `de functies zijn:` | `as funções são:` | `las funciones son:` | `les fonctions sont:` | `le funzioni sono:` | `die Funktionen sind:` |
| Constants | `the constants are:` | `de constanten zijn:` | `as constantes são:` | `las constantes son:` | `les constantes sont:` | `le costanti sono:` | `die Konstanten sind:` |
| Ontology | `the ontology is:` | `de ontologie is:` | `a ontologia é:` | `la ontología es:` | `la taxonomie est:`, `l'ontologie est:` | `la tassonomia è:` | `die Ontologie ist:` |
| Knowledge base | `the knowledge base NAME includes:` | `de kennisbank NAME bevat:` | `a base de conhecimento NAME inclui:` | `la base de conocimiento NAME incluye:` | `la base de connaissances NAME comprend:`, `la base de connaissances NAME inclut:` | `la base di conoscenza NAME include:` | `die Wissensbasis NAME enthält:`, `die Wissensbasis NAME umfasst:` |
| Contract | `the contract NAME states that:` | `the contract NAME states that:` | `o contrato NAME estabelece que:` | `el contrato NAME establece que:` | `le contrat NAME stipule que:` | `il contratto NAME stabilisce che:` | `der Vertrag NAME bestimmt dass:`, `der Vertrag NAME legt fest dass:` |
| Include resources | `the knowledge base NAME includes these resources:` | `de kennisbank NAME bevat deze bronnen:` | `a base de conhecimento NAME inclui estes recursos:` | `la base de conocimiento NAME incluye estos recursos:` | `la base de connaissances NAME comprend ces ressources:`, `la base de connaissances NAME inclut ces ressources:` | `la base di conoscenza NAME include queste risorse:` | `die Wissensbasis NAME enthält diese Ressourcen:`, `die Wissensbasis NAME umfasst diese Ressourcen:` |
| Include scenarios | `the knowledge base NAME includes these scenarios:` | `de kennisbank NAME bevat deze scenario-bestanden:` | `a base de conhecimento NAME inclui estes cenários:` | `la base de conocimiento NAME incluye estos escenarios:` | `la base de connaissances NAME comprend ces scénarios:`, `la base de connaissances NAME inclut ces scénarios:` | `la base di conoscenza NAME include questi scenari:` | `die Wissensbasis NAME enthält diese Szenarien:`, `die Wissensbasis NAME umfasst diese Szenarien:` |
| Scenario | `scenario NAME is:` | `scenario NAME is:` | `cenário NAME é:` | `escenario NAME es:` | `scénario NAME est:` | `scenario NAME è:` | `szenario NAME ist:`, `sachverhalt NAME ist:` |
| Query | `query NAME is:` | `vraag NAME is:` | `consulta NAME é:` | `consulta NAME es:` | `requête NAME est:` | `interrogazione NAME è:` | `abfrage NAME ist:`, `fallfrage NAME ist:` |
| Section marker | `section NAME is:` | `section NAME is:` | `secção NAME é:`, `seção NAME é:` | `sección NAME es:` | `section NAME est:` | `sezione NAME è:` | `abschnitt NAME ist:` |
| Rule label | `rule NAME:` | `regel NAME:` | `regra NAME:` | `regla NAME:` | `règle NAME:` | `regola NAME:` | `regel NAME:` |
| IRI prefixes | `the prefixes are:` | `de prefixen zijn:` | `os prefixos são:` | `los prefijos son:` | `les préfixes sont:` | `i prefissi sono:` | `die Präfixe sind:` |
| RDF properties | `the RDF properties are:` | `de RDF-eigenschappen zijn:` | `as propriedades RDF são:` | `las propiedades RDF son:` | `les propriétés RDF sont:` | `le proprietà RDF sono:` | `die RDF-Eigenschaften sind:` |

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

## Language-specific words

Commas between code spans separate forms. A dash indicates a feature without
a separate spelling in that language. The reference covers punctuation and
operators shared by all seven languages.
[Logical English reference](https://eyereasoner.github.io/eyemind/LE-SPEC)

### Rules and conditions

Use a colon after a group marker. A numbered body starts after the word for
`if` followed by a colon. Indentation groups conditions in every language.
Template additions such as synonyms and opposites follow a semicolon.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| If | `if` | `als` | `se` | `si` | `si` | `se` | `Wenn`, `Falls` |
| Only if | `only if` | `alleen als` | `apenas se`, `somente se` | `solo si`, `sólo si` | `seulement si`, `uniquement si` | `solo se`, `soltanto se` | `nur wenn`, `nur falls` |
| And | `and` | `en` | `e` | `y` | `et` | `e` | `und` |
| Or | `or` | `of` | `ou` | `o` | `ou` | `o`, `oppure` | `oder` |
| All of | `all of:` | `alle volgende:` | `todas as seguintes:`, `todos os seguintes:` | `todas las siguientes:`, `todos los siguientes:` | `toutes les conditions suivantes:`, `toutes les suivantes:`, `tous les suivants:` | `tutte le seguenti:`, `tutti i seguenti:` | `alle folgenden Bedingungen:`, `alle der folgenden:`, `alle folgenden:` |
| At least one of | `at least one of:` | `minstens één van:` | `pelo menos uma das seguintes:`, `pelo menos um dos seguintes:` | `al menos una de las siguientes:`, `al menos uno de los siguientes:` | `au moins une des conditions suivantes:`, `au moins une des suivantes:`, `au moins un des suivants:` | `almeno una delle seguenti:`, `almeno uno dei seguenti:` | `mindestens eine der folgenden Bedingungen:`, `mindestens eine der folgenden:`, `mindestens eines der folgenden:` |
| Any of | `any of:` | — | `alguma das seguintes:`, `algum dos seguintes:` | `alguna de las siguientes:`, `alguno de los siguientes:` | `l'une quelconque des conditions suivantes:`, `une quelconque des suivantes:`, `un quelconque des suivants:` | `qualcuna delle seguenti:`, `qualcuno dei seguenti:` | `irgendeine der folgenden Bedingungen:`, `irgendeine der folgenden:`, `irgendeines der folgenden:` |
| Either | `either:` | — | `uma das seguintes:`, `um dos seguintes:` | `una de las siguientes:`, `uno de los siguientes:` | `une des conditions suivantes:`, `une des suivantes:`, `un des suivants:` | `una delle seguenti:`, `uno dei seguenti:` | `eine der folgenden Bedingungen:`, `eine der folgenden:`, `eines der folgenden:` |
| Negation | `it is not the case that`, `not the case that` | `het is niet zo dat` | `não é o caso que`, `não se verifica que` | `no es el caso que`, `no se cumple que` | `il n'est pas vrai que`, `il est faux que`, `il est exclu que` | `non è il caso che`, `non risulta che` | `es ist nicht der Fall, dass`, `ist es nicht der Fall, dass`, `es nicht der Fall ist, dass`, `es trifft nicht zu, dass`, `trifft es nicht zu, dass`, `es nicht zutrifft, dass`, `es gilt nicht mehr, dass`, `gilt nicht mehr, dass`, `es gilt nicht, dass`, `gilt nicht, dass`, `nicht gilt, dass`, `nicht der Fall, dass` |
| Universal condition | `for all cases in which` | `voor alle gevallen waarin` | `para todos os casos em que` | `para todos los casos en que` | `pour tous les cas où`, `dans tous les cas où` | `per tutti i casi in cui` | `für alle Fälle, in denen`, `in allen Fällen, in denen`, `immer wenn` |
| Universal consequence | `it is the case that` | `geldt dat` | `é o caso que`, `verifica-se que` | `es el caso que`, `se cumple que` | `il est avéré que` | `è il caso che`, `risulta che` | `ist es der Fall, dass`, `es ist der Fall, dass`, `es der Fall ist, dass`, `gilt, dass` |
| Nested sentence marker | `that` | `dat` | `que` | `que` | `que` | `che` | `dass` |
| Integrity constraint | `it must not be true that` | `het mag niet waar zijn dat` | `não pode ser verdade que` | `no puede ser cierto que` | `il ne doit pas être vrai que` | `non deve essere vero che` | `Es darf nicht sein dass`, `Es ist unzulässig dass`, `Es darf nicht wahr sein dass` |
| Synonym | `synonym` | `synoniem` | `sinónimo`, `sinônimo` | `sinónimo` | `synonyme` | `sinonimo` | `Synonym` |
| Opposite | `opposite` | `tegengestelde` | `oposto` | `opuesto` | `opposé` | `opposto` | `Gegenteil` |

### Articles, variables and values

An indefinite article introduces a named variable phrase, a definite article
refers back to it, and a question word asks for a value. The words for *some*
introduce a witness in a fact or rule conclusion when no condition binds that
variable. Answers write the witness with the original wording.
[Facts and rules](https://eyereasoner.github.io/eyemind/LE-SPEC#facts-and-rules)

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Introduce a variable | `a`, `an` | `een` | `um`, `uma`, `uns`, `umas` | `un`, `una`, `unos`, `unas` | `un`, `une` | `un`, `una`, `uno`, `un'` | `ein`, `eine`, `einen`, `einem`, `einer`, `eines` |
| Refer to a variable | `the` | `de`, `het` | `o`, `a`, `os`, `as` | `el`, `la`, `los`, `las` | `le`, `la`, `les`, `l'` | `il`, `lo`, `la`, `i`, `gli`, `le`, `l'` | `der`, `die`, `das`, `den`, `dem`, `des` |
| Existential witness | `some` | `enig`, `enige` | `algum`, `alguma` | `algún`, `alguna` | `quelque` | `qualche` | `irgendein`, `irgendeine`, `einige` |
| Each | `each` | `elk`, `elke` | `cada` | `cada` | `chaque` | `ogni`, `ciascun`, `ciascuna` | `jeder`, `jede`, `jedes`, `jeden`, `jedem` |
| Which | `which` | `welk`, `welke` | `qual`, `quais` | `cuál`, `cuáles`, `qué` | `quel`, `quelle`, `quels`, `quelles` | `quale`, `quali` | `welcher`, `welche`, `welches`, `welchen`, `welchem` |
| Who | `who` | `wie` | `quem` | `quién` | `qui` | `chi` | `wer` |
| What | `what` | `wat` | `quê` | `qué` | `quoi` | `cosa` | `was` |
| When | `when` | `wanneer` | `quando` | `cuándo` | `quand` | `quando` | `wann` |
| Where | `where` | `waar` | `onde` | `dónde` | `où` | `dove` | `wo` |
| True | `true` | `ja` | `verdadeiro` | `verdadero` | `vrai` | `vero` | `wahr` |
| False | `false` | `nee` | `falso` | `falso` | `faux` | `falso` | `falsch` |

| Variable phrase | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Introduce | `a person` | `een persoon` | `uma pessoa` | `una persona` | `une personne` | `una persona` | `eine Person` |
| Refer back | `the person` | `de persoon` | `a pessoa` | `la persona` | `la personne` | `la persona` | `die Person` |
| Ask for a value | `which person` | `welke persoon` | `qual pessoa` | `qué persona` | `quelle personne` | `quale persona` | `welche Person` |

## Values and conditions

English and Dutch write a decimal point. Portuguese, Spanish, French,
Italian and German use a decimal comma and may group thousands with periods,
as in `1.250,5`. Use a space after the comma between numbers in a list,
as in `[1, 5]`. Answers omit thousands separators. Write dates as `2026-03-02`.
German also reads `02.03.2026`. Answers use the year-first form. French and
Italian accept elisions such as `l'élève` and `un'amica`.

### Collections

Put a result phrase before the collection and its conditions after the
delimiter. English also accepts `is a collection of … where` for a list.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Start after the result | `is the` | `is de`, `is het` | `é a`, `é o` | `es la`, `es el` | `est la`, `est le` | `è la`, `è il` | `ist die`, `ist der`, `ist das` |
| Sum | `sum` | `som` | `soma` | `suma` | `somme` | `somma` | `Summe` |
| Count | `count` | `aantal` | `contagem` | `recuento`, `cuenta` | `nombre`, `compte` | `conteggio`, `conto` | `Anzahl` |
| Average | `average` | `gemiddelde` | `média` | `promedio`, `media` | `moyenne` | `media` | `Durchschnitt`, `Mittelwert` |
| Minimum | `min`, `minimum` | `minimum` | `mínimo`, `mín` | `mínimo`, `mín` | `minimum`, `min` | `minimo`, `min` | `Minimum`, `Min` |
| Maximum | `max`, `maximum` | `maximum` | `máximo`, `máx` | `máximo`, `máx` | `maximum`, `max` | `massimo`, `max` | `Maximum`, `Max` |
| List | `list` | `lijst` | `lista` | `lista` | `liste` | `lista` | `Liste` |
| Introduce the item | `of each` | `van elk`, `van elke` | `de cada` | `de cada` | `de chaque` | `di ogni`, `di ciascun` | `von jedem`, `von jeder` |
| Start the condition | `such that` | `waarvoor` | `tal que`, `tais que` | `tal que`, `tales que` | `tel que`, `telle que`, `tels que`, `telles que` | `tale che`, `tali che` | `so dass`, `sodass`, `für die gilt dass`, `für den gilt dass`, `für das gilt dass` |
| Sum example | `a total is the sum of each value such that` | `een totaal is de som van elke waarde waarvoor` | `um total é a soma de cada valor tal que` | `un total es la suma de cada valor tal que` | `un total est la somme de chaque valeur tel que` | `un totale è la somma di ogni valore tale che` | `eine Summe ist die Summe von jedem Betrag so dass` |

### Built-in conditions

`A`, `B`, `C` and `N` stand for values or variable phrases that fill the
built-in template. Symbolic comparisons and arithmetic operators are shared.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Type or kind (A … B) | `is a`, `is an`, `is of type` | `is een`, `is van het type` | `é um`, `é uma`, `é de` | `es un`, `es una`, `es de` | `est un`, `est une`, `est de` | `è un`, `è una`, `è uno`, `è di` | `ist ein`, `ist eine`, `ist von` |
| Assign or equate | `A is B` | `A is B` | `A é B` | `A es B` | `A est B` | `A è B` | `A ist B`, `A beträgt B` |
| Equality | `A is equal to B` | `A is gelijk aan B` | `A é igual a B` | `A es igual a B` | `A est égal à B`, `A est égale à B` | `A è uguale a B` | `A ist gleich B` |
| Inequality | `A is different from B`, `A is not equal to B` | `A verschilt van B`, `A is niet gelijk aan B` | `A não é igual a B`, `A é diferente de B` | `A no es igual a B`, `A es diferente de B` | `A est différent de B`, `A est différente de B` | `A non è uguale a B`, `A è diverso da B`, `A è diversa da B` | `A ist nicht gleich B`, `A ist ungleich B`, `A ist verschieden von B` |
| At least | `A is greater than or equal to B`, `A is greater or equal to B` | `A is groter dan of gelijk aan B`, `A is groter of gelijk aan B` | `A é superior ou igual a B` | `A es superior o igual a B` | `A est supérieur ou égal à B`, `A est supérieure ou égale à B` | `A è superiore o uguale a B` | `A ist größer oder gleich B`, `A ist größer als oder gleich B`, `A ist mindestens B`, `A beträgt mindestens B` |
| At most | `A is less than or equal to B`, `A is less or equal to B` | `A is kleiner dan of gelijk aan B`, `A is kleiner of gelijk aan B` | `A é inferior ou igual a B` | `A es inferior o igual a B` | `A est inférieur ou égal à B`, `A est inférieure ou égale à B` | `A è inferiore o uguale a B` | `A ist kleiner oder gleich B`, `A ist kleiner als oder gleich B`, `A ist höchstens B`, `A beträgt höchstens B` |
| Greater than | `A is greater than B` | `A is groter dan B` | `A é superior a B` | `A es superior a B` | `A est supérieur à B`, `A est supérieure à B` | `A è superiore a B` | `A ist größer als B`, `A übersteigt B` |
| Less than | `A is less than B` | `A is kleiner dan B` | `A é inferior a B` | `A es inferior a B` | `A est inférieur à B`, `A est inférieure à B` | `A è inferiore a B` | `A ist kleiner als B`, `A unterschreitet B` |
| On or after | `A is after or equal to B`, `A is not before B` | `A valt op of na B`, `A valt niet voor B` | `A é posterior ou igual a B` | `A es posterior o igual a B` | `A est postérieur ou égal à B`, `A est postérieure ou égale à B` | `A è posteriore o uguale a B` | `A liegt nicht vor B`, `A ist nach oder gleich B`, `A liegt nach oder auf B` |
| On or before | `A is before or equal to B` | `A valt op of voor B` | `A é anterior ou igual a B` | `A es anterior o igual a B` | `A est antérieur ou égal à B`, `A est antérieure ou égale à B` | `A è anteriore o uguale a B` | `A liegt nicht nach B`, `A ist vor oder gleich B`, `A liegt vor oder auf B` |
| After | `A is after B` | `A valt na B` | `A é posterior a B` | `A es posterior a B` | `A est postérieur à B`, `A est postérieure à B` | `A è posteriore a B` | `A ist nach B`, `A liegt nach B` |
| Before | `A is before B` | `A valt voor B` | `A é anterior a B` | `A es anterior a B` | `A est antérieur à B`, `A est antérieure à B` | `A è anteriore a B` | `A ist vor B`, `A liegt vor B` |
| Days after | `A is N days after B`, `A is N day after B` | `A valt N dagen na B`, `A valt N dag na B` | `A é N dias depois de B` | `A es N días después de B` | `A est N jours après B` | `A è N giorni dopo B` | `A ist N Tage nach B`, `A liegt N Tage nach B` |
| Known value | `A is known` | `A is bekend` | `A é conhecido`, `A é conhecida` | `A es conocido`, `A es conocida` | `A est connu`, `A est connue` | `A è noto`, `A è nota` | `A ist bekannt` |
| List membership | `A is in B` | `A zit in B` | `A está em B` | `A está en B` | `A est dans B`, `A figure dans B` | `A è in B` | `A ist in B`, `A ist enthalten in B` |
| Minimum of two values | `the minimum of A and B is C` | `het minimum van A en B is C` | `o mínimo de A e B é C` | `el mínimo de A y B es C` | `le minimum de A et B est C` | `il minimo di A e B è C` | `das Minimum von A und B ist C` |
| Maximum of two values | `the maximum of A and B is C` | `het maximum van A en B is C` | `o máximo de A e B é C` | `el máximo de A y B es C` | `le maximum de A et B est C` | `il massimo di A e B è C` | `das Maximum von A und B ist C` |
| Admissible source | `A is admissible under B` | `A is toelaatbaar onder B` | `A é admissível segundo B`, `A é admissível sob B` | `A es admisible según B`, `A es admisible bajo B` | `A est admissible selon B`, `A est recevable selon B` | `A è ammissibile secondo B`, `A è ammissibile per B` | `A ist zulässig nach B`, `A ist zulässig gemäß B` |
| List length | `the length of A is B` | `de lengte van A is B` | — | — | — | — | — |
| Reverse a list | `A is the reverse of B` | `A is de omkering van B` | — | — | — | — | — |
| Append lists | `appending A then B gives C` | `A gevolgd door B geeft C` | — | — | — | — | — |
| List head and tail | `A has B as head before C` | `A heeft B als eerste element en C als rest` | — | — | — | — | — |
| Triple in a graph | `G contains the triple (S, P, O)` | `G bevat de triple (S, P, O)` | — | — | — | — | — |

### Scenarios, assumptions and sources

Put expected answers in a scenario, as in
`aptos espera respostas ["Alice está apta"].`. The output for that
scenario reports a mismatch. A minimal-change query asks which facts
must change for its condition to hold.
[Logical English reference](https://eyereasoner.github.io/eyemind/LE-SPEC#abduction)

The English template annotations also work in the other languages. A fact's
source and notes follow a comma. A scenario can give its facts a default
document with the phrase for `as stated in`. A rule label can name its source
with the phrase for `with provenance`.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Expected answers | `NAME expects answers` | `NAME verwacht antwoorden` | `NAME espera respostas` | `NAME espera respuestas` | `NAME attend les réponses`, `NAME attend réponses` | `NAME attende risposte` | `NAME erwartet die Antworten`, `NAME erwartet Antworten` |
| Expected unknowns | `and unknowns` | `en onbekenden` | `e desconhecidos` | `y desconocidos` | `et les inconnues`, `et inconnues`, `et inconnus` | `e sconosciuti`, `e sconosciute` | `und Unbekannte` |
| Any unknowns | `and any unknowns` | `en eventuele onbekenden` | `e quaisquer desconhecidos` | `y cualesquiera desconocidos` | `et quelles que soient les inconnues`, `et toutes inconnues`, `et tous inconnus` | `e qualsiasi sconosciuto`, `e qualunque sconosciuto` | `und beliebige Unbekannte` |
| Assumable template | `assumable`, `unknown`, `assumed`, `judged`, `open textured`, `evaluative` | `aanneembaar`, `onbekend`, `aangenomen`, `beoordeeld`, `open norm`, `evaluatief` | `desconhecido`, `desconhecida`, `assumível` | `desconocido`, `desconocida`, `asumible` | `inconnu`, `inconnue`, `supposable` | `sconosciuto`, `sconosciuta`, `assumibile` | `unbekannt`, `annehmbar` |
| Memoization annotation | `memorable`, `memoised`, `memoized`, `cached` | — | `memorável`, `memorizável`, `memorizado`, `memorizada` | `memorable`, `memorizable`, `memorizado`, `memorizada` | `mémorisable`, `mémorisé`, `mémorisée` | `memorabile`, `memorizzabile`, `memorizzato`, `memorizzata` | `gemerkt`, `zwischengespeichert` |
| Undefined or scenario annotation | `undefined`, `scenario element` | — | `indefinido`, `indefinida`, `elemento de cenário` | `indefinido`, `indefinida`, `elemento de escenario` | `indéfini`, `indéfinie`, `élément de scénario` | `indefinito`, `indefinita`, `elemento di scenario` | `undefiniert`, `Szenarioelement` |
| Minimum-change query | `which minimal change to the scenario makes it the case that` | `welke minimale wijziging van het scenario zorgt ervoor dat` | `que alteração mínima ao cenário faz com que`, `que alterações mínimas ao cenário fazem com que` | `qué cambio mínimo al escenario hace que`, `qué cambios mínimos al escenario hacen que` | `quel changement minimal du scénario fait que`, `quels changements minimaux du scénario font que` | `quale cambiamento minimo dello scenario fa sì che`, `quali cambiamenti minimi dello scenario fanno sì che` | `welche minimale Änderung des Szenarios bewirkt dass`, `welche minimalen Änderungen des Szenarios bewirken dass` |
| Expected changes | `NAME expects changes` | `NAME verwacht wijzigingen` | `NAME espera alterações` | `NAME espera cambios` | `NAME attend les changements`, `NAME attend changements` | `NAME attende cambiamenti` | `NAME erwartet die Änderungen`, `NAME erwartet Änderungen` |
| According to | `according to` | `volgens` | `de acordo com` | `de acuerdo con` | `selon` | `secondo` | `gemäß` |
| As stated in | `as stated in` | `zoals vermeld in` | `conforme consta em` | `como consta en` | `comme indiqué dans` | `come indicato in` | `wie angegeben in` |
| At a location | `at` | `op` | `em` | `en` | `à` | `a` | `bei` |
| With provenance | `with provenance` | `met herkomst` | `com proveniência` | `con procedencia` | `avec pour source` | `con provenienza` | `mit Quellenangabe` |
| Because | `because` | `omdat` | `porque` | `porque` | `car`, `parce que`, `au motif que` | `perché`, `poiché` | `denn`, `weil`, `da` |
| Refer to a source | `confer` | `vergelijk` | `confer`, `confira` | `confer`, `véase` | `confer`, `voir` | `confer`, `confronta` | `vergleiche`, `siehe` |

### Words in answers

Query answers use the words of the query with values substituted for its
variables. These phrases appear in answer comments and in results of
minimal-change queries.

| Use | English | Nederlands | Português | Español | Français | Italiano | Deutsch |
| --- | --- | --- | --- | --- | --- | --- | --- |
| In a scenario | `with scenario` | `bij scenario` | `no cenário` | `en el escenario` | `dans le scénario` | `nello scenario` | `im Szenario` |
| No answers | `no answers` | `geen antwoorden` | `sem respostas` | `sin respuestas` | `aucune réponse` | `nessuna risposta` | `keine Antworten` |
| No queries | `no queries` | `geen vragen` | `sem consultas` | `sin consultas` | `aucune requête` | `nessuna interrogazione` | `keine Abfragen` |
| Expectation mismatch | `not as expected` | `afwijking` | `diferente do esperado` | `distinto de lo esperado` | `différent de ce qui était attendu` | `diverso dal previsto` | `weicht von der Erwartung ab` |
| Assumption | `assuming that` | `aangenomen dat` | `assumindo` | `asumiendo` | `en supposant que` | `assumendo` | `unter der Annahme dass` |
| No change needed | `no change is needed` | `geen wijziging nodig` | `nenhuma alteração necessária` | `no se necesita ningún cambio` | `aucun changement nécessaire` | `nessun cambiamento necessario` | `keine Änderung erforderlich` |
| Add a fact | `add` | `voeg toe` | `adicionar` | `añadir` | `ajouter` | `aggiungi` | `hinzufügen` |
| Remove a fact | `remove` | `verwijder` | `remover` | `quitar` | `retirer` | `rimuovi` | `entfernen` |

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
