# Angre et nettkjøp

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/consumer-withdrawal-no.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/consumer-withdrawal-no.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/consumer-withdrawal-no-le.js) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/consumer-withdrawal-no-le.js) · [Redigerer](https://eyereasoner.github.io/eyemind/playground/#example=consumer-withdrawal-no-le)

[Alle språkversjoner](https://eyereasoner.github.io/eyemind/examples/deck/consumer-withdrawal-en-le)

## Spørsmålet

Etter EUs forbrukerrettighetsdirektiv kan den som kjøper på avstand angre innen 14 dager uten å oppgi grunn. En nettbutikk mottar sju angringer. Når slutter hver frist, hvilke angringer gjelder, hvilke ordrer har ingen angrerett, og hva skal butikken tilbakebetale og når?

## Historisk bakgrunn

Direktivet fra 2011 samlet reglene for fjernsalg og salg utenfor faste forretningslokaler i én rettsakt og opphevet direktivene 97/7/EF og 85/577/EØF. Angrerettsreglene gir eksempelet fristene, unntakene og tilbakebetalingspliktene. [Directive 2011/83/EU](https://eur-lex.europa.eu/eli/dir/2011/83/oj)

## Hva vi forteller eyemind

Hver regel er én bestemmelse: fristens begynnelse (artikkel 9 nr. 2), slutten 14 kalenderdager senere (artikkel 9 nr. 1), en sen opplysning (artikkel 10 nr. 2), utelukkelsene (artikkel 16), gyldigheten (artikkel 11 nr. 2) og tilbakebetalingen som summen av alle beløp (artikkel 13).

## Hva eyemind konkluderer

```text
angrefristen for hodetelefonordre slutter den 2026-03-18.
angrefristen for jakkeordre slutter den 2026-03-18.
angrefristen for språkkursordre slutter den 2026-03-16.
angrefristen for kaffemaskinordre slutter den 2026-04-24.
angreretten for kjelereparasjon er utelukket ved artikkel 16(a).
angreretten for gravert-ring-ordre er utelukket ved artikkel 16(c).
angreretten for ansiktskremordre er utelukket ved artikkel 16(e).
angringen av hodetelefonordre er gyldig.
angringen av kaffemaskinordre er gyldig.
angringen av språkkursordre er gyldig.
angringen av jakkeordre er for sen.
selgeren skal tilbakebetale 125 for hodetelefonordre senest den 2026-03-29.
selgeren skal tilbakebetale 210 for kaffemaskinordre senest den 2026-05-04.
selgeren skal tilbakebetale 300 for språkkursordre senest den 2026-03-24.
selgeren kan holde tilbake tilbakebetalingen for kaffemaskinordre.
```

## Hva beviset viser

Resultatet **checked** bekrefter hver frist, utelukkelse og tilbakebetaling ut fra de gitte faktaene, og at ingen retur av kaffemaskinen er registrert.

## Prøv selv

```sh
node bin/eyemind.js examples/consumer-withdrawal-no.le
node bin/eyemind.js --check-proof examples/proof/consumer-withdrawal-no-le.js examples/consumer-withdrawal-no.le
```

Legg til at varene i `kaffemaskinordre` ble sendt tilbake den `2026-04-25`: butikken kan da ikke lenger holde tilbake tilbakebetalingen.
