import { assert, errorOf } from './helpers.js';
import { main } from '../src/cli.js';
import { checkProof, compileLe, explainLe, run, writeLe } from '../src/index.js';
import { loadInputs } from '../src/formats.js';

export const localizedCases = [
  {
    name: 'Português Lógico',
    heading: 'os modelos são',
    number: '1.250,5',
    predicate: 'está apta',
    expected: '% consulta aptos no cenário teste\nAlice está apta.\n\n% consulta pontos no cenário teste\nAlice tem 1250,5 pontos.\n',
    because: 'porque Alice tem 1250,5 pontos',
    source: `a linguagem alvo é: prolog.
os modelos são:
    *uma pessoa* tem *uma pontuação* pontos.
    *uma pessoa* está apta.
    *uma pessoa* está bloqueada.
a base de conhecimento seleção inclui:
    uma pessoa está apta
        se a pessoa tem uma pontuação pontos
        e a pontuação é superior a 1.000
        e não é o caso que a pessoa está bloqueada.
cenário teste é:
    Alice tem 1.250,5 pontos.
    Bob tem 1.500 pontos.
    Bob está bloqueada.
    aptos espera respostas ["Alice está apta"].
    pontos espera respostas ["Alice tem 1.250,50 pontos"].
consulta aptos é: qual pessoa está apta.
consulta pontos é: Alice tem qual pontuação pontos.`,
  },
  {
    name: 'Español Lógico',
    heading: 'las plantillas son',
    number: '1.250,5',
    predicate: 'está admitida',
    expected: '% consulta aptos en el escenario prueba\nAlice está admitida.\n\n% consulta puntos en el escenario prueba\nAlice tiene 1250,5 puntos.\n',
    because: 'porque Alice tiene 1250,5 puntos',
    source: `el lenguaje objetivo es: prolog.
las plantillas son:
    *una persona* tiene *una puntuación* puntos.
    *una persona* está admitida.
    *una persona* está excluida.
la base de conocimiento selección incluye:
    una persona está admitida
        si la persona tiene una puntuación puntos
        y la puntuación es superior a 1.000
        y no es el caso que la persona está excluida.
escenario prueba es:
    Alice tiene 1.250,5 puntos.
    Bob tiene 1.500 puntos.
    Bob está excluida.
    aptos espera respuestas ["Alice está admitida"].
    puntos espera respuestas ["Alice tiene 1.250,50 puntos"].
consulta aptos es: qué persona está admitida.
consulta puntos es: Alice tiene qué puntuación puntos.`,
  },
  {
    name: 'Français Logique',
    heading: 'les modèles sont',
    number: '1.250,5',
    predicate: 'est admise',
    expected: '% requête aptos dans le scénario essai\nAlice est admise.\n\n% requête points dans le scénario essai\nAlice a 1250,5 points.\n',
    because: 'car Alice a 1250,5 points',
    source: `la langue cible est: prolog.
les modèles sont:
    *une élève* a *un score* points.
    *une élève* est admise.
    *une élève* est exclue.
la base de connaissances sélection comprend:
    une élève est admise
        si l’élève a un score points
        et le score est supérieur à 1.000
        et il est faux que l'élève est exclue.
scénario essai est:
    Alice a 1.250,5 points.
    Bob a 1.500 points.
    Bob est exclue.
    aptos attend les réponses ["Alice est admise"].
    points attend les réponses ["Alice a 1.250,50 points"].
requête aptos est: quelle élève est admise.
requête points est: Alice a quel score points.`,
  },
  {
    name: 'Italiano Logico',
    heading: 'i modelli sono',
    number: '1.250,5',
    predicate: 'è ammessa',
    expected: '% interrogazione aptos nello scenario prova\nAlice è ammessa.\n\n% interrogazione punti nello scenario prova\nAlice ha 1250,5 punti.\n',
    because: 'perché Alice ha 1250,5 punti',
    source: `il linguaggio obiettivo è: prolog.
i modelli sono:
    *una persona* ha *un punteggio* punti.
    *una persona* è ammessa.
    *una persona* è esclusa.
la base di conoscenza selezione include:
    una persona è ammessa
        se la persona ha un punteggio punti
        e il punteggio è superiore a 1.000
        e non è il caso che la persona è esclusa.
scenario prova è:
    Alice ha 1.250,5 punti.
    Bob ha 1.500 punti.
    Bob è esclusa.
    aptos attende risposte ["Alice è ammessa"].
    punti attende risposte ["Alice ha 1.250,50 punti"].
interrogazione aptos è: quale persona è ammessa.
interrogazione punti è: Alice ha quale punteggio punti.`,
  },
  {
    name: 'Logisches Deutsch',
    heading: 'Die Vorlagen sind',
    number: '1.250,5',
    predicate: 'ist zugelassen',
    expected: '% Abfrage aptos im Szenario Versuch\nAlice ist zugelassen.\n\n% Abfrage Punkte im Szenario Versuch\nAlice hat 1250,5 Punkte.\n',
    because: 'denn Alice hat 1250,5 Punkte',
    source: `Die Zielsprache ist: prolog.
Die Vorlagen sind:
    *eine Person* hat *eine Zahl* Punkte.
    *eine Person* ist zugelassen.
    *eine Person* ist gesperrt.
Die Wissensbasis Auswahl enthält:
    Eine Person ist zugelassen,
        wenn die Person eine Zahl Punkte hat
        und die Zahl größer als 1.000 ist
        und es nicht der Fall ist, dass die Person gesperrt ist.
Szenario Versuch ist:
    Alice hat 1.250,5 Punkte.
    Bob hat 1.500 Punkte.
    Bob ist gesperrt.
    aptos erwartet die Antworten ["Alice ist zugelassen"].
    Punkte erwartet die Antworten ["Alice hat 1.250,50 Punkte"].
Abfrage aptos ist: welche Person ist zugelassen.
Abfrage Punkte ist: Alice hat welche Zahl Punkte.`,
  },
];

export const dutchLe = `de doeltaal is: prolog.
de sjablonen zijn:
    *een persoon* kent *een naam*.
    *een persoon* is goedgekeurd.
de kennisbank demo bevat:
    een persoon is goedgekeurd als de persoon kent Ada.
    Noor kent Ada.
vraag goed is: welke persoon is goedgekeurd.`;

export const tests = {
  ...Object.fromEntries(localizedCases.map(({ name, source, expected, because }) => [
    `${name} runs localized rules, checks a proof and writes the expected answers`,
    () => {
      const loaded = compileLe([[source, 'source.le']]);
      const result = run(loaded.program, { proof: true });
      assert.equal(writeLe(result, loaded), expected);
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
      assert.ok(explainLe(loaded, result.proof).includes(because));
      let output = '', errors = '';
      const code = main(['source.le'], { readFile: () => source, stdout: (text) => { output += text; }, stderr: (text) => { errors += text; } });
      assert.equal(code, 0, errors);
      assert.equal(output, expected);
    },
  ])),

  'a Dutch declaration uses the Logical English program and output format'() {
    const le = compileLe([[dutchLe, 'source.le']]);
    const loaded = loadInputs([[dutchLe, 'source.le']]);
    assert.equal(le.kind, 'le');
    assert.equal(le.text, loaded.text);
    const proof = run(le.program, { proof: true });
    assert.equal(writeLe(proof, le), '% vraag goed\nNoor is goedgekeurd.\n');
    assert.match(explainLe(le, proof.proof), /omdat Noor kent Ada/);
    assert.equal(checkProof(loaded.program, proof.proof).valid, true);
    assert.match(errorOf(() => loadInputs([[dutchLe, 'source.ln']])), /rename the file to .le and start it with "de doeltaal is: prolog."/);
  },

  'different language declarations in one run get a specific error'() {
    assert.match(errorOf(() => compileLe([[dutchLe, 'dutch.le'], [localizedCases[0].source, 'portuguese.le']])),
      /portuguese\.le: line 1: Logisch Nederlands: all documents in one run must use Logisch Nederlands/);
  },

  'French template words match elided prepositions and nest a stated sentence'() {
    const source = `# Français Logique
la langue cible est: prolog.
les modèles sont:
    *une personne* cite *une source*.
    *une personne* accepte la raison de *une personne*.
    *une personne* explique que *une phrase*.
la base de connaissances reasons comprend:
    une personne accepte la raison d'une autre personne
        si la personne explique que l'autre personne cite un document.
    Ada explique que Bob cite un journal.
requête q est: quelle personne accepte la raison de quelle autre personne.`;
    const loaded = compileLe([[source, 'source.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% requête q\nAda accepte la raison de Bob.\n');
  },

  'Spanish universal conditions can compare lists through embedded Prolog membership'() {
    const source = `el lenguaje objetivo es: prolog.
las plantillas son:
    *un conjunto* es parte de *un conjunto*.
    *un conjunto* es un conjunto.
    *una cosa* pertenece a *un conjunto*.
la base de conocimiento ejemplo incluye:
    un conjunto A es parte de un conjunto B
        si A es un conjunto
        y B es un conjunto
        y para todos los casos en que
            una cosa pertenece a A
        es el caso que
            la cosa pertenece a B.
    una cosa pertenece a un conjunto si prolog member(la cosa, el conjunto).
    [a, b] es un conjunto.
    [a] es un conjunto.
consulta q es: cuál conjunto es parte de cuál otro conjunto.`;
    const loaded = compileLe([[source, 'source.le']]);
    assert.equal(writeLe(run(loaded.program), loaded),
      '% consulta q\n[a, b] es parte de [a, b].\n[a] es parte de [a, b].\n[a] es parte de [a].\n');
  },

  'German conditions handle genitives, verb order, negation, universal clauses and dotted dates'() {
    const source = `Die Zielsprache ist: prolog.
Die Vorlagen sind:
    *ein Kind* ist zufrieden.
    *ein Kind* ist laut.
    *ein Kind* ist der Freund *eines Kindes*.
    *ein Kind* spielt an *einem Datum*.
Die Wissensbasis Spiel enthält:
    Ein Kind ist zufrieden,
        wenn das Kind der Freund von Ben ist
        und das Kind nicht laut ist
        und für alle Fälle, in denen
            das Kind der Freund eines anderen Kindes ist,
        gilt, dass
            das andere Kind am 02.03.2026 spielt.
    Anna ist der Freund von Ben.
    Ben spielt am 02.03.2026.
    Chris ist laut.
    Chris ist der Freund von Ben.
Abfrage q ist: welches Kind ist zufrieden und welches Kind ist der Freund von Ben.
Abfrage r ist: Ben spielt an welchem Datum.`;
    const loaded = compileLe([[source, 'source.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% Abfrage q\nAnna ist zufrieden und Anna ist der Freund von Ben.\n\n% Abfrage r\nBen spielt am 2026-03-02.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'the word for some in each language makes a fact state one witness'() {
    const documents = [
      ['the target language is: prolog.\nthe templates are:\n    *a person* likes *a thing*.\nthe knowledge base cats includes:\n    some person likes cats.\nquery v is: which person likes cats.\nquery w is: 42 likes cats.',
        '% query v\nsome person likes cats.\n\n% query w\n% no answers\n'],
      ['de doeltaal is: prolog.\nde sjablonen zijn:\n    *een persoon* houdt van *een ding*.\nde kennisbank katten bevat:\n    enig persoon houdt van katten.\nvraag v is: welke persoon houdt van katten.\nvraag w is: 42 houdt van katten.',
        '% vraag v\nenig persoon houdt van katten.\n\n% vraag w\n% geen antwoorden\n'],
      ['a linguagem alvo é: prolog.\nos modelos são:\n    *uma pessoa* gosta de *uma coisa*.\na base de conhecimento gatos inclui:\n    alguma pessoa gosta de gatos.\nconsulta v é: qual pessoa gosta de gatos.\nconsulta w é: 42 gosta de gatos.',
        '% consulta v\nalguma pessoa gosta de gatos.\n\n% consulta w\n% sem respostas\n'],
      ['el lenguaje objetivo es: prolog.\nlas plantillas son:\n    *una persona* quiere *una cosa*.\nla base de conocimiento gatos incluye:\n    alguna persona quiere gatos.\nconsulta v es: qué persona quiere gatos.\nconsulta w es: 42 quiere gatos.',
        '% consulta v\nalguna persona quiere gatos.\n\n% consulta w\n% sin respuestas\n'],
      ['la langue cible est: prolog.\nles modèles sont:\n    *une personne* aime *une chose*.\nla base de connaissances chats comprend:\n    quelque personne aime les chats.\nrequête v est: quelle personne aime les chats.\nrequête w est: 42 aime les chats.',
        '% requête v\nquelque personne aime les chats.\n\n% requête w\n% aucune réponse\n'],
      ['il linguaggio obiettivo è: prolog.\ni modelli sono:\n    *una persona* ama *una cosa*.\nla base di conoscenza gatti include:\n    qualche persona ama i gatti.\ninterrogazione v è: quale persona ama i gatti.\ninterrogazione w è: 42 ama i gatti.',
        '% interrogazione v\nqualche persona ama i gatti.\n\n% interrogazione w\n% nessuna risposta\n'],
      ['Die Zielsprache ist: prolog.\nDie Vorlagen sind:\n    *eine Person* mag *ein Ding*.\nDie Wissensbasis Katzen enthält:\n    irgendeine Person mag Katzen.\nAbfrage v ist: welche Person mag Katzen.\nAbfrage w ist: 42 mag Katzen.',
        '% Abfrage v\nirgendeine Person mag Katzen.\n\n% Abfrage w\n% keine Antworten\n'],
    ];
    for (const [source, expected] of documents) {
      const loaded = compileLe([[source, 'cats.le']]);
      const result = run(loaded.program, { proof: true });
      assert.equal(writeLe(result, loaded), expected);
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
    }
  },

  'a Dutch condition can put its verb last and carry niet, and een ander is het andere'() {
    const source = `de doeltaal is: prolog.
de sjablonen zijn:
    *een dossier* heeft in het register polisstatus *een status*.
    *een dossier* vraagt *een toeslag* aan.
    *een dossier* is geblokkeerd.
    *een dossier* is volledig.
    *een dossier* volgt *een dossier*.
de kennisbank k bevat:
    een dossier is volledig
        als het dossier in het register polisstatus ACTIEF heeft
        en het dossier zorgtoeslag aanvraagt
        en het dossier niet geblokkeerd is.
    een dossier volgt een ander dossier
        als het andere dossier is geblokkeerd
        en het dossier vraagt huurtoeslag aan
        en het dossier is niet geblokkeerd.
milan heeft in het register polisstatus ACTIEF.
milan vraagt zorgtoeslag aan.
anna heeft in het register polisstatus ACTIEF.
anna vraagt zorgtoeslag aan.
anna is geblokkeerd.
bram vraagt huurtoeslag aan.
vraag v is: welk dossier is volledig.
vraag w is: welk dossier volgt anna.`;
    const loaded = compileLe([[source, 'dossiers.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag v\nmilan is volledig.\n\n% vraag w\nbram volgt anna.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'each language negates a condition inline'() {
    const documents = [
      ['a linguagem alvo é: prolog.\nos modelos são:\n    *uma pessoa* está bloqueada.\n    *uma pessoa* é admitida.\n    *uma pessoa* gosta de *uma coisa*.\na base de conhecimento k inclui:\n    uma pessoa é admitida se a pessoa gosta de pão e a pessoa não está bloqueada.\n    Ana gosta de pão.\n    Rui gosta de pão.\n    Rui está bloqueada.\nconsulta q é: quem é admitida.',
        '% consulta q\nAna é admitida.\n'],
      ['el lenguaje objetivo es: prolog.\nlas plantillas son:\n    *una persona* está bloqueada.\n    *una persona* es admitida.\n    *una persona* come *una cosa*.\nla base de conocimiento k incluye:\n    una persona es admitida si la persona come pan y la persona no está bloqueada.\n    Ana come pan.\n    Eva come pan.\n    Eva está bloqueada.\nconsulta q es: quién es admitida.',
        '% consulta q\nAna es admitida.\n'],
      ["la langue cible est: prolog.\nles modèles sont:\n    *une personne* est bloquée.\n    *une personne* est admise.\n    *une personne* aime *une chose*.\nla base de connaissances k comprend:\n    une personne est admise si la personne aime le pain et la personne n'est pas bloquée.\n    Ana aime le pain.\n    Léa aime le pain.\n    Léa est bloquée.\nrequête q est: qui est admise.",
        '% requête q\nAna est admise.\n'],
      ['il linguaggio obiettivo è: prolog.\ni modelli sono:\n    *una persona* è bloccata.\n    *una persona* è ammessa.\n    *una persona* ama *una cosa*.\nla base di conoscenza k include:\n    una persona è ammessa se la persona ama il pane e la persona non è bloccata.\n    Ana ama il pane.\n    Eva ama il pane.\n    Eva è bloccata.\ninterrogazione q è: chi è ammessa.',
        '% interrogazione q\nAna è ammessa.\n'],
    ];
    for (const [source, expected] of documents) {
      const loaded = compileLe([[source, 'negation.le']]);
      const result = run(loaded.program, { proof: true });
      assert.equal(writeLe(result, loaded), expected);
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
    }
  },

  'a reference follows a Scandinavian definite suffix and a Greek or Polish case'() {
    // personen and den andra personen refer to en person and en annan person;
    // τον άνθρωπο to ένας άνθρωπος; ta osoba to pewnej osoby.
    const documents = [
      ["målspråket är: prolog.\nmallarna är: *en person* känner *en person*. *en person* är bekant med *en person*.\nkunskapsbasen test innehåller:\nen person är bekant med en annan person om personen känner den andra personen.\nAnna känner Bo.\nfråga b är: vem är bekant med vilken person.\n",
        "% fråga b\nAnna är bekant med Bo.\n"],
      ["η γλώσσα-στόχος είναι: prolog.\nτα πρότυπα είναι: *ένας άνθρωπος* είναι πολίτης. *ένας άνθρωπος* ψηφίζει.\nη βάση γνώσης test περιλαμβάνει:\nένας άνθρωπος ψηφίζει αν ο άνθρωπος είναι πολίτης.\nΆννα είναι πολίτης.\nερώτημα ψ είναι: ποιος ψηφίζει.\n",
        "% ερώτημα ψ\nΆννα ψηφίζει.\n"],
      ["η γλώσσα-στόχος είναι: prolog.\nτα πρότυπα είναι: *ένας άνθρωπος* γνωρίζει *ένας άνθρωπος*. *ένας άνθρωπος* έχει φίλο.\nη βάση γνώσης test περιλαμβάνει:\nένας άνθρωπος έχει φίλο αν κάποιος γνωρίζει τον άνθρωπο.\nΆννα γνωρίζει Βασίλη.\nερώτημα φ είναι: ποιος έχει φίλο.\n",
        "% ερώτημα φ\nΒασίλη έχει φίλο.\n"],
      ["językiem docelowym jest: prolog.\nszablony są: *pewna osoba* jest obywatelem. *pewna osoba* głosuje. *pewien wniosek* dotyczy *pewna osoba*. *pewien wniosek* jest ważny.\nbaza wiedzy test zawiera:\npewna osoba głosuje jeżeli ta osoba jest obywatelem.\npewien wniosek jest ważny jeżeli ten wniosek dotyczy pewnej osoby i ta osoba jest obywatelem.\nAnna jest obywatelem.\nWniosek-1 dotyczy Anna.\nWniosek-2 dotyczy Jan.\nzapytanie g jest: która osoba głosuje.\nzapytanie w jest: który wniosek jest ważny.\n",
        "% zapytanie g\nAnna głosuje.\n\n% zapytanie w\nWniosek-1 jest ważny.\n"],
    ];
    for (const [source, expected] of documents) {
      const loaded = compileLe([[source, 'references.le']]);
      const result = run(loaded.program, { proof: true });
      assert.equal(writeLe(result, loaded), expected);
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
    }
  },

  'an unsuffixed Scandinavian name remains distinct from a variable phrase'() {
    const source = `målspråket är: prolog.
mallarna är:
    *en person* gillar *en person*.
    *en person* är vänlig.
kunskapsbasen test innehåller:
    en person är vänlig om personen gillar Person.
    Ada gillar Person.
    Bob gillar Bob.
fråga test är: vilken person är vänlig.`;
    const loaded = compileLe([[source, 'suffix.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% fråga test\nAda är vänlig.\n');
  },

  'Danish and Greek accept the alternative knowledge base openers'() {
    const documents = [
      [`målsproget er: prolog.
skabelonerne er: *en farve* er lys.
videnbasen farver indeholder: Gul er lys.
forespørgsel test er: hvilken farve er lys.`, '% forespørgsel test\nGul er lys.\n'],
      [`η γλώσσα-στόχος είναι: prolog.
τα πρότυπα είναι: *ένα χρώμα* είναι φωτεινό.
η βάση γνώσεων χρώματα περιλαμβάνει: Κίτρινο είναι φωτεινό.
ερώτημα δοκιμή είναι: ποιο χρώμα είναι φωτεινό.`, '% ερώτημα δοκιμή\nΚίτρινο είναι φωτεινό.\n'],
    ];
    for (const [source, expected] of documents) {
      const loaded = compileLe([[source, 'colours.le']]);
      assert.equal(writeLe(run(loaded.program), loaded), expected);
    }
  },

  'German multiword questions introduce a variable'() {
    const source = `die Zielsprache ist: prolog.
Die Vorlagen sind: *eine Farbe* ist hell.
Die Wissensbasis Licht enthält: Gelb ist hell.
Abfrage Farbe ist: was für eine Farbe ist hell.`;
    const loaded = compileLe([[source, 'question.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% Abfrage Farbe\nGelb ist hell.\n');
  },

  'a German template with am matches both forms of a date'() {
    const source = `die Zielsprache ist: prolog.
Die Vorlagen sind: *ein Kind* spielt am *Tag*.
Die Wissensbasis Spiel enthält: Ben spielt am 02.03.2026.
Abfrage Spiel ist: welches Kind spielt am 2026-03-02.`;
    const loaded = compileLe([[source, 'date.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% Abfrage Spiel\nBen spielt am 2026-03-02.\n');
  },

  'Spanish can start the first condition with a variable named Y'() {
    const source = `el lenguaje objetivo es: prolog.
las plantillas son:
    *una persona* está inscrita.
    *una persona* participa.
la base de conocimiento ejemplo incluye:
    una persona Y participa si Y está inscrita.
    Ada está inscrita.
consulta q es: qué persona participa.`;
    const loaded = compileLe([[source, 'condition.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% consulta q\nAda participa.\n');
  },

  'Portuguese answers keep contractions before fixed words'() {
    const source = `a linguagem alvo é: prolog.
os modelos são: *uma pessoa* gosta de *uma coisa*.
a base de conhecimento exemplo inclui: Ada gosta do livro.
consulta q é: quem gosta do livro.`;
    const loaded = compileLe([[source, 'contractions.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% consulta q\nAda gosta do livro.\n');
  },

  'localized expected answers compare numbers inside lists'() {
    const source = `a linguagem alvo é: prolog.
os modelos são: *uma lista* é a série.
a base de conhecimento exemplo inclui:
cenário teste é:
    [1250,5, 2,345] é a série.
    série espera respostas ["[1.250,50, 2,35] é a série"].
consulta série é: qual lista é a série.`;
    const loaded = compileLe([[source, 'expectations.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% consulta série no cenário teste\n[1250,5, 2,345] é a série.\n');
  },

  'Portuguese list conditions share the Logic Script operations'() {
    const source = `a linguagem alvo é: prolog.
os modelos são: *uma lista* é a série.
a base de conhecimento exemplo inclui:
    uma lista L é a série
        se [1, 2] seguida de [3, 4] dá uma lista A
        e L é a inversão de A
        e o comprimento de L é 4
        e L tem 4 como primeiro elemento e uma lista T como resto.
consulta série é: qual lista é a série.`;
    const loaded = compileLe([[source, 'lists.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% consulta série\n[4, 3, 2, 1] é a série.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'an indefinite pronoun in each language introduces a variable and in a fact one witness'() {
    // The pronoun stands without a noun and commits to no gender: alguém gosta de gatos.
    const documents = [
      ['the target language is: prolog.\nthe templates are:\n    *a person* likes *a thing*.\n    *a person* is happy.\nthe knowledge base cats includes:\n    someone likes cats.\n    someone is happy if someone likes cats.\nquery v is: who is happy.\nquery w is: 42 likes cats.',
        '% query v\nsomeone is happy.\n\n% query w\n% no answers\n'],
      ['de doeltaal is: prolog.\nde sjablonen zijn:\n    *een persoon* houdt van *een ding*.\nde kennisbank katten bevat:\n    iemand houdt van katten.\n    iets houdt van muizen.\nvraag v is: wie houdt van welk ding.\nvraag w is: 42 houdt van katten.',
        '% vraag v\niemand houdt van katten.\niets houdt van muizen.\n\n% vraag w\n% geen antwoorden\n'],
      ['a linguagem alvo é: prolog.\nos modelos são:\n    *uma pessoa* gosta de *uma coisa*.\na base de conhecimento gatos inclui:\n    alguém gosta de gatos.\n    alguns gatos gosta de peixe.\nconsulta v é: quem gosta de qual coisa.\nconsulta w é: 42 gosta de gatos.',
        '% consulta v\nalguém gosta de gatos.\nalguns gatos gosta de peixe.\n\n% consulta w\n% sem respostas\n'],
      ['el lenguaje objetivo es: prolog.\nlas plantillas son:\n    *una persona* quiere *una cosa*.\nla base de conocimiento gatos incluye:\n    alguien quiere gatos.\nconsulta v es: quién quiere qué cosa.\nconsulta w es: 42 quiere gatos.',
        '% consulta v\nalguien quiere gatos.\n\n% consulta w\n% sin respuestas\n'],
      ["la langue cible est: prolog.\nles modèles sont:\n    *une personne* aime *une chose*.\nla base de connaissances chats comprend:\n    quelqu'un aime les chats.\nrequête v est: qui aime quelle chose.\nrequête w est: 42 aime les chats.",
        "% requête v\nquelqu'un aime les chats.\n\n% requête w\n% aucune réponse\n"],
      ['il linguaggio obiettivo è: prolog.\ni modelli sono:\n    *una persona* ama *una cosa*.\nla base di conoscenza gatti include:\n    qualcuno ama i gatti.\ninterrogazione v è: chi ama quale cosa.\ninterrogazione w è: 42 ama i gatti.',
        '% interrogazione v\nqualcuno ama i gatti.\n\n% interrogazione w\n% nessuna risposta\n'],
      ['Die Zielsprache ist: prolog.\nDie Vorlagen sind:\n    *eine Person* mag *ein Ding*.\nDie Wissensbasis Katzen enthält:\n    jemand mag Katzen.\nAbfrage v ist: wer mag welches Ding.\nAbfrage w ist: 42 mag Katzen.',
        '% Abfrage v\njemand mag Katzen.\n\n% Abfrage w\n% keine Antworten\n'],
    ];
    for (const [source, expected] of documents) {
      const loaded = compileLe([[source, 'cats.le']]);
      const result = run(loaded.program, { proof: true });
      assert.equal(writeLe(result, loaded), expected);
      assert.equal(checkProof(loaded.program, result.proof).valid, true);
    }
  },
};
