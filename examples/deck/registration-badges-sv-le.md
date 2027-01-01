# Besöksbrickor

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/registration-badges-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/registration-badges-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/registration-badges-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/registration-badges-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=registration-badges-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/registration-badges-en-le)

## Frågan

Vilken bricka får varje registrerad besökare? Vem har Bobs bricka?

## Intuitivt svar

Alice får Alices bricka och Bob får Bobs. Brickan görs av namnet, som namnskylten på en konferens. Man kan alltså läsa
på den vems den är, och två besökare får aldrig samma. Bobs bricka har därför Bob och ingen annan.

## Historisk bakgrund

Den norske logikern Thoralf Skolem publicerade 1920 ett inflytelserikt bevis
om första ordningens logik. Hans namn lever kvar i skolemisering: i stället
för "det finns en bricka" skriver man ett namn som är bildat av det värde
brickan beror på. Här är det besökarens namn. Varje besökare får på så sätt
sin egen bricka.
[Thoralf Skolem](https://mathshistory.st-andrews.ac.uk/Biographies/Skolem/) · [Skolem normal form](https://en.wikipedia.org/wiki/Skolem_normal_form)

## Vad vi berättar för eyemind

Alice och Bob är registrerade. Regeln tilldelar var och en en bricka med etiketten badge och det egna namnet.

## Vad eyemind drar för slutsats

```text
Alice har brickan [badge, Alice].
Bob har brickan [badge, Bob].
Bob har brickan [badge, Bob].
```

## Vad beviset visar

Utlåtandet **checked** bekräftar båda brickorna och hittar Bob med hjälp av hans bricka. Alice har ingen blå bricka.

## Prova själv

```sh
node bin/eyemind.js examples/registration-badges-sv.le
node bin/eyemind.js --check-proof examples/proof/registration-badges-sv-le.jsonld examples/registration-badges-sv.le
```
