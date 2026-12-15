import { assert, cli, errorOf } from './helpers.js';
import { checkProof, compileLe, explainLe, loadText, run, writeLe } from '../src/index.js';
import { loadInputs } from '../src/formats.js';

const demo = 'examples/mobility-dossiers-nl.le';

export const tests = {
  'Logisch Nederlands compiles Dutch syntax to the same kind of checked Logic Script program'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn:
    *een dossier* heeft een score van *een getal*.
    *een dossier* is goedgekeurd.
    *een dossier* is geblokkeerd.
de kennisbank demo bevat:
    een dossier is goedgekeurd
        als het dossier heeft een score van een getal
        en het getal is groter dan of gelijk aan 3
        en het is niet zo dat het dossier is geblokkeerd.
scenario dossiers is:
    Zoë heeft een score van 3.
    Milan heeft een score van 4.
    Milan is geblokkeerd.
    q verwacht antwoorden ["Zoë is goedgekeurd"].
vraag q is:
    welk dossier is goedgekeurd.`, 'demo.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(loaded.kind, 'le');
    assert.equal(writeLe(result, loaded), '% vraag q bij scenario dossiers\nZoë is goedgekeurd.\n');
    assert.deepEqual(run(loadText(loaded.text)).answers, result.answers);
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    assert.match(explainLe(loaded, result.proof), /omdat Zoë heeft een score van 3\n    en 3 >= 3/);
  },

  'Dutch names without an article keep their capitalization beside variable phrases'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn:
    *een zaak* behoort tot *een klasse*.
    *een zaak* houdt van katten.
de kennisbank personen bevat:
    een persoon behoort tot Kattenliefhebber
        als de persoon behoort tot Persoon
        en de persoon houdt van katten.
scenario alice is:
    Alice behoort tot Persoon.
    Alice houdt van katten.
vraag liefhebbers is: welke persoon behoort tot Kattenliefhebber.`, 'katten.le']]);
    assert.equal(writeLe(run(loaded.program), loaded),
      '% vraag liefhebbers bij scenario alice\nAlice behoort tot Kattenliefhebber.\n');
  },

  'Dutch conditions, aggregates and values retain their spelling in answers'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn:
    *een item* heeft een score van *een score*.
    *een naam* heeft totaalscore *een totaal*.
de kennisbank demo bevat:
    Ada of Bob heeft een score van 3.
    Zoë heeft een score van 4.
    demo heeft totaalscore een getal
        als het getal is de som van elke score waarvoor
            een item heeft een score van de score.
vraag kandidaten is:
    welk item heeft een score van 3 of het item heeft een score van 4.
vraag totaal is:
    demo heeft totaalscore welk totaal.`, 'voorwaarden.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag kandidaten\nAda of Bob heeft een score van 3 of Ada of Bob heeft een score van 4.\n' +
      'Zoë heeft een score van 3 of Zoë heeft een score van 4.\n\n% vraag totaal\ndemo heeft totaalscore 7.\n');
    assert.match(explainLe(loaded, result.proof), /7 is de som van elke score waarvoor een item heeft een score van de score, namelijk 3 en 4/);
  },

  'Dutch explanations keep the source wording for a local variable inside a negation'() {
    const text = `de doeltaal is: prolog.
de sjablonen zijn:
    *een regeling* geldt vanaf *een datum*,
    *een regeling* geldt tot en met *een datum*,
    *een regeling* is van kracht op *een datum*.

de kennisbank k bevat:
    Regeling-A geldt vanaf 2000-01-01.
    Regeling-A geldt tot en met 2027-12-31.

    een regeling is van kracht op een peildatum
        als de regeling geldt vanaf een begindatum
        en de peildatum valt op of na de begindatum
        en het is niet zo dat
            de regeling geldt tot en met een einddatum
            en de peildatum valt na de einddatum.

vraag q is:
    welke regeling is van kracht op 2026-12-01.`;
    const explain = (source) => {
      const loaded = compileLe([[source, 'geldigheid.le']]);
      return explainLe(loaded, run(loaded.program, { proof: true }).proof).trimEnd().split('\n').at(-1);
    };
    const negation = '    en het is niet zo dat Regeling-A geldt tot en met ';
    assert.equal(explain(text), `${negation}een einddatum en 2026-12-01 valt na de einddatum.`);
    const explicit = text.replace('een einddatum', 'een einddatum E').replace('na de einddatum', 'na E');
    assert.equal(explain(explicit), `${negation}E en 2026-12-01 valt na E.`);
    const neuter = text.replace('een einddatum', 'een tijdstip').replace('de einddatum', 'het tijdstip');
    assert.equal(explain(neuter), `${negation}een tijdstip en 2026-12-01 valt na het tijdstip.`);
  },

  'Dutch recursion through negation reports the templates and source lines'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn: *een persoon* is x, *een persoon* is y, *een persoon* is beoordeeld.
de kennisbank k bevat:
    een persoon is x als de persoon is beoordeeld en het is niet zo dat de persoon is y.
    een persoon is y als de persoon is beoordeeld en het is niet zo dat de persoon is x.
scenario s is:
    Ann is beoordeeld.
vraag q is: welke persoon is x.`, 'cyclus.le']]);
    const error = errorOf(() => run(loaded.program));
    assert.match(error, /^unstratified negation or collection dependency/);
    assert.match(error, /"een persoon is x" \(cyclus\.le:4\)/);
    assert.match(error, /"een persoon is y" \(cyclus\.le:5\)/);
  },

  'Dutch monetary arithmetic uses exact decimals and selectable rounding'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn: *een test* geeft *een waarde*.
de kennisbank k bevat:
    t01-som geeft W als W = 0.1 + 0.2.
    t02-gelijk geeft ja als 0.1 + 0.2 == 0.3.
    t03-procent geeft W als W = 1234567 * 0.0486.
    t04-centen geeft W als W = round(1.005 * 100).
    t05-positief geeft W als W = round(2.5).
    t06-negatief geeft W als W = round(-2.5).
    t07-half-even geeft W als W = round(-1.005, 2, half_even).
    t08-half-up geeft W als W = round(-1.005, 2, half_up).
    t09-down geeft W als W = round(-1.009, 2, down).
    t10-up geeft W als W = round(-1.001, 2, up).
    t11-quotient geeft W als W = 0.3 / 2.
    t12-hoog geeft W als W = 9007199254740993 + 0.
    t13-precies geeft W als W = pow(.01, 2).
    t14-groep geeft 0.1.
    t14-groep geeft 0.2.
    t15-som geeft W als W is de som van elke waarde waarvoor t14-groep geeft de waarde.
vraag q is: welke test geeft welke waarde.`, 'geld.le']]);
    const result = run(loaded.program, { proof: true });
    assert.deepEqual(writeLe(result, loaded).trim().split('\n'), [
      '% vraag q',
      't01-som geeft 0.3.', 't02-gelijk geeft ja.', 't03-procent geeft 59999.9562.',
      't04-centen geeft 101.', 't05-positief geeft 3.', 't06-negatief geeft -3.',
      't07-half-even geeft -1.0.', 't08-half-up geeft -1.01.', 't09-down geeft -1.0.',
      't10-up geeft -1.01.', 't11-quotient geeft 0.15.', 't12-hoog geeft 9007199254740993.',
      't13-precies geeft 0.0001.', 't14-groep geeft 0.1.', 't14-groep geeft 0.2.', 't15-som geeft 0.3.',
    ]);
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    assert.match(explainLe(loaded, result.proof), /omdat 101 = round\(1\.005 \* 100\)/);
  },

  'explicit Dutch variables between asterisks fill built-in templates, comparisons and formulas'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn:
    *een dossier* heeft een score van *een score*.
    *een dossier* haalt de drempel.
    *een dossier* is sterk.
de kennisbank demo bevat:
    d1 heeft een score van 2.
    d2 heeft een score van 4.
    *een dossier* haalt de drempel
        als *het dossier* heeft een score van *een score*
        en *de score* is groter of gelijk aan 3.
    *een dossier* is sterk
        als *het dossier* heeft een score van *een score*
        en *de score* * 2 > *de score* + 3.
vraag drempel is:
    voor welk dossier: het dossier haalt de drempel.
vraag sterk is:
    welk dossier is sterk.`, 'sterren.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag drempel\nd2 haalt de drempel.\n\n% vraag sterk\nd2 is sterk.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'Dutch provenance scopes evidence with volgens, zoals vermeld in, omdat and vergelijk'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn: *een melding* is aanvaard, *een melding* is gemeld.
de kennisbank demo bevat:
    een melding is aanvaard als de melding is gemeld volgens geverifieerd.
    veldlogboek is toelaatbaar onder geverifieerd.
    melding1 is gemeld.
    beleid is gepubliceerd op "https://example.org/beleid".
    de tekst van beleid staat op "https://example.org/beleid.txt".
    regel herkomst met herkomst beleid, vergelijk "p. 2":
    melding0 is gemeld.
scenario controle is, zoals vermeld in concept:
    melding2 is gemeld, volgens veldlogboek, omdat "gezien".
    melding3 is gemeld, volgens concept, vergelijk "nota".
    melding4 is gemeld, zoals vermeld in veldlogboek op p 3.
    melding5 is gemeld.
vraag q is: welke melding is aanvaard.`, 'bronnen.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag q bij scenario controle\nmelding1 is aanvaard.\nmelding0 is aanvaard.\nmelding2 is aanvaard.\nmelding4 is aanvaard.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'Dutch assumptions, constraints and expected unknowns'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn: *een apparaat* brandt; aanneembaar. de schuur is verlicht.
    het pad is gesloten; onbekend. het pad is overstroomd.
de kennisbank demo bevat:
    de schuur is verlicht als een apparaat brandt.
    het mag niet waar zijn dat het pad is gesloten en het is niet zo dat het pad is overstroomd.
scenario leeg is:
    licht verwacht antwoorden ["de schuur is verlicht"] en onbekenden ["_ brandt"].
    pad verwacht antwoorden [].
scenario lamp is:
    het is onbekend of lamp brandt.
    licht verwacht antwoorden ["de schuur is verlicht"] en eventuele onbekenden.
vraag licht is: de schuur is verlicht.
vraag pad is: het pad is gesloten.`, 'aannames.le']]);
    const out = writeLe(run(loaded.program), loaded);
    assert.doesNotMatch(out, /afwijking/);
    assert.match(out, /% vraag licht bij scenario lamp\nde schuur is verlicht\.\n% aangenomen dat _ brandt\n% of aangenomen dat lamp brandt\n/);
    assert.match(out, /% vraag pad bij scenario leeg\n% geen antwoorden/);
  },

  'Dutch flip queries name minimal changes and their expectations'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn: *een vogel* is geringd; beoordeeld. *een vogel* nestelt; open norm.
    *een vogel* is geregistreerd.
de kennisbank demo bevat:
    een vogel is geregistreerd als de vogel is geringd.
    een vogel is geregistreerd als de vogel nestelt.
scenario veld is:
    stern is een vogel.
    q verwacht wijzigingen [["voeg toe: stern is geringd"], ["voeg toe: stern nestelt"]].
    r verwacht wijzigingen [["voeg toe: stern is geringd"]].
vraag q is: welke minimale wijziging van het scenario zorgt ervoor dat stern is geregistreerd.
vraag r is: welke minimale wijziging van het scenario zorgt ervoor dat het is niet zo dat stern is geregistreerd.`, 'wijzigingen.le']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag q bij scenario veld\nvoeg toe: stern is geringd.\nvoeg toe: stern nestelt.\n\n' +
      '% vraag r bij scenario veld\ngeen wijziging nodig.\n% afwijking: r verwacht wijzigingen [["voeg toe: stern is geringd"]]\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'als can be a Dutch template word as well as a rule separator'() {
    const loaded = compileLe([[`de doeltaal is: prolog.
de sjablonen zijn:
    *een persoon* werkt als *een rol*.
de kennisbank rollen bevat:
    Zoë werkt als adviseur.
    een persoon werkt als begeleider als de persoon werkt als adviseur.
vraag begeleiders is:
    welke persoon werkt als begeleider.`, 'rollen.le']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% vraag begeleiders\nZoë werkt als begeleider.\n');
  },

  'Dutch templates and RDF property mappings can be loaded from separate files'() {
    const files = new Map([['dir/scores.le', `de sjablonen zijn:
    *een dossier* heeft mobiliteitsscore *een score*.
de prefixen zijn:
    ex is https://example.org/.
de RDF-eigenschappen zijn:
    *een dossier* heeft mobiliteitsscore *een score* is ex:score.`]]);
    const io = { readFile: (name) => { assert.ok(files.has(name), name); return files.get(name); } };
    const loaded = loadInputs([[`de doeltaal is: prolog.
de kennisbank demo bevat deze bronnen:
    scores.
vraag scores is:
    welk dossier heeft mobiliteitsscore welke score.`, 'dir/main.le'],
    ['@prefix ex: <https://example.org/> . ex:dossier ex:score 2 .', 'data.ttl']], io);
    assert.equal(writeLe(run(loaded.program), loaded), '% vraag scores\nex:dossier heeft mobiliteitsscore 2.\n');
    assert.match(errorOf(() => compileLe([['% Commentaar\n\nde doeltaal is: prolog.\nZoë heeft een score van 3.', 'fout.le']])), /fout\.le: line 4: Logisch Nederlands: .*de sjablonen zijn:/);
  },

  'Dutch yes and no match RDF booleans in rules and explanations'() {
    const ln = `de doeltaal is: prolog.
de sjablonen zijn:
    *een dossier* heeft toestemming *een waarde*,
    *een dossier* is toegelaten,
    *een dossier* is geweigerd.
de prefixen zijn:
    ex is https://example.org/.
de RDF-eigenschappen zijn:
    *een dossier* heeft toestemming *een waarde* is ex:toestemming.
de kennisbank k bevat:
    een dossier is toegelaten als het dossier heeft toestemming ja.
    een dossier is geweigerd als het dossier heeft toestemming nee.
vraag toegelaten is: welk dossier is toegelaten.
vraag geweigerd is: welk dossier is geweigerd.`;
    const ttl = `@prefix ex: <https://example.org/> .
ex:ada ex:toestemming true .
ex:bo ex:toestemming false .
ex:cy ex:toestemming "ja" .`;
    const loaded = loadInputs([[ln, 'toestemming.le'], [ttl, 'toestemming.ttl']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag toegelaten\nex:ada is toegelaten.\n\n% vraag geweigerd\nex:bo is geweigerd.\n');
    assert.equal(explainLe(loaded, result.proof), '% vraag toegelaten\nex:ada is toegelaten\n    omdat ex:ada heeft toestemming ja.\n\n' +
      '% vraag geweigerd\nex:bo is geweigerd\n    omdat ex:bo heeft toestemming nee.\n');
  },

  'the CLI prints Dutch dossier scores, assessments, explanations and checked proofs'() {
    const result = cli([demo]);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(cli(['--to', 'le', demo]).stdout, result.stdout);
    assert.match(result.stdout, /^dossier-Milan heeft voor loopafstand een score van 4\.$/m);
    assert.match(result.stdout, /^dossier-Zoë krijgt voor EU-handicaptenkaart het oordeel niet in aanmerking\.$/m);
    assert.match(result.stdout, /^dossier-Samira krijgt voor EU-handicaptenkaart het oordeel in aanmerking\.$/m);
    assert.doesNotMatch(result.stdout, /afwijking/);
    const explained = cli(['--explain', demo]);
    assert.equal(explained.code, 0, explained.stderr);
    assert.match(explained.stdout, /oordeel onvolledig\n    omdat dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer/);
    const checked = cli(['--check-proof', 'examples/proof/mobility-dossiers-nl-le.jsonld', demo]);
    assert.equal(checked.code, 0, checked.stderr);
    assert.match(checked.stdout, /verdict\('checked'\)/);
    assert.match(cli(['--to', 'le', 'test/programs/socrates.jsonld']).stderr, /--to le writes the answers of a Logical English run/);
  },

  'Logisch Nederlands and Logical English read SPARQL CDT lists and maps as lists'() {
    const data = `@prefix ex: <https://example.org/> . @prefix cdt: <http://w3id.org/awslabs/neptune/SPARQL-CDTs/> .
ex:s ex:waarden "{7: 12.5, 8: null, 9: [1, 2]}"^^cdt:Map ; ex:uren "[8]"^^cdt:List .`;
    const ln = `de doeltaal is: prolog.
de sjablonen zijn:
    *een sensor* heeft de waarden *een tabel*,
    *een sensor* heeft de uren *een lijst*,
    *een sensor* meet *een waarde* om *een uur*,
    *een sensor* mist om *een uur* een meting tijdens onderhoud.
de prefixen zijn:
    ex is https://example.org/.
de RDF-eigenschappen zijn:
    *een sensor* heeft de waarden *een tabel* is ex:waarden.
    *een sensor* heeft de uren *een lijst* is ex:uren.
de kennisbank meten bevat:
    een sensor meet een waarde W om een uur U
        als de sensor heeft de waarden een tabel
        en [U, W] zit in de tabel
        en W verschilt van null.
    een sensor mist om een uur U een meting tijdens onderhoud
        als de sensor heeft de waarden een tabel
        en [U, null] zit in de tabel
        en de sensor heeft de uren een lijst
        en U zit in de lijst.
vraag metingen is:
    welke sensor meet welke waarde om welk uur.
vraag onderhoud is:
    welke sensor mist om welk uur een meting tijdens onderhoud.`;
    const loaded = loadInputs([[ln, 'cdt.le'], [data, 'cdt.ttl']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag metingen\nex:s meet 12.5 om 7.\nex:s meet [1, 2] om 9.\n\n% vraag onderhoud\nex:s mist om 8 een meting tijdens onderhoud.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    const le = `the templates are:
    *a sensor* has the values *a table*,
    *a sensor* reads *a value* at *an hour*.
the prefixes are:
    ex is https://example.org/.
the RDF properties are:
    *a sensor* has the values *a table* is ex:waarden.
the knowledge base sensors includes:
    a sensor reads a value V at an hour H
        if the sensor has the values a table
        and [H, V] is in the table
        and V is different from null.
query readings is:
    which sensor reads which value at which hour.`;
    const english = loadInputs([[le, 'cdt.le'], [data, 'cdt.ttl']]);
    assert.equal(writeLe(run(english.program), english), '% query readings\nex:s reads 12.5 at 7.\nex:s reads [1, 2] at 9.\n');
  },
};
