# Condizioni parziali con prova in Italiano Logico

[Programma](https://github.com/eyereasoner/eyemind/blob/main/examples/partial-conditions-proof-it.le) · [Risposte](https://github.com/eyereasoner/eyemind/blob/main/examples/output/partial-conditions-proof-it.le) · [Prova](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/partial-conditions-proof-it-le.jsonld) · [Rapporto di verifica](https://github.com/eyereasoner/eyemind/blob/main/examples/check/partial-conditions-proof-it-le.jsonld) · [Editor](https://eyereasoner.github.io/eyemind/playground/#example=partial-conditions-proof-it-le)

[Tutte le versioni linguistiche](https://eyereasoner.github.io/eyemind/examples/deck/partial-conditions-proof-nl-le)

## La domanda

Per una carta sconto fittizia bisogna avere più di 65 anni il 1° luglio 2026
e aver guadagnato meno di 20.000 € nel 2025. Lo si può dimostrare
proteggendo la propria privacy?

## Risposta intuitiva

Sì. Una cosa si può dimostrare in due modi: mettere i dati sul tavolo, oppure portare una conferma di qualcuno che li
ha visti. Ada mostra una data di nascita e un reddito. Bo mostra solo due biglietti: «più di 65» e «sotto il limite».
Entrambe le domande soddisfano le condizioni, e di Bo non sappiamo altro. Naturalmente i biglietti devono essere per
Bo e per queste condizioni.

## Contesto storico

Nel 1982 Andrew Yao si chiese come due milionari possano scoprire chi dei
due è più ricco senza dirsi quanto possiedono. Da quell’enigma nacque la
ricerca sul calcolo con numeri che restano segreti. La domanda di Bo ha la
stessa forma. Un reddito nascosto è sotto un limite, e una data di nascita
nascosta è precedente a un certo giorno?
[Yao's Millionaires' problem](https://en.wikipedia.org/wiki/Yao%27s_Millionaires%27_problem) · [W3C, predicate proofs](https://www.w3.org/TR/vc-imp-guide/#predicate-proofs)

## Che cosa diciamo a eyemind

Ada fornisce a eyemind la sua data di nascita e il suo reddito. Bo consegna
due prove a un verificatore. Di Bo, eyemind riceve solo le due conferme. La
dimostrazione usa a questo scopo fatti di prova fittizi.

Ogni condizione ha un nome. La stessa regola della carta chiede, per Ada e per
Bo, se entrambe le condizioni sono dimostrate. Per ogni condizione, il
fondamento può essere un calcolo o una conferma.

## Che cosa conclude eyemind

Ada e Bo soddisfano entrambi le condizioni. Le risposte indicano i dati usati
per Ada e le due conferme per Bo.

```text
domanda-Ada di Ada dimostra più-di-65 tramite data-di-nascita.
domanda-Ada di Ada dimostra reddito-sotto-limite tramite dato-di-reddito.
domanda-Bo di Bo dimostra più-di-65 tramite conferma-di-prova.
domanda-Bo di Bo dimostra reddito-sotto-limite tramite conferma-di-prova.
domanda-Ada di Ada soddisfa le condizioni della carta sconto.
domanda-Bo di Bo soddisfa le condizioni della carta sconto.
```

## Che cosa stabilisce la prova

Il rapporto dà `verdict('checked')`. eyemind controlla i calcoli per Ada, e
che le conferme per Bo corrispondano alla sua domanda e ai due controlli. La
verifica crittografica spetta al verificatore esterno.

## Provalo

```sh
node bin/eyemind.js examples/partial-conditions-proof-it.le
node bin/eyemind.js --check-proof examples/proof/partial-conditions-proof-it-le.jsonld examples/partial-conditions-proof-it.le
```

Rimuovi la conferma del reddito di Bo. Allora solo Ada soddisfa ancora le
condizioni.
