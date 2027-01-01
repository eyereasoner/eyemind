# Euklides algoritm

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/euclid-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/euclid-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/euclid-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/euclid-sv-le.jsonld) · [Redigerare](https://eyereasoner.github.io/eyemind/playground/#example=euclid-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/euclid-en-le)

## Frågan

Vilken är den största gemensamma delaren för 1071 och 462? Hur förkortas 84/126?

## Intuitivt svar

Delaren är 21, och 84/126 blir 2/3. Tänk dig ett golv på 1071 gånger 462 som ska täckas med så stora kvadratiska
plattor som möjligt. Ta bort kvadrater på 462 tills en remsa blir kvar, och gör likadant med remsan. Den sista
kvadraten som passar precis är din platta: 21. Dela ett bråk uppe och nere med ett sådant tal, och det blir så enkelt
som det kan bli.

## Historisk bakgrund

I bok VII av Elementa använder Euklides upprepad subtraktion för att hitta det största gemensamma måttet. Här ersätts de upprepade subtraktionerna med resten vid heltalsdivision. [Elements VII.2](https://mathcs.clarku.edu/~djoyce/elements/bookVII/propVII2.html)

## Vad vi berättar för eyemind

När B är positivt ersätter regeln A och B med B och resten när A delas med B. När B är noll blir svaret A.

## Vad eyemind drar för slutsats

```text
paret 1071 och 462 har största gemensamma delaren 21 och minsta gemensamma multipeln 23562.
paret 35 och 64 har största gemensamma delaren 1 och minsta gemensamma multipeln 2240.
paret 48 och 180 har största gemensamma delaren 12 och minsta gemensamma multipeln 720.
35 och 64 är relativt prima.
84 genom 126 förkortas till 2 genom 3.
1071 genom 462 förkortas till 51 genom 22.
17 genom 51 förkortas till 1 genom 3.
10 genom 7 förkortas till 10 genom 7.
```

## Vad beviset visar

Utlåtandet **checked** bekräftar delarna, multiplarna och de förkortade bråken. Största gemensamma delaren för 1071 och 462 är 21, och 84/126 förkortas till 2/3.

## Prova själv

```sh
node bin/eyemind.js examples/euclid-sv.le
node bin/eyemind.js --check-proof examples/proof/euclid-sv-le.jsonld examples/euclid-sv.le
```
