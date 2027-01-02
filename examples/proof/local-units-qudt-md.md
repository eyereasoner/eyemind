# Proof in Logic Markdown

## Answers

### kelvin(?thing, ?value, ?unit)

- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### celsius(?thing, ?degrees)

- celsius([patient], 37)
- celsius([kettle], 100)
- celsius([freezer], -40)

### unresolved(?thing, ?unit)

- unresolved([oven], [gas mark])

## Check results

### celsius(?thing, ?degrees)

- [x] celsius([patient], 37)
- [x] celsius([kettle], 100)
- [x] celsius([freezer], -40)

### kelvin(?thing, ?value, ?unit)

- [x] kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- [x] kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- [x] kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

## Steps

### question 1([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Clause 4, line 37:

?thing = [patient], ?value = 310.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>

- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Clause 1, line 19:

?thing = [patient], ?quantity = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?value = 310.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>

- converted([patient], `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, 310.15e0)
- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)

### converted([patient], `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)

Clause 253, line 10:

`S` = [patient], `O` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, `G` = default\_graph, `V` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- [patient] [normalized quantity] `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`
- md:resource([patient])
- md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### [patient] [normalized quantity] `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

Clause 924:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `L` = 98.6 local-degF, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile>, `_0` = <http://qudt.org/vocab/unit/K>, `_1` = K, `Specific` = "https://w3id.org/cdt/temperature", `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0>

- `ent_base(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- not `qu_generic('https://w3id.org/cdt/temperature')`
- `qu_parsed('98.6 local-degF', iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 98.6)`
- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`
- `qu_contract(iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`
- `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `qu_parsed('98.6 local-degF', iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 98.6)`

Clause 919:

`L` = 98.6 local-degF, `U` = <http://qudt.org/vocab/unit/DEG_F>, `G` = default\_graph, `V` = 98.6e0, `_0` = 98.6 local-degF, `N` = "98.6", `Token` = local-degF, `Local` = <https://example.org/instrument-logs#LocalFahrenheit>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '98.6 local-degF', ['98.6 local-degF', '98.6', 'local-degF'])`
- `float64('parse', '98.6', 0, 98.6)`
- `is_float(98.6)`
- `qu_token('local-degF', iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph')`
- `qu_align(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### `qu_align(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

Clause 908:

`Local` = <https://example.org/instrument-logs#LocalFahrenheit>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0>

- <http://qudt.org/vocab/unit/DEG_F> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/instrument-logs#LocalFahrenheit>
- <https://example.org/instrument-logs#LocalFahrenheit> \!= <http://qudt.org/vocab/unit/DEG_F>
- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### <http://qudt.org/vocab/unit/DEG_F> <http://www.w3.org/2002/07/owl#sameAs> <https://example.org/instrument-logs#LocalFahrenheit>

Clause 266.

### number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, 310.15e0)

Clause 255, line 11:

`S` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, `O` = `literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 310.15e0

- `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` [numeric value] `literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- md:value(`literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 310.15e0)

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` [numeric value] `literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)

Clause 257, line 12:

`S` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, `O` = <http://qudt.org/vocab/unit/DEG_F>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/DEG_F>

- `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` [source unit] <http://qudt.org/vocab/unit/DEG_F>
- md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- md:value(<http://qudt.org/vocab/unit/DEG_F>, <http://qudt.org/vocab/unit/DEG_F>)

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` [source unit] <http://qudt.org/vocab/unit/DEG_F>

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### question 1([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)

Clause 4, line 37:

?thing = [kettle], ?value = 373.15e0, ?unit = <https://example.org/instrument-logs#Reaumur>

- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)

### kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)

Clause 1, line 19:

?thing = [kettle], ?quantity = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, ?value = 373.15e0, ?unit = <https://example.org/instrument-logs#Reaumur>

- converted([kettle], `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)
- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, 373.15e0)
- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, <https://example.org/instrument-logs#Reaumur>)

### converted([kettle], `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)

Clause 253, line 10:

`S` = [kettle], `O` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, `G` = default\_graph, `V` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- [kettle] [normalized quantity] `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`
- md:resource([kettle])
- md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)

### [kettle] [normalized quantity] `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

Clause 924:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `L` = 80 degRe, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile>, `_0` = <http://qudt.org/vocab/unit/K>, `_1` = K, `Specific` = "https://w3id.org/cdt/temperature", `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0>

- `ent_base(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- not `qu_generic('https://w3id.org/cdt/temperature')`
- `qu_parsed('80 degRe', iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 80.0)`
- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`
- `qu_contract(iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`
- `qu_dimension(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`
- `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `qu_parsed('80 degRe', iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 80.0)`

Clause 919:

`L` = 80 degRe, `U` = <https://example.org/instrument-logs#Reaumur>, `G` = default\_graph, `V` = 80.0e0, `_0` = 80 degRe, `N` = "80", `Token` = degRe, `Local` = <https://example.org/instrument-logs#Reaumur>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '80 degRe', ['80 degRe', '80', 'degRe'])`
- `float64('parse', '80', 0, 80.0)`
- `is_float(80.0)`
- `qu_token('degRe', iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`
- `qu_align(iri('https://example.org/instrument-logs#Reaumur'), iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`

### `qu_align(iri('https://example.org/instrument-logs#Reaumur'), iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`

Clause 904:

`U` = <https://example.org/instrument-logs#Reaumur>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0>

- `qu_dimension(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, 373.15e0)

Clause 255, line 11:

`S` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, `O` = `literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 373.15e0

- `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` [numeric value] `literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)
- md:value(`literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 373.15e0)

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` [numeric value] `literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, <https://example.org/instrument-logs#Reaumur>)

Clause 257, line 12:

`S` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, `O` = <https://example.org/instrument-logs#Reaumur>, `G` = default\_graph, `V` = <https://example.org/instrument-logs#Reaumur>

- `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` [source unit] <https://example.org/instrument-logs#Reaumur>
- md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)
- md:value(<https://example.org/instrument-logs#Reaumur>, <https://example.org/instrument-logs#Reaumur>)

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` [source unit] <https://example.org/instrument-logs#Reaumur>

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### question 1([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Clause 4, line 37:

?thing = [freezer], ?value = 233.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>

- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Clause 1, line 19:

?thing = [freezer], ?quantity = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?value = 233.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>

- converted([freezer], `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 233.15e0)
- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)

### converted([freezer], `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

Clause 253, line 10:

`S` = [freezer], `O` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `G` = default\_graph, `V` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- [freezer] [normalized quantity] `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`
- md:resource([freezer])
- md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### [freezer] [normalized quantity] `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

Clause 926:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `G` = default\_graph, `Value` = -40, `Local` = <https://example.org/instrument-logs#LocalFahrenheit>, `V` = -40.0e0, `U` = <http://qudt.org/vocab/unit/DEG_F>, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0>, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile>, `DT` = "https://w3id.org/cdt/temperature", `T` = <http://qudt.org/vocab/unit/K>, `Code` = K

- `ent_base(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), 'default_graph')`
- `bnode('local-units-qudt-md.ttl', 'b1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('local-units-qudt-md.ttl', 'b1')` [numeric value] -40
- `bnode('local-units-qudt-md.ttl', 'b1')` <http://qudt.org/schema/qudt/unit> <https://example.org/instrument-logs#LocalFahrenheit>
- `qu_float(-40, -40.0)`
- `qu_align(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`
- `qu_selected(iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

### `bnode('local-units-qudt-md.ttl', 'b1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 274.

### `bnode('local-units-qudt-md.ttl', 'b1')` [numeric value] -40

Clause 275.

### `bnode('local-units-qudt-md.ttl', 'b1')` <http://qudt.org/schema/qudt/unit> <https://example.org/instrument-logs#LocalFahrenheit>

Clause 276.

### number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 233.15e0)

Clause 255, line 11:

`S` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `O` = `literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 233.15e0

- `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [numeric value] `literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- md:value(`literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 233.15e0)

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [numeric value] `literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)

Clause 257, line 12:

`S` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `O` = <http://qudt.org/vocab/unit/DEG_F>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/DEG_F>

- `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [source unit] <http://qudt.org/vocab/unit/DEG_F>
- md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- md:value(<http://qudt.org/vocab/unit/DEG_F>, <http://qudt.org/vocab/unit/DEG_F>)

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [source unit] <http://qudt.org/vocab/unit/DEG_F>

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### number(`bnode('local-units-qudt-md.ttl', 'b1')`, -40)

Clause 255, line 11:

`S` = `bnode('local-units-qudt-md.ttl', 'b1')`, `O` = -40, `G` = default\_graph, `V` = -40

- `bnode('local-units-qudt-md.ttl', 'b1')` [numeric value] -40
- md:resource(`bnode('local-units-qudt-md.ttl', 'b1')`)
- md:value(-40, -40)

### number(`bnode('local-units-qudt-md.ttl', 'b2')`, 6)

Clause 255, line 11:

`S` = `bnode('local-units-qudt-md.ttl', 'b2')`, `O` = 6, `G` = default\_graph, `V` = 6

- `bnode('local-units-qudt-md.ttl', 'b2')` [numeric value] 6
- md:resource(`bnode('local-units-qudt-md.ttl', 'b2')`)
- md:value(6, 6)

### `bnode('local-units-qudt-md.ttl', 'b2')` [numeric value] 6

Clause 279.

### [patient] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('310.15 K', datatype('https://w3id.org/cdt/ucum'))`

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### [patient] [normalized literal] `literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/K>

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/instrument-logs#temperature>

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### [kettle] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('373.15 K', datatype('https://w3id.org/cdt/ucum'))`

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### [kettle] [normalized literal] `literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/K>

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/instrument-logs#temperature>

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### [freezer] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('233.15 K', datatype('https://w3id.org/cdt/ucum'))`

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### [freezer] [normalized literal] `literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/K>

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/instrument-logs#temperature>

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('local-units-qudt-md.ttl', 'b1')`

Clause 935:

`B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `G` = default\_graph

- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), 'default_graph')`

### `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), 'default_graph')`

Clause 934:

`S` = [freezer], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `bnode('local-units-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = -40.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 233.15e0, `N` = 233.15e0, `Digits` = "233.15", `Cs` = \["2", "3", "3", ".", "1", "5"\], `L` = "233.15", `A` = "233.15 ", `Lexical` = 233.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`
- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`
- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(233.15, ['2', '3', '3', '.', '1', '5'])`
- `atom_chars('233.15', ['2', '3', '3', '.', '1', '5'])`
- `atom_concat('233.15', ' ', '233.15 ')`
- `atom_concat('233.15 ', 'K', '233.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`

Clause 936:

`B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `G` = default\_graph

- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

### `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

Clause 934:

`S` = [patient], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 98.6e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 310.15e0, `N` = 310.15e0, `Digits` = "310.15", `Cs` = \["3", "1", "0", ".", "1", "5"\], `L` = "310.15", `A` = "310.15 ", `Lexical` = 310.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`
- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`
- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(310.15, ['3', '1', '0', '.', '1', '5'])`
- `atom_chars('310.15', ['3', '1', '0', '.', '1', '5'])`
- `atom_concat('310.15', ' ', '310.15 ')`
- `atom_concat('310.15 ', 'K', '310.15 K')`

### `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`

Clause 936:

`B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `G` = default\_graph

- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

### `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

Clause 934:

`S` = [kettle], `P` = <https://example.org/instrument-logs#temperature>, `Q` = `literal('80 degRe', datatype('https://w3id.org/cdt/temperature'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/instrument-logs#Reaumur>, `V` = 80.0e0, `T` = <http://qudt.org/vocab/unit/K>, `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 373.15e0, `N` = 373.15e0, `Digits` = "373.15", `Cs` = \["3", "7", "3", ".", "1", "5"\], `L` = "373.15", `A` = "373.15 ", `Lexical` = 373.15 K, `B` = `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`

- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`
- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`
- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(373.15, ['3', '7', '3', '.', '1', '5'])`
- `atom_chars('373.15', ['3', '7', '3', '.', '1', '5'])`
- `atom_concat('373.15', ' ', '373.15 ')`
- `atom_concat('373.15 ', 'K', '373.15 K')`

### `bnode('local-units-qudt-md.ttl', 'b2')` [unresolved unit] [gas mark]

Clause 939:

`S` = [oven], `P` = [setting], `Q` = `bnode('local-units-qudt-md.ttl', 'b2')`, `G` = default\_graph, `L` = [gas mark]

- `ent_base(iri('https://example.org/instrument-logs#oven'), iri('https://example.org/instrument-logs#setting'), bnode('local-units-qudt-md.ttl', 'b2'), 'default_graph')`
- `bnode('local-units-qudt-md.ttl', 'b2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('local-units-qudt-md.ttl', 'b2')` <http://qudt.org/schema/qudt/unit> [gas mark]
- not `qu_resolved(iri('https://example.org/instrument-logs#GasMark'), 'default_graph')`

### `bnode('local-units-qudt-md.ttl', 'b2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 278.

### `bnode('local-units-qudt-md.ttl', 'b2')` <http://qudt.org/schema/qudt/unit> [gas mark]

Clause 280.

### question 2([patient], 37)

Clause 6, line 38:

?thing = [patient], ?degrees = 37

- celsius([patient], 37)

### celsius([patient], 37)

Clause 2, line 25:

?thing = [patient], ?value = 310.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>, ?degrees = 37

- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- ?value must be a number or a date
- 37 = round(310.15e0 - 273.15)

### question 2([kettle], 100)

Clause 6, line 38:

?thing = [kettle], ?degrees = 100

- celsius([kettle], 100)

### celsius([kettle], 100)

Clause 2, line 25:

?thing = [kettle], ?value = 373.15e0, ?unit = <https://example.org/instrument-logs#Reaumur>, ?degrees = 100

- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- ?value must be a number or a date
- 100 = round(373.15e0 - 273.15)

### question 2([freezer], -40)

Clause 6, line 38:

?thing = [freezer], ?degrees = -40

- celsius([freezer], -40)

### celsius([freezer], -40)

Clause 2, line 25:

?thing = [freezer], ?value = 233.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>, ?degrees = -40

- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- ?value must be a number or a date
- -40 = round(233.15e0 - 273.15)

### question 3([oven], [gas mark])

Clause 8, line 39:

?thing = [oven], ?unit = [gas mark]

- unresolved([oven], [gas mark])

### unresolved([oven], [gas mark])

Clause 3, line 30:

?thing = [oven], ?quantity = `bnode('local-units-qudt-md.ttl', 'b2')`, ?unit = [gas mark]

- setting([oven], `bnode('local-units-qudt-md.ttl', 'b2')`)
- unknown(`bnode('local-units-qudt-md.ttl', 'b2')`, [gas mark])

### setting([oven], `bnode('local-units-qudt-md.ttl', 'b2')`)

Clause 259, line 13:

`S` = [oven], `O` = `bnode('local-units-qudt-md.ttl', 'b2')`, `G` = default\_graph, `V` = `bnode('local-units-qudt-md.ttl', 'b2')`

- [oven] [setting] `bnode('local-units-qudt-md.ttl', 'b2')`
- md:resource([oven])
- md:value(`bnode('local-units-qudt-md.ttl', 'b2')`, `bnode('local-units-qudt-md.ttl', 'b2')`)

### [oven] [setting] `bnode('local-units-qudt-md.ttl', 'b2')`

Clause 277.

### unknown(`bnode('local-units-qudt-md.ttl', 'b2')`, [gas mark])

Clause 262, line 14:

`S` = `bnode('local-units-qudt-md.ttl', 'b2')`, `O` = [gas mark], `G` = default\_graph, `V` = [gas mark]

- `bnode('local-units-qudt-md.ttl', 'b2')` [unresolved unit] [gas mark]
- md:resource(`bnode('local-units-qudt-md.ttl', 'b2')`)
- md:value([gas mark], [gas mark])

### check 1 holds([patient], 37)

Clause 10, line 45:

?thing = [patient], ?degrees = 37, ?unit = ?A, `List0` = "\[\]", `Total0` = 0

- celsius([patient], 37)
- ?degrees must be a number or a date
- 37 \> -273
- every ?A for unresolved([patient], ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([kettle], 100)

Clause 10, line 45:

?thing = [kettle], ?degrees = 100, ?unit = ?A, `List0` = "\[\]", `Total0` = 0

- celsius([kettle], 100)
- ?degrees must be a number or a date
- 100 \> -273
- every ?A for unresolved([kettle], ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 1 holds([freezer], -40)

Clause 10, line 45:

?thing = [freezer], ?degrees = -40, ?unit = ?A, `List0` = "\[\]", `Total0` = 0

- celsius([freezer], -40)
- ?degrees must be a number or a date
- -40 \> -273
- every ?A for unresolved([freezer], ?A): \[\]
- 0 = count(\[\])
- 0 = 0

### check 2 holds([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Clause 14, line 50:

?thing = [patient], ?value = 310.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>, ?text = ?B, `List0` = \[310.15 K\], `Total0` = 1

- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- ?value must be a number or a date
- 310.15e0 \> 0
- every ?B for text([patient], ?B): \[310.15 K\]
- 1 = count(\[310.15 K\])
- 1 = 1

### check 2 holds([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)

Clause 14, line 50:

?thing = [kettle], ?value = 373.15e0, ?unit = <https://example.org/instrument-logs#Reaumur>, ?text = ?B, `List0` = \[373.15 K\], `Total0` = 1

- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- ?value must be a number or a date
- 373.15e0 \> 0
- every ?B for text([kettle], ?B): \[373.15 K\]
- 1 = count(\[373.15 K\])
- 1 = 1

### check 2 holds([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Clause 14, line 50:

?thing = [freezer], ?value = 233.15e0, ?unit = <http://qudt.org/vocab/unit/DEG_F>, ?text = ?B, `List0` = \[233.15 K\], `Total0` = 1

- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- ?value must be a number or a date
- 233.15e0 \> 0
- every ?B for text([freezer], ?B): \[233.15 K\]
- 1 = count(\[233.15 K\])
- 1 = 1

### text([patient], 310.15 K)

Clause 263, line 15:

`S` = [patient], `O` = `literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`, `G` = default\_graph, `V` = 310.15 K

- [patient] [normalized literal] `literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`
- md:resource([patient])
- md:value(`literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`, 310.15 K)

### text([kettle], 373.15 K)

Clause 263, line 15:

`S` = [kettle], `O` = `literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`, `G` = default\_graph, `V` = 373.15 K

- [kettle] [normalized literal] `literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`
- md:resource([kettle])
- md:value(`literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`, 373.15 K)

### text([freezer], 233.15 K)

Clause 263, line 15:

`S` = [freezer], `O` = `literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`, `G` = default\_graph, `V` = 233.15 K

- [freezer] [normalized literal] `literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`
- md:resource([freezer])
- md:value(`literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`, 233.15 K)

## Derived facts

### question 1(?C, ?D, ?E)

- question 1([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- question 1([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- question 1([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### kelvin(?C, ?D, ?E)

- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### converted(?C, ?D)

- converted([patient], `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- converted([kettle], `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)
- converted([freezer], `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### number(?C, ?D)

- number(`bnode('local-units-qudt-md.ttl', 'b1')`, -40)
- number(`bnode('local-units-qudt-md.ttl', 'b2')`, 6)
- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, 310.15e0)
- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, 373.15e0)
- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 233.15e0)

### from(?C, ?D)

- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)
- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, <https://example.org/instrument-logs#Reaumur>)
- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)

### `rdf(C, D, E, F)`

- `rdf(iri('https://example.org/instrument-logs#patient'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#patient'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('310.15 K', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#patient'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('310.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/K'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/instrument-logs#temperature'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#kettle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#kettle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('373.15 K', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#kettle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('373.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/K'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/instrument-logs#temperature'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#freezer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#freezer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('233.15 K', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#freezer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('233.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/K'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/instrument-logs#temperature'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

### `ent_report(C, D, E, F)`

- `ent_report(bnode('local-units-qudt-md.ttl', 'b2'), iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), iri('https://example.org/instrument-logs#GasMark'), 'default_graph')`

### `qu_input(C, D, E, F, G, H, I, J, K, L)`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

### `qu_source(C, D, E, F)`

- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), 'default_graph')`

### question 2(?C, ?D)

- question 2([patient], 37)
- question 2([kettle], 100)
- question 2([freezer], -40)

### celsius(?C, ?D)

- celsius([patient], 37)
- celsius([kettle], 100)
- celsius([freezer], -40)

### question 3(?C, ?D)

- question 3([oven], [gas mark])

### unresolved(?C, ?D)

- unresolved([oven], [gas mark])

### setting(?C, ?D)

- setting([oven], `bnode('local-units-qudt-md.ttl', 'b2')`)

### unknown(?C, ?D)

- unknown(`bnode('local-units-qudt-md.ttl', 'b2')`, [gas mark])

### check 1 holds(?C, ?D)

- check 1 holds([patient], 37)
- check 1 holds([kettle], 100)
- check 1 holds([freezer], -40)

### check 1 fails(?C, ?D)

No answers.

### check 2 holds(?C, ?D, ?E)

- check 2 holds([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- check 2 holds([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- check 2 holds([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### text(?C, ?D)

- text([patient], 310.15 K)
- text([kettle], 373.15 K)
- text([freezer], 233.15 K)

### check 2 fails(?C, ?D, ?E)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- question 1([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- question 1([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### kelvin(?D, ?E, ?F)

- kelvin([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- kelvin([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- kelvin([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### converted(?G, ?H)

- converted([patient], `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- converted([kettle], `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)
- converted([freezer], `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?I)

- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, 310.15e0)

### from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?J)

- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)

### number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, ?I)

- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, 373.15e0)

### from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, ?J)

- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, <https://example.org/instrument-logs#Reaumur>)

### number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?I)

- number(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 233.15e0)

### from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?J)

- from(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, <http://qudt.org/vocab/unit/DEG_F>)

### `rdf(K, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), L, M)`

- `rdf(iri('https://example.org/instrument-logs#patient'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#kettle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#freezer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), 'default_graph')`

### md:resource([patient])

Yes.

### md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?N)

- md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### md:made(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?O)

- md:made(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### md:resource([kettle])

Yes.

### md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, ?N)

- md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)

### md:made(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, ?P)

- md:made(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)

### md:resource([freezer])

Yes.

### md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?N)

- md:value(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### md:made(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?Q)

- md:made(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### `ent_report(R, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), S, T)`

No answers.

### `qu_input(U, V, W, X, Y, Z, A1, B1, C1, D1)`

- `qu_input(iri('https://example.org/instrument-logs#patient'), iri('https://example.org/instrument-logs#temperature'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DEG_F'), 98.6, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_input(iri('https://example.org/instrument-logs#kettle'), iri('https://example.org/instrument-logs#temperature'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/instrument-logs#Reaumur'), 80.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_input(iri('https://example.org/instrument-logs#freezer'), iri('https://example.org/instrument-logs#temperature'), bnode('local-units-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), -40.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

### `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', E1)`

- `qu_ratio(98.6, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 310.15)`

### `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', _31, G1, H1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 0.5555555555555556, 459.67)`

### `qu_custom(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', I1, J1)`

No answers.

### `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', K1)`

- `qu_from_ratio(310.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 310.15)`

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', _37, M1, N1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/K'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/K'), 'default_graph', O1, P1)`

No answers.

### `srl_make('double', 310.15, literal(Q1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 310.15, literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(310.15, R1)`

- `srl_float_value(310.15, 310.15)`

### `srl_float_operand(310.15)`

Yes.

### `srl_float_lexical(310.15, S1)`

- `srl_float_lexical(310.15, '310.15')`

### `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', E1)`

- `qu_ratio(80.0, iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 373.15)`

### `qu_unit(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', _45, U1, V1)`

- `qu_unit(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 1.25, 218.52)`

### `qu_float(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), W1)`

- `qu_float(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 1.25)`

### `rv_valid(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

Yes.

### `rv_datatype(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), X1)`

- `rv_datatype(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `rv_valid_as(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#decimal', '1.25')`

Yes.

### `srl_decimal_text('1.25', _50)`

- `srl_decimal_text('1.25', decimal(125, 2))`

### `srl_decimal_sign('', 125, Z1)`

- `srl_decimal_sign('', 125, 125)`

### `srl_num(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), _52, B2)`

- `srl_num(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'decimal', decimal(125, 2))`

### `srl_read_number('decimal', '1.25', C2)`

- `srl_read_number('decimal', '1.25', decimal(125, 2))`

### `srl_decimal_text('1.25', D2)`

- `srl_decimal_text('1.25', decimal(125, 2))`

### `srl_float_value(decimal(125, 2), E2)`

- `srl_float_value(decimal(125, 2), 1.25)`

### `srl_float_operand(decimal(125, 2))`

No.

### `srl_decimal_lexical(decimal(125, 2), F2)`

- `srl_decimal_lexical(decimal(125, 2), '1.25')`

### `srl_decimal_normal(decimal(125, 2), decimal(G2, H2))`

- `srl_decimal_normal(decimal(125, 2), decimal(125, 2))`

### `srl_decimal_normal_(125, 2, I2, J2)`

- `srl_decimal_normal_(125, 2, 125, 2)`

### `srl_point('125', 3, 1, K2)`

- `srl_point('125', 3, 1, '1.25')`

### `srl_decimal_prefix(125, L2)`

- `srl_decimal_prefix(125, '')`

### `qu_offset(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', M2)`

- `qu_offset(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 218.52)`

### `qu_float(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), N2)`

- `qu_float(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 218.52)`

### `rv_valid(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

Yes.

### `rv_datatype(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), O2)`

- `rv_datatype(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `rv_valid_as(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#decimal', '218.52')`

Yes.

### `srl_decimal_text('218.52', _67)`

- `srl_decimal_text('218.52', decimal(21852, 2))`

### `srl_decimal_sign('', 21852, Q2)`

- `srl_decimal_sign('', 21852, 21852)`

### `srl_num(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), _69, S2)`

- `srl_num(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'decimal', decimal(21852, 2))`

### `srl_read_number('decimal', '218.52', T2)`

- `srl_read_number('decimal', '218.52', decimal(21852, 2))`

### `srl_decimal_text('218.52', U2)`

- `srl_decimal_text('218.52', decimal(21852, 2))`

### `srl_float_value(decimal(21852, 2), V2)`

- `srl_float_value(decimal(21852, 2), 218.52)`

### `srl_float_operand(decimal(21852, 2))`

No.

### `srl_decimal_lexical(decimal(21852, 2), W2)`

- `srl_decimal_lexical(decimal(21852, 2), '218.52')`

### `srl_decimal_normal(decimal(21852, 2), decimal(X2, Y2))`

- `srl_decimal_normal(decimal(21852, 2), decimal(21852, 2))`

### `srl_decimal_normal_(21852, 2, Z2, A3)`

- `srl_decimal_normal_(21852, 2, 21852, 2)`

### `srl_point('21852', 5, 3, B3)`

- `srl_point('21852', 5, 3, '218.52')`

### `srl_decimal_prefix(21852, C3)`

- `srl_decimal_prefix(21852, '')`

### `qu_log(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', D3, E3)`

No answers.

### `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', K1)`

- `qu_from_ratio(373.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 373.15)`

### `srl_make('double', 373.15, literal(Q1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 373.15, literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(373.15, F3)`

- `srl_float_value(373.15, 373.15)`

### `srl_float_operand(373.15)`

Yes.

### `srl_float_lexical(373.15, G3)`

- `srl_float_lexical(373.15, '373.15')`

### `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', E1)`

- `qu_ratio(-40.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 233.15)`

### `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', K1)`

- `qu_from_ratio(233.15, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 233.15)`

### `srl_make('double', 233.15, literal(Q1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 233.15, literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(233.15, H3)`

- `srl_float_value(233.15, 233.15)`

### `srl_float_operand(233.15)`

Yes.

### `srl_float_lexical(233.15, I3)`

- `srl_float_lexical(233.15, '233.15')`

### `qu_source(J3, iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), K3, L3)`

- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), 'default_graph')`

### `qu_source(M3, iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), N3, O3)`

- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `qu_source(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

### `qu_generic('http://www.w3.org/2001/XMLSchema#string')`

No.

### `qu_parsed('local-degF', P3, 'default_graph', Q3)`

No answers.

### `qu_parsed('degRe', P3, 'default_graph', Q3)`

No answers.

### `qu_generic('http://www.w3.org/2001/XMLSchema#decimal')`

No.

### `qu_parsed('1.25', P3, 'default_graph', Q3)`

No answers.

### `qu_parsed('218.52', P3, 'default_graph', Q3)`

No answers.

### `qu_generic('https://w3id.org/cdt/temperature')`

No.

### `qu_parsed('98.6 local-degF', P3, 'default_graph', Q3)`

- `qu_parsed('98.6 local-degF', iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 98.6)`

### `qu_token('local-degF', R3, 'default_graph')`

- `qu_token('local-degF', iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph')`

### `srl_str(literal('local-degF', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('local-degF', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Yes.

### `srl_text(literal('local-degF', datatype('http://www.w3.org/2001/XMLSchema#string')), 'local-degF')`

Yes.

### `srl_str(literal('degRe', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('local-degF', datatype('http://www.w3.org/2001/XMLSchema#string')))`

No.

### `srl_text(literal('degRe', datatype('http://www.w3.org/2001/XMLSchema#string')), 'local-degF')`

No.

### `qu_align(iri('https://example.org/instrument-logs#LocalFahrenheit'), S3, 'default_graph')`

- `qu_align(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### `qu_dimension(iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph', _97)`

No answers.

### `qu_unit(iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph', U3, _99, _100)`

No answers.

### `qu_log(iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph', _101, _102)`

No answers.

### `rdf(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://www.w3.org/2002/07/owl#sameAs'), Z3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), A4, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), B4, 'default_graph')`

No answers.

### `rdf(C4, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph')`

- `rdf(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', _107)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', E4, _109, _110)`

- `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 0.5555555555555556, 459.67)`

### `qu_log(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', _111, _112)`

No answers.

### `rdf(J4, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph')`

No answers.

### `qu_datatype(K4, 'https://w3id.org/cdt/temperature', _115, _116, 'default_graph')`

- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`

### `qu_profile(N4, 'https://w3id.org/cdt/temperature', O4, P4, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'default_graph')`

No.

### `qu_profile(Q4, R4, S4, T4, 'default_graph')`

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

### `qu_contract(iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'default_graph')`

Yes.

### `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), U4, V4, W4, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', X4)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _128, _129)`

- `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 1.0, 0.0)`

### `qu_parsed('80 degRe', P3, 'default_graph', Q3)`

- `qu_parsed('80 degRe', iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', 80.0)`

### `qu_token('degRe', A5, 'default_graph')`

- `qu_token('degRe', iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`

### `srl_str(literal('local-degF', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('degRe', datatype('http://www.w3.org/2001/XMLSchema#string')))`

No.

### `srl_text(literal('local-degF', datatype('http://www.w3.org/2001/XMLSchema#string')), 'degRe')`

No.

### `srl_str(literal('degRe', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('degRe', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Yes.

### `srl_text(literal('degRe', datatype('http://www.w3.org/2001/XMLSchema#string')), 'degRe')`

Yes.

### `qu_align(iri('https://example.org/instrument-logs#Reaumur'), B5, 'default_graph')`

- `qu_align(iri('https://example.org/instrument-logs#Reaumur'), iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`

### `qu_dimension(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', _132)`

- `qu_dimension(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `qu_unit(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', D5, _134, _135)`

- `qu_unit(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 1.25, 218.52)`

### `qu_log(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', _136, _137)`

No answers.

### `rdf(iri('https://example.org/instrument-logs#Reaumur'), iri('http://www.w3.org/2002/07/owl#sameAs'), I5, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/instrument-logs#Reaumur'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), J5, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/instrument-logs#Reaumur'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), K5, 'default_graph')`

No answers.

### `rdf(L5, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`

No answers.

### `rdf(M5, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`

No answers.

### `qu_dimension(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', X4)`

- `qu_dimension(iri('https://example.org/instrument-logs#Reaumur'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `rdf(literal('local-degF', datatype('http://www.w3.org/2001/XMLSchema#string')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('degRe', datatype('http://www.w3.org/2001/XMLSchema#string')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('1.25', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('218.52', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('local-units-qudt-md.ttl', 'b1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/numericValue'), N5, 'default_graph')`

- `rdf(bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/numericValue'), -40, 'default_graph')`

### `rdf(bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/unit'), O5, 'default_graph')`

- `rdf(bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/unit'), iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph')`

### `qu_float(-40, P5)`

- `qu_float(-40, -40.0)`

### `rv_valid(-40)`

Yes.

### `rv_datatype(-40, Q5)`

- `rv_datatype(-40, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(-40, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(-40, _147, S5)`

- `srl_num(-40, 'integer', -40)`

### `srl_float_value(-40, T5)`

- `srl_float_value(-40, -40.0)`

### `srl_float_operand(-40)`

Yes.

### `qu_selected(iri('https://example.org/instrument-logs#temperature'), U5, V5, W5, X5, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

- `qu_selected(iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

### `qu_default(Y5, Z5, A6, B6, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

- `qu_default(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _158, _159)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _160, _161)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _162, _163)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _164, _165)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _166, _167)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _168, _169)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _170, _171)`

No answers.

### `qu_ambiguous(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

No.

### `qu_profile(Q6, _173, S6, _175, 'default_graph')`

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

### `qu_dimension(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _176, _177)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _178, _179)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _180, _181)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _182, _183)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _184, _185)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _186, _187)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _188, _189)`

No answers.

### `rdf(iri('http://qudt.org/schema/qudt/QuantityValue'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(-40, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('local-units-qudt-md.ttl', 'b2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('local-units-qudt-md.ttl', 'b2'), iri('http://qudt.org/schema/qudt/numericValue'), N5, 'default_graph')`

- `rdf(bnode('local-units-qudt-md.ttl', 'b2'), iri('http://qudt.org/schema/qudt/numericValue'), 6, 'default_graph')`

### `rdf(bnode('local-units-qudt-md.ttl', 'b2'), iri('http://qudt.org/schema/qudt/unit'), O5, 'default_graph')`

- `rdf(bnode('local-units-qudt-md.ttl', 'b2'), iri('http://qudt.org/schema/qudt/unit'), iri('https://example.org/instrument-logs#GasMark'), 'default_graph')`

### `qu_float(6, P5)`

- `qu_float(6, 6.0)`

### `rv_valid(6)`

Yes.

### `rv_datatype(6, I7)`

- `rv_datatype(6, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(6, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(6, _191, K7)`

- `srl_num(6, 'integer', 6)`

### `srl_float_value(6, L7)`

- `srl_float_value(6, 6.0)`

### `srl_float_operand(6)`

Yes.

### `qu_align(iri('https://example.org/instrument-logs#GasMark'), M7, 'default_graph')`

No answers.

### `qu_dimension(iri('https://example.org/instrument-logs#GasMark'), 'default_graph', _195)`

No answers.

### `qu_unit(iri('https://example.org/instrument-logs#GasMark'), 'default_graph', O7, _197, _198)`

No answers.

### `qu_log(iri('https://example.org/instrument-logs#GasMark'), 'default_graph', _199, _200)`

No answers.

### `rdf(iri('https://example.org/instrument-logs#GasMark'), iri('http://www.w3.org/2002/07/owl#sameAs'), T7, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/instrument-logs#GasMark'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), U7, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/instrument-logs#GasMark'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), V7, 'default_graph')`

No answers.

### `rdf(W7, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/instrument-logs#GasMark'), 'default_graph')`

No answers.

### `rdf(X7, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/instrument-logs#GasMark'), 'default_graph')`

No answers.

### `rdf(6, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/instrument-logs#GasMark'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `qu_unit_target(iri('https://example.org/instrument-logs#temperature'), iri('http://qudt.org/vocab/unit/DEG_F'), Y7, Z7, 'default_graph')`

No answers.

### `qu_resolved(iri('https://example.org/instrument-logs#LocalFahrenheit'), 'default_graph')`

Yes.

### `qu_align(iri('https://example.org/instrument-logs#LocalFahrenheit'), _208, 'default_graph')`

- `qu_align(iri('https://example.org/instrument-logs#LocalFahrenheit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### `qu_resolved(iri('https://example.org/instrument-logs#GasMark'), 'default_graph')`

No.

### `qu_align(iri('https://example.org/instrument-logs#GasMark'), _209, 'default_graph')`

No answers.

### `rdf(C8, iri('http://qudt.org/schema/qudt/numericValue'), D8, E8)`

- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/numericValue'), -40, 'default_graph')`
- `rdf(bnode('local-units-qudt-md.ttl', 'b2'), iri('http://qudt.org/schema/qudt/numericValue'), 6, 'default_graph')`

### md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')])`)

Yes.

### md:value(`literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?F8)

- md:value(`literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 310.15e0)

### md:made(`literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?G8)

- md:made(`literal('310.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 310.15e0)

### md:read(float, "310.15", ?H8)

- md:read(float, "310.15", 310.15e0)

### md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')])`)

Yes.

### md:value(`literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?F8)

- md:value(`literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 373.15e0)

### md:made(`literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?I8)

- md:made(`literal('373.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 373.15e0)

### md:read(float, "373.15", ?J8)

- md:read(float, "373.15", 373.15e0)

### md:resource(`skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

Yes.

### md:value(`literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?F8)

- md:value(`literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 233.15e0)

### md:made(`literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?K8)

- md:made(`literal('233.15', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 233.15e0)

### md:read(float, "233.15", ?L8)

- md:read(float, "233.15", 233.15e0)

### md:resource(`bnode('local-units-qudt-md.ttl', 'b1')`)

Yes.

### md:value(-40, ?F8)

- md:value(-40, -40)

### md:made(-40, ?M8)

- md:made(-40, -40)

### md:resource(`bnode('local-units-qudt-md.ttl', 'b2')`)

Yes.

### md:value(6, ?F8)

- md:value(6, 6)

### md:made(6, ?N8)

- md:made(6, 6)

### `ent_report(O8, iri('http://qudt.org/schema/qudt/numericValue'), P8, Q8)`

No answers.

### `rdf(R8, iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), S8, T8)`

- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#patient'), 'default_graph', '310.15 K', 'https://w3id.org/cdt/temperature', '310.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('98.6 local-degF', datatype('https://w3id.org/cdt/temperature')), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#kettle'), 'default_graph', '373.15 K', 'https://w3id.org/cdt/temperature', '373.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('80 degRe', datatype('https://w3id.org/cdt/temperature')), iri('https://example.org/instrument-logs#Reaumur')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/instrument-logs#Reaumur'), 'default_graph')`
- `rdf(skolem(934, 'B', [iri('https://example.org/instrument-logs#freezer'), 'default_graph', '233.15 K', 'https://w3id.org/cdt/temperature', '233.15', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/instrument-logs#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('local-units-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### md:value(<http://qudt.org/vocab/unit/DEG_F>, ?U8)

- md:value(<http://qudt.org/vocab/unit/DEG_F>, <http://qudt.org/vocab/unit/DEG_F>)

### md:made(<http://qudt.org/vocab/unit/DEG_F>, ?V8)

- md:made(<http://qudt.org/vocab/unit/DEG_F>, <http://qudt.org/vocab/unit/DEG_F>)

### md:value(<https://example.org/instrument-logs#Reaumur>, ?U8)

- md:value(<https://example.org/instrument-logs#Reaumur>, <https://example.org/instrument-logs#Reaumur>)

### md:made(<https://example.org/instrument-logs#Reaumur>, ?W8)

- md:made(<https://example.org/instrument-logs#Reaumur>, <https://example.org/instrument-logs#Reaumur>)

### `ent_report(X8, iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), Y8, Z8)`

No answers.

### question 2(?A9, ?B9)

- question 2([patient], 37)
- question 2([kettle], 100)
- question 2([freezer], -40)

### celsius(?C9, ?D9)

- celsius([patient], 37)
- celsius([kettle], 100)
- celsius([freezer], -40)

### md:ordered(310.15e0)

Yes.

### md:number(310.15e0)

Yes.

### md:is(?E9, `round(sub(310.15, decimal(27315, 2)))`)

- md:is(37, `round(sub(310.15, decimal(27315, 2)))`)

### md:eval(`round(sub(310.15, decimal(27315, 2)))`, ?F9)

- md:eval(`round(sub(310.15, decimal(27315, 2)))`, 37)

### md:eval\_args(\[`sub(310.15, decimal(27315, 2))`\], ?G9)

- md:eval\_args(\[`sub(310.15, decimal(27315, 2))`\], \[37.0e0\])

### md:eval(`sub(310.15, decimal(27315, 2))`, ?H9)

- md:eval(`sub(310.15, decimal(27315, 2))`, 37.0e0)

### md:eval\_args(\[310.15e0, 273.15\], ?I9)

- md:eval\_args(\[310.15e0, 273.15\], \[310.15e0, 273.15\])

### md:apply(sub, \[310.15e0, 273.15\], ?J9)

- md:apply(sub, \[310.15e0, 273.15\], 37.0e0)

### md:floats(\[310.15e0, 273.15\], \[?K9, ?L9\])

- md:floats(\[310.15e0, 273.15\], \[310.15e0, 273.15e0\])

### md:floats(\[273.15\], \[?M9\])

- md:floats(\[273.15\], \[273.15e0\])

### md:float(273.15, ?N9)

- md:float(273.15, 273.15e0)

### md:srl\_float\_value(273.15, ?O9)

- md:srl\_float\_value(273.15, 273.15e0)

### md:srl\_float\_operand(273.15)

No.

### md:srl\_decimal\_lexical(273.15, ?P9)

- md:srl\_decimal\_lexical(273.15, "273.15")

### md:srl\_decimal\_normal(273.15, `decimal(Q9, R9)`)

- md:srl\_decimal\_normal(273.15, 273.15)

### md:srl\_decimal\_normal\_(27315, 2, ?S9, ?T9)

- md:srl\_decimal\_normal\_(27315, 2, 27315, 2)

### md:srl\_point("27315", 5, 3, ?U9)

- md:srl\_point("27315", 5, 3, "273.15")

### md:srl\_decimal\_prefix(27315, ?V9)

- md:srl\_decimal\_prefix(27315, "")

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(round, \[37.0e0\], ?W9)

- md:apply(round, \[37.0e0\], 37)

### md:ordered(373.15e0)

Yes.

### md:number(373.15e0)

Yes.

### md:is(?E9, `round(sub(373.15, decimal(27315, 2)))`)

- md:is(100, `round(sub(373.15, decimal(27315, 2)))`)

### md:eval(`round(sub(373.15, decimal(27315, 2)))`, ?X9)

- md:eval(`round(sub(373.15, decimal(27315, 2)))`, 100)

### md:eval\_args(\[`sub(373.15, decimal(27315, 2))`\], ?Y9)

- md:eval\_args(\[`sub(373.15, decimal(27315, 2))`\], \[100.0e0\])

### md:eval(`sub(373.15, decimal(27315, 2))`, ?Z9)

- md:eval(`sub(373.15, decimal(27315, 2))`, 100.0e0)

### md:eval\_args(\[373.15e0, 273.15\], ?A10)

- md:eval\_args(\[373.15e0, 273.15\], \[373.15e0, 273.15\])

### md:apply(sub, \[373.15e0, 273.15\], ?B10)

- md:apply(sub, \[373.15e0, 273.15\], 100.0e0)

### md:floats(\[373.15e0, 273.15\], \[?C10, ?D10\])

- md:floats(\[373.15e0, 273.15\], \[373.15e0, 273.15e0\])

### md:apply(round, \[100.0e0\], ?E10)

- md:apply(round, \[100.0e0\], 100)

### md:ordered(233.15e0)

Yes.

### md:number(233.15e0)

Yes.

### md:is(?E9, `round(sub(233.15, decimal(27315, 2)))`)

- md:is(-40, `round(sub(233.15, decimal(27315, 2)))`)

### md:eval(`round(sub(233.15, decimal(27315, 2)))`, ?F10)

- md:eval(`round(sub(233.15, decimal(27315, 2)))`, -40)

### md:eval\_args(\[`sub(233.15, decimal(27315, 2))`\], ?G10)

- md:eval\_args(\[`sub(233.15, decimal(27315, 2))`\], \[-39.99999999999997e0\])

### md:eval(`sub(233.15, decimal(27315, 2))`, ?H10)

- md:eval(`sub(233.15, decimal(27315, 2))`, -39.99999999999997e0)

### md:eval\_args(\[233.15e0, 273.15\], ?I10)

- md:eval\_args(\[233.15e0, 273.15\], \[233.15e0, 273.15\])

### md:apply(sub, \[233.15e0, 273.15\], ?J10)

- md:apply(sub, \[233.15e0, 273.15\], -39.99999999999997e0)

### md:floats(\[233.15e0, 273.15\], \[?K10, ?L10\])

- md:floats(\[233.15e0, 273.15\], \[233.15e0, 273.15e0\])

### md:apply(round, \[-39.99999999999997e0\], ?M10)

- md:apply(round, \[-39.99999999999997e0\], -40)

### question 3(?N10, ?O10)

- question 3([oven], [gas mark])

### unresolved(?P10, ?Q10)

- unresolved([oven], [gas mark])

### setting(?R10, ?S10)

- setting([oven], `bnode('local-units-qudt-md.ttl', 'b2')`)

### unknown(`bnode('local-units-qudt-md.ttl', 'b2')`, ?T10)

- unknown(`bnode('local-units-qudt-md.ttl', 'b2')`, [gas mark])

### `rdf(U10, iri('https://example.org/instrument-logs#setting'), V10, W10)`

- `rdf(iri('https://example.org/instrument-logs#oven'), iri('https://example.org/instrument-logs#setting'), bnode('local-units-qudt-md.ttl', 'b2'), 'default_graph')`

### md:resource([oven])

Yes.

### md:value(`bnode('local-units-qudt-md.ttl', 'b2')`, ?X10)

- md:value(`bnode('local-units-qudt-md.ttl', 'b2')`, `bnode('local-units-qudt-md.ttl', 'b2')`)

### md:made(`bnode('local-units-qudt-md.ttl', 'b2')`, ?Y10)

- md:made(`bnode('local-units-qudt-md.ttl', 'b2')`, `bnode('local-units-qudt-md.ttl', 'b2')`)

### `ent_report(Z10, iri('https://example.org/instrument-logs#setting'), A11, B11)`

No answers.

### `rdf(C11, iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), D11, E11)`

No answers.

### `ent_report(F11, iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), G11, H11)`

- `ent_report(bnode('local-units-qudt-md.ttl', 'b2'), iri('https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit'), iri('https://example.org/instrument-logs#GasMark'), 'default_graph')`

### md:value([gas mark], ?I11)

- md:value([gas mark], [gas mark])

### md:made([gas mark], ?J11)

- md:made([gas mark], [gas mark])

### check 1 holds(?K11, ?L11)

- check 1 holds([patient], 37)
- check 1 holds([kettle], 100)
- check 1 holds([freezer], -40)

### md:ordered(37)

Yes.

### md:number(37)

Yes.

### md:compare(gt, 37, -273)

Yes.

### md:order(37, -273, ?M11)

- md:order(37, -273, "\>")

### md:srl\_compare(37, -273, ?N11)

- md:srl\_compare(37, -273, "\>")

### unresolved([patient], ?O11)

No answers.

### md:count("\[\]", ?P11)

- md:count("\[\]", 0)

### md:compare(eq, 0, 0)

Yes.

### md:order(0, 0, ?Q11)

- md:order(0, 0, "=")

### md:srl\_compare(0, 0, ?R11)

- md:srl\_compare(0, 0, "=")

### md:ordered(100)

Yes.

### md:number(100)

Yes.

### md:compare(gt, 100, -273)

Yes.

### md:order(100, -273, ?S11)

- md:order(100, -273, "\>")

### md:srl\_compare(100, -273, ?T11)

- md:srl\_compare(100, -273, "\>")

### unresolved([kettle], ?O11)

No answers.

### md:ordered(-40)

Yes.

### md:number(-40)

Yes.

### md:compare(gt, -40, -273)

Yes.

### md:order(-40, -273, ?U11)

- md:order(-40, -273, "\>")

### md:srl\_compare(-40, -273, ?V11)

- md:srl\_compare(-40, -273, "\>")

### unresolved([freezer], ?O11)

No answers.

### check 1 fails(?W11, ?X11)

No answers.

### check 1 holds([patient], 37)

Yes.

### check 1 holds([kettle], 100)

Yes.

### check 1 holds([freezer], -40)

Yes.

### check 2 holds(?Y11, ?Z11, ?A12)

- check 2 holds([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)
- check 2 holds([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)
- check 2 holds([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

### md:compare(gt, 310.15e0, 0)

Yes.

### md:order(310.15e0, 0, ?B12)

- md:order(310.15e0, 0, "\>")

### md:floats(\[310.15e0, 0\], \[?C12, ?D12\])

- md:floats(\[310.15e0, 0\], \[310.15e0, 0.0e0\])

### md:floats(\[0\], \[?E12\])

- md:floats(\[0\], \[0.0e0\])

### md:float(0, ?F12)

- md:float(0, 0.0e0)

### md:srl\_compare(310.15e0, 0.0e0, ?G12)

- md:srl\_compare(310.15e0, 0.0e0, "\>")

### text([patient], ?H12)

- text([patient], 310.15 K)

### md:count(\[310.15 K\], ?I12)

- md:count(\[310.15 K\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?J12)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?K12)

- md:srl\_compare(1, 1, "=")

### md:compare(gt, 373.15e0, 0)

Yes.

### md:order(373.15e0, 0, ?L12)

- md:order(373.15e0, 0, "\>")

### md:floats(\[373.15e0, 0\], \[?M12, ?N12\])

- md:floats(\[373.15e0, 0\], \[373.15e0, 0.0e0\])

### md:srl\_compare(373.15e0, 0.0e0, ?O12)

- md:srl\_compare(373.15e0, 0.0e0, "\>")

### text([kettle], ?H12)

- text([kettle], 373.15 K)

### md:count(\[373.15 K\], ?I12)

- md:count(\[373.15 K\], 1)

### md:compare(gt, 233.15e0, 0)

Yes.

### md:order(233.15e0, 0, ?P12)

- md:order(233.15e0, 0, "\>")

### md:floats(\[233.15e0, 0\], \[?Q12, ?R12\])

- md:floats(\[233.15e0, 0\], \[233.15e0, 0.0e0\])

### md:srl\_compare(233.15e0, 0.0e0, ?S12)

- md:srl\_compare(233.15e0, 0.0e0, "\>")

### text([freezer], ?H12)

- text([freezer], 233.15 K)

### md:count(\[233.15 K\], ?I12)

- md:count(\[233.15 K\], 1)

### `rdf(T12, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), U12, V12)`

- `rdf(iri('https://example.org/instrument-logs#patient'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('310.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#kettle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('373.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `rdf(iri('https://example.org/instrument-logs#freezer'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('233.15 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

### md:value(`literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`, ?W12)

- md:value(`literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`, 310.15 K)

### md:made(`literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`, ?X12)

- md:made(`literal('310.15 K', datatype('https://w3id.org/cdt/temperature'))`, 310.15 K)

### md:value(`literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`, ?W12)

- md:value(`literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`, 373.15 K)

### md:made(`literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`, ?Y12)

- md:made(`literal('373.15 K', datatype('https://w3id.org/cdt/temperature'))`, 373.15 K)

### md:value(`literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`, ?W12)

- md:value(`literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`, 233.15 K)

### md:made(`literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`, ?Z12)

- md:made(`literal('233.15 K', datatype('https://w3id.org/cdt/temperature'))`, 233.15 K)

### `ent_report(A13, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), B13, C13)`

No answers.

### check 2 fails(?D13, ?E13, ?F13)

No answers.

### check 2 holds([patient], 310.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Yes.

### check 2 holds([kettle], 373.15e0, <https://example.org/instrument-logs#Reaumur>)

Yes.

### check 2 holds([freezer], 233.15e0, <http://qudt.org/vocab/unit/DEG_F>)

Yes.

### text([patient], 310.15 K)

Yes.

### celsius([patient], 37)

Yes.

### celsius([kettle], 100)

Yes.

### celsius([freezer], -40)

Yes.

### unresolved([oven], [gas mark])

Yes.

### unresolved([patient], [gas mark])

No.

[patient]: https://example.org/instrument-logs#patient
[kettle]: https://example.org/instrument-logs#kettle
[freezer]: https://example.org/instrument-logs#freezer
[oven]: https://example.org/instrument-logs#oven
[gas mark]: https://example.org/instrument-logs#GasMark
[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[numeric value]: http://qudt.org/schema/qudt/numericValue
[source unit]: https://eyereasoner.github.io/eyemind/qudt#sourceUnit
[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
[unresolved unit]: https://eyereasoner.github.io/eyemind/qudt#unresolvedUnit
[setting]: https://example.org/instrument-logs#setting
