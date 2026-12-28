// The declared languages of .le documents. The vocabulary follows Logical
// English 2's program syntax, as documented in its language guide.
const names = { pt: 'Português Lógico', es: 'Español Lógico', fr: 'Français Logique', it: 'Italiano Logico', de: 'Logisches Deutsch',
  sv: 'Logisk svenska', da: 'Logisk dansk', pl: 'Logiczny Polski' };

// Each row is Portuguese, Spanish, French, Italian, German, Swedish, Danish and
// Polish. A bar gives alternate phrases in the same language.
const vocabulary = {
  opener: ["a linguagem alvo é", "el lenguaje objetivo es", "la langue cible est", "il linguaggio obiettivo è", "die Zielsprache ist", "målspråket är", "målsproget er", "językiem docelowym jest"],
  templates: ["os modelos são", "las plantillas son", "les modèles sont", "i modelli sono", "die Vorlagen sind|die Satzmuster sind", "mallarna är|satsmönstren är", "skabelonerne er|sætningsmønstrene er", "szablony są|wzorce są"],
  predicates: ["os predicados são", "los predicados son", "les prédicats sont", "i predicati sono", "die Prädikate sind", "predikaten är", "prædikaterne er", "predykaty są"],
  functions: ["as funções são", "las funciones son", "les fonctions sont", "le funzioni sono", "die Funktionen sind", "funktionerna är", "funktionerne er", "funkcje są"],
  ontology: ["a ontologia é", "la ontología es", "la taxonomie est|l'ontologie est", "la tassonomia è", "die Ontologie ist", "ontologin är", "ontologien er|taksonomien er", "ontologia jest|taksonomia jest"],
  constants: ["as constantes são", "las constantes son", "les constantes sont", "le costanti sono", "die Konstanten sind", "konstanterna är", "konstanterne er", "stałe są"],
  kb: ["a base de conhecimento", "la base de conocimiento", "la base de connaissances", "la base di conoscenza", "die Wissensbasis", "kunskapsbasen", "vidensbasen|videnbasen", "baza wiedzy"],
  includes: ["inclui", "incluye", "comprend|inclut", "include", "enthält|umfasst", "innehåller|omfattar", "indeholder|omfatter", "zawiera|obejmuje"],
  resources: ["inclui estes recursos", "incluye estos recursos", "comprend ces ressources|inclut ces ressources", "include queste risorse", "enthält diese Ressourcen|umfasst diese Ressourcen", "innehåller dessa resurser|omfattar dessa resurser", "indeholder disse ressourcer|omfatter disse ressourcer", "zawiera te zasoby|obejmuje te zasoby"],
  scenarios: ["inclui estes cenários", "incluye estos escenarios", "comprend ces scénarios|inclut ces scénarios", "include questi scenari", "enthält diese Szenarien|umfasst diese Szenarien", "innehåller dessa scenarier|omfattar dessa scenarier", "indeholder disse scenarier|omfatter disse scenarier", "zawiera te scenariusze|obejmuje te scenariusze"],
  contract: ["o contrato", "el contrato", "le contrat", "il contratto", "der Vertrag", "avtalet", "kontrakten|aftalen", "umowa"],
  states: ["estabelece que", "establece que", "stipule que", "stabilisce che", "bestimmt dass|legt fest dass", "föreskriver att|anger att", "fastsætter at|bestemmer at", "stanowi że|określa że"],
  scenario: ["cenário", "escenario", "scénario", "scenario", "Szenario|szenario|Sachverhalt|sachverhalt", "scenario|sakförhållande", "scenarie|scenario", "scenariusz"],
  query: ["consulta", "consulta", "requête", "interrogazione", "Abfrage|abfrage|Fallfrage|fallfrage", "fråga", "forespørgsel", "zapytanie"],
  section: ["secção|seção", "sección", "section", "sezione", "Abschnitt|abschnitt", "avsnitt", "afsnit", "sekcja"],
  is: ["é", "es", "est", "è", "ist", "är", "er", "jest"],
  rule: ["regra", "regla", "règle", "regola", "Regel|regel", "regel", "regel", "reguła"],
  if: ["se", "si", "si", "se", "wenn|falls|Wenn|Falls", "om", "hvis", "jeżeli|jeśli"],
  onlyIf: ["apenas se|somente se", "solo si|sólo si", "seulement si|uniquement si", "solo se|soltanto se", "nur wenn|nur falls", "endast om|bara om", "kun hvis", "tylko jeżeli|tylko jeśli|wyłącznie jeżeli"],
  and: ["e", "y", "et", "e", "und", "och", "og", "i|oraz"],
  or: ["ou", "o", "ou", "o|oppure", "oder", "eller", "eller", "lub|albo"],
  either: ["uma das seguintes|um dos seguintes", "una de las siguientes|uno de los siguientes", "une des conditions suivantes|une des suivantes|un des suivants", "una delle seguenti|uno dei seguenti", "eine der folgenden Bedingungen|eine der folgenden|eines der folgenden", "ett av följande villkor|ett av följande|en av följande", "en af følgende betingelser|én af følgende betingelser|en af følgende|én af følgende|et af følgende|ét af følgende", "jeden z następujących warunków|jeden z następujących|jedno z następujących"],
  any: ["alguma das seguintes|algum dos seguintes", "alguna de las siguientes|alguno de los siguientes", "l'une quelconque des conditions suivantes|une quelconque des suivantes|un quelconque des suivants", "qualcuna delle seguenti|qualcuno dei seguenti", "irgendeine der folgenden Bedingungen|irgendeine der folgenden|irgendeines der folgenden", "något av följande villkor|något av följande|någon av följande", "en hvilken som helst af følgende betingelser|en hvilken som helst af følgende|et hvilket som helst af følgende", "dowolny z następujących warunków|dowolny z następujących|dowolne z następujących"],
  all: ["todas as seguintes|todos os seguintes", "todas las siguientes|todos los siguientes", "toutes les conditions suivantes|toutes les suivantes|tous les suivants", "tutte le seguenti|tutti i seguenti", "alle folgenden Bedingungen|alle der folgenden|alle folgenden", "samtliga följande villkor|alla följande villkor|samtliga följande|alla följande", "alle følgende betingelser|alle de følgende|alle følgende", "wszystkie następujące warunki|wszystkie następujące"],
  atLeastOne: ["pelo menos uma das seguintes|pelo menos um dos seguintes", "al menos una de las siguientes|al menos uno de los siguientes", "au moins une des conditions suivantes|au moins une des suivantes|au moins un des suivants", "almeno una delle seguenti|almeno uno dei seguenti", "mindestens eine der folgenden Bedingungen|mindestens eine der folgenden|mindestens eines der folgenden", "minst ett av följande villkor|minst ett av följande|minst en av följande", "mindst en af følgende betingelser|mindst én af følgende betingelser|mindst en af følgende|mindst én af følgende|mindst et af følgende|mindst ét af følgende", "co najmniej jeden z następujących warunków|co najmniej jeden z następujących|co najmniej jedno z następujących"],
  not: ["não é o caso que|não se verifica que", "no es el caso que|no se cumple que", "il n'est pas vrai que|il est faux que|il est exclu que", "non è il caso che|non risulta che", "es ist nicht der Fall dass|ist es nicht der Fall dass|es nicht der Fall ist dass|es trifft nicht zu dass|trifft es nicht zu dass|es nicht zutrifft dass|es gilt nicht mehr dass|gilt nicht mehr dass|es gilt nicht dass|gilt nicht dass|nicht gilt dass|nicht der Fall dass", "det är inte så att|det gäller inte att|det förhåller sig inte så att|är det inte så att|gäller det inte att", "det er ikke tilfældet at|det ikke er tilfældet at|er det ikke tilfældet at|det gælder ikke at|det ikke gælder at|gælder det ikke at|det gælder ikke længere at|det ikke længere gælder at|ikke tilfældet at", "nie jest prawdą że|nieprawda że|nie zachodzi przypadek że"],
  forAll: ["para todos os casos em que", "para todos los casos en que", "pour tous les cas où|dans tous les cas où", "per tutti i casi in cui", "für alle Fälle in denen|in allen Fällen in denen|immer wenn", "för alla fall där|i alla fall där|närhelst", "for alle tilfælde hvor|i alle tilfælde hvor|i alle tilfælde hvori", "dla wszystkich przypadków w których|we wszystkich przypadkach w których"],
  consequence: ["é o caso que|verifica-se que", "es el caso que|se cumple que", "il est avéré que", "è il caso che|risulta che", "ist es der Fall dass|es ist der Fall dass|es der Fall ist dass|gilt dass", "gäller det att|det gäller att|är det så att|det är så att", "gælder det at|er det tilfældet at|det gælder at|det er tilfældet at", "jest prawdą że|zachodzi przypadek że"],
  articles: ["um|uma|o|a|os|as|uns|umas|algum|alguma|alguns|algumas", "un|una|el|la|los|las|unos|unas|algún|alguna|algunos|algunas", "un|une|le|la|les|quelque|quelques", "un|una|uno|il|lo|la|i|gli|le|qualche|alcuni|alcune", "ein|eine|einen|einem|einer|eines|der|die|das|den|dem|des|einige|einigen|irgendein|irgendeine|irgendeinen|irgendeinem|irgendeiner|irgendeines", "en|ett|den|det|de|någon|något|några", "en|et|den|det|de|nogen|noget|nogle", "pewien|pewna|pewne|pewnego|pewnej|pewnemu|pewnym|pewną|ten|ta|to|tego|tej|temu|tym|tę|tą|jakiś|jakaś|jakieś|jakiegoś|jakiejś|jakiemuś|jakimś|jakąś"],
  definite: ["o|a|os|as", "el|la|los|las", "le|la|les", "il|lo|la|i|gli|le", "der|die|das|den|dem|des", "den|det|de", "den|det|de", "ten|ta|to|tego|tej|temu|tym|tę|tą"],
  some: ["algum|alguma|alguns|algumas", "algún|alguna|algunos|algunas", "quelque|quelques", "qualche|alcuni|alcune", "irgendein|irgendeine|irgendeinen|irgendeinem|irgendeiner|irgendeines|einige|einigen", "någon|något|några", "nogen|noget|nogle", "jakiś|jakaś|jakieś|jakiegoś|jakiejś|jakiemuś|jakimś|jakąś"],
  // Indefinite pronouns stand for some person or thing on their own, without
  // committing to a gender: alguém gosta de gatos.
  pronouns: ["alguém|algo", "alguien|algo", "quelqu'un|quelqu'une", "qualcuno|qualcuna|qualcosa", "jemand|etwas", "någon|något", "nogen|noget", "ktoś|coś"],
  each: ["cada", "cada", "chaque", "ogni|ciascun|ciascuna", "jeder|jede|jedes|jeden|jedem", "varje", "hver|hvert|enhver|ethvert", "każdy|każda|każde|każdego|każdej|każdemu|każdym|każdą"],
  which: ["qual|quais", "cuál|cuáles|qué", "quel|quelle|quels|quelles", "quale|quali", "welcher|welche|welches|welchen|welchem|was für ein|was für eine", "vilken|vilket|vilka", "hvilken|hvilket|hvilke", "który|która|które|którego|której|któremu|którym|którą|jaki|jaka|jakie|jakiego|jakiej|jakiemu|jakim|jaką"],
  who: ["quem", "quién", "qui", "chi", "wer", "vem", "hvem", "kto"],
  what: ["quê", "qué", "quoi", "cosa", "was", "vad", "hvad", "co"],
  when: ["quando", "cuándo", "quand", "quando", "wann", "när", "hvornår", "kiedy"],
  where: ["onde", "dónde", "où", "dove", "wo", "var", "hvor", "gdzie"],
  that: ["que", "que", "que", "che", "dass", "att", "at", "że"],
  isA: ["é um|é uma|é de", "es un|es una|es de", "est un|est une|est de", "è un|è una|è uno|è di", "ist ein|ist eine|ist von", "är en|är ett|är av typen", "er en|er et|er af typen", "jest typu|jest rodzaju"],
  isThe: ["é a|é o", "es la|es el", "est la|est le", "è la|è il", "ist die|ist der|ist das", "är", "er", "jest"],
  ofEach: ["de cada", "de cada", "de chaque", "di ogni|di ciascun", "von jedem|von jeder", "av varje", "af hvert|af hver", "każdego|każdej"],
  suchThat: ["tal que|tais que", "tal que|tales que", "tel que|telle que|tels que|telles que", "tale che|tali che", "so dass|sodass|für die gilt dass|für den gilt dass|für das gilt dass", "så att|sådant att|sådan att|sådana att", "således at|sådan at|for hvilket det gælder at|for hvilken det gælder at", "takiego że|takiej że|takich że|taki że|taka że|takie że"],
  sum: ["soma", "suma", "somme", "somma", "Summe", "summan", "summen", "sumą|suma"],
  count: ["contagem", "recuento|cuenta", "nombre|compte", "conteggio|conto", "Anzahl", "antalet", "antallet", "liczbą|liczba"],
  average: ["média", "promedio|media", "moyenne", "media", "Durchschnitt|Mittelwert", "medelvärdet|genomsnittet", "gennemsnittet|middelværdien", "średnią|średnia"],
  min: ["mínimo|mín", "mínimo|mín", "minimum|min", "minimo|min", "Minimum|Min", "minimum|minimivärdet|min", "minimum|minimummet|min", "minimum|min"],
  max: ["máximo|máx", "máximo|máx", "maximum|max", "massimo|max", "Maximum|Max", "maximum|maximivärdet|max", "maksimum|maksimummet|maks", "maksimum|maks"],
  list: ["lista", "lista", "liste", "lista", "Liste", "listan", "listen", "listą|lista"],
  expects: ["espera", "espera", "attend", "attende", "erwartet", "förväntar sig", "forventer", "oczekuje"],
  answers: ["respostas", "respuestas", "les réponses|réponses", "risposte", "die Antworten|Antworten", "svaren|svar", "svarene|svar", "odpowiedzi"],
  synonym: ["sinónimo|sinônimo", "sinónimo", "synonyme", "sinonimo", "Synonym", "synonym", "synonym", "synonim"],
  opposite: ["oposto", "opuesto", "opposé", "opposto", "Gegenteil", "motsats", "modsætning", "przeciwieństwo"],
  assumable: ["desconhecido|desconhecida|assumível", "desconocido|desconocida|asumible", "inconnu|inconnue|supposable", "sconosciuto|sconosciuta|assumibile", "unbekannt|annehmbar", "okänd|okänt|antagbar", "ukendt|antaget|formodet", "nieznany|nieznana|nieznane|domniemany|domniemana|domniemane"],
  undefined: ["indefinido|indefinida|elemento de cenário", "indefinido|indefinida|elemento de escenario", "indéfini|indéfinie|élément de scénario", "indefinito|indefinita|elemento di scenario", "undefiniert|Szenarioelement", "odefinierad|odefinierat|scenarioelement", "udefineret|scenarieelement", "nieokreślony|nieokreślona|nieokreślone|element scenariusza"],
  memorable: ["memorável|memorizável|memorizado|memorizada", "memorable|memorizable|memorizado|memorizada", "mémorisable|mémorisé|mémorisée", "memorabile|memorizzabile|memorizzato|memorizzata", "gemerkt|zwischengespeichert", "memorerad|memorerat|cachad|cachat", "husket|mellemlagret|cachelagret", "zapamiętywany|zapamiętywana|zapamiętywane|zapamiętany|zapamiętana|zapamiętane"],
  accordingTo: ["de acordo com|segundo", "de acuerdo con|según", "selon", "secondo|stando a", "gemäß|laut", "enligt", "ifølge|i henhold til", "według|zgodnie z"],
  statedIn: ["conforme consta em|conforme consta no|conforme consta na", "como consta en|según consta en", "comme indiqué dans", "come indicato in|come risulta da", "wie angegeben in|wie festgestellt in", "såsom anges i|som anges i", "som anført i|som angivet i", "jak stwierdzono w|jak podano w"],
  withProvenance: ["com proveniência", "con procedencia", "avec pour source|avec provenance", "con provenienza", "mit Quellenangabe|mit Herkunft", "med källa|med ursprung", "med kildeangivelse|med oprindelse", "ze wskazaniem źródła|ze źródłem"],
  confer: ["confer|confira", "confer|véase", "confer|voir", "confer|confronta", "vergleiche|siehe", "jämför|se", "jævnfør|se", "porównaj|zobacz"],
  because: ["porque", "porque", "car|parce que|au motif que", "perché|poiché", "denn|weil|da", "eftersom|därför att", "fordi|da|idet", "ponieważ|gdyż|bo"],
  at: ["em|na|no", "en", "à", "a|al|alla", "bei|unter", "vid|på", "hos|ved|på", "w|przy"],
  unknowns: ["e desconhecidos", "y desconocidos", "et les inconnues|et inconnues|et inconnus", "e sconosciuti|e sconosciute", "und Unbekannte", "och okända", "og ukendte", "oraz niewiadome|i niewiadome"],
  anyUnknowns: ["e quaisquer desconhecidos", "y cualesquiera desconocidos", "et quelles que soient les inconnues|et toutes inconnues|et tous inconnus", "e qualsiasi sconosciuto|e qualunque sconosciuto", "und beliebige Unbekannte", "och eventuella okända", "og eventuelle ukendte", "oraz dowolne niewiadome|i dowolne niewiadome"],
  never: ["nunca é o caso que", "nunca es el caso que", "il n'est jamais vrai que|il n'est jamais vrai qu'", "non è mai il caso che", "es ist nie der Fall dass|ist es nie der Fall dass|es nie der Fall ist dass", "det är aldrig så att|är det aldrig så att|det aldrig är så att", "det er aldrig tilfældet at|er det aldrig tilfældet at|det aldrig er tilfældet at", "nigdy nie jest prawdą że"],
  certain: ["é certo que", "es seguro que", "il est certain que|il est certain qu'", "è certo che", "es steht fest dass|steht es fest dass|es feststeht dass", "det är säkert att|är det säkert att", "det er sikkert at|er det sikkert at", "jest pewne że"],
  openWhether: ["está em aberto se", "queda abierto si", "il reste à savoir si|il reste à savoir s'", "resta aperto se", "es ist offen ob|ist es offen ob|es offen ist ob", "det är öppet om|är det öppet om", "det er åbent om|er det åbent om", "pozostaje otwarte czy"],
  asIn: ["como em", "como en", "comme dans", "come in", "wie in", "som i", "som i", "jak w"],
  mustNot: ["não pode ser verdade que", "no puede ser cierto que", "il ne doit pas être vrai que", "non deve essere vero che", "es darf nicht sein dass|Es darf nicht sein dass|es ist unzulässig dass|Es ist unzulässig dass|es darf nicht wahr sein dass|Es darf nicht wahr sein dass", "det får inte vara så att|det får inte gälla att|det är otillåtet att", "det må ikke være sandt at|det må ikke være tilfældet at|det er ikke tilladt at", "nie może być prawdą że|jest niedopuszczalne aby"],
  flip: ["que alteração mínima ao cenário faz com que|que alterações mínimas ao cenário fazem com que", "qué cambio mínimo al escenario hace que|qué cambios mínimos al escenario hacen que", "quel changement minimal du scénario fait que|quels changements minimaux du scénario font que", "quale cambiamento minimo dello scenario fa sì che|quali cambiamenti minimi dello scenario fanno sì che", "welche minimale Änderung des Szenarios bewirkt dass|welche minimalen Änderungen des Szenarios bewirken dass", "vilken minimal ändring av scenariot gör att|vilka minimala ändringar av scenariot gör att", "hvilken minimal ændring af scenariet bevirker at|hvilke minimale ændringer af scenariet bevirker at", "jaka minimalna zmiana scenariusza sprawia że|jakie minimalne zmiany scenariusza sprawiają że"],
  changes: ["alterações", "cambios", "les changements|changements", "cambiamenti", "die Änderungen|Änderungen", "ändringarna|ändringar", "ændringerne|ændringer", "zmian|zmiany"],
  assuming: ["assumindo", "asumiendo|suponiendo", "en supposant que|en supposant|supposant", "assumendo|supponendo", "unter der Annahme dass|unter der Annahme|angenommen", "under antagandet att|förutsatt att", "under forudsætning af at|forudsat at|antaget at", "przy założeniu że|zakładając że|zakładając"],
  prefixes: ["os prefixos são", "los prefijos son", "les préfixes sont", "i prefissi sono", "die Präfixe sind", "prefixen är", "præfikserne er", "prefiksy są"],
  properties: ["as propriedades RDF são", "las propiedades RDF son", "les propriétés RDF sont", "le proprietà RDF sono", "die RDF-Eigenschaften sind", "RDF-egenskaperna är", "RDF-egenskaberne er", "właściwości RDF są"],
  noAnswers: ["sem respostas", "sin respuestas", "aucune réponse", "nessuna risposta", "keine Antworten", "inga svar", "ingen svar", "brak odpowiedzi"],
  noQueries: ["sem consultas", "sin consultas", "aucune requête", "nessuna interrogazione", "keine Abfragen", "inga frågor", "ingen forespørgsler", "brak zapytań"],
  withScenario: ["no cenário", "en el escenario", "dans le scénario", "nello scenario", "im Szenario", "i scenariot", "i scenariet", "w scenariuszu"],
  differs: ["diferente do esperado", "distinto de lo esperado", "différent de ce qui était attendu", "diverso dal previsto", "weicht von der Erwartung ab", "avviker från det förväntade", "afviger fra det forventede", "niezgodne z oczekiwaniami"],
  nominal: ["uma coisa", "una cosa", "une chose", "una cosa", "eine Sache", "en sak", "en ting", "pewna rzecz"],
  boolFalse: ["falso", "falso", "faux", "falso", "falsch", "falskt", "falsk", "fałsz"],
  boolTrue: ["verdadeiro", "verdadero", "vrai", "vero", "wahr", "sant", "sand", "prawda"],
  noChange: ["nenhuma alteração necessária", "no se necesita ningún cambio", "aucun changement nécessaire", "nessun cambiamento necessario", "keine Änderung erforderlich", "ingen ändring behövs", "ingen ændring nødvendig", "żadna zmiana nie jest potrzebna"],
  add: ["adicionar", "añadir", "ajouter", "aggiungi", "hinzufügen", "lägg till", "tilføj", "dodaj"],
  remove: ["remover", "quitar", "retirer", "rimuovi", "entfernen", "ta bort", "fjern", "usuń"],
};

const templates = [
  ["equal", "{1} é igual a {2}", "{1} es igual a {2}", "{1} est égal à {2}|{1} est égale à {2}", "{1} è uguale a {2}", "{1} ist gleich {2}", "{1} är lika med {2}", "{1} er lig med {2}", "{1} jest równy {2}|{1} jest równa {2}|{1} jest równe {2}|{1} równa się {2}"],
  ["different", "{1} não é igual a {2}|{1} é diferente de {2}", "{1} no es igual a {2}|{1} es diferente de {2}", "{1} est différent de {2}|{1} est différente de {2}", "{1} non è uguale a {2}|{1} è diverso da {2}|{1} è diversa da {2}", "{1} ist nicht gleich {2}|{1} ist ungleich {2}|{1} ist verschieden von {2}", "{1} är inte lika med {2}|{1} skiljer sig från {2}|{1} är skild från {2}", "{1} er ikke lig med {2}|{1} er forskellig fra {2}", "{1} nie jest równy {2}|{1} nie jest równa {2}|{1} nie jest równe {2}|{1} jest różny od {2}|{1} jest różna od {2}|{1} jest różne od {2}"],
  ["ge", "{1} é superior ou igual a {2}", "{1} es superior o igual a {2}", "{1} est supérieur ou égal à {2}|{1} est supérieure ou égale à {2}", "{1} è superiore o uguale a {2}", "{1} ist größer oder gleich {2}|{1} ist größer als oder gleich {2}|{1} ist mindestens {2}|{1} beträgt mindestens {2}", "{1} är större än eller lika med {2}|{1} är minst {2}|{1} uppgår till minst {2}", "{1} er større end eller lig med {2}|{1} er mindst {2}|{1} udgør mindst {2}", "{1} jest większy lub równy {2}|{1} jest większa lub równa {2}|{1} jest większe lub równe {2}|{1} wynosi co najmniej {2}"],
  ["le", "{1} é inferior ou igual a {2}", "{1} es inferior o igual a {2}", "{1} est inférieur ou égal à {2}|{1} est inférieure ou égale à {2}", "{1} è inferiore o uguale a {2}", "{1} ist kleiner oder gleich {2}|{1} ist kleiner als oder gleich {2}|{1} ist höchstens {2}|{1} beträgt höchstens {2}", "{1} är mindre än eller lika med {2}|{1} är högst {2}|{1} uppgår till högst {2}", "{1} er mindre end eller lig med {2}|{1} er højst {2}|{1} udgør højst {2}", "{1} jest mniejszy lub równy {2}|{1} jest mniejsza lub równa {2}|{1} jest mniejsze lub równe {2}|{1} wynosi co najwyżej {2}"],
  ["gt", "{1} é superior a {2}", "{1} es superior a {2}", "{1} est supérieur à {2}|{1} est supérieure à {2}", "{1} è superiore a {2}", "{1} ist größer als {2}|{1} übersteigt {2}", "{1} är större än {2}|{1} överstiger {2}", "{1} er større end {2}|{1} overstiger {2}", "{1} jest większy niż {2}|{1} jest większa niż {2}|{1} jest większe niż {2}|{1} przekracza {2}"],
  ["lt", "{1} é inferior a {2}", "{1} es inferior a {2}", "{1} est inférieur à {2}|{1} est inférieure à {2}", "{1} è inferiore a {2}", "{1} ist kleiner als {2}|{1} unterschreitet {2}", "{1} är mindre än {2}|{1} understiger {2}", "{1} er mindre end {2}|{1} underskrider {2}", "{1} jest mniejszy niż {2}|{1} jest mniejsza niż {2}|{1} jest mniejsze niż {2}|{1} jest poniżej {2}"],
  ["geDate", "{1} é posterior ou igual a {2}", "{1} es posterior o igual a {2}", "{1} est postérieur ou égal à {2}|{1} est postérieure ou égale à {2}", "{1} è posteriore o uguale a {2}", "{1} liegt nicht vor {2}|{1} ist nach oder gleich {2}|{1} liegt nach oder auf {2}", "{1} infaller på eller efter {2}|{1} är inte före {2}|{1} infaller inte före {2}", "{1} er efter eller lig med {2}|{1} er ikke før {2}|{1} ligger ikke før {2}", "{1} przypada nie wcześniej niż {2}|{1} przypada w dniu {2} lub później"],
  ["leDate", "{1} é anterior ou igual a {2}", "{1} es anterior o igual a {2}", "{1} est antérieur ou égal à {2}|{1} est antérieure ou égale à {2}", "{1} è anteriore o uguale a {2}", "{1} liegt nicht nach {2}|{1} ist vor oder gleich {2}|{1} liegt vor oder auf {2}", "{1} infaller på eller före {2}|{1} är inte efter {2}|{1} infaller inte efter {2}", "{1} er før eller lig med {2}|{1} er ikke efter {2}|{1} ligger ikke efter {2}", "{1} przypada nie później niż {2}|{1} przypada w dniu {2} lub wcześniej"],
  ["gtDate", "{1} é posterior a {2}", "{1} es posterior a {2}", "{1} est postérieur à {2}|{1} est postérieure à {2}", "{1} è posteriore a {2}", "{1} ist nach {2}|{1} liegt nach {2}", "{1} är efter {2}|{1} infaller efter {2}", "{1} er efter {2}|{1} ligger efter {2}", "{1} przypada po {2}|{1} następuje po {2}"],
  ["ltDate", "{1} é anterior a {2}", "{1} es anterior a {2}", "{1} est antérieur à {2}|{1} est antérieure à {2}", "{1} è anteriore a {2}", "{1} ist vor {2}|{1} liegt vor {2}", "{1} är före {2}|{1} infaller före {2}", "{1} er før {2}|{1} ligger før {2}", "{1} przypada przed {2}|{1} poprzedza {2}"],
  ["known", "{1} é conhecido|{1} é conhecida", "{1} es conocido|{1} es conocida", "{1} est connu|{1} est connue", "{1} è noto|{1} è nota", "{1} ist bekannt", "{1} är känd|{1} är känt", "{1} er kendt", "{1} jest znany|{1} jest znana|{1} jest znane"],
  ["is", "{1} é {2}", "{1} es {2}", "{1} est {2}", "{1} è {2}", "{1} ist {2}|{1} beträgt {2}", "{1} är {2}|{1} uppgår till {2}", "{1} er {2}|{1} udgør {2}", "{1} jest {2}|{1} wynosi {2}"],
  ["member", "{1} está em {2}", "{1} está en {2}", "{1} est dans {2}|{1} figure dans {2}", "{1} è in {2}", "{1} ist in {2}|{1} ist enthalten in {2}", "{1} finns i {2}|{1} ingår i {2}", "{1} er i {2}|{1} er indeholdt i {2}|{1} indgår i {2}", "{1} jest w {2}|{1} należy do {2}|{1} znajduje się w {2}"],
  ["daysAfter", "{1} é {2} dias depois de {3}", "{1} es {2} días después de {3}", "{1} est {2} jours après {3}", "{1} è {2} giorni dopo {3}", "{1} ist {2} Tage nach {3}|{1} liegt {2} Tage nach {3}", "{1} är {2} dagar efter {3}|{1} infaller {2} dagar efter {3}|{1} är {2} dag efter {3}", "{1} er {2} dage efter {3}|{1} ligger {2} dage efter {3}", "{1} przypada {2} dni po {3}|{1} przypada {2} dzień po {3}|{1} jest {2} dni po {3}"],
  ["minimum", "o mínimo de {1} e {2} é {3}", "el mínimo de {1} y {2} es {3}", "le minimum de {1} et {2} est {3}", "il minimo di {1} e {2} è {3}", "das Minimum von {1} und {2} ist {3}", "minimum av {1} och {2} är {3}|det minsta av {1} och {2} är {3}", "minimum af {1} og {2} er {3}|minimummet af {1} og {2} er {3}", "minimum z {1} i {2} wynosi {3}|minimum z {1} i {2} jest {3}"],
  ["maximum", "o máximo de {1} e {2} é {3}", "el máximo de {1} y {2} es {3}", "le maximum de {1} et {2} est {3}", "il massimo di {1} e {2} è {3}", "das Maximum von {1} und {2} ist {3}", "maximum av {1} och {2} är {3}|det största av {1} och {2} är {3}", "maksimum af {1} og {2} er {3}|maksimummet af {1} og {2} er {3}", "maksimum z {1} i {2} wynosi {3}|maksimum z {1} i {2} jest {3}"],
  ["admissible", "{1} é admissível segundo {2}|{1} é admissível sob {2}", "{1} es admisible según {2}|{1} es admisible bajo {2}", "{1} est admissible selon {2}|{1} est recevable selon {2}", "{1} è ammissibile secondo {2}|{1} è ammissibile per {2}", "{1} ist zulässig nach {2}|{1} ist zulässig gemäß {2}", "{1} är tillåtlig enligt {2}|{1} är tillåtligt enligt {2}|{1} är tillåten enligt {2}", "{1} er tilladt i henhold til {2}|{1} er tilladt efter {2}", "{1} jest dopuszczalny według {2}|{1} jest dopuszczalna według {2}|{1} jest dopuszczalne według {2}|{1} jest dopuszczalny na podstawie {2}"],
  ['length', 'o comprimento de {1} é {2}', 'la longitud de {1} es {2}', 'la longueur de {1} est {2}', 'la lunghezza di {1} è {2}', 'die Länge von {1} ist {2}',
    'längden på {1} är {2}', 'længden af {1} er {2}', 'długość {1} wynosi {2}'],
  ['reverse', '{1} é a inversão de {2}', '{1} es la lista inversa de {2}', '{1} est l’inverse de {2}', '{1} è la lista inversa di {2}', '{1} ist die Umkehrung von {2}',
    '{1} är omvändningen av {2}', '{1} er den omvendte liste af {2}', '{1} jest odwróceniem {2}'],
  ['append', '{1} seguida de {2} dá {3}', '{1} seguida de {2} da {3}', '{1} suivie de {2} donne {3}', '{1} seguita da {2} dà {3}', '{1} gefolgt von {2} ergibt {3}',
    '{1} följd av {2} ger {3}', '{1} efterfulgt af {2} giver {3}', '{1} połączona z {2} daje {3}'],
  ['headTail', '{1} tem {2} como primeiro elemento e {3} como resto', '{1} tiene {2} como primer elemento y {3} como resto',
    '{1} a pour premier élément {2} et pour reste {3}', '{1} ha {2} come primo elemento e {3} come resto',
    '{1} hat {2} als erstes Element und {3} als Rest', '{1} har {2} som första element och {3} som resten',
    '{1} har {2} som første element og {3} som resten', '{1} ma pierwszy element {2} i resztę {3}'],
  ['graphContains', '{1} contém o triplo ({2}, {3}, {4})', '{1} contiene la tripleta ({2}, {3}, {4})', '{1} contient le triplet ({2}, {3}, {4})',
    '{1} contiene la tripla ({2}, {3}, {4})', '{1} enthält das Tripel ({2}, {3}, {4})',
    '{1} innehåller trippeln ({2}, {3}, {4})', '{1} indeholder triplen ({2}, {3}, {4})', '{1} zawiera trójkę ({2}, {3}, {4})'],
];

const elisions = { fr: /^(?:l|d|qu|n|s|j|c|m|t)['’](?=\p{L})/iu, it: /^(?:l|d|un|dell|all|dall|nell|sull)['’](?=\p{L})/iu };
const contractions = {
  pt: { do: 'de o', da: 'de a', dos: 'de os', das: 'de as', no: 'em o', na: 'em a', nos: 'em os', nas: 'em as',
    ao: 'a o', aos: 'a os', à: 'a a', às: 'a as', pelo: 'por o', pela: 'por a', pelos: 'por os', pelas: 'por as' },
  fr: { au: 'à le', aux: 'à les', du: 'de le' },
  de: { am: 'an dem', im: 'in dem', zum: 'zu dem', zur: 'zu der', vom: 'von dem', beim: 'bei dem', ins: 'in das', ans: 'an das' },
};

const normalize = (text) => text.toLowerCase().replaceAll('’', "'");
const tokenizePhrase = (phrase, elision) => normalize(phrase).split(' ').flatMap((word) => {
  const part = elision?.exec(word)?.[0];
  return part ? [part, word.slice(part.length)] : [word];
});

// An object whose values are made when first read: make(key) for each key.
// A run reads at most one language, so the others cost nothing.
export function lazyTable(keys, make) {
  const table = {};
  for (const key of keys) {
    Object.defineProperty(table, key, {
      enumerable: true,
      configurable: true,
      get() {
        const value = make(key);
        Object.defineProperty(table, key, { value, enumerable: true });
        return value;
      },
    });
  }
  return table;
}

const codes = Object.keys(names);
export const leLanguages = lazyTable(codes, (code) => {
  const name = names[code], i = codes.indexOf(code);
  const phrases = Object.fromEntries(Object.entries(vocabulary).map(([key, row]) => [key, row[i].split('|')]));
  const elision = elisions[code], words = Object.fromEntries(Object.entries(phrases).map(([key, forms]) =>
    [key, forms.map((form) => tokenizePhrase(form, elision))]));
  const definite = words.definite.flat().concat(elision ? ["l'"] : []);
  const articles = words.articles.flat().filter((word) => !definite.includes(word)).concat(code === 'it' ? ["un'"] : []);
  const introducing = new Set([...articles, ...words.each.flat(), ...words.which.filter((form) => form.length === 1).flat()]);
  const questions = ['which', 'who', 'what', 'when', 'where'].flatMap((key) => words[key].filter((form) => form.length === 1).flat());
  const builtins = templates.flatMap(([op, ...forms]) => forms[i].split('|').map((form) => [op, form.replace(/\{[1-4]\}/g, '*x*')]));
  const groups = [['all', 'and'], ['atLeastOne', 'or'], ['any', 'or'], ['either', 'or']]
    .flatMap(([key, op]) => words[key].map((form) => [form, op]));
  return { code, name, phrases, words, definite, articles, introducing, questions, builtins, groups, elision,
    contractions: contractions[code] ?? {} };
});
// The words that open a document, which select its language.
const openers = new Map(codes.map((code, i) => [tokenizePhrase(vocabulary.opener[i].split('|')[0], elisions[code]).join(' '), code]));

// The opener follows any leading comments. Its spelling selects the language,
// even though each of these documents uses .le as its extension.
export const dutchOpener = 'de doeltaal is';
export function leLanguage(text) {
  const start = String(text).replace(/^(?:\s+|[%#][^\n]*|\/\*[\s\S]*?\*\/)*/, '').split(':', 1)[0].trim();
  const opener = normalize(start).replace(/\s+/g, ' ');
  if (opener === dutchOpener) return 'nl';
  if (opener === 'the target language is') return 'en';
  return openers.get(opener) ?? null;
}
