import { assert, cli, errorOf } from './helpers.js';
import { checkProof, compileLn, explainLe, loadText, run, writeLe } from '../src/index.js';
import { loadInputs } from '../src/formats.js';

const demo = 'examples/mobiliteitsdossiers-ln.ln';

export const tests = {
  'Logisch Nederlands compiles Dutch syntax to the same kind of checked Logic Script program'() {
    const loaded = compileLn([[`de sjablonen zijn:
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
    welk dossier is goedgekeurd.`, 'demo.ln']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(loaded.kind, 'ln');
    assert.equal(writeLe(result, loaded), '% vraag q bij scenario dossiers\nZoë is goedgekeurd.\n');
    assert.deepEqual(run(loadText(loaded.text)).answers, result.answers);
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
    assert.match(explainLe(loaded, result.proof), /omdat Zoë heeft een score van 3\n    en 3 >= 3/);
  },

  'Dutch conditions, aggregates and values retain their spelling in answers'() {
    const loaded = compileLn([[`de sjablonen zijn:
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
    demo heeft totaalscore welk totaal.`, 'voorwaarden.ln']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag kandidaten\nAda of Bob heeft een score van 3 of Ada of Bob heeft een score van 4.\n' +
      'Zoë heeft een score van 3 of Zoë heeft een score van 4.\n\n% vraag totaal\ndemo heeft totaalscore 7.\n');
    assert.match(explainLe(loaded, result.proof), /7 is de som van elke score waarvoor een item heeft een score van de score, namelijk 3 en 4/);
  },

  'explicit Dutch variables between asterisks fill built-in templates, comparisons and formulas'() {
    const loaded = compileLn([[`de sjablonen zijn:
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
    welk dossier is sterk.`, 'sterren.ln']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag drempel\nd2 haalt de drempel.\n\n% vraag sterk\nd2 is sterk.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'Dutch provenance scopes evidence with volgens, zoals vermeld in, omdat and vergelijk'() {
    const loaded = compileLn([[`de sjablonen zijn: *een melding* is aanvaard, *een melding* is gemeld.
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
vraag q is: welke melding is aanvaard.`, 'bronnen.ln']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag q bij scenario controle\nmelding1 is aanvaard.\nmelding0 is aanvaard.\nmelding2 is aanvaard.\nmelding4 is aanvaard.\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'Dutch assumptions, constraints and expected unknowns'() {
    const loaded = compileLn([[`de sjablonen zijn: *een apparaat* brandt; aanneembaar. de schuur is verlicht.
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
vraag pad is: het pad is gesloten.`, 'aannames.ln']]);
    const out = writeLe(run(loaded.program), loaded);
    assert.doesNotMatch(out, /afwijking/);
    assert.match(out, /% vraag licht bij scenario lamp\nde schuur is verlicht\.\n% aangenomen dat _ brandt\n% of aangenomen dat lamp brandt\n/);
    assert.match(out, /% vraag pad bij scenario leeg\n% geen antwoorden/);
  },

  'Dutch flip queries name minimal changes and their expectations'() {
    const loaded = compileLn([[`de sjablonen zijn: *een vogel* is geringd; beoordeeld. *een vogel* nestelt; open norm.
    *een vogel* is geregistreerd.
de kennisbank demo bevat:
    een vogel is geregistreerd als de vogel is geringd.
    een vogel is geregistreerd als de vogel nestelt.
scenario veld is:
    stern is een vogel.
    q verwacht wijzigingen [["voeg toe: stern is geringd"], ["voeg toe: stern nestelt"]].
    r verwacht wijzigingen [["voeg toe: stern is geringd"]].
vraag q is: welke minimale wijziging van het scenario zorgt ervoor dat stern is geregistreerd.
vraag r is: welke minimale wijziging van het scenario zorgt ervoor dat het is niet zo dat stern is geregistreerd.`, 'wijzigingen.ln']]);
    const result = run(loaded.program, { proof: true });
    assert.equal(writeLe(result, loaded), '% vraag q bij scenario veld\nvoeg toe: stern is geringd.\nvoeg toe: stern nestelt.\n\n' +
      '% vraag r bij scenario veld\ngeen wijziging nodig.\n% afwijking: r verwacht wijzigingen [["voeg toe: stern is geringd"]]\n');
    assert.equal(checkProof(loaded.program, result.proof).valid, true);
  },

  'als can be a Dutch template word as well as a rule separator'() {
    const loaded = compileLn([[`de sjablonen zijn:
    *een persoon* werkt als *een rol*.
de kennisbank rollen bevat:
    Zoë werkt als adviseur.
    een persoon werkt als begeleider als de persoon werkt als adviseur.
vraag begeleiders is:
    welke persoon werkt als begeleider.`, 'rollen.ln']]);
    assert.equal(writeLe(run(loaded.program), loaded), '% vraag begeleiders\nZoë werkt als begeleider.\n');
  },

  'Dutch templates and RDF property mappings can be loaded from separate files'() {
    const files = new Map([['dir/scores.ln', `de sjablonen zijn:
    *een dossier* heeft mobiliteitsscore *een score*.
de prefixen zijn:
    ex is https://example.org/.
de RDF-eigenschappen zijn:
    *een dossier* heeft mobiliteitsscore *een score* is ex:score.`]]);
    const io = { readFile: (name) => { assert.ok(files.has(name), name); return files.get(name); } };
    const loaded = loadInputs([[`de kennisbank demo bevat deze bronnen:
    scores.
vraag scores is:
    welk dossier heeft mobiliteitsscore welke score.`, 'dir/main.ln'],
    ['@prefix ex: <https://example.org/> . ex:dossier ex:score 2 .', 'data.ttl']], io);
    assert.equal(writeLe(run(loaded.program), loaded), '% vraag scores\nex:dossier heeft mobiliteitsscore 2.\n');
    assert.match(errorOf(() => loadInputs([['', 'bestand.ln'], ['', 'input.le']])), /a Logisch Nederlands run takes .ln files/);
    assert.match(errorOf(() => compileLn([['% Commentaar\n\nZoë heeft een score van 3.', 'fout.ln']])), /fout\.ln: line 3: Logisch Nederlands: .*de sjablonen zijn:/);
  },

  'the CLI prints Dutch dossier scores, assessments, explanations and checked proofs'() {
    const result = cli([demo]);
    assert.equal(result.code, 0, result.stderr);
    assert.equal(cli(['--to', 'ln', demo]).stdout, result.stdout);
    assert.match(result.stdout, /^dossier-Milan heeft voor loopafstand een score van 4\.$/m);
    assert.match(result.stdout, /^dossier-Zoë krijgt voor EU-handicaptenkaart het oordeel niet in aanmerking\.$/m);
    assert.match(result.stdout, /^dossier-Samira krijgt voor EU-handicaptenkaart het oordeel in aanmerking\.$/m);
    assert.doesNotMatch(result.stdout, /afwijking/);
    const explained = cli(['--explain', demo]);
    assert.equal(explained.code, 0, explained.stderr);
    assert.match(explained.stdout, /oordeel onvolledig\n    omdat dossier-Milan mist voor EU-handicaptenkaart de score voor gebruik van vervoer/);
    const checked = cli(['--check-proof', 'examples/proof/mobiliteitsdossiers-ln.js', demo]);
    assert.equal(checked.code, 0, checked.stderr);
    assert.match(checked.stdout, /verdict\('checked'\)/);
    assert.match(cli(['--to', 'ln', 'examples/socrates.js']).stderr, /--to ln writes the answers of a Logisch Nederlands run/);
  },
};
