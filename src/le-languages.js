// The declared languages of .le documents. The vocabulary follows Logical
// English 2's program syntax, as documented in its language guide.
const names = { pt: 'Português Lógico', es: 'Español Lógico', fr: 'Français Logique', it: 'Italiano Logico', de: 'Logisches Deutsch' };

// Each row is Portuguese, Spanish, French, Italian and German. A bar gives
// alternate phrases in the same language.
const vocabulary = {
  opener: ["a linguagem alvo é", "el lenguaje objetivo es", "la langue cible est", "il linguaggio obiettivo è", "die Zielsprache ist"],
  templates: ["os modelos são", "las plantillas son", "les modèles sont", "i modelli sono", "die Vorlagen sind|die Satzmuster sind"],
  predicates: ["os predicados são", "los predicados son", "les prédicats sont", "i predicati sono", "die Prädikate sind"],
  functions: ["as funções são", "las funciones son", "les fonctions sont", "le funzioni sono", "die Funktionen sind"],
  ontology: ["a ontologia é", "la ontología es", "la taxonomie est|l'ontologie est", "la tassonomia è", "die Ontologie ist"],
  constants: ["as constantes são", "las constantes son", "les constantes sont", "le costanti sono", "die Konstanten sind"],
  kb: ["a base de conhecimento", "la base de conocimiento", "la base de connaissances", "la base di conoscenza", "die Wissensbasis"],
  includes: ["inclui", "incluye", "comprend|inclut", "include", "enthält|umfasst"],
  resources: ["inclui estes recursos", "incluye estos recursos", "comprend ces ressources|inclut ces ressources", "include queste risorse", "enthält diese Ressourcen|umfasst diese Ressourcen"],
  scenarios: ["inclui estes cenários", "incluye estos escenarios", "comprend ces scénarios|inclut ces scénarios", "include questi scenari", "enthält diese Szenarien|umfasst diese Szenarien"],
  contract: ["o contrato", "el contrato", "le contrat", "il contratto", "der Vertrag"],
  states: ["estabelece que", "establece que", "stipule que", "stabilisce che", "bestimmt dass|legt fest dass"],
  scenario: ["cenário", "escenario", "scénario", "scenario", "Szenario|szenario|Sachverhalt|sachverhalt"],
  query: ["consulta", "consulta", "requête", "interrogazione", "Abfrage|abfrage|Fallfrage|fallfrage"],
  section: ["secção|seção", "sección", "section", "sezione", "Abschnitt|abschnitt"],
  is: ["é", "es", "est", "è", "ist"],
  rule: ["regra", "regla", "règle", "regola", "Regel|regel"],
  if: ["se", "si", "si", "se", "wenn|falls|Wenn|Falls"],
  onlyIf: ["apenas se|somente se", "solo si|sólo si", "seulement si|uniquement si", "solo se|soltanto se", "nur wenn|nur falls"],
  and: ["e", "y", "et", "e", "und"],
  or: ["ou", "o", "ou", "o|oppure", "oder"],
  either: ["uma das seguintes|um dos seguintes", "una de las siguientes|uno de los siguientes", "une des conditions suivantes|une des suivantes|un des suivants", "una delle seguenti|uno dei seguenti", "eine der folgenden Bedingungen|eine der folgenden|eines der folgenden"],
  any: ["alguma das seguintes|algum dos seguintes", "alguna de las siguientes|alguno de los siguientes", "l'une quelconque des conditions suivantes|une quelconque des suivantes|un quelconque des suivants", "qualcuna delle seguenti|qualcuno dei seguenti", "irgendeine der folgenden Bedingungen|irgendeine der folgenden|irgendeines der folgenden"],
  all: ["todas as seguintes|todos os seguintes", "todas las siguientes|todos los siguientes", "toutes les conditions suivantes|toutes les suivantes|tous les suivants", "tutte le seguenti|tutti i seguenti", "alle folgenden Bedingungen|alle der folgenden|alle folgenden"],
  atLeastOne: ["pelo menos uma das seguintes|pelo menos um dos seguintes", "al menos una de las siguientes|al menos uno de los siguientes", "au moins une des conditions suivantes|au moins une des suivantes|au moins un des suivants", "almeno una delle seguenti|almeno uno dei seguenti", "mindestens eine der folgenden Bedingungen|mindestens eine der folgenden|mindestens eines der folgenden"],
  not: ["não é o caso que|não se verifica que", "no es el caso que|no se cumple que", "il n'est pas vrai que|il est faux que|il est exclu que", "non è il caso che|non risulta che", "es ist nicht der Fall dass|ist es nicht der Fall dass|es nicht der Fall ist dass|es trifft nicht zu dass|trifft es nicht zu dass|es nicht zutrifft dass|es gilt nicht mehr dass|gilt nicht mehr dass|es gilt nicht dass|gilt nicht dass|nicht gilt dass|nicht der Fall dass"],
  forAll: ["para todos os casos em que", "para todos los casos en que", "pour tous les cas où|dans tous les cas où", "per tutti i casi in cui", "für alle Fälle in denen|in allen Fällen in denen|immer wenn"],
  consequence: ["é o caso que|verifica-se que", "es el caso que|se cumple que", "il est avéré que", "è il caso che|risulta che", "ist es der Fall dass|es ist der Fall dass|es der Fall ist dass|gilt dass"],
  articles: ["um|uma|o|a|os|as|uns|umas|algum|alguma|alguns|algumas", "un|una|el|la|los|las|unos|unas|algún|alguna|algunos|algunas", "un|une|le|la|les|quelque|quelques", "un|una|uno|il|lo|la|i|gli|le|qualche|alcuni|alcune", "ein|eine|einen|einem|einer|eines|der|die|das|den|dem|des|einige|einigen|irgendein|irgendeine|irgendeinen|irgendeinem|irgendeiner|irgendeines"],
  definite: ["o|a|os|as", "el|la|los|las", "le|la|les", "il|lo|la|i|gli|le", "der|die|das|den|dem|des"],
  some: ["algum|alguma|alguns|algumas", "algún|alguna|algunos|algunas", "quelque|quelques", "qualche|alcuni|alcune", "irgendein|irgendeine|irgendeinen|irgendeinem|irgendeiner|irgendeines|einige|einigen"],
  // Indefinite pronouns stand for some person or thing on their own, without
  // committing to a gender: alguém gosta de gatos.
  pronouns: ["alguém|algo", "alguien|algo", "quelqu'un|quelqu'une", "qualcuno|qualcuna|qualcosa", "jemand|etwas"],
  each: ["cada", "cada", "chaque", "ogni|ciascun|ciascuna", "jeder|jede|jedes|jeden|jedem"],
  which: ["qual|quais", "cuál|cuáles|qué", "quel|quelle|quels|quelles", "quale|quali", "welcher|welche|welches|welchen|welchem|was für ein|was für eine"],
  who: ["quem", "quién", "qui", "chi", "wer"],
  what: ["quê", "qué", "quoi", "cosa", "was"],
  when: ["quando", "cuándo", "quand", "quando", "wann"],
  where: ["onde", "dónde", "où", "dove", "wo"],
  that: ["que", "que", "que", "che", "dass"],
  isA: ["é um|é uma|é de", "es un|es una|es de", "est un|est une|est de", "è un|è una|è uno|è di", "ist ein|ist eine|ist von"],
  isThe: ["é a|é o", "es la|es el", "est la|est le", "è la|è il", "ist die|ist der|ist das"],
  ofEach: ["de cada", "de cada", "de chaque", "di ogni|di ciascun", "von jedem|von jeder"],
  suchThat: ["tal que|tais que", "tal que|tales que", "tel que|telle que|tels que|telles que", "tale che|tali che", "so dass|sodass|für die gilt dass|für den gilt dass|für das gilt dass"],
  sum: ["soma", "suma", "somme", "somma", "Summe"],
  count: ["contagem", "recuento|cuenta", "nombre|compte", "conteggio|conto", "Anzahl"],
  average: ["média", "promedio|media", "moyenne", "media", "Durchschnitt|Mittelwert"],
  min: ["mínimo|mín", "mínimo|mín", "minimum|min", "minimo|min", "Minimum|Min"],
  max: ["máximo|máx", "máximo|máx", "maximum|max", "massimo|max", "Maximum|Max"],
  list: ["lista", "lista", "liste", "lista", "Liste"],
  expects: ["espera", "espera", "attend", "attende", "erwartet"],
  answers: ["respostas", "respuestas", "les réponses|réponses", "risposte", "die Antworten|Antworten"],
  synonym: ["sinónimo|sinônimo", "sinónimo", "synonyme", "sinonimo", "Synonym"],
  opposite: ["oposto", "opuesto", "opposé", "opposto", "Gegenteil"],
  assumable: ["desconhecido|desconhecida|assumível", "desconocido|desconocida|asumible", "inconnu|inconnue|supposable", "sconosciuto|sconosciuta|assumibile", "unbekannt|annehmbar"],
  undefined: ["indefinido|indefinida|elemento de cenário", "indefinido|indefinida|elemento de escenario", "indéfini|indéfinie|élément de scénario", "indefinito|indefinita|elemento di scenario", "undefiniert|Szenarioelement"],
  memorable: ["memorável|memorizável|memorizado|memorizada", "memorable|memorizable|memorizado|memorizada", "mémorisable|mémorisé|mémorisée", "memorabile|memorizzabile|memorizzato|memorizzata", "gemerkt|zwischengespeichert"],
  accordingTo: ["de acordo com|segundo", "de acuerdo con|según", "selon", "secondo|stando a", "gemäß|laut"],
  statedIn: ["conforme consta em|conforme consta no|conforme consta na", "como consta en|según consta en", "comme indiqué dans", "come indicato in|come risulta da", "wie angegeben in|wie festgestellt in"],
  withProvenance: ["com proveniência", "con procedencia", "avec pour source|avec provenance", "con provenienza", "mit Quellenangabe|mit Herkunft"],
  confer: ["confer|confira", "confer|véase", "confer|voir", "confer|confronta", "vergleiche|siehe"],
  because: ["porque", "porque", "car|parce que|au motif que", "perché|poiché", "denn|weil|da"],
  at: ["em|na|no", "en", "à", "a|al|alla", "bei|unter"],
  unknowns: ["e desconhecidos", "y desconocidos", "et les inconnues|et inconnues|et inconnus", "e sconosciuti|e sconosciute", "und Unbekannte"],
  anyUnknowns: ["e quaisquer desconhecidos", "y cualesquiera desconocidos", "et quelles que soient les inconnues|et toutes inconnues|et tous inconnus", "e qualsiasi sconosciuto|e qualunque sconosciuto", "und beliebige Unbekannte"],
  mustNot: ["não pode ser verdade que", "no puede ser cierto que", "il ne doit pas être vrai que", "non deve essere vero che", "es darf nicht sein dass|Es darf nicht sein dass|es ist unzulässig dass|Es ist unzulässig dass|es darf nicht wahr sein dass|Es darf nicht wahr sein dass"],
  flip: ["que alteração mínima ao cenário faz com que|que alterações mínimas ao cenário fazem com que", "qué cambio mínimo al escenario hace que|qué cambios mínimos al escenario hacen que", "quel changement minimal du scénario fait que|quels changements minimaux du scénario font que", "quale cambiamento minimo dello scenario fa sì che|quali cambiamenti minimi dello scenario fanno sì che", "welche minimale Änderung des Szenarios bewirkt dass|welche minimalen Änderungen des Szenarios bewirken dass"],
  changes: ["alterações", "cambios", "les changements|changements", "cambiamenti", "die Änderungen|Änderungen"],
  assuming: ["assumindo", "asumiendo|suponiendo", "en supposant que|en supposant|supposant", "assumendo|supponendo", "unter der Annahme dass|unter der Annahme|angenommen"],
  prefixes: ["os prefixos são", "los prefijos son", "les préfixes sont", "i prefissi sono", "die Präfixe sind"],
  properties: ["as propriedades RDF são", "las propiedades RDF son", "les propriétés RDF sont", "le proprietà RDF sono", "die RDF-Eigenschaften sind"],
  noAnswers: ["sem respostas", "sin respuestas", "aucune réponse", "nessuna risposta", "keine Antworten"],
  noQueries: ["sem consultas", "sin consultas", "aucune requête", "nessuna interrogazione", "keine Abfragen"],
  withScenario: ["no cenário", "en el escenario", "dans le scénario", "nello scenario", "im Szenario"],
  differs: ["diferente do esperado", "distinto de lo esperado", "différent de ce qui était attendu", "diverso dal previsto", "weicht von der Erwartung ab"],
  nominal: ["uma coisa", "una cosa", "une chose", "una cosa", "eine Sache"],
  boolFalse: ["falso", "falso", "faux", "falso", "falsch"],
  boolTrue: ["verdadeiro", "verdadero", "vrai", "vero", "wahr"],
  noChange: ["nenhuma alteração necessária", "no se necesita ningún cambio", "aucun changement nécessaire", "nessun cambiamento necessario", "keine Änderung erforderlich"],
  add: ["adicionar", "añadir", "ajouter", "aggiungi", "hinzufügen"],
  remove: ["remover", "quitar", "retirer", "rimuovi", "entfernen"],
};

const templates = [
  ["equal", "{1} é igual a {2}", "{1} es igual a {2}", "{1} est égal à {2}|{1} est égale à {2}", "{1} è uguale a {2}", "{1} ist gleich {2}"],
  ["different", "{1} não é igual a {2}|{1} é diferente de {2}", "{1} no es igual a {2}|{1} es diferente de {2}", "{1} est différent de {2}|{1} est différente de {2}", "{1} non è uguale a {2}|{1} è diverso da {2}|{1} è diversa da {2}", "{1} ist nicht gleich {2}|{1} ist ungleich {2}|{1} ist verschieden von {2}"],
  ["ge", "{1} é superior ou igual a {2}", "{1} es superior o igual a {2}", "{1} est supérieur ou égal à {2}|{1} est supérieure ou égale à {2}", "{1} è superiore o uguale a {2}", "{1} ist größer oder gleich {2}|{1} ist größer als oder gleich {2}|{1} ist mindestens {2}|{1} beträgt mindestens {2}"],
  ["le", "{1} é inferior ou igual a {2}", "{1} es inferior o igual a {2}", "{1} est inférieur ou égal à {2}|{1} est inférieure ou égale à {2}", "{1} è inferiore o uguale a {2}", "{1} ist kleiner oder gleich {2}|{1} ist kleiner als oder gleich {2}|{1} ist höchstens {2}|{1} beträgt höchstens {2}"],
  ["gt", "{1} é superior a {2}", "{1} es superior a {2}", "{1} est supérieur à {2}|{1} est supérieure à {2}", "{1} è superiore a {2}", "{1} ist größer als {2}|{1} übersteigt {2}"],
  ["lt", "{1} é inferior a {2}", "{1} es inferior a {2}", "{1} est inférieur à {2}|{1} est inférieure à {2}", "{1} è inferiore a {2}", "{1} ist kleiner als {2}|{1} unterschreitet {2}"],
  ["geDate", "{1} é posterior ou igual a {2}", "{1} es posterior o igual a {2}", "{1} est postérieur ou égal à {2}|{1} est postérieure ou égale à {2}", "{1} è posteriore o uguale a {2}", "{1} liegt nicht vor {2}|{1} ist nach oder gleich {2}|{1} liegt nach oder auf {2}"],
  ["leDate", "{1} é anterior ou igual a {2}", "{1} es anterior o igual a {2}", "{1} est antérieur ou égal à {2}|{1} est antérieure ou égale à {2}", "{1} è anteriore o uguale a {2}", "{1} liegt nicht nach {2}|{1} ist vor oder gleich {2}|{1} liegt vor oder auf {2}"],
  ["gtDate", "{1} é posterior a {2}", "{1} es posterior a {2}", "{1} est postérieur à {2}|{1} est postérieure à {2}", "{1} è posteriore a {2}", "{1} ist nach {2}|{1} liegt nach {2}"],
  ["ltDate", "{1} é anterior a {2}", "{1} es anterior a {2}", "{1} est antérieur à {2}|{1} est antérieure à {2}", "{1} è anteriore a {2}", "{1} ist vor {2}|{1} liegt vor {2}"],
  ["known", "{1} é conhecido|{1} é conhecida", "{1} es conocido|{1} es conocida", "{1} est connu|{1} est connue", "{1} è noto|{1} è nota", "{1} ist bekannt"],
  ["is", "{1} é {2}", "{1} es {2}", "{1} est {2}", "{1} è {2}", "{1} ist {2}|{1} beträgt {2}"],
  ["member", "{1} está em {2}", "{1} está en {2}", "{1} est dans {2}|{1} figure dans {2}", "{1} è in {2}", "{1} ist in {2}|{1} ist enthalten in {2}"],
  ["daysAfter", "{1} é {2} dias depois de {3}", "{1} es {2} días después de {3}", "{1} est {2} jours après {3}", "{1} è {2} giorni dopo {3}", "{1} ist {2} Tage nach {3}|{1} liegt {2} Tage nach {3}"],
  ["minimum", "o mínimo de {1} e {2} é {3}", "el mínimo de {1} y {2} es {3}", "le minimum de {1} et {2} est {3}", "il minimo di {1} e {2} è {3}", "das Minimum von {1} und {2} ist {3}"],
  ["maximum", "o máximo de {1} e {2} é {3}", "el máximo de {1} y {2} es {3}", "le maximum de {1} et {2} est {3}", "il massimo di {1} e {2} è {3}", "das Maximum von {1} und {2} ist {3}"],
  ["admissible", "{1} é admissível segundo {2}|{1} é admissível sob {2}", "{1} es admisible según {2}|{1} es admisible bajo {2}", "{1} est admissible selon {2}|{1} est recevable selon {2}", "{1} è ammissibile secondo {2}|{1} è ammissibile per {2}", "{1} ist zulässig nach {2}|{1} ist zulässig gemäß {2}"],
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

export const leLanguages = Object.fromEntries(Object.entries(names).map(([code, name], i) => {
  const phrases = Object.fromEntries(Object.entries(vocabulary).map(([key, row]) => [key, row[i].split('|')]));
  const elision = elisions[code], words = Object.fromEntries(Object.entries(phrases).map(([key, forms]) =>
    [key, forms.map((form) => tokenizePhrase(form, elision))]));
  const definite = words.definite.flat().concat(elision ? ["l'"] : []);
  const articles = words.articles.flat().filter((word) => !definite.includes(word)).concat(code === 'it' ? ["un'"] : []);
  const introducing = new Set([...articles, ...words.each.flat(), ...words.which.filter((form) => form.length === 1).flat()]);
  const questions = ['which', 'who', 'what', 'when', 'where'].flatMap((key) => words[key].filter((form) => form.length === 1).flat());
  const builtins = templates.flatMap(([op, ...forms]) => forms[i].split('|').map((form) => [op, form.replace(/\{[123]\}/g, '*x*')]));
  const groups = [['all', 'and'], ['atLeastOne', 'or'], ['any', 'or'], ['either', 'or']]
    .flatMap(([key, op]) => words[key].map((form) => [form, op]));
  return [code, { code, name, phrases, words, definite, articles, introducing, questions, builtins, groups, elision,
    contractions: contractions[code] ?? {} }];
}));

// The opener follows any leading comments. Its spelling selects the language,
// even though each of these documents uses .le as its extension.
export const dutchOpener = 'de doeltaal is';
export function leLanguage(text) {
  const start = String(text).replace(/^(?:\s+|[%#][^\n]*|\/\*[\s\S]*?\*\/)*/, '').split(':', 1)[0].trim();
  const opener = normalize(start).replace(/\s+/g, ' ');
  if (opener === dutchOpener) return 'nl';
  if (opener === 'the target language is') return 'en';
  return Object.values(leLanguages).find((locale) => locale.words.opener[0].join(' ') === opener)?.code ?? null;
}
