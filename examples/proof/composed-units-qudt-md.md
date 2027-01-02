# Proof in Logic Markdown

## Answers

### reading(?thing, ?text)

- reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- reading([benzene], 5e-12 kg/m3)
- reading(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- reading([pump], 7200000.0 s)
- reading(<https://example.org/readings#sensor>, 0.00025 s)
- reading([screen], 500.0 cd.m-2)
- reading([bridge], 0.5 s-1)
- reading(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### composed(?thing, ?unit)

- composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- composed([benzene], <https://example.org/readings#ng-per-m3>)
- composed([bridge], [vehicles per hour])

### days(?thing, ?number)

- days([pump], 83)

### price(?thing, ?unit)

- price([repair], [US dollar])

## Check results

### price(?thing, ?unit)

- [x] price([repair], [US dollar])

### composed(?thing, ?unit)

- [x] composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- [x] composed([benzene], <https://example.org/readings#ng-per-m3>)
- [x] composed([bridge], [vehicles per hour])

### days(?thing, ?number)

- [x] days([pump], 83)

## Steps

### question 1(<https://example.org/readings#lead>, 1.2e-11 kg/m3)

Clause 6, line 52:

?thing = <https://example.org/readings#lead>, ?text = 1.2e-11 kg/m3

- reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)

### reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)

Clause 1, line 20:

?thing = <https://example.org/readings#lead>, ?text = 1.2e-11 kg/m3

- text(<https://example.org/readings#lead>, 1.2e-11 kg/m3)

### text(<https://example.org/readings#lead>, 1.2e-11 kg/m3)

Clause 260, line 10:

`S` = <https://example.org/readings#lead>, `O` = `literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, `G` = default\_graph, `V` = 1.2e-11 kg/m3

- <https://example.org/readings#lead> [normalized literal] `literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`
- md:resource(<https://example.org/readings#lead>)
- md:value(`literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 1.2e-11 kg/m3)

### <https://example.org/readings#lead> [normalized literal] `literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`

Clause 1010:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `L` = 12 ng/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0>, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile>, `Specific` = "https://w3id.org/cdt/ucum", `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3

- `ent_base(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `qu_generic('https://w3id.org/cdt/ucum')`
- `qu_parsed('12 ng/m3', iri('https://example.org/readings#ng-per-m3'), 'default_graph', 12.0)`
- `qu_dimension(iri('https://example.org/readings#ng-per-m3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`
- `qu_selected(iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'https://w3id.org/cdt/ucum', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

### `qu_parsed('12 ng/m3', iri('https://example.org/readings#ng-per-m3'), 'default_graph', 12.0)`

Clause 1004:

`L` = 12 ng/m3, `U` = <https://example.org/readings#ng-per-m3>, `G` = default\_graph, `V` = 12.0e0, `_0` = 12 ng/m3, `N` = "12", `Token` = ng/m3, `Local` = <https://example.org/readings#ng-per-m3>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '12 ng/m3', ['12 ng/m3', '12', 'ng/m3'])`
- `float64('parse', '12', 0, 12.0)`
- `is_float(12.0)`
- `qu_token('ng/m3', iri('https://example.org/readings#ng-per-m3'), 'default_graph')`
- `qu_align(iri('https://example.org/readings#ng-per-m3'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

### `qu_align(iri('https://example.org/readings#ng-per-m3'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

Clause 989:

`U` = <https://example.org/readings#ng-per-m3>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0>

- `qu_dimension(iri('https://example.org/readings#ng-per-m3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

### question 1([benzene], 5e-12 kg/m3)

Clause 6, line 52:

?thing = [benzene], ?text = 5e-12 kg/m3

- reading([benzene], 5e-12 kg/m3)

### reading([benzene], 5e-12 kg/m3)

Clause 1, line 20:

?thing = [benzene], ?text = 5e-12 kg/m3

- text([benzene], 5e-12 kg/m3)

### text([benzene], 5e-12 kg/m3)

Clause 260, line 10:

`S` = [benzene], `O` = `literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, `G` = default\_graph, `V` = 5e-12 kg/m3

- [benzene] [normalized literal] `literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`
- md:resource([benzene])
- md:value(`literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 5e-12 kg/m3)

### [benzene] [normalized literal] `literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`

Clause 1011:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `G` = default\_graph, `Value` = 5, `Local` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `U` = <https://example.org/readings#ng-per-m3>, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0>, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile>, `DT` = "https://w3id.org/cdt/ucum", `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3

- `ent_base(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b3')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b3')` [numeric value] 5
- `bnode('composed-units-qudt-md.ttl', 'b3')` <http://qudt.org/schema/qudt/unit> <https://example.org/readings#ng-per-m3>
- `qu_float(5, 5.0)`
- `qu_align(iri('https://example.org/readings#ng-per-m3'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`
- `qu_dimension(iri('https://example.org/readings#ng-per-m3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`
- `qu_selected(iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'https://w3id.org/cdt/ucum', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b3')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 283.

### `bnode('composed-units-qudt-md.ttl', 'b3')` [numeric value] 5

Clause 284.

### `bnode('composed-units-qudt-md.ttl', 'b3')` <http://qudt.org/schema/qudt/unit> <https://example.org/readings#ng-per-m3>

Clause 285.

### question 1(<https://example.org/readings#pm10>, 4e-08 kg/m3)

Clause 6, line 52:

?thing = <https://example.org/readings#pm10>, ?text = 4e-08 kg/m3

- reading(<https://example.org/readings#pm10>, 4e-08 kg/m3)

### reading(<https://example.org/readings#pm10>, 4e-08 kg/m3)

Clause 1, line 20:

?thing = <https://example.org/readings#pm10>, ?text = 4e-08 kg/m3

- text(<https://example.org/readings#pm10>, 4e-08 kg/m3)

### text(<https://example.org/readings#pm10>, 4e-08 kg/m3)

Clause 260, line 10:

`S` = <https://example.org/readings#pm10>, `O` = `literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, `G` = default\_graph, `V` = 4e-08 kg/m3

- <https://example.org/readings#pm10> [normalized literal] `literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`
- md:resource(<https://example.org/readings#pm10>)
- md:value(`literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 4e-08 kg/m3)

### <https://example.org/readings#pm10> [normalized literal] `literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`

Clause 1011:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `G` = default\_graph, `Value` = 40, `Local` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0>, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile>, `DT` = "https://w3id.org/cdt/ucum", `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3

- `ent_base(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b4')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b4')` [numeric value] 40
- `bnode('composed-units-qudt-md.ttl', 'b4')` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/MicroGM-PER-M3>
- `qu_float(40, 40.0)`
- `qu_align(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`
- `qu_selected(iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'https://w3id.org/cdt/ucum', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b4')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 288.

### `bnode('composed-units-qudt-md.ttl', 'b4')` [numeric value] 40

Clause 289.

### `bnode('composed-units-qudt-md.ttl', 'b4')` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/MicroGM-PER-M3>

Clause 290.

### `qu_align(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

Clause 989:

`U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0>

- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

### question 1([pump], 7200000.0 s)

Clause 6, line 52:

?thing = [pump], ?text = 7200000.0 s

- reading([pump], 7200000.0 s)

### reading([pump], 7200000.0 s)

Clause 1, line 20:

?thing = [pump], ?text = 7200000.0 s

- text([pump], 7200000.0 s)

### text([pump], 7200000.0 s)

Clause 260, line 10:

`S` = [pump], `O` = `literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`, `G` = default\_graph, `V` = 7200000.0 s

- [pump] [normalized literal] `literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`
- md:resource([pump])
- md:value(`literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`, 7200000.0 s)

### [pump] [normalized literal] `literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`

Clause 1011:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `G` = default\_graph, `Value` = 2, `Local` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `U` = <https://example.org/readings#kilohour>, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0>, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#TimeProfile>, `DT` = "https://w3id.org/cdt/time", `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s

- `ent_base(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b9')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b9')` [numeric value] 2
- `bnode('composed-units-qudt-md.ttl', 'b9')` <http://qudt.org/schema/qudt/unit> <https://example.org/readings#kilohour>
- `qu_float(2, 2.0)`
- `qu_align(iri('https://example.org/readings#kilohour'), iri('https://example.org/readings#kilohour'), 'default_graph')`
- `qu_dimension(iri('https://example.org/readings#kilohour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`
- `qu_selected(iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'https://w3id.org/cdt/time', iri('http://qudt.org/vocab/unit/SEC'), 's', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b9')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 313.

### `bnode('composed-units-qudt-md.ttl', 'b9')` [numeric value] 2

Clause 314.

### `bnode('composed-units-qudt-md.ttl', 'b9')` <http://qudt.org/schema/qudt/unit> <https://example.org/readings#kilohour>

Clause 315.

### `qu_align(iri('https://example.org/readings#kilohour'), iri('https://example.org/readings#kilohour'), 'default_graph')`

Clause 989:

`U` = <https://example.org/readings#kilohour>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0>

- `qu_dimension(iri('https://example.org/readings#kilohour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

### question 1(<https://example.org/readings#sensor>, 0.00025 s)

Clause 6, line 52:

?thing = <https://example.org/readings#sensor>, ?text = 0.00025 s

- reading(<https://example.org/readings#sensor>, 0.00025 s)

### reading(<https://example.org/readings#sensor>, 0.00025 s)

Clause 1, line 20:

?thing = <https://example.org/readings#sensor>, ?text = 0.00025 s

- text(<https://example.org/readings#sensor>, 0.00025 s)

### text(<https://example.org/readings#sensor>, 0.00025 s)

Clause 260, line 10:

`S` = <https://example.org/readings#sensor>, `O` = `literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`, `G` = default\_graph, `V` = 0.00025 s

- <https://example.org/readings#sensor> [normalized literal] `literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`
- md:resource(<https://example.org/readings#sensor>)
- md:value(`literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`, 0.00025 s)

### <https://example.org/readings#sensor> [normalized literal] `literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`

Clause 1011:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `G` = default\_graph, `Value` = 250, `Local` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0>, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#TimeProfile>, `DT` = "https://w3id.org/cdt/time", `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s

- `ent_base(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b10')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b10')` [numeric value] 250
- `bnode('composed-units-qudt-md.ttl', 'b10')` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/MicroSEC>
- `qu_float(250, 250.0)`
- `qu_align(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`
- `qu_selected(iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'https://w3id.org/cdt/time', iri('http://qudt.org/vocab/unit/SEC'), 's', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b10')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 317.

### `bnode('composed-units-qudt-md.ttl', 'b10')` [numeric value] 250

Clause 318.

### `bnode('composed-units-qudt-md.ttl', 'b10')` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/MicroSEC>

Clause 319.

### `qu_align(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

Clause 989:

`U` = <http://qudt.org/vocab/unit/MicroSEC>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0>

- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

### question 1([screen], 500.0 cd.m-2)

Clause 6, line 52:

?thing = [screen], ?text = 500.0 cd.m-2

- reading([screen], 500.0 cd.m-2)

### reading([screen], 500.0 cd.m-2)

Clause 1, line 20:

?thing = [screen], ?text = 500.0 cd.m-2

- text([screen], 500.0 cd.m-2)

### text([screen], 500.0 cd.m-2)

Clause 260, line 10:

`S` = [screen], `O` = `literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`, `G` = default\_graph, `V` = 500.0 cd.m-2

- [screen] [normalized literal] `literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`
- md:resource([screen])
- md:value(`literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`, 500.0 cd.m-2)

### [screen] [normalized literal] `literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`

Clause 1014:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `G` = default\_graph, `Value` = `literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `Local` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `U` = <https://example.org/readings#cd-per-cm2>, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2

- `ent_base(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b7')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b7')` [numeric value] `literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`
- `bnode('composed-units-qudt-md.ttl', 'b7')` <http://qudt.org/schema/qudt/unit> <https://example.org/readings#cd-per-cm2>
- `qu_float(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 0.05)`
- `qu_align(iri('https://example.org/readings#cd-per-cm2'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`
- `qu_unit_target(iri('https://example.org/readings#luminance'), iri('https://example.org/readings#cd-per-cm2'), iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b7')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 302.

### `bnode('composed-units-qudt-md.ttl', 'b7')` [numeric value] `literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`

Clause 303.

### `bnode('composed-units-qudt-md.ttl', 'b7')` <http://qudt.org/schema/qudt/unit> <https://example.org/readings#cd-per-cm2>

Clause 304.

### `qu_align(iri('https://example.org/readings#cd-per-cm2'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`

Clause 989:

`U` = <https://example.org/readings#cd-per-cm2>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0>

- `qu_dimension(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

### question 1([bridge], 0.5 s-1)

Clause 6, line 52:

?thing = [bridge], ?text = 0.5 s-1

- reading([bridge], 0.5 s-1)

### reading([bridge], 0.5 s-1)

Clause 1, line 20:

?thing = [bridge], ?text = 0.5 s-1

- text([bridge], 0.5 s-1)

### text([bridge], 0.5 s-1)

Clause 260, line 10:

`S` = [bridge], `O` = `literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`, `G` = default\_graph, `V` = 0.5 s-1

- [bridge] [normalized literal] `literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`
- md:resource([bridge])
- md:value(`literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`, 0.5 s-1)

### [bridge] [normalized literal] `literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`

Clause 1014:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `G` = default\_graph, `Value` = 1800, `Local` = [vehicles per hour], `V` = 1800.0e0, `U` = [vehicles per hour], `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1

- `ent_base(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b8')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b8')` [numeric value] 1800
- `bnode('composed-units-qudt-md.ttl', 'b8')` <http://qudt.org/schema/qudt/unit> [vehicles per hour]
- `qu_float(1800, 1800.0)`
- `qu_align(iri('https://example.org/readings#vehicles-per-hour'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`
- `qu_unit_target(iri('https://example.org/readings#traffic'), iri('https://example.org/readings#vehicles-per-hour'), iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b8')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 306.

### `bnode('composed-units-qudt-md.ttl', 'b8')` [numeric value] 1800

Clause 307.

### `bnode('composed-units-qudt-md.ttl', 'b8')` <http://qudt.org/schema/qudt/unit> [vehicles per hour]

Clause 308.

### `qu_align(iri('https://example.org/readings#vehicles-per-hour'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

Clause 989:

`U` = [vehicles per hour], `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0>

- `qu_dimension(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

### question 1(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

Clause 6, line 52:

?thing = <https://example.org/readings#pyranometer>, ?text = 650.0 W.m-2

- reading(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### reading(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

Clause 1, line 20:

?thing = <https://example.org/readings#pyranometer>, ?text = 650.0 W.m-2

- text(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### text(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

Clause 260, line 10:

`S` = <https://example.org/readings#pyranometer>, `O` = `literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`, `G` = default\_graph, `V` = 650.0 W.m-2

- <https://example.org/readings#pyranometer> [normalized literal] `literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`
- md:resource(<https://example.org/readings#pyranometer>)
- md:value(`literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`, 650.0 W.m-2)

### <https://example.org/readings#pyranometer> [normalized literal] `literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`

Clause 1014:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `G` = default\_graph, `Value` = 650, `Local` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2

- `ent_base(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b11')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b11')` [numeric value] 650
- `bnode('composed-units-qudt-md.ttl', 'b11')` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/W-PER-M2>
- `qu_float(650, 650.0)`
- `qu_align(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`
- `qu_unit_target(iri('https://example.org/readings#irradiance'), iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b11')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 321.

### `bnode('composed-units-qudt-md.ttl', 'b11')` [numeric value] 650

Clause 322.

### `bnode('composed-units-qudt-md.ttl', 'b11')` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/W-PER-M2>

Clause 323.

### `qu_align(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

Clause 989:

`U` = <http://qudt.org/vocab/unit/W-PER-M2>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0>

- `qu_dimension(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

### <https://example.org/readings#lead> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### <https://example.org/readings#lead> <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` [numeric value] `literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/KiloGM-PER-M3>

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#concentration>

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` [source unit] <https://example.org/readings#ng-per-m3>

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### [benzene] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### [benzene] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` [numeric value] `literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/KiloGM-PER-M3>

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#concentration>

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` [source unit] <https://example.org/readings#ng-per-m3>

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### <https://example.org/readings#pm10> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### <https://example.org/readings#pm10> <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` [numeric value] `literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/KiloGM-PER-M3>

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#concentration>

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` [source unit] <http://qudt.org/vocab/unit/MicroGM-PER-M3>

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### [pump] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### [pump] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('7200000.0 s', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` [numeric value] `literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/SEC>

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#runningTime>

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` [source unit] <https://example.org/readings#kilohour>

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### <https://example.org/readings#sensor> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### <https://example.org/readings#sensor> <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('0.00025 s', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` [numeric value] `literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/SEC>

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#latency>

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` [source unit] <http://qudt.org/vocab/unit/MicroSEC>

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### [screen] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### [screen] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` [numeric value] `literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/CD-PER-M2>

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#luminance>

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` [source unit] <https://example.org/readings#cd-per-cm2>

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### [bridge] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### [bridge] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` [numeric value] `literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/PER-SEC>

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#traffic>

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` [source unit] [vehicles per hour]

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### <https://example.org/readings#pyranometer> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### <https://example.org/readings#pyranometer> <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` [numeric value] `literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/W-PER-M2>

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#irradiance>

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` [source unit] <http://qudt.org/vocab/unit/W-PER-M2>

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('composed-units-qudt-md.ttl', 'b3')`

Clause 1020:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), 'default_graph')`

Clause 1019:

`S` = [benzene], `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 5.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 5e-12, `N` = 5e-12, `Digits` = "5e-12", `Cs` = \["5", e, "-", "1", "2"\], `L` = "5e-12", `A` = "5e-12 ", `Lexical` = 5e-12 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`
- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`
- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(5e-12, ['5', 'e', '-', '1', '2'])`
- `atom_chars('5e-12', ['5', 'e', '-', '1', '2'])`
- `atom_concat('5e-12', ' ', '5e-12 ')`
- `atom_concat('5e-12 ', 'kg/m3', '5e-12 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('composed-units-qudt-md.ttl', 'b4')`

Clause 1020:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), 'default_graph')`

Clause 1019:

`S` = <https://example.org/readings#pm10>, `P` = <https://example.org/readings#concentration>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `V` = 40.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 4e-08, `N` = 4e-08, `Digits` = "4e-08", `Cs` = \["4", e, "-", "0", "8"\], `L` = "4e-08", `A` = "4e-08 ", `Lexical` = 4e-08 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`
- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`
- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(4e-08, ['4', 'e', '-', '0', '8'])`
- `atom_chars('4e-08', ['4', 'e', '-', '0', '8'])`
- `atom_concat('4e-08', ' ', '4e-08 ')`
- `atom_concat('4e-08 ', 'kg/m3', '4e-08 kg/m3')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('composed-units-qudt-md.ttl', 'b9')`

Clause 1020:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), 'default_graph')`

Clause 1019:

`S` = [pump], `P` = <https://example.org/readings#runningTime>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#kilohour>, `V` = 2.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 7200000.0e0, `N` = 7200000.0e0, `Digits` = "7200000.0", `Cs` = \["7", "2", "0", "0", "0", "0", "0", ".", "0"\], `L` = "7200000.0", `A` = "7200000.0 ", `Lexical` = 7200000.0 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`
- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`
- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(7200000.0, ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_chars('7200000.0', ['7', '2', '0', '0', '0', '0', '0', '.', '0'])`
- `atom_concat('7200000.0', ' ', '7200000.0 ')`
- `atom_concat('7200000.0 ', 's', '7200000.0 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('composed-units-qudt-md.ttl', 'b10')`

Clause 1020:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), 'default_graph')`

Clause 1019:

`S` = <https://example.org/readings#sensor>, `P` = <https://example.org/readings#latency>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/MicroSEC>, `V` = 250.0e0, `T` = <http://qudt.org/vocab/unit/SEC>, `Code` = s, `DT` = "https://w3id.org/cdt/time", `G` = default\_graph, `R` = 0.00025e0, `N` = 0.00025e0, `Digits` = "0.00025", `Cs` = \["0", ".", "0", "0", "0", "2", "5"\], `L` = "0.00025", `A` = "0.00025 ", `Lexical` = 0.00025 s, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`
- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`
- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.00025, ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_chars('0.00025', ['0', '.', '0', '0', '0', '2', '5'])`
- `atom_concat('0.00025', ' ', '0.00025 ')`
- `atom_concat('0.00025 ', 's', '0.00025 s')`

### `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('composed-units-qudt-md.ttl', 'b7')`

Clause 1020:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), 'default_graph')`

Clause 1019:

`S` = [screen], `P` = <https://example.org/readings#luminance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <https://example.org/readings#cd-per-cm2>, `V` = 0.05e0, `T` = <http://qudt.org/vocab/unit/CD-PER-M2>, `Code` = cd.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 500.0e0, `N` = 500.0e0, `Digits` = "500.0", `Cs` = \["5", "0", "0", ".", "0"\], `L` = "500.0", `A` = "500.0 ", `Lexical` = 500.0 cd.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`
- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`
- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(500.0, ['5', '0', '0', '.', '0'])`
- `atom_chars('500.0', ['5', '0', '0', '.', '0'])`
- `atom_concat('500.0', ' ', '500.0 ')`
- `atom_concat('500.0 ', 'cd.m-2', '500.0 cd.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('composed-units-qudt-md.ttl', 'b8')`

Clause 1020:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), 'default_graph')`

Clause 1019:

`S` = [bridge], `P` = <https://example.org/readings#traffic>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = [vehicles per hour], `V` = 1800.0e0, `T` = <http://qudt.org/vocab/unit/PER-SEC>, `Code` = s-1, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 0.5e0, `N` = 0.5e0, `Digits` = "0.5", `Cs` = \["0", ".", "5"\], `L` = "0.5", `A` = "0.5 ", `Lexical` = 0.5 s-1, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`
- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`
- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(0.5, ['0', '.', '5'])`
- `atom_chars('0.5', ['0', '.', '5'])`
- `atom_concat('0.5', ' ', '0.5 ')`
- `atom_concat('0.5 ', 's-1', '0.5 s-1')`

### `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('composed-units-qudt-md.ttl', 'b11')`

Clause 1020:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), 'default_graph')`

Clause 1019:

`S` = <https://example.org/readings#pyranometer>, `P` = <https://example.org/readings#irradiance>, `Q` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/W-PER-M2>, `V` = 650.0e0, `T` = <http://qudt.org/vocab/unit/W-PER-M2>, `Code` = W.m-2, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 650.0e0, `N` = 650.0e0, `Digits` = "650.0", `Cs` = \["6", "5", "0", ".", "0"\], `L` = "650.0", `A` = "650.0 ", `Lexical` = 650.0 W.m-2, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`
- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(650.0, ['6', '5', '0', '.', '0'])`
- `atom_chars('650.0', ['6', '5', '0', '.', '0'])`
- `atom_concat('650.0', ' ', '650.0 ')`
- `atom_concat('650.0 ', 'W.m-2', '650.0 W.m-2')`

### `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`

Clause 1021:

`B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `G` = default\_graph

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`

### `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`

Clause 1019:

`S` = <https://example.org/readings#lead>, `P` = <https://example.org/readings#concentration>, `Q` = `literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/readings#ng-per-m3>, `V` = 12.0e0, `T` = <http://qudt.org/vocab/unit/KiloGM-PER-M3>, `Code` = kg/m3, `DT` = "https://w3id.org/cdt/ucum", `G` = default\_graph, `R` = 1.2e-11, `N` = 1.2e-11, `Digits` = "1.2e-11", `Cs` = \["1", ".", "2", e, "-", "1", "1"\], `L` = "1.2e-11", `A` = "1.2e-11 ", `Lexical` = 1.2e-11 kg/m3, `B` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`
- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`
- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(1.2e-11, ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_chars('1.2e-11', ['1', '.', '2', 'e', '-', '1', '1'])`
- `atom_concat('1.2e-11', ' ', '1.2e-11 ')`
- `atom_concat('1.2e-11 ', 'kg/m3', '1.2e-11 kg/m3')`

### `bnode('composed-units-qudt-md.ttl', 'b12')` [unresolved unit] [US dollar]

Clause 1024:

`S` = [repair], `P` = [cost], `Q` = `bnode('composed-units-qudt-md.ttl', 'b12')`, `G` = default\_graph, `L` = [US dollar]

- `ent_base(iri('https://example.org/readings#repair'), iri('https://example.org/readings#cost'), bnode('composed-units-qudt-md.ttl', 'b12'), 'default_graph')`
- `bnode('composed-units-qudt-md.ttl', 'b12')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('composed-units-qudt-md.ttl', 'b12')` <http://qudt.org/schema/qudt/unit> [US dollar]
- not `qu_resolved(iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph')`

### `bnode('composed-units-qudt-md.ttl', 'b12')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 325.

### `bnode('composed-units-qudt-md.ttl', 'b12')` <http://qudt.org/schema/qudt/unit> [US dollar]

Clause 327.

### question 2(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)

Clause 8, line 53:

?thing = <https://example.org/readings#lead>, ?unit = <https://example.org/readings#ng-per-m3>

- composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)

### composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)

Clause 4, line 35:

?thing = <https://example.org/readings#lead>, ?quantity = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, ?unit = <https://example.org/readings#ng-per-m3>

- converted(<https://example.org/readings#lead>, `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)
- compound(<https://example.org/readings#ng-per-m3>)

### converted(<https://example.org/readings#lead>, `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)

Clause 262, line 11:

`S` = <https://example.org/readings#lead>, `O` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`

- <https://example.org/readings#lead> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`
- md:resource(<https://example.org/readings#lead>)
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, `O` = <https://example.org/readings#ng-per-m3>, `G` = default\_graph, `V` = <https://example.org/readings#ng-per-m3>

- `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` [source unit] <https://example.org/readings#ng-per-m3>
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)
- md:value(<https://example.org/readings#ng-per-m3>, <https://example.org/readings#ng-per-m3>)

### compound(<https://example.org/readings#ng-per-m3>)

Clause 3, line 29:

?unit = <https://example.org/readings#ng-per-m3>, ?factor = `bnode('composed-units-qudt-md.ttl', 'b1')`

- pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b1')`)

### pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b1')`)

Clause 272, line 16:

`S` = <https://example.org/readings#ng-per-m3>, `O` = `bnode('composed-units-qudt-md.ttl', 'b1')`, `G` = default\_graph, `V` = `bnode('composed-units-qudt-md.ttl', 'b1')`

- <https://example.org/readings#ng-per-m3> [factor unit] `bnode('composed-units-qudt-md.ttl', 'b1')`
- md:resource(<https://example.org/readings#ng-per-m3>)
- md:value(`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b1')`)

### <https://example.org/readings#ng-per-m3> [factor unit] `bnode('composed-units-qudt-md.ttl', 'b1')`

Clause 276.

### question 2([benzene], <https://example.org/readings#ng-per-m3>)

Clause 8, line 53:

?thing = [benzene], ?unit = <https://example.org/readings#ng-per-m3>

- composed([benzene], <https://example.org/readings#ng-per-m3>)

### composed([benzene], <https://example.org/readings#ng-per-m3>)

Clause 4, line 35:

?thing = [benzene], ?quantity = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, ?unit = <https://example.org/readings#ng-per-m3>

- converted([benzene], `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)
- compound(<https://example.org/readings#ng-per-m3>)

### converted([benzene], `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)

Clause 262, line 11:

`S` = [benzene], `O` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`

- [benzene] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`
- md:resource([benzene])
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, `O` = <https://example.org/readings#ng-per-m3>, `G` = default\_graph, `V` = <https://example.org/readings#ng-per-m3>

- `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` [source unit] <https://example.org/readings#ng-per-m3>
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)
- md:value(<https://example.org/readings#ng-per-m3>, <https://example.org/readings#ng-per-m3>)

### question 2([bridge], [vehicles per hour])

Clause 8, line 53:

?thing = [bridge], ?unit = [vehicles per hour]

- composed([bridge], [vehicles per hour])

### composed([bridge], [vehicles per hour])

Clause 4, line 35:

?thing = [bridge], ?quantity = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, ?unit = [vehicles per hour]

- converted([bridge], `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, [vehicles per hour])
- compound([vehicles per hour])

### converted([bridge], `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)

Clause 262, line 11:

`S` = [bridge], `O` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`

- [bridge] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`
- md:resource([bridge])
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, [vehicles per hour])

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, `O` = [vehicles per hour], `G` = default\_graph, `V` = [vehicles per hour]

- `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` [source unit] [vehicles per hour]
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)
- md:value([vehicles per hour], [vehicles per hour])

### compound([vehicles per hour])

Clause 3, line 29:

?unit = [vehicles per hour], ?factor = `bnode('composed-units-qudt-md.ttl', 'b5')`

- pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b5')`)

### pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b5')`)

Clause 272, line 16:

`S` = [vehicles per hour], `O` = `bnode('composed-units-qudt-md.ttl', 'b5')`, `G` = default\_graph, `V` = `bnode('composed-units-qudt-md.ttl', 'b5')`

- [vehicles per hour] [factor unit] `bnode('composed-units-qudt-md.ttl', 'b5')`
- md:resource([vehicles per hour])
- md:value(`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b5')`)

### [vehicles per hour] [factor unit] `bnode('composed-units-qudt-md.ttl', 'b5')`

Clause 292.

### converted(<https://example.org/readings#pm10>, `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)

Clause 262, line 11:

`S` = <https://example.org/readings#pm10>, `O` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`

- <https://example.org/readings#pm10> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`
- md:resource(<https://example.org/readings#pm10>)
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)

### converted([pump], `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

Clause 262, line 11:

`S` = [pump], `O` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`

- [pump] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`
- md:resource([pump])
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

### converted(<https://example.org/readings#sensor>, `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)

Clause 262, line 11:

`S` = <https://example.org/readings#sensor>, `O` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`

- <https://example.org/readings#sensor> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`
- md:resource(<https://example.org/readings#sensor>)
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)

### converted([screen], `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)

Clause 262, line 11:

`S` = [screen], `O` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`

- [screen] [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`
- md:resource([screen])
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)

### converted(<https://example.org/readings#pyranometer>, `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)

Clause 262, line 11:

`S` = <https://example.org/readings#pyranometer>, `O` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, `G` = default\_graph, `V` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`

- <https://example.org/readings#pyranometer> [normalized quantity] `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`
- md:resource(<https://example.org/readings#pyranometer>)
- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, <http://qudt.org/vocab/unit/MicroGM-PER-M3>)

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, `O` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/MicroGM-PER-M3>

- `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` [source unit] <http://qudt.org/vocab/unit/MicroGM-PER-M3>
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)
- md:value(<http://qudt.org/vocab/unit/MicroGM-PER-M3>, <http://qudt.org/vocab/unit/MicroGM-PER-M3>)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, <https://example.org/readings#kilohour>)

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, `O` = <https://example.org/readings#kilohour>, `G` = default\_graph, `V` = <https://example.org/readings#kilohour>

- `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` [source unit] <https://example.org/readings#kilohour>
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)
- md:value(<https://example.org/readings#kilohour>, <https://example.org/readings#kilohour>)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, <http://qudt.org/vocab/unit/MicroSEC>)

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, `O` = <http://qudt.org/vocab/unit/MicroSEC>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/MicroSEC>

- `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` [source unit] <http://qudt.org/vocab/unit/MicroSEC>
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)
- md:value(<http://qudt.org/vocab/unit/MicroSEC>, <http://qudt.org/vocab/unit/MicroSEC>)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, <https://example.org/readings#cd-per-cm2>)

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, `O` = <https://example.org/readings#cd-per-cm2>, `G` = default\_graph, `V` = <https://example.org/readings#cd-per-cm2>

- `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` [source unit] <https://example.org/readings#cd-per-cm2>
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)
- md:value(<https://example.org/readings#cd-per-cm2>, <https://example.org/readings#cd-per-cm2>)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, <http://qudt.org/vocab/unit/W-PER-M2>)

Clause 266, line 13:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, `O` = <http://qudt.org/vocab/unit/W-PER-M2>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/W-PER-M2>

- `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` [source unit] <http://qudt.org/vocab/unit/W-PER-M2>
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)
- md:value(<http://qudt.org/vocab/unit/W-PER-M2>, <http://qudt.org/vocab/unit/W-PER-M2>)

### pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b2')`)

Clause 272, line 16:

`S` = <https://example.org/readings#ng-per-m3>, `O` = `bnode('composed-units-qudt-md.ttl', 'b2')`, `G` = default\_graph, `V` = `bnode('composed-units-qudt-md.ttl', 'b2')`

- <https://example.org/readings#ng-per-m3> [factor unit] `bnode('composed-units-qudt-md.ttl', 'b2')`
- md:resource(<https://example.org/readings#ng-per-m3>)
- md:value(`bnode('composed-units-qudt-md.ttl', 'b2')`, `bnode('composed-units-qudt-md.ttl', 'b2')`)

### <https://example.org/readings#ng-per-m3> [factor unit] `bnode('composed-units-qudt-md.ttl', 'b2')`

Clause 279.

### pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b6')`)

Clause 272, line 16:

`S` = [vehicles per hour], `O` = `bnode('composed-units-qudt-md.ttl', 'b6')`, `G` = default\_graph, `V` = `bnode('composed-units-qudt-md.ttl', 'b6')`

- [vehicles per hour] [factor unit] `bnode('composed-units-qudt-md.ttl', 'b6')`
- md:resource([vehicles per hour])
- md:value(`bnode('composed-units-qudt-md.ttl', 'b6')`, `bnode('composed-units-qudt-md.ttl', 'b6')`)

### [vehicles per hour] [factor unit] `bnode('composed-units-qudt-md.ttl', 'b6')`

Clause 295.

### question 3([pump], 83)

Clause 10, line 54:

?thing = [pump], ?number = 83

- days([pump], 83)

### days([pump], 83)

Clause 5, line 43:

?quantity = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, ?seconds = 7200000.0e0, ?thing = [pump], ?number = 83

- converted([pump], `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, 7200000.0e0)
- converted([pump], `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)
- ?seconds must be a number
- 83 = floor(7200000.0e0 / 86400)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, 7200000.0e0)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, `O` = `literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 7200000.0e0

- `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])` [numeric value] `literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)
- md:value(`literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 7200000.0e0)

### number(`bnode('composed-units-qudt-md.ttl', 'b3')`, 5)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b3')`, `O` = 5, `G` = default\_graph, `V` = 5

- `bnode('composed-units-qudt-md.ttl', 'b3')` [numeric value] 5
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b3')`)
- md:value(5, 5)

### number(`bnode('composed-units-qudt-md.ttl', 'b4')`, 40)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b4')`, `O` = 40, `G` = default\_graph, `V` = 40

- `bnode('composed-units-qudt-md.ttl', 'b4')` [numeric value] 40
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b4')`)
- md:value(40, 40)

### number(`bnode('composed-units-qudt-md.ttl', 'b7')`, 0.05)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b7')`, `O` = `literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, `G` = default\_graph, `V` = 0.05

- `bnode('composed-units-qudt-md.ttl', 'b7')` [numeric value] `literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b7')`)
- md:value(`literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, 0.05)

### number(`bnode('composed-units-qudt-md.ttl', 'b8')`, 1800)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b8')`, `O` = 1800, `G` = default\_graph, `V` = 1800

- `bnode('composed-units-qudt-md.ttl', 'b8')` [numeric value] 1800
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b8')`)
- md:value(1800, 1800)

### number(`bnode('composed-units-qudt-md.ttl', 'b9')`, 2)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b9')`, `O` = 2, `G` = default\_graph, `V` = 2

- `bnode('composed-units-qudt-md.ttl', 'b9')` [numeric value] 2
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b9')`)
- md:value(2, 2)

### number(`bnode('composed-units-qudt-md.ttl', 'b10')`, 250)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b10')`, `O` = 250, `G` = default\_graph, `V` = 250

- `bnode('composed-units-qudt-md.ttl', 'b10')` [numeric value] 250
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b10')`)
- md:value(250, 250)

### number(`bnode('composed-units-qudt-md.ttl', 'b11')`, 650)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b11')`, `O` = 650, `G` = default\_graph, `V` = 650

- `bnode('composed-units-qudt-md.ttl', 'b11')` [numeric value] 650
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b11')`)
- md:value(650, 650)

### number(`bnode('composed-units-qudt-md.ttl', 'b12')`, 3)

Clause 264, line 12:

`S` = `bnode('composed-units-qudt-md.ttl', 'b12')`, `O` = 3, `G` = default\_graph, `V` = 3

- `bnode('composed-units-qudt-md.ttl', 'b12')` [numeric value] 3
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b12')`)
- md:value(3, 3)

### `bnode('composed-units-qudt-md.ttl', 'b12')` [numeric value] 3

Clause 326.

### number(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, 1.2e-11)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, `O` = `literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 1.2e-11

- `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])` [numeric value] `literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)
- md:value(`literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 1.2e-11)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, 5e-12)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, `O` = `literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 5e-12

- `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])` [numeric value] `literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)
- md:value(`literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 5e-12)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, 4e-08)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, `O` = `literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 4e-08

- `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])` [numeric value] `literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)
- md:value(`literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 4e-08)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, 0.00025e0)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, `O` = `literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 0.00025e0

- `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])` [numeric value] `literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)
- md:value(`literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 0.00025e0)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, 500.0e0)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, `O` = `literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 500.0e0

- `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])` [numeric value] `literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)
- md:value(`literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 500.0e0)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, 0.5e0)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, `O` = `literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 0.5e0

- `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])` [numeric value] `literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)
- md:value(`literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 0.5e0)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, 650.0e0)

Clause 264, line 12:

`S` = `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, `O` = `literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 650.0e0

- `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])` [numeric value] `literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)
- md:value(`literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 650.0e0)

### question 4([repair], [US dollar])

Clause 12, line 55:

?thing = [repair], ?unit = [US dollar]

- price([repair], [US dollar])

### price([repair], [US dollar])

Clause 2, line 24:

?thing = [repair], ?quantity = `bnode('composed-units-qudt-md.ttl', 'b12')`, ?unit = [US dollar]

- cost([repair], `bnode('composed-units-qudt-md.ttl', 'b12')`)
- unknown(`bnode('composed-units-qudt-md.ttl', 'b12')`, [US dollar])

### cost([repair], `bnode('composed-units-qudt-md.ttl', 'b12')`)

Clause 268, line 14:

`S` = [repair], `O` = `bnode('composed-units-qudt-md.ttl', 'b12')`, `G` = default\_graph, `V` = `bnode('composed-units-qudt-md.ttl', 'b12')`

- [repair] [cost] `bnode('composed-units-qudt-md.ttl', 'b12')`
- md:resource([repair])
- md:value(`bnode('composed-units-qudt-md.ttl', 'b12')`, `bnode('composed-units-qudt-md.ttl', 'b12')`)

### [repair] [cost] `bnode('composed-units-qudt-md.ttl', 'b12')`

Clause 324.

### unknown(`bnode('composed-units-qudt-md.ttl', 'b12')`, [US dollar])

Clause 271, line 15:

`S` = `bnode('composed-units-qudt-md.ttl', 'b12')`, `O` = [US dollar], `G` = default\_graph, `V` = [US dollar]

- `bnode('composed-units-qudt-md.ttl', 'b12')` [unresolved unit] [US dollar]
- md:resource(`bnode('composed-units-qudt-md.ttl', 'b12')`)
- md:value([US dollar], [US dollar])

### check 1 holds([repair], [US dollar])

Clause 14, line 61:

?thing = [repair], ?unit = [US dollar], ?text = ?A, `List0` = "\[\]", `Total0` = 0

- price([repair], [US dollar])
- every ?A for reading([repair], ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)

Clause 18, line 65:

?thing = <https://example.org/readings#lead>, ?unit = <https://example.org/readings#ng-per-m3>, ?text = ?B, `List0` = \[1.2e-11 kg/m3\], `Total0` = 1, ?factor = ?C, `List1` = \[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\], `Total1` = 2

- composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- every ?B for reading(<https://example.org/readings#lead>, ?B): \[1.2e-11 kg/m3\]
- 1 = count(\[1.2e-11 kg/m3\])
- 1 = 1
- every ?C for pieces(<https://example.org/readings#ng-per-m3>, ?C): \[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\]
- 2 = count(\[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\])
- 2 = 2

### check 2 holds([benzene], <https://example.org/readings#ng-per-m3>)

Clause 18, line 65:

?thing = [benzene], ?unit = <https://example.org/readings#ng-per-m3>, ?text = ?B, `List0` = \[5e-12 kg/m3\], `Total0` = 1, ?factor = ?C, `List1` = \[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\], `Total1` = 2

- composed([benzene], <https://example.org/readings#ng-per-m3>)
- every ?B for reading([benzene], ?B): \[5e-12 kg/m3\]
- 1 = count(\[5e-12 kg/m3\])
- 1 = 1
- every ?C for pieces(<https://example.org/readings#ng-per-m3>, ?C): \[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\]
- 2 = count(\[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\])
- 2 = 2

### check 2 holds([bridge], [vehicles per hour])

Clause 18, line 65:

?thing = [bridge], ?unit = [vehicles per hour], ?text = ?B, `List0` = \[0.5 s-1\], `Total0` = 1, ?factor = ?C, `List1` = \[`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b6')`\], `Total1` = 2

- composed([bridge], [vehicles per hour])
- every ?B for reading([bridge], ?B): \[0.5 s-1\]
- 1 = count(\[0.5 s-1\])
- 1 = 1
- every ?C for pieces([vehicles per hour], ?C): \[`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b6')`\]
- 2 = count(\[`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b6')`\])
- 2 = 2

### check 3 holds([pump], 83)

Clause 22, line 72:

?thing = [pump], ?number = 83

- days([pump], 83)
- ?number must be a number or a date
- 83 = floor(2000 / 24)

## Derived facts

### question 1(?D, ?E)

- question 1(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- question 1([benzene], 5e-12 kg/m3)
- question 1(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- question 1([pump], 7200000.0 s)
- question 1(<https://example.org/readings#sensor>, 0.00025 s)
- question 1([screen], 500.0 cd.m-2)
- question 1([bridge], 0.5 s-1)
- question 1(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### reading(?D, ?E)

- reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- reading([benzene], 5e-12 kg/m3)
- reading(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- reading([pump], 7200000.0 s)
- reading(<https://example.org/readings#sensor>, 0.00025 s)
- reading([screen], 500.0 cd.m-2)
- reading([bridge], 0.5 s-1)
- reading(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### text(?D, ?E)

- text(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- text([benzene], 5e-12 kg/m3)
- text(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- text([pump], 7200000.0 s)
- text(<https://example.org/readings#sensor>, 0.00025 s)
- text([screen], 500.0 cd.m-2)
- text([bridge], 0.5 s-1)
- text(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### `rdf(D, E, F, G)`

- `rdf(iri('https://example.org/readings#lead'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#lead'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#lead'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#concentration'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`
- `rdf(iri('https://example.org/readings#benzene'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#benzene'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#benzene'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#concentration'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`
- `rdf(iri('https://example.org/readings#pm10'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#pm10'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#pm10'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#concentration'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`
- `rdf(iri('https://example.org/readings#pump'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#pump'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('7200000.0 s', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#pump'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('7200000.0 s', datatype('https://w3id.org/cdt/time')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/SEC'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#runningTime'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#kilohour'), 'default_graph')`
- `rdf(iri('https://example.org/readings#sensor'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#sensor'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('0.00025 s', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#sensor'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('0.00025 s', datatype('https://w3id.org/cdt/time')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/SEC'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#latency'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`
- `rdf(iri('https://example.org/readings#screen'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#screen'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#screen'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#luminance'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`
- `rdf(iri('https://example.org/readings#bridge'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#bridge'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#bridge'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#traffic'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`
- `rdf(iri('https://example.org/readings#pyranometer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#pyranometer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#pyranometer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#irradiance'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`

### `ent_report(D, E, F, G)`

- `ent_report(bnode('composed-units-qudt-md.ttl', 'b12'), iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph')`

### `qu_input(D, E, F, G, H, I, J, K, L, M)`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`

### `qu_source(D, E, F, G)`

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), 'default_graph')`

### question 2(?D, ?E)

- question 2(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- question 2([benzene], <https://example.org/readings#ng-per-m3>)
- question 2([bridge], [vehicles per hour])

### composed(?D, ?E)

- composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- composed([benzene], <https://example.org/readings#ng-per-m3>)
- composed([bridge], [vehicles per hour])

### converted(?D, ?E)

- converted(<https://example.org/readings#lead>, `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)
- converted([benzene], `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)
- converted(<https://example.org/readings#pm10>, `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)
- converted([pump], `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)
- converted(<https://example.org/readings#sensor>, `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)
- converted([screen], `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)
- converted([bridge], `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)
- converted(<https://example.org/readings#pyranometer>, `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)

### from(?D, ?E)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, <http://qudt.org/vocab/unit/MicroGM-PER-M3>)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, <https://example.org/readings#kilohour>)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, <http://qudt.org/vocab/unit/MicroSEC>)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, <https://example.org/readings#cd-per-cm2>)
- from(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, [vehicles per hour])
- from(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, <http://qudt.org/vocab/unit/W-PER-M2>)

### compound(?D)

- compound(<https://example.org/readings#ng-per-m3>)
- compound([vehicles per hour])

### pieces(?D, ?E)

- pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b1')`)
- pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b2')`)
- pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b5')`)
- pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b6')`)

### question 3(?D, ?E)

- question 3([pump], 83)

### days(?D, ?E)

- days([pump], 83)

### number(?D, ?E)

- number(`bnode('composed-units-qudt-md.ttl', 'b3')`, 5)
- number(`bnode('composed-units-qudt-md.ttl', 'b4')`, 40)
- number(`bnode('composed-units-qudt-md.ttl', 'b7')`, 0.05)
- number(`bnode('composed-units-qudt-md.ttl', 'b8')`, 1800)
- number(`bnode('composed-units-qudt-md.ttl', 'b9')`, 2)
- number(`bnode('composed-units-qudt-md.ttl', 'b10')`, 250)
- number(`bnode('composed-units-qudt-md.ttl', 'b11')`, 650)
- number(`bnode('composed-units-qudt-md.ttl', 'b12')`, 3)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, 1.2e-11)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, 5e-12)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, 4e-08)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, 7200000.0e0)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, 0.00025e0)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, 500.0e0)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, 0.5e0)
- number(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, 650.0e0)

### question 4(?D, ?E)

- question 4([repair], [US dollar])

### price(?D, ?E)

- price([repair], [US dollar])

### cost(?D, ?E)

- cost([repair], `bnode('composed-units-qudt-md.ttl', 'b12')`)

### unknown(?D, ?E)

- unknown(`bnode('composed-units-qudt-md.ttl', 'b12')`, [US dollar])

### check 1 holds(?D, ?E)

- check 1 holds([repair], [US dollar])

### check 1 fails(?D, ?E)

No answers.

### check 2 holds(?D, ?E)

- check 2 holds(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- check 2 holds([benzene], <https://example.org/readings#ng-per-m3>)
- check 2 holds([bridge], [vehicles per hour])

### check 2 fails(?D, ?E)

No answers.

### check 3 holds(?D, ?E)

- check 3 holds([pump], 83)

### check 3 fails(?D, ?E)

No answers.

## Calls

### question 1(?A, ?B)

- question 1(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- question 1([benzene], 5e-12 kg/m3)
- question 1(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- question 1([pump], 7200000.0 s)
- question 1(<https://example.org/readings#sensor>, 0.00025 s)
- question 1([screen], 500.0 cd.m-2)
- question 1([bridge], 0.5 s-1)
- question 1(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### reading(?C, ?D)

- reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- reading([benzene], 5e-12 kg/m3)
- reading(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- reading([pump], 7200000.0 s)
- reading(<https://example.org/readings#sensor>, 0.00025 s)
- reading([screen], 500.0 cd.m-2)
- reading([bridge], 0.5 s-1)
- reading(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### text(?E, ?F)

- text(<https://example.org/readings#lead>, 1.2e-11 kg/m3)
- text([benzene], 5e-12 kg/m3)
- text(<https://example.org/readings#pm10>, 4e-08 kg/m3)
- text([pump], 7200000.0 s)
- text(<https://example.org/readings#sensor>, 0.00025 s)
- text([screen], 500.0 cd.m-2)
- text([bridge], 0.5 s-1)
- text(<https://example.org/readings#pyranometer>, 650.0 W.m-2)

### `rdf(G, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), H, I)`

- `rdf(iri('https://example.org/readings#lead'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#benzene'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#pm10'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#pump'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('7200000.0 s', datatype('https://w3id.org/cdt/time')), 'default_graph')`
- `rdf(iri('https://example.org/readings#sensor'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('0.00025 s', datatype('https://w3id.org/cdt/time')), 'default_graph')`
- `rdf(iri('https://example.org/readings#screen'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#bridge'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#pyranometer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`

### md:resource(<https://example.org/readings#lead>)

Yes.

### md:value(`literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, ?J)

- md:value(`literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 1.2e-11 kg/m3)

### md:made(`literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, ?K)

- md:made(`literal('1.2e-11 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 1.2e-11 kg/m3)

### md:resource([benzene])

Yes.

### md:value(`literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, ?J)

- md:value(`literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 5e-12 kg/m3)

### md:made(`literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, ?L)

- md:made(`literal('5e-12 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 5e-12 kg/m3)

### md:resource(<https://example.org/readings#pm10>)

Yes.

### md:value(`literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, ?J)

- md:value(`literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 4e-08 kg/m3)

### md:made(`literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, ?M)

- md:made(`literal('4e-08 kg/m3', datatype('https://w3id.org/cdt/ucum'))`, 4e-08 kg/m3)

### md:resource([pump])

Yes.

### md:value(`literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`, ?J)

- md:value(`literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`, 7200000.0 s)

### md:made(`literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`, ?N)

- md:made(`literal('7200000.0 s', datatype('https://w3id.org/cdt/time'))`, 7200000.0 s)

### md:resource(<https://example.org/readings#sensor>)

Yes.

### md:value(`literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`, ?J)

- md:value(`literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`, 0.00025 s)

### md:made(`literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`, ?O)

- md:made(`literal('0.00025 s', datatype('https://w3id.org/cdt/time'))`, 0.00025 s)

### md:resource([screen])

Yes.

### md:value(`literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`, ?J)

- md:value(`literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`, 500.0 cd.m-2)

### md:made(`literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`, ?P)

- md:made(`literal('500.0 cd.m-2', datatype('https://w3id.org/cdt/ucum'))`, 500.0 cd.m-2)

### md:resource([bridge])

Yes.

### md:value(`literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`, ?J)

- md:value(`literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`, 0.5 s-1)

### md:made(`literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`, ?Q)

- md:made(`literal('0.5 s-1', datatype('https://w3id.org/cdt/ucum'))`, 0.5 s-1)

### md:resource(<https://example.org/readings#pyranometer>)

Yes.

### md:value(`literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`, ?J)

- md:value(`literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`, 650.0 W.m-2)

### md:made(`literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`, ?R)

- md:made(`literal('650.0 W.m-2', datatype('https://w3id.org/cdt/ucum'))`, 650.0 W.m-2)

### `ent_report(S, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), T, U)`

No answers.

### `qu_input(V, W, X, Y, Z, A1, B1, C1, D1, E1)`

- `qu_input(iri('https://example.org/readings#lead'), iri('https://example.org/readings#concentration'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/readings#ng-per-m3'), 12.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#benzene'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#ng-per-m3'), 5.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#pm10'), iri('https://example.org/readings#concentration'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 40.0, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#pump'), iri('https://example.org/readings#runningTime'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#kilohour'), 2.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_input(iri('https://example.org/readings#sensor'), iri('https://example.org/readings#latency'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/MicroSEC'), 250.0, iri('http://qudt.org/vocab/unit/SEC'), 's', 'https://w3id.org/cdt/time', 'default_graph')`
- `qu_input(iri('https://example.org/readings#screen'), iri('https://example.org/readings#luminance'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#cd-per-cm2'), 0.05, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#bridge'), iri('https://example.org/readings#traffic'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('https://example.org/readings#vehicles-per-hour'), 1800.0, iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'https://w3id.org/cdt/ucum', 'default_graph')`
- `qu_input(iri('https://example.org/readings#pyranometer'), iri('https://example.org/readings#irradiance'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'https://w3id.org/cdt/ucum', 'default_graph')`

### `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', F1)`

- `qu_ratio(12.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 1.2e-11)`

### `qu_unit(iri('https://example.org/readings#ng-per-m3'), 'default_graph', _32, H1, I1)`

- `qu_unit(iri('https://example.org/readings#ng-per-m3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 1e-12, 0.0)`

### `qu_custom(iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

No.

### `qu_log(iri('https://example.org/readings#ng-per-m3'), 'default_graph', J1, K1)`

No answers.

### `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', L1)`

- `qu_from_ratio(1.2e-11, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 1.2e-11)`

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', _38, N1, O1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', P1, Q1)`

No answers.

### `srl_make('double', 1.2e-11, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 1.2e-11, literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(1.2e-11, S1)`

- `srl_float_value(1.2e-11, 1.2e-11)`

### `srl_float_operand(1.2e-11)`

Yes.

### `srl_float_lexical(1.2e-11, T1)`

- `srl_float_lexical(1.2e-11, '1.2e-11')`

### `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', F1)`

- `qu_ratio(5.0, iri('https://example.org/readings#ng-per-m3'), 'default_graph', 5e-12)`

### `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', L1)`

- `qu_from_ratio(5e-12, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 5e-12)`

### `srl_make('double', 5e-12, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 5e-12, literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(5e-12, U1)`

- `srl_float_value(5e-12, 5e-12)`

### `srl_float_operand(5e-12)`

Yes.

### `srl_float_lexical(5e-12, V1)`

- `srl_float_lexical(5e-12, '5e-12')`

### `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', F1)`

- `qu_ratio(40.0, iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', 4e-08)`

### `qu_unit(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', _48, X1, Y1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 1e-09, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', Z1, A2)`

No answers.

### `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', L1)`

- `qu_from_ratio(4e-08, iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', 4e-08)`

### `srl_make('double', 4e-08, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 4e-08, literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(4e-08, B2)`

- `srl_float_value(4e-08, 4e-08)`

### `srl_float_operand(4e-08)`

Yes.

### `srl_float_lexical(4e-08, C2)`

- `srl_float_lexical(4e-08, '4e-08')`

### `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', F1)`

- `qu_ratio(2.0, iri('https://example.org/readings#kilohour'), 'default_graph', 7200000.0)`

### `qu_unit(iri('https://example.org/readings#kilohour'), 'default_graph', _55, E2, F2)`

- `qu_unit(iri('https://example.org/readings#kilohour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 3600000.0, 0.0)`

### `qu_custom(iri('https://example.org/readings#kilohour'), 'default_graph')`

No.

### `qu_log(iri('https://example.org/readings#kilohour'), 'default_graph', G2, H2)`

No answers.

### `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', L1)`

- `qu_from_ratio(7200000.0, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 7200000.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', _60, J2, K2)`

- `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', L2, M2)`

No answers.

### `srl_make('double', 7200000.0, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 7200000.0, literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(7200000.0, N2)`

- `srl_float_value(7200000.0, 7200000.0)`

### `srl_float_operand(7200000.0)`

Yes.

### `srl_float_lexical(7200000.0, O2)`

- `srl_float_lexical(7200000.0, '7200000.0')`

### `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', F1)`

- `qu_ratio(250.0, iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', 0.00025)`

### `qu_unit(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', _67, Q2, R2)`

- `qu_unit(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 1e-06, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', S2, T2)`

No answers.

### `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', L1)`

- `qu_from_ratio(0.00025, iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', 0.00025)`

### `srl_make('double', 0.00025, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 0.00025, literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(0.00025, U2)`

- `srl_float_value(0.00025, 0.00025)`

### `srl_float_operand(0.00025)`

Yes.

### `srl_float_lexical(0.00025, V2)`

- `srl_float_lexical(0.00025, '0.00025')`

### `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', F1)`

- `qu_ratio(0.05, iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 500.0)`

### `qu_unit(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', _74, X2, Y2)`

- `qu_unit(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), 10000.0, 0.0)`

### `qu_float(10000, Z2)`

- `qu_float(10000, 10000.0)`

### `rv_valid(10000)`

Yes.

### `rv_datatype(10000, A3)`

- `rv_datatype(10000, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(10000, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(10000, _79, C3)`

- `srl_num(10000, 'integer', 10000)`

### `srl_float_value(10000, D3)`

- `srl_float_value(10000, 10000.0)`

### `srl_float_operand(10000)`

Yes.

### `qu_offset(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', E3)`

- `qu_offset(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', 0.0)`

### `qu_log(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', F3, G3)`

No answers.

### `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', L1)`

- `qu_from_ratio(500.0, iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', 500.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', _85, I3, J3)`

- `qu_unit(iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'default_graph', K3, L3)`

No answers.

### `srl_make('double', 500.0, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 500.0, literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(500.0, M3)`

- `srl_float_value(500.0, 500.0)`

### `srl_float_operand(500.0)`

Yes.

### `srl_float_lexical(500.0, N3)`

- `srl_float_lexical(500.0, '500.0')`

### `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', F1)`

- `qu_ratio(1800.0, iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', 0.5)`

### `qu_unit(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', _92, P3, Q3)`

- `qu_unit(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), 0.0002777777777777778, 0.0)`

### `qu_custom(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

No.

### `qu_log(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', R3, S3)`

No answers.

### `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', L1)`

- `qu_from_ratio(0.5, iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', 0.5)`

### `qu_unit(iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', _97, U3, V3)`

- `qu_unit(iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/PER-SEC'), 'default_graph', W3, X3)`

No answers.

### `srl_make('double', 0.5, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 0.5, literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(0.5, Y3)`

- `srl_float_value(0.5, 0.5)`

### `srl_float_operand(0.5)`

Yes.

### `srl_float_lexical(0.5, Z3)`

- `srl_float_lexical(0.5, '0.5')`

### `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', F1)`

- `qu_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', _104, B4, C4)`

- `qu_unit(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', D4, E4)`

No answers.

### `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', L1)`

- `qu_from_ratio(650.0, iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', 650.0)`

### `srl_make('double', 650.0, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 650.0, literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(650.0, F4)`

- `srl_float_value(650.0, 650.0)`

### `srl_float_operand(650.0)`

Yes.

### `srl_float_lexical(650.0, G4)`

- `srl_float_lexical(650.0, '650.0')`

### `qu_source(H4, iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), I4, J4)`

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), 'default_graph')`
- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), 'default_graph')`

### `qu_source(K4, iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), L4, M4)`

- `qu_source(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`

### `qu_generic('http://www.w3.org/2001/XMLSchema#string')`

No.

### `qu_parsed('ng/m3', N4, 'default_graph', O4)`

No answers.

### `qu_generic('https://w3id.org/cdt/ucum')`

Yes.

### `qu_generic('http://www.w3.org/2001/XMLSchema#decimal')`

No.

### `qu_parsed('0.05', N4, 'default_graph', O4)`

No answers.

### `qu_parsed('12 ng/m3', P4, 'default_graph', Q4)`

- `qu_parsed('12 ng/m3', iri('https://example.org/readings#ng-per-m3'), 'default_graph', 12.0)`

### `qu_token('ng/m3', R4, 'default_graph')`

- `qu_token('ng/m3', iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

### `srl_str(literal('ng/m3', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('ng/m3', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Yes.

### `srl_text(literal('ng/m3', datatype('http://www.w3.org/2001/XMLSchema#string')), 'ng/m3')`

Yes.

### `qu_align(iri('https://example.org/readings#ng-per-m3'), S4, 'default_graph')`

- `qu_align(iri('https://example.org/readings#ng-per-m3'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

### `qu_dimension(iri('https://example.org/readings#ng-per-m3'), 'default_graph', _123)`

- `qu_dimension(iri('https://example.org/readings#ng-per-m3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

### `qu_unit(iri('https://example.org/readings#ng-per-m3'), 'default_graph', U4, _125, _126)`

- `qu_unit(iri('https://example.org/readings#ng-per-m3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 1e-12, 0.0)`

### `qu_log(iri('https://example.org/readings#ng-per-m3'), 'default_graph', _127, _128)`

No answers.

### `rdf(iri('https://example.org/readings#ng-per-m3'), iri('http://www.w3.org/2002/07/owl#sameAs'), Z4, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#ng-per-m3'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), A5, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#ng-per-m3'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), B5, 'default_graph')`

No answers.

### `rdf(C5, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

No answers.

### `rdf(D5, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

No answers.

### `qu_dimension(iri('https://example.org/readings#ng-per-m3'), 'default_graph', E5)`

- `qu_dimension(iri('https://example.org/readings#ng-per-m3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

### `qu_selected(iri('https://example.org/readings#concentration'), F5, G5, H5, I5, iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

- `qu_selected(iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'https://w3id.org/cdt/ucum', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

### `qu_default(J5, K5, L5, M5, iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

- `qu_default(iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'https://w3id.org/cdt/ucum', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

### `qu_profile(N5, O5, P5, Q5, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'https://w3id.org/cdt/length', iri('http://qudt.org/vocab/unit/M'), 'm', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AreaProfile'), 'https://w3id.org/cdt/area', iri('http://qudt.org/vocab/unit/M2'), 'm2', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#VolumeProfile'), 'https://w3id.org/cdt/volume', iri('http://qudt.org/vocab/unit/M3'), 'm3', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'https://w3id.org/cdt/time', iri('http://qudt.org/vocab/unit/SEC'), 's', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#MassProfile'), 'https://w3id.org/cdt/mass', iri('http://qudt.org/vocab/unit/KiloGM'), 'kg', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AccelerationProfile'), 'https://w3id.org/cdt/acceleration', iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'm/s2', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#PressureProfile'), 'https://w3id.org/cdt/pressure', iri('http://qudt.org/vocab/unit/PA'), 'Pa', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#EnergyProfile'), 'https://w3id.org/cdt/energy', iri('http://qudt.org/vocab/unit/J'), 'J', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#PowerProfile'), 'https://w3id.org/cdt/power', iri('http://qudt.org/vocab/unit/W'), 'W', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'https://w3id.org/cdt/dimensionless', iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#CurrentProfile'), 'https://w3id.org/cdt/electricCurrent', iri('http://qudt.org/vocab/unit/A'), 'A', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AmountOfSubstanceProfile'), 'https://w3id.org/cdt/amountOfSubstance', iri('http://qudt.org/vocab/unit/MOL'), 'mol', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'https://w3id.org/cdt/ucum', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'default_graph')`

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AreaProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#VolumeProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#MassProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AccelerationProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#PressureProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#EnergyProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#PowerProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#CurrentProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AmountOfSubstanceProfile'), 'default_graph')`

No.

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'default_graph')`

No.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _147, _148)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _149, _150)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _151, _152)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _153, _154)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _155, _156)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _157, _158)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _159, _160)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _161, _162)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _163, _164)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _165, _166)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _167, _168)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _169, _170)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _171, _172)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _173, _174)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), _175, _176)`

- `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 1.0, 0.0)`

### `qu_ambiguous(iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 'default_graph')`

No.

### `qu_profile(V6, _178, X6, _180, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'https://w3id.org/cdt/length', iri('http://qudt.org/vocab/unit/M'), 'm', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AreaProfile'), 'https://w3id.org/cdt/area', iri('http://qudt.org/vocab/unit/M2'), 'm2', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#VolumeProfile'), 'https://w3id.org/cdt/volume', iri('http://qudt.org/vocab/unit/M3'), 'm3', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'https://w3id.org/cdt/time', iri('http://qudt.org/vocab/unit/SEC'), 's', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#MassProfile'), 'https://w3id.org/cdt/mass', iri('http://qudt.org/vocab/unit/KiloGM'), 'kg', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AccelerationProfile'), 'https://w3id.org/cdt/acceleration', iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'm/s2', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#PressureProfile'), 'https://w3id.org/cdt/pressure', iri('http://qudt.org/vocab/unit/PA'), 'Pa', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#EnergyProfile'), 'https://w3id.org/cdt/energy', iri('http://qudt.org/vocab/unit/J'), 'J', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#PowerProfile'), 'https://w3id.org/cdt/power', iri('http://qudt.org/vocab/unit/W'), 'W', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'https://w3id.org/cdt/dimensionless', iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#CurrentProfile'), 'https://w3id.org/cdt/electricCurrent', iri('http://qudt.org/vocab/unit/A'), 'A', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#AmountOfSubstanceProfile'), 'https://w3id.org/cdt/amountOfSubstance', iri('http://qudt.org/vocab/unit/MOL'), 'mol', 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#MassDensityProfile'), 'https://w3id.org/cdt/ucum', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'kg/m3', 'default_graph')`

### `rdf(iri('http://qudt.org/schema/qudt/Unit'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('ng/m3', datatype('http://www.w3.org/2001/XMLSchema#string')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/NanoGM'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(1, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/M3'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(-1, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b3'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b3'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b3'), iri('http://qudt.org/schema/qudt/numericValue'), 5, 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b3'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b3'), iri('http://qudt.org/schema/qudt/unit'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

### `qu_float(5, B7)`

- `qu_float(5, 5.0)`

### `rv_valid(5)`

Yes.

### `rv_datatype(5, C7)`

- `rv_datatype(5, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(5, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(5, _185, E7)`

- `srl_num(5, 'integer', 5)`

### `srl_float_value(5, F7)`

- `srl_float_value(5, 5.0)`

### `srl_float_operand(5)`

Yes.

### `rdf(iri('http://qudt.org/schema/qudt/QuantityValue'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(5, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/readings#ng-per-m3'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/schema/qudt/numericValue'), 40, 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

### `qu_float(40, B7)`

- `qu_float(40, 40.0)`

### `rv_valid(40)`

Yes.

### `rv_datatype(40, G7)`

- `rv_datatype(40, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(40, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(40, _189, I7)`

- `srl_num(40, 'integer', 40)`

### `srl_float_value(40, J7)`

- `srl_float_value(40, 40.0)`

### `srl_float_operand(40)`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), K7, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', _193)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', M7, _195, _196)`

- `qu_unit(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'), 1e-09, 0.0)`

### `qu_log(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', _197, _198)`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('http://www.w3.org/2002/07/owl#sameAs'), R7, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), S7, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), T7, 'default_graph')`

No answers.

### `rdf(U7, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

No answers.

### `rdf(V7, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', W7)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-3I0M1H0T0D0'))`

### `rdf(40, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b5'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/NUM'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b6'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/HR'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(10000, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b7'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b7'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b7'), iri('http://qudt.org/schema/qudt/numericValue'), literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b7'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b7'), iri('http://qudt.org/schema/qudt/unit'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`

### `qu_float(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), B7)`

- `qu_float(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 0.05)`

### `rv_valid(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

Yes.

### `rv_datatype(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), X7)`

- `rv_datatype(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `rv_valid_as(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#decimal', '0.05')`

Yes.

### `srl_decimal_text('0.05', _206)`

- `srl_decimal_text('0.05', decimal(5, 2))`

### `srl_decimal_sign('', 5, Z7)`

- `srl_decimal_sign('', 5, 5)`

### `srl_num(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), _208, B8)`

- `srl_num(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'decimal', decimal(5, 2))`

### `srl_read_number('decimal', '0.05', C8)`

- `srl_read_number('decimal', '0.05', decimal(5, 2))`

### `srl_decimal_text('0.05', D8)`

- `srl_decimal_text('0.05', decimal(5, 2))`

### `srl_float_value(decimal(5, 2), E8)`

- `srl_float_value(decimal(5, 2), 0.05)`

### `srl_float_operand(decimal(5, 2))`

No.

### `srl_decimal_lexical(decimal(5, 2), F8)`

- `srl_decimal_lexical(decimal(5, 2), '0.05')`

### `srl_decimal_normal(decimal(5, 2), decimal(G8, H8))`

- `srl_decimal_normal(decimal(5, 2), decimal(5, 2))`

### `srl_decimal_normal_(5, 2, I8, J8)`

- `srl_decimal_normal_(5, 2, 5, 2)`

### `srl_point('5', 1, -1, K8)`

- `srl_point('5', 1, -1, '0.05')`

### `srl_zeros(1, L8)`

- `srl_zeros(1, '0')`

### `srl_zeros(0, M8)`

- `srl_zeros(0, '')`

### `srl_decimal_prefix(5, N8)`

- `srl_decimal_prefix(5, '')`

### `qu_align(iri('https://example.org/readings#cd-per-cm2'), K7, 'default_graph')`

- `qu_align(iri('https://example.org/readings#cd-per-cm2'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`

### `qu_dimension(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', _222)`

- `qu_dimension(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

### `qu_unit(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', P8, _224, _225)`

- `qu_unit(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), 10000.0, 0.0)`

### `qu_log(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', _226, _227)`

No answers.

### `rdf(iri('https://example.org/readings#cd-per-cm2'), iri('http://www.w3.org/2002/07/owl#sameAs'), U8, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#cd-per-cm2'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), V8, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#cd-per-cm2'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), W8, 'default_graph')`

No answers.

### `rdf(X8, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`

No answers.

### `rdf(Y8, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`

No answers.

### `qu_dimension(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', W7)`

- `qu_dimension(iri('https://example.org/readings#cd-per-cm2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

### `qu_selected(iri('https://example.org/readings#luminance'), Z8, A9, B9, C9, iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), 'default_graph')`

No answers.

### `qu_default(D9, E9, F9, G9, iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _241, _242)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _243, _244)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _245, _246)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _247, _248)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _249, _250)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _251, _252)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _253, _254)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _255, _256)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _257, _258)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _259, _260)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _261, _262)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _263, _264)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _265, _266)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _267, _268)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), _269, _270)`

No answers.

### `rdf(literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/readings#cd-per-cm2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b8'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b8'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b8'), iri('http://qudt.org/schema/qudt/numericValue'), 1800, 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b8'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b8'), iri('http://qudt.org/schema/qudt/unit'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

### `qu_float(1800, B7)`

- `qu_float(1800, 1800.0)`

### `rv_valid(1800)`

Yes.

### `rv_datatype(1800, L10)`

- `rv_datatype(1800, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(1800, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(1800, _272, N10)`

- `srl_num(1800, 'integer', 1800)`

### `srl_float_value(1800, O10)`

- `srl_float_value(1800, 1800.0)`

### `srl_float_operand(1800)`

Yes.

### `qu_align(iri('https://example.org/readings#vehicles-per-hour'), K7, 'default_graph')`

- `qu_align(iri('https://example.org/readings#vehicles-per-hour'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

### `qu_dimension(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', _275)`

- `qu_dimension(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

### `qu_unit(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', Q10, _277, _278)`

- `qu_unit(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), 0.0002777777777777778, 0.0)`

### `qu_log(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', _279, _280)`

No answers.

### `rdf(iri('https://example.org/readings#vehicles-per-hour'), iri('http://www.w3.org/2002/07/owl#sameAs'), V10, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#vehicles-per-hour'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), W10, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#vehicles-per-hour'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), X10, 'default_graph')`

No answers.

### `rdf(Y10, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

No answers.

### `rdf(Z10, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

No answers.

### `qu_dimension(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', W7)`

- `qu_dimension(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

### `qu_selected(iri('https://example.org/readings#traffic'), Z8, A9, B9, C9, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), 'default_graph')`

No answers.

### `qu_default(A11, B11, C11, D11, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _290, _291)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _292, _293)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _294, _295)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _296, _297)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _298, _299)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _300, _301)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _302, _303)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _304, _305)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _306, _307)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _308, _309)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _310, _311)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _312, _313)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _314, _315)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _316, _317)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), _318, _319)`

No answers.

### `rdf(1800, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/readings#vehicles-per-hour'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/prefix/Kilo'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b9'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b9'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b9'), iri('http://qudt.org/schema/qudt/numericValue'), 2, 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b9'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b9'), iri('http://qudt.org/schema/qudt/unit'), iri('https://example.org/readings#kilohour'), 'default_graph')`

### `qu_float(2, B7)`

- `qu_float(2, 2.0)`

### `rv_valid(2)`

Yes.

### `rv_datatype(2, I12)`

- `rv_datatype(2, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(2, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(2, _321, K12)`

- `srl_num(2, 'integer', 2)`

### `srl_float_value(2, L12)`

- `srl_float_value(2, 2.0)`

### `srl_float_operand(2)`

Yes.

### `qu_align(iri('https://example.org/readings#kilohour'), K7, 'default_graph')`

- `qu_align(iri('https://example.org/readings#kilohour'), iri('https://example.org/readings#kilohour'), 'default_graph')`

### `qu_dimension(iri('https://example.org/readings#kilohour'), 'default_graph', _324)`

- `qu_dimension(iri('https://example.org/readings#kilohour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

### `qu_unit(iri('https://example.org/readings#kilohour'), 'default_graph', N12, _326, _327)`

- `qu_unit(iri('https://example.org/readings#kilohour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 3600000.0, 0.0)`

### `qu_log(iri('https://example.org/readings#kilohour'), 'default_graph', _328, _329)`

No answers.

### `rdf(iri('https://example.org/readings#kilohour'), iri('http://www.w3.org/2002/07/owl#sameAs'), S12, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#kilohour'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), T12, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/readings#kilohour'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), U12, 'default_graph')`

No answers.

### `rdf(V12, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/readings#kilohour'), 'default_graph')`

No answers.

### `rdf(W12, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/readings#kilohour'), 'default_graph')`

No answers.

### `qu_dimension(iri('https://example.org/readings#kilohour'), 'default_graph', W7)`

- `qu_dimension(iri('https://example.org/readings#kilohour'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

### `qu_selected(iri('https://example.org/readings#runningTime'), Z8, A9, B9, C9, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

- `qu_selected(iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'https://w3id.org/cdt/time', iri('http://qudt.org/vocab/unit/SEC'), 's', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

### `qu_default(X12, Y12, Z12, A13, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

- `qu_default(iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'https://w3id.org/cdt/time', iri('http://qudt.org/vocab/unit/SEC'), 's', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _339, _340)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _341, _342)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _343, _344)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _345, _346)`

- `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 1.0, 0.0)`

### `qu_ambiguous(iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

No.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _347, _348)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _349, _350)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _351, _352)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _353, _354)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _355, _356)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _357, _358)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _359, _360)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _361, _362)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _363, _364)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _365, _366)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), _367, _368)`

No answers.

### `rdf(2, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/readings#kilohour'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/schema/qudt/numericValue'), 250, 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

### `qu_float(250, B7)`

- `qu_float(250, 250.0)`

### `rv_valid(250)`

Yes.

### `rv_datatype(250, F14)`

- `rv_datatype(250, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(250, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(250, _370, H14)`

- `srl_num(250, 'integer', 250)`

### `srl_float_value(250, I14)`

- `srl_float_value(250, 250.0)`

### `srl_float_operand(250)`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/MicroSEC'), K7, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', _373)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', K14, _375, _376)`

- `qu_unit(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 1e-06, 0.0)`

### `qu_log(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', _377, _378)`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('http://www.w3.org/2002/07/owl#sameAs'), P14, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), Q14, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), R14, 'default_graph')`

No answers.

### `rdf(S14, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

No answers.

### `rdf(T14, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', W7)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'))`

### `qu_selected(iri('https://example.org/readings#latency'), Z8, A9, B9, C9, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

- `qu_selected(iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#TimeProfile'), 'https://w3id.org/cdt/time', iri('http://qudt.org/vocab/unit/SEC'), 's', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T1D0'), 'default_graph')`

### `rdf(250, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/schema/qudt/numericValue'), 650, 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

### `qu_float(650, B7)`

- `qu_float(650, 650.0)`

### `rv_valid(650)`

Yes.

### `rv_datatype(650, U14)`

- `rv_datatype(650, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(650, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(650, _385, W14)`

- `srl_num(650, 'integer', 650)`

### `srl_float_value(650, X14)`

- `srl_float_value(650, 650.0)`

### `srl_float_operand(650)`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/W-PER-M2'), K7, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', _388)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', Z14, _390, _391)`

- `qu_unit(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), 1.0, 0.0)`

### `qu_log(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', _392, _393)`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://www.w3.org/2002/07/owl#sameAs'), E15, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), F15, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), G15, 'default_graph')`

No answers.

### `rdf(H15, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

No answers.

### `rdf(I15, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', W7)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

### `qu_selected(iri('https://example.org/readings#irradiance'), Z8, A9, B9, C9, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), 'default_graph')`

No answers.

### `qu_default(J15, K15, L15, M15, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _403, _404)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _405, _406)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _407, _408)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _409, _410)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _411, _412)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _413, _414)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _415, _416)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _417, _418)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _419, _420)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _421, _422)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _423, _424)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _425, _426)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _427, _428)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _429, _430)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), _431, _432)`

No answers.

### `rdf(650, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b12'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('composed-units-qudt-md.ttl', 'b12'), iri('http://qudt.org/schema/qudt/numericValue'), Z6, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b12'), iri('http://qudt.org/schema/qudt/numericValue'), 3, 'default_graph')`

### `rdf(bnode('composed-units-qudt-md.ttl', 'b12'), iri('http://qudt.org/schema/qudt/unit'), A7, 'default_graph')`

- `rdf(bnode('composed-units-qudt-md.ttl', 'b12'), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph')`

### `qu_float(3, B7)`

- `qu_float(3, 3.0)`

### `rv_valid(3)`

Yes.

### `rv_datatype(3, R16)`

- `rv_datatype(3, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(3, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(3, _434, T16)`

- `srl_num(3, 'integer', 3)`

### `srl_float_value(3, U16)`

- `srl_float_value(3, 3.0)`

### `srl_float_operand(3)`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/CCY_USD'), K7, 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph', _437)`

No answers.

### `qu_unit(iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph', W16, _439, _440)`

No answers.

### `qu_log(iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph', _441, _442)`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/CCY_USD'), iri('http://www.w3.org/2002/07/owl#sameAs'), B17, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/CCY_USD'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), C17, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/CCY_USD'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), D17, 'default_graph')`

No answers.

### `rdf(E17, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph')`

No answers.

### `rdf(F17, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph')`

No answers.

### `rdf(3, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/CCY_USD'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `qu_unit_target(iri('https://example.org/readings#concentration'), iri('https://example.org/readings#ng-per-m3'), G17, H17, 'default_graph')`

No answers.

### `qu_unit_target(iri('https://example.org/readings#concentration'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), I17, J17, 'default_graph')`

No answers.

### `qu_unit_target(iri('https://example.org/readings#luminance'), iri('https://example.org/readings#cd-per-cm2'), I17, J17, 'default_graph')`

- `qu_unit_target(iri('https://example.org/readings#luminance'), iri('https://example.org/readings#cd-per-cm2'), iri('http://qudt.org/vocab/unit/CD-PER-M2'), 'cd.m-2', 'default_graph')`

### `qu_selected(iri('https://example.org/readings#luminance'), _452, _453, _454, _455, iri('http://qudt.org/vocab/dimensionvector/A0E0L-2I1M0H0T0D0'), 'default_graph')`

No answers.

### `qu_unit_target(iri('https://example.org/readings#traffic'), iri('https://example.org/readings#vehicles-per-hour'), I17, J17, 'default_graph')`

- `qu_unit_target(iri('https://example.org/readings#traffic'), iri('https://example.org/readings#vehicles-per-hour'), iri('http://qudt.org/vocab/unit/PER-SEC'), 's-1', 'default_graph')`

### `qu_selected(iri('https://example.org/readings#traffic'), _456, _457, _458, _459, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T-1D0'), 'default_graph')`

No answers.

### `qu_unit_target(iri('https://example.org/readings#runningTime'), iri('https://example.org/readings#kilohour'), I17, J17, 'default_graph')`

No answers.

### `qu_unit_target(iri('https://example.org/readings#latency'), iri('http://qudt.org/vocab/unit/MicroSEC'), I17, J17, 'default_graph')`

No answers.

### `qu_unit_target(iri('https://example.org/readings#irradiance'), iri('http://qudt.org/vocab/unit/W-PER-M2'), I17, J17, 'default_graph')`

- `qu_unit_target(iri('https://example.org/readings#irradiance'), iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'W.m-2', 'default_graph')`

### `qu_selected(iri('https://example.org/readings#irradiance'), _460, _461, _462, _463, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M1H0T-3D0'), 'default_graph')`

No answers.

### `qu_resolved(iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

Yes.

### `qu_align(iri('https://example.org/readings#ng-per-m3'), _464, 'default_graph')`

- `qu_align(iri('https://example.org/readings#ng-per-m3'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`

### `qu_resolved(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), _465, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`

### `qu_resolved(iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`

Yes.

### `qu_align(iri('https://example.org/readings#cd-per-cm2'), _466, 'default_graph')`

- `qu_align(iri('https://example.org/readings#cd-per-cm2'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`

### `qu_resolved(iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

Yes.

### `qu_align(iri('https://example.org/readings#vehicles-per-hour'), _467, 'default_graph')`

- `qu_align(iri('https://example.org/readings#vehicles-per-hour'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`

### `qu_resolved(iri('https://example.org/readings#kilohour'), 'default_graph')`

Yes.

### `qu_align(iri('https://example.org/readings#kilohour'), _468, 'default_graph')`

- `qu_align(iri('https://example.org/readings#kilohour'), iri('https://example.org/readings#kilohour'), 'default_graph')`

### `qu_resolved(iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/MicroSEC'), _469, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/MicroSEC'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`

### `qu_resolved(iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/W-PER-M2'), _470, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

### `qu_resolved(iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph')`

No.

### `qu_align(iri('http://qudt.org/vocab/unit/CCY_USD'), _471, 'default_graph')`

No answers.

### question 2(?E18, ?F18)

- question 2(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- question 2([benzene], <https://example.org/readings#ng-per-m3>)
- question 2([bridge], [vehicles per hour])

### composed(?G18, ?H18)

- composed(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- composed([benzene], <https://example.org/readings#ng-per-m3>)
- composed([bridge], [vehicles per hour])

### converted(?I18, ?J18)

- converted(<https://example.org/readings#lead>, `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)
- converted([benzene], `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)
- converted(<https://example.org/readings#pm10>, `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)
- converted([pump], `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)
- converted(<https://example.org/readings#sensor>, `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)
- converted([screen], `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)
- converted([bridge], `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)
- converted(<https://example.org/readings#pyranometer>, `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)

### compound(<https://example.org/readings#ng-per-m3>)

Yes.

### from(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, <https://example.org/readings#ng-per-m3>)

### from(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, <http://qudt.org/vocab/unit/MicroGM-PER-M3>)

### compound(<http://qudt.org/vocab/unit/MicroGM-PER-M3>)

No.

### from(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, <https://example.org/readings#kilohour>)

### compound(<https://example.org/readings#kilohour>)

No.

### from(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, <http://qudt.org/vocab/unit/MicroSEC>)

### compound(<http://qudt.org/vocab/unit/MicroSEC>)

No.

### from(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, <https://example.org/readings#cd-per-cm2>)

### compound(<https://example.org/readings#cd-per-cm2>)

No.

### from(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, [vehicles per hour])

### compound([vehicles per hour])

Yes.

### from(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, ?K18)

- from(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, <http://qudt.org/vocab/unit/W-PER-M2>)

### compound(<http://qudt.org/vocab/unit/W-PER-M2>)

No.

### `rdf(L18, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), M18, N18)`

- `rdf(iri('https://example.org/readings#lead'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#benzene'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#pm10'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#pump'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#sensor'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#screen'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#bridge'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#pyranometer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), 'default_graph')`

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, ?P18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, ?Q18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, ?R18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, ?S18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, ?T18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`, `skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, ?U18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`, `skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, ?V18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`, `skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)

### md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, ?O18)

- md:value(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)

### md:made(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, ?W18)

- md:made(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`, `skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)

### `ent_report(X18, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), Y18, Z18)`

No answers.

### `rdf(A19, iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), B19, C19)`

- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#ng-per-m3'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#kilohour'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/MicroSEC'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#cd-per-cm2'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/readings#vehicles-per-hour'), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/W-PER-M2'), 'default_graph')`

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')])`)

Yes.

### md:value(<https://example.org/readings#ng-per-m3>, ?D19)

- md:value(<https://example.org/readings#ng-per-m3>, <https://example.org/readings#ng-per-m3>)

### md:made(<https://example.org/readings#ng-per-m3>, ?E19)

- md:made(<https://example.org/readings#ng-per-m3>, <https://example.org/readings#ng-per-m3>)

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')])`)

Yes.

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')])`)

Yes.

### md:value(<http://qudt.org/vocab/unit/MicroGM-PER-M3>, ?D19)

- md:value(<http://qudt.org/vocab/unit/MicroGM-PER-M3>, <http://qudt.org/vocab/unit/MicroGM-PER-M3>)

### md:made(<http://qudt.org/vocab/unit/MicroGM-PER-M3>, ?F19)

- md:made(<http://qudt.org/vocab/unit/MicroGM-PER-M3>, <http://qudt.org/vocab/unit/MicroGM-PER-M3>)

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

Yes.

### md:value(<https://example.org/readings#kilohour>, ?D19)

- md:value(<https://example.org/readings#kilohour>, <https://example.org/readings#kilohour>)

### md:made(<https://example.org/readings#kilohour>, ?G19)

- md:made(<https://example.org/readings#kilohour>, <https://example.org/readings#kilohour>)

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')])`)

Yes.

### md:value(<http://qudt.org/vocab/unit/MicroSEC>, ?D19)

- md:value(<http://qudt.org/vocab/unit/MicroSEC>, <http://qudt.org/vocab/unit/MicroSEC>)

### md:made(<http://qudt.org/vocab/unit/MicroSEC>, ?H19)

- md:made(<http://qudt.org/vocab/unit/MicroSEC>, <http://qudt.org/vocab/unit/MicroSEC>)

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')])`)

Yes.

### md:value(<https://example.org/readings#cd-per-cm2>, ?D19)

- md:value(<https://example.org/readings#cd-per-cm2>, <https://example.org/readings#cd-per-cm2>)

### md:made(<https://example.org/readings#cd-per-cm2>, ?I19)

- md:made(<https://example.org/readings#cd-per-cm2>, <https://example.org/readings#cd-per-cm2>)

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')])`)

Yes.

### md:value([vehicles per hour], ?D19)

- md:value([vehicles per hour], [vehicles per hour])

### md:made([vehicles per hour], ?J19)

- md:made([vehicles per hour], [vehicles per hour])

### md:resource(`skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')])`)

Yes.

### md:value(<http://qudt.org/vocab/unit/W-PER-M2>, ?D19)

- md:value(<http://qudt.org/vocab/unit/W-PER-M2>, <http://qudt.org/vocab/unit/W-PER-M2>)

### md:made(<http://qudt.org/vocab/unit/W-PER-M2>, ?K19)

- md:made(<http://qudt.org/vocab/unit/W-PER-M2>, <http://qudt.org/vocab/unit/W-PER-M2>)

### `ent_report(L19, iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), M19, N19)`

No answers.

### pieces(?O19, ?P19)

- pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b1')`)
- pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b2')`)
- pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b5')`)
- pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b6')`)

### `rdf(Q19, iri('http://qudt.org/schema/qudt/hasFactorUnit'), R19, S19)`

- `rdf(iri('https://example.org/readings#ng-per-m3'), iri('http://qudt.org/schema/qudt/hasFactorUnit'), bnode('composed-units-qudt-md.ttl', 'b1'), 'default_graph')`
- `rdf(iri('https://example.org/readings#ng-per-m3'), iri('http://qudt.org/schema/qudt/hasFactorUnit'), bnode('composed-units-qudt-md.ttl', 'b2'), 'default_graph')`
- `rdf(iri('https://example.org/readings#vehicles-per-hour'), iri('http://qudt.org/schema/qudt/hasFactorUnit'), bnode('composed-units-qudt-md.ttl', 'b5'), 'default_graph')`
- `rdf(iri('https://example.org/readings#vehicles-per-hour'), iri('http://qudt.org/schema/qudt/hasFactorUnit'), bnode('composed-units-qudt-md.ttl', 'b6'), 'default_graph')`

### md:resource(<https://example.org/readings#ng-per-m3>)

Yes.

### md:value(`bnode('composed-units-qudt-md.ttl', 'b1')`, ?T19)

- md:value(`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b1')`)

### md:made(`bnode('composed-units-qudt-md.ttl', 'b1')`, ?U19)

- md:made(`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b1')`)

### md:value(`bnode('composed-units-qudt-md.ttl', 'b2')`, ?T19)

- md:value(`bnode('composed-units-qudt-md.ttl', 'b2')`, `bnode('composed-units-qudt-md.ttl', 'b2')`)

### md:made(`bnode('composed-units-qudt-md.ttl', 'b2')`, ?V19)

- md:made(`bnode('composed-units-qudt-md.ttl', 'b2')`, `bnode('composed-units-qudt-md.ttl', 'b2')`)

### md:resource([vehicles per hour])

Yes.

### md:value(`bnode('composed-units-qudt-md.ttl', 'b5')`, ?T19)

- md:value(`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b5')`)

### md:made(`bnode('composed-units-qudt-md.ttl', 'b5')`, ?W19)

- md:made(`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b5')`)

### md:value(`bnode('composed-units-qudt-md.ttl', 'b6')`, ?T19)

- md:value(`bnode('composed-units-qudt-md.ttl', 'b6')`, `bnode('composed-units-qudt-md.ttl', 'b6')`)

### md:made(`bnode('composed-units-qudt-md.ttl', 'b6')`, ?X19)

- md:made(`bnode('composed-units-qudt-md.ttl', 'b6')`, `bnode('composed-units-qudt-md.ttl', 'b6')`)

### `ent_report(Y19, iri('http://qudt.org/schema/qudt/hasFactorUnit'), Z19, A20)`

No answers.

### question 3(?B20, ?C20)

- question 3([pump], 83)

### days(?D20, ?E20)

- days([pump], 83)

### converted([pump], ?F20)

- converted([pump], `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

### number(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, ?G20)

- number(`skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`, 7200000.0e0)

### converted(?H20, `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

- converted([pump], `skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')])`)

### md:number(7200000.0e0)

Yes.

### md:is(?I20, `floor(div(7200000.0, 86400))`)

- md:is(83, `floor(div(7200000.0, 86400))`)

### md:eval(`floor(div(7200000.0, 86400))`, ?J20)

- md:eval(`floor(div(7200000.0, 86400))`, 83)

### md:eval\_args(\[`div(7200000.0, 86400)`\], ?K20)

- md:eval\_args(\[`div(7200000.0, 86400)`\], \[83.33333333333333e0\])

### md:eval(`div(7200000.0, 86400)`, ?L20)

- md:eval(`div(7200000.0, 86400)`, 83.33333333333333e0)

### md:eval\_args(\[7200000.0e0, 86400\], ?M20)

- md:eval\_args(\[7200000.0e0, 86400\], \[7200000.0e0, 86400\])

### md:apply(div, \[7200000.0e0, 86400\], ?N20)

- md:apply(div, \[7200000.0e0, 86400\], 83.33333333333333e0)

### md:floats(\[7200000.0e0, 86400\], \[?O20, ?P20\])

- md:floats(\[7200000.0e0, 86400\], \[7200000.0e0, 86400.0e0\])

### md:floats(\[86400\], \[?Q20\])

- md:floats(\[86400\], \[86400.0e0\])

### md:float(86400, ?R20)

- md:float(86400, 86400.0e0)

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(floor, \[83.33333333333333e0\], ?S20)

- md:apply(floor, \[83.33333333333333e0\], 83)

### `rdf(T20, iri('http://qudt.org/schema/qudt/numericValue'), U20, V20)`

- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#lead'), 'default_graph', '1.2e-11 kg/m3', 'https://w3id.org/cdt/ucum', '1.2e-11', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('12 ng/m3', datatype('https://w3id.org/cdt/ucum')), iri('https://example.org/readings#ng-per-m3')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#benzene'), 'default_graph', '5e-12 kg/m3', 'https://w3id.org/cdt/ucum', '5e-12', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b3'), iri('https://example.org/readings#ng-per-m3')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pm10'), 'default_graph', '4e-08 kg/m3', 'https://w3id.org/cdt/ucum', '4e-08', iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), iri('https://example.org/readings#concentration'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/vocab/unit/MicroGM-PER-M3')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pump'), 'default_graph', '7200000.0 s', 'https://w3id.org/cdt/time', '7200000.0', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#runningTime'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b9'), iri('https://example.org/readings#kilohour')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#sensor'), 'default_graph', '0.00025 s', 'https://w3id.org/cdt/time', '0.00025', iri('http://qudt.org/vocab/unit/SEC'), iri('https://example.org/readings#latency'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/vocab/unit/MicroSEC')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#screen'), 'default_graph', '500.0 cd.m-2', 'https://w3id.org/cdt/ucum', '500.0', iri('http://qudt.org/vocab/unit/CD-PER-M2'), iri('https://example.org/readings#luminance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b7'), iri('https://example.org/readings#cd-per-cm2')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#bridge'), 'default_graph', '0.5 s-1', 'https://w3id.org/cdt/ucum', '0.5', iri('http://qudt.org/vocab/unit/PER-SEC'), iri('https://example.org/readings#traffic'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b8'), iri('https://example.org/readings#vehicles-per-hour')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(1019, 'B', [iri('https://example.org/readings#pyranometer'), 'default_graph', '650.0 W.m-2', 'https://w3id.org/cdt/ucum', '650.0', iri('http://qudt.org/vocab/unit/W-PER-M2'), iri('https://example.org/readings#irradiance'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/vocab/unit/W-PER-M2')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b3'), iri('http://qudt.org/schema/qudt/numericValue'), 5, 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b4'), iri('http://qudt.org/schema/qudt/numericValue'), 40, 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b7'), iri('http://qudt.org/schema/qudt/numericValue'), literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b8'), iri('http://qudt.org/schema/qudt/numericValue'), 1800, 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b9'), iri('http://qudt.org/schema/qudt/numericValue'), 2, 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b10'), iri('http://qudt.org/schema/qudt/numericValue'), 250, 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b11'), iri('http://qudt.org/schema/qudt/numericValue'), 650, 'default_graph')`
- `rdf(bnode('composed-units-qudt-md.ttl', 'b12'), iri('http://qudt.org/schema/qudt/numericValue'), 3, 'default_graph')`

### md:value(`literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 1.2e-11)

### md:made(`literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?X20)

- md:made(`literal('1.2e-11', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 1.2e-11)

### md:read(float, "1.2e-11", ?Y20)

- md:read(float, "1.2e-11", 1.2e-11)

### md:value(`literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 5e-12)

### md:made(`literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?Z20)

- md:made(`literal('5e-12', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 5e-12)

### md:read(float, "5e-12", ?A21)

- md:read(float, "5e-12", 5e-12)

### md:value(`literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 4e-08)

### md:made(`literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?B21)

- md:made(`literal('4e-08', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 4e-08)

### md:read(float, "4e-08", ?C21)

- md:read(float, "4e-08", 4e-08)

### md:value(`literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 7200000.0e0)

### md:made(`literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?D21)

- md:made(`literal('7200000.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 7200000.0e0)

### md:read(float, "7200000.0", ?E21)

- md:read(float, "7200000.0", 7200000.0e0)

### md:value(`literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 0.00025e0)

### md:made(`literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?F21)

- md:made(`literal('0.00025', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 0.00025e0)

### md:read(float, "0.00025", ?G21)

- md:read(float, "0.00025", 0.00025e0)

### md:value(`literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 500.0e0)

### md:made(`literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?H21)

- md:made(`literal('500.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 500.0e0)

### md:read(float, "500.0", ?I21)

- md:read(float, "500.0", 500.0e0)

### md:value(`literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 0.5e0)

### md:made(`literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?J21)

- md:made(`literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 0.5e0)

### md:read(float, "0.5", ?K21)

- md:read(float, "0.5", 0.5e0)

### md:value(`literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?W20)

- md:value(`literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 650.0e0)

### md:made(`literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?L21)

- md:made(`literal('650.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 650.0e0)

### md:read(float, "650.0", ?M21)

- md:read(float, "650.0", 650.0e0)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b3')`)

Yes.

### md:value(5, ?W20)

- md:value(5, 5)

### md:made(5, ?N21)

- md:made(5, 5)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b4')`)

Yes.

### md:value(40, ?W20)

- md:value(40, 40)

### md:made(40, ?O21)

- md:made(40, 40)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b7')`)

Yes.

### md:value(`literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, ?W20)

- md:value(`literal('0.05', datatype('http://www.w3.org/2001/XMLSchema#decimal'))`, 0.05)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b8')`)

Yes.

### md:value(1800, ?W20)

- md:value(1800, 1800)

### md:made(1800, ?P21)

- md:made(1800, 1800)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b9')`)

Yes.

### md:value(2, ?W20)

- md:value(2, 2)

### md:made(2, ?Q21)

- md:made(2, 2)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b10')`)

Yes.

### md:value(250, ?W20)

- md:value(250, 250)

### md:made(250, ?R21)

- md:made(250, 250)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b11')`)

Yes.

### md:value(650, ?W20)

- md:value(650, 650)

### md:made(650, ?S21)

- md:made(650, 650)

### md:resource(`bnode('composed-units-qudt-md.ttl', 'b12')`)

Yes.

### md:value(3, ?W20)

- md:value(3, 3)

### md:made(3, ?T21)

- md:made(3, 3)

### `ent_report(U21, iri('http://qudt.org/schema/qudt/numericValue'), V21, W21)`

No answers.

### question 4(?X21, ?Y21)

- question 4([repair], [US dollar])

### price(?Z21, ?A22)

- price([repair], [US dollar])

### cost(?B22, ?C22)

- cost([repair], `bnode('composed-units-qudt-md.ttl', 'b12')`)

### unknown(`bnode('composed-units-qudt-md.ttl', 'b12')`, ?D22)

- unknown(`bnode('composed-units-qudt-md.ttl', 'b12')`, [US dollar])

### `rdf(E22, iri('https://example.org/readings#cost'), F22, G22)`

- `rdf(iri('https://example.org/readings#repair'), iri('https://example.org/readings#cost'), bnode('composed-units-qudt-md.ttl', 'b12'), 'default_graph')`

### md:resource([repair])

Yes.

### md:value(`bnode('composed-units-qudt-md.ttl', 'b12')`, ?H22)

- md:value(`bnode('composed-units-qudt-md.ttl', 'b12')`, `bnode('composed-units-qudt-md.ttl', 'b12')`)

### md:made(`bnode('composed-units-qudt-md.ttl', 'b12')`, ?I22)

- md:made(`bnode('composed-units-qudt-md.ttl', 'b12')`, `bnode('composed-units-qudt-md.ttl', 'b12')`)

### `ent_report(J22, iri('https://example.org/readings#cost'), K22, L22)`

No answers.

### `rdf(M22, iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), N22, O22)`

No answers.

### `ent_report(P22, iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), Q22, R22)`

- `ent_report(bnode('composed-units-qudt-md.ttl', 'b12'), iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), iri('http://qudt.org/vocab/unit/CCY_USD'), 'default_graph')`

### md:value([US dollar], ?S22)

- md:value([US dollar], [US dollar])

### md:made([US dollar], ?T22)

- md:made([US dollar], [US dollar])

### check 1 holds(?U22, ?V22)

- check 1 holds([repair], [US dollar])

### reading([repair], ?W22)

No answers.

### md:count("\[\]", ?X22)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?Y22)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?Z22)

- md:srl\_compare(0, 0, "=")

### check 1 fails(?A23, ?B23)

No answers.

### check 1 holds([repair], [US dollar])

Yes.

### check 2 holds(?C23, ?D23)

- check 2 holds(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)
- check 2 holds([benzene], <https://example.org/readings#ng-per-m3>)
- check 2 holds([bridge], [vehicles per hour])

### reading(<https://example.org/readings#lead>, ?E23)

- reading(<https://example.org/readings#lead>, 1.2e-11 kg/m3)

### md:count(\[1.2e-11 kg/m3\], ?F23)

- md:count(\[1.2e-11 kg/m3\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?G23)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?H23)

- md:srl\_compare(1, 1, "=")

### pieces(<https://example.org/readings#ng-per-m3>, ?I23)

- pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b1')`)
- pieces(<https://example.org/readings#ng-per-m3>, `bnode('composed-units-qudt-md.ttl', 'b2')`)

### md:count(\[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\], ?J23)

- md:count(\[`bnode('composed-units-qudt-md.ttl', 'b1')`, `bnode('composed-units-qudt-md.ttl', 'b2')`\], 2)

### md:compare(eq, 2, 2)

Yes.

### md:order(2, 2, ?K23)

- md:order(2, 2, "=")

### md:srl\_compare(2, 2, ?L23)

- md:srl\_compare(2, 2, "=")

### reading([benzene], ?E23)

- reading([benzene], 5e-12 kg/m3)

### md:count(\[5e-12 kg/m3\], ?F23)

- md:count(\[5e-12 kg/m3\], 1)

### reading([bridge], ?E23)

- reading([bridge], 0.5 s-1)

### md:count(\[0.5 s-1\], ?F23)

- md:count(\[0.5 s-1\], 1)

### pieces([vehicles per hour], ?I23)

- pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b5')`)
- pieces([vehicles per hour], `bnode('composed-units-qudt-md.ttl', 'b6')`)

### md:count(\[`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b6')`\], ?J23)

- md:count(\[`bnode('composed-units-qudt-md.ttl', 'b5')`, `bnode('composed-units-qudt-md.ttl', 'b6')`\], 2)

### check 2 fails(?M23, ?N23)

No answers.

### check 2 holds(<https://example.org/readings#lead>, <https://example.org/readings#ng-per-m3>)

Yes.

### check 2 holds([benzene], <https://example.org/readings#ng-per-m3>)

Yes.

### check 2 holds([bridge], [vehicles per hour])

Yes.

### check 3 holds(?O23, ?P23)

- check 3 holds([pump], 83)

### md:ordered(83)

Yes.

### md:number(83)

Yes.

### md:compare(eq, 83, `floor(div(2000, 24))`)

Yes.

### md:eval(`floor(div(2000, 24))`, ?Q23)

- md:eval(`floor(div(2000, 24))`, 83)

### md:eval\_args(\[`div(2000, 24)`\], ?R23)

- md:eval\_args(\[`div(2000, 24)`\], \[83.33333333333333333333333333333333\])

### md:eval(`div(2000, 24)`, ?S23)

- md:eval(`div(2000, 24)`, 83.33333333333333333333333333333333)

### md:eval\_args(\[2000, 24\], ?T23)

- md:eval\_args(\[2000, 24\], \[2000, 24\])

### md:apply(div, \[2000, 24\], ?U23)

- md:apply(div, \[2000, 24\], 83.33333333333333333333333333333333)

### md:calculate(div, \[2000, 24\], ?V23)

- md:calculate(div, \[2000, 24\], 83.33333333333333333333333333333333)

### md:srl\_calculate(div, `decimal(2000, 0)`, `decimal(24, 0)`, `decimal(W23, X23)`)

- md:srl\_calculate(div, `decimal(2000, 0)`, `decimal(24, 0)`, 83.33333333333333333333333333333333)

### md:srl\_decimal\_places(3, 250, ?Y23)

- md:srl\_decimal\_places(3, 250, 32)

### md:srl\_decimal\_factors(3, 2, 0, ?Z23, ?A24)

- md:srl\_decimal\_factors(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 2, 0, ?B24, ?C24)

- md:srl\_decimal\_factors\_(3, 2, 0, 3, 0)

### md:srl\_decimal\_factors(3, 5, 0, ?D24, ?E24)

- md:srl\_decimal\_factors(3, 5, 0, 3, 0)

### md:srl\_decimal\_factors\_(3, 5, 0, ?F24, ?G24)

- md:srl\_decimal\_factors\_(3, 5, 0, 3, 0)

### md:srl\_decimal\_precision(3, 250, 3, 0, 0, ?H24)

- md:srl\_decimal\_precision(3, 250, 3, 0, 0, 32)

### md:srl\_length(\["2", "5", "0"\], ?I24)

- md:srl\_length(\["2", "5", "0"\], 3)

### md:srl\_length\_(\["2", "5", "0"\], 0, ?J24)

- md:srl\_length\_(\["2", "5", "0"\], 0, 3)

### md:srl\_length\_(\["5", "0"\], 1, ?K24)

- md:srl\_length\_(\["5", "0"\], 1, 3)

### md:srl\_length\_(\["0"\], 2, ?L24)

- md:srl\_length\_(\["0"\], 2, 3)

### md:srl\_length\_("\[\]", 3, ?M24)

- md:srl\_length\_("\[\]", 3, 3)

### md:srl\_length(\["3"\], ?N24)

- md:srl\_length(\["3"\], 1)

### md:srl\_length\_(\["3"\], 0, ?O24)

- md:srl\_length\_(\["3"\], 0, 1)

### md:srl\_length\_("\[\]", 1, ?P24)

- md:srl\_length\_("\[\]", 1, 1)

### md:srl\_decimal\_round(8333333333333333333333333333333333, 1, 3, ?Q24)

- md:srl\_decimal\_round(8333333333333333333333333333333333, 1, 3, 8333333333333333333333333333333333)

### md:srl\_decimal\_round\_(-1, 8333333333333333333333333333333333, ?R24)

- md:srl\_decimal\_round\_(-1, 8333333333333333333333333333333333, 8333333333333333333333333333333333)

### md:srl\_decimal\_quotient\_sign(2000, 24, 8333333333333333333333333333333333, ?S24)

- md:srl\_decimal\_quotient\_sign(2000, 24, 8333333333333333333333333333333333, 8333333333333333333333333333333333)

### md:srl\_float\_operand(`decimal(2000, 0)`)

No.

### md:shortest(8333333333333333333333333333333333, 32, ?T24)

- md:shortest(8333333333333333333333333333333333, 32, 83.33333333333333333333333333333333)

### md:apply(floor, \[83.33333333333333333333333333333333\], ?U24)

- md:apply(floor, \[83.33333333333333333333333333333333\], 83)

### md:calculate(floor, \[83.33333333333333333333333333333333\], ?V24)

- md:calculate(floor, \[83.33333333333333333333333333333333\], 83)

### md:srl\_unary(floor, 83.33333333333333333333333333333333, ?W24)

- md:srl\_unary(floor, 83.33333333333333333333333333333333, 83)

### md:srl\_float\_operand(83.33333333333333333333333333333333)

No.

### md:order(83, 83, ?X24)

- md:order(83, 83, "=")

### md:srl\_compare(83, 83, ?Y24)

- md:srl\_compare(83, 83, "=")

### check 3 fails(?Z24, ?A25)

No answers.

### check 3 holds([pump], 83)

Yes.

### days([pump], 83)

Yes.

### composed([benzene], [vehicles per hour])

No.

### reading([benzene], 5e-12 kg/m3)

Yes.

### reading([bridge], 0.5 s-1)

Yes.

### reading([pump], 7200000.0 s)

Yes.

### reading([screen], 500.0 cd.m-2)

Yes.

### composed([bridge], [vehicles per hour])

Yes.

### price([repair], [US dollar])

Yes.

[benzene]: https://example.org/readings#benzene
[pump]: https://example.org/readings#pump
[screen]: https://example.org/readings#screen
[bridge]: https://example.org/readings#bridge
[vehicles per hour]: https://example.org/readings#vehicles-per-hour
[repair]: https://example.org/readings#repair
[US dollar]: http://qudt.org/vocab/unit/CCY_USD
[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
[numeric value]: http://qudt.org/schema/qudt/numericValue
[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[source unit]: https://eyereasoner.github.io/eyemind/qudt#sourceUnit
[unresolved unit]: https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit
[cost]: https://example.org/readings#cost
[factor unit]: http://qudt.org/schema/qudt/hasFactorUnit
