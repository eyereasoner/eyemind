# En pendelmodell med storheter

[Program](https://github.com/eyereasoner/eyemind/blob/main/examples/pendulum-model-sv.le) · [Svar](https://github.com/eyereasoner/eyemind/blob/main/examples/output/pendulum-model-sv.le) · [Bevis](https://github.com/eyereasoner/eyemind/blob/main/examples/proof/pendulum-model-sv-le.jsonld) · [Kontrollrapport](https://github.com/eyereasoner/eyemind/blob/main/examples/check/pendulum-model-sv-le.jsonld) · [Lekplats](https://eyereasoner.github.io/eyemind/playground/#example=pendulum-model-sv-le)

[Alla språkversioner](https://eyereasoner.github.io/eyemind/examples/deck/pendulum-model-en-le)

## Frågan

Vilken tolerans kring två sekunder uppfyller en pendel på 100 cm vid små svängningar?

## Intuitivt svar

Den på en hundradels sekund, men inte den på en tusendel. Pendeln är ungefär sex tusendelar fel. Gör först om 100
centimeter till 1 meter, för formeln vill ha meter. Sätt sedan in längden och tyngdkraften. Om det är ”bra nog” beror
på hur sträng man är, och inte på pendeln.

## Historisk bakgrund

I Horologium Oscillatorium (1673) beskrev Christiaan Huygens sin pendelklocka för astronomiska observationer. Han undersökte en cykloidbana för att få lika perioder vid olika amplituder.
[Horologium Oscillatorium](https://sourcelibrary.org/book/horologium-oscillatorium-1673-huygens/page/6953e59077f38f6761bf0ddc)

## Vad vi berättar för eyemind

Den positiva längden L och accelerationen g bestämmer perioden T. Kvoten L / g har dimensionen tid i kvadrat.

```text
compute T : time = 2 * pi * sqrt(L / g)
```

## Vad eyemind drar för slutsats

Perioden är ungefär 2,00607 s. Den klarar toleransen 0,01 s och överskrider 0,001 s.

```text
storhet T är 2,0060666807106475 s.
test 1 har status godkänt.
test 2 har status underkänt.
```

## Vad beviset visar

Omdömet **checked** bekräftar omvandlingen, beräkningen och de två testerna under modellens antaganden.

## Prova själv

```sh
node bin/eyemind.js examples/pendulum-model-sv.le
node bin/eyemind.js --check-proof examples/proof/pendulum-model-sv-le.jsonld examples/pendulum-model-sv.le
```
