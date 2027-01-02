# Proof in Logic Markdown

## Answers

### si(?thing, ?value, ?unit)

- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- si([table], 2.0e0, [metre])
- si([room], 293.15000000000003e0, [kelvin])

### celsius(?thing, ?degrees)

- celsius([room], 20)

### tables(?number)

- tables(2)

## Check results

### celsius(?thing, ?degrees)

- [x] celsius([room], 20)

### si(?thing, ?value, ?unit)

- [x] si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- [x] si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- [x] si([table], 2.0e0, [metre])
- [x] si([room], 293.15000000000003e0, [kelvin])

## Steps

### question 1([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

Clause 4, line 39:

?thing = [car], ?value = 10.0e0, ?unit = <http://qudt.org/vocab/unit/M-PER-SEC>

- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

### si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

Clause 1, line 17:

?thing = [car], ?quantity = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?value = 10.0e0, ?unit = <http://qudt.org/vocab/unit/M-PER-SEC>

- converted([car], `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, <http://qudt.org/vocab/unit/M-PER-SEC>)

### converted([car], `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

Clause 251, line 10:

`S` = [car], `O` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `G` = default\_graph, `V` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- [car] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`
- md:resource([car])
- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### [car] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`

Clause 906:

`S` = [car], `P` = <https://example.org/measurements#speed>, `L` = 36 km/h, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#SpeedProfile>, `_0` = <http://qudt.org/vocab/unit/M-PER-SEC>, `_1` = m/s, `Specific` = "https://w3id.org/cdt/speed", `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0>

- `ent_base(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- not `qu_generic('https://w3id.org/cdt/speed')`
- `qu_parsed('36 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 36.0)`
- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_contract(iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`
- `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### `qu_parsed('36 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 36.0)`

Clause 901:

`L` = 36 km/h, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `G` = default\_graph, `V` = 36.0e0, `_0` = 36 km/h, `N` = "36", `Token` = km/h, `Local` = <http://qudt.org/vocab/unit/KiloM-PER-HR>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '36 km/h', ['36 km/h', '36', 'km/h'])`
- `float64('parse', '36', 0, 36.0)`
- `is_float(36.0)`
- `qu_token('km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

### `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

Clause 886:

`U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0>

- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### number(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)

Clause 253, line 11:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `O` = `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 10.0e0

- `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- md:value(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 10.0e0)

### `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, <http://qudt.org/vocab/unit/M-PER-SEC>)

Clause 255, line 12:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `O` = <http://qudt.org/vocab/unit/M-PER-SEC>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/M-PER-SEC>

- `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [unit] <http://qudt.org/vocab/unit/M-PER-SEC>
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- md:value(<http://qudt.org/vocab/unit/M-PER-SEC>, <http://qudt.org/vocab/unit/M-PER-SEC>)

### `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [unit] <http://qudt.org/vocab/unit/M-PER-SEC>

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### question 1([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)

Clause 4, line 39:

?thing = [amplifier], ?value = 100.0e0, ?unit = <http://qudt.org/vocab/unit/UNITLESS>

- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)

### si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)

Clause 1, line 17:

?thing = [amplifier], ?quantity = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, ?value = 100.0e0, ?unit = <http://qudt.org/vocab/unit/UNITLESS>

- converted([amplifier], `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, 100.0e0)
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, <http://qudt.org/vocab/unit/UNITLESS>)

### converted([amplifier], `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)

Clause 251, line 10:

`S` = [amplifier], `O` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, `G` = default\_graph, `V` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- [amplifier] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`
- md:resource([amplifier])
- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)

### [amplifier] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`

Clause 906:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `L` = 20 dB, `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile>, `_0` = <http://qudt.org/vocab/unit/UNITLESS>, `_1` = "1", `Specific` = "https://w3id.org/cdt/dimensionless", `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1>

- `ent_base(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`
- not `qu_generic('https://w3id.org/cdt/dimensionless')`
- `qu_parsed('20 dB', iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 20.0)`
- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'https://w3id.org/cdt/dimensionless', iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'default_graph')`
- `qu_contract(iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'https://w3id.org/cdt/dimensionless', iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'))`
- `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'))`

### `qu_parsed('20 dB', iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 20.0)`

Clause 901:

`L` = 20 dB, `U` = <http://qudt.org/vocab/unit/DeciB>, `G` = default\_graph, `V` = 20.0e0, `_0` = 20 dB, `N` = "20", `Token` = dB, `Local` = <http://qudt.org/vocab/unit/DeciB>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '20 dB', ['20 dB', '20', 'dB'])`
- `float64('parse', '20', 0, 20.0)`
- `is_float(20.0)`
- `qu_token('dB', iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`
- `qu_align(iri('http://qudt.org/vocab/unit/DeciB'), iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`

### `qu_align(iri('http://qudt.org/vocab/unit/DeciB'), iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`

Clause 886:

`U` = <http://qudt.org/vocab/unit/DeciB>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1>

- `qu_dimension(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'))`

### number(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, 100.0e0)

Clause 253, line 11:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, `O` = `literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 100.0e0

- `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` [numeric value] `literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)
- md:value(`literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 100.0e0)

### `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` [numeric value] `literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, <http://qudt.org/vocab/unit/UNITLESS>)

Clause 255, line 12:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, `O` = <http://qudt.org/vocab/unit/UNITLESS>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/UNITLESS>

- `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` [unit] <http://qudt.org/vocab/unit/UNITLESS>
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)
- md:value(<http://qudt.org/vocab/unit/UNITLESS>, <http://qudt.org/vocab/unit/UNITLESS>)

### `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` [unit] <http://qudt.org/vocab/unit/UNITLESS>

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### question 1([table], 2.0e0, [metre])

Clause 4, line 39:

?thing = [table], ?value = 2.0e0, ?unit = [metre]

- si([table], 2.0e0, [metre])

### si([table], 2.0e0, [metre])

Clause 1, line 17:

?thing = [table], ?quantity = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, ?value = 2.0e0, ?unit = [metre]

- converted([table], `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, 2.0e0)
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, [metre])

### converted([table], `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)

Clause 251, line 10:

`S` = [table], `O` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, `G` = default\_graph, `V` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- [table] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`
- md:resource([table])
- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)

### [table] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`

Clause 906:

`S` = [table], `P` = <https://example.org/measurements#length>, `L` = 4 cb, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#LengthProfile>, `_0` = [metre], `_1` = m, `Specific` = "https://w3id.org/cdt/length", `T` = [metre], `Code` = m, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0>

- `ent_base(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), 'default_graph')`
- not `qu_generic('https://w3id.org/cdt/length')`
- `qu_parsed('4 cb', iri('https://example.org/measurements#cubit'), 'default_graph', 4.0)`
- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'https://w3id.org/cdt/length', iri('http://qudt.org/vocab/unit/M'), 'm', 'default_graph')`
- `qu_contract(iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'https://w3id.org/cdt/length', iri('http://qudt.org/vocab/unit/M'), 'm', 'default_graph')`
- `qu_dimension(iri('https://example.org/measurements#cubit'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'))`
- `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'))`

### `qu_parsed('4 cb', iri('https://example.org/measurements#cubit'), 'default_graph', 4.0)`

Clause 901:

`L` = 4 cb, `U` = <https://example.org/measurements#cubit>, `G` = default\_graph, `V` = 4.0e0, `_0` = 4 cb, `N` = "4", `Token` = cb, `Local` = <https://example.org/measurements#cubit>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '4 cb', ['4 cb', '4', 'cb'])`
- `float64('parse', '4', 0, 4.0)`
- `is_float(4.0)`
- `qu_token('cb', iri('https://example.org/measurements#cubit'), 'default_graph')`
- `qu_align(iri('https://example.org/measurements#cubit'), iri('https://example.org/measurements#cubit'), 'default_graph')`

### `qu_align(iri('https://example.org/measurements#cubit'), iri('https://example.org/measurements#cubit'), 'default_graph')`

Clause 886:

`U` = <https://example.org/measurements#cubit>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0>

- `qu_dimension(iri('https://example.org/measurements#cubit'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'))`

### number(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, 2.0e0)

Clause 253, line 11:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, `O` = `literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 2.0e0

- `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` [numeric value] `literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)
- md:value(`literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 2.0e0)

### `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` [numeric value] `literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, [metre])

Clause 255, line 12:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, `O` = [metre], `G` = default\_graph, `V` = [metre]

- `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` [unit] [metre]
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)
- md:value([metre], [metre])

### `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` [unit] [metre]

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### question 1([room], 293.15000000000003e0, [kelvin])

Clause 4, line 39:

?thing = [room], ?value = 293.15000000000003e0, ?unit = [kelvin]

- si([room], 293.15000000000003e0, [kelvin])

### si([room], 293.15000000000003e0, [kelvin])

Clause 1, line 17:

?thing = [room], ?quantity = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?value = 293.15000000000003e0, ?unit = [kelvin]

- converted([room], `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 293.15000000000003e0)
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, [kelvin])

### converted([room], `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

Clause 251, line 10:

`S` = [room], `O` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `G` = default\_graph, `V` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- [room] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`
- md:resource([room])
- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### [room] [normalized quantity] `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

Clause 908:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `G` = default\_graph, `Value` = 68, `Local` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `U` = <http://qudt.org/vocab/unit/DEG_F>, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0>, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile>, `DT` = "https://w3id.org/cdt/temperature", `T` = [kelvin], `Code` = K

- `ent_base(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), 'default_graph')`
- `bnode('quantities-qudt-md.ttl', 'b1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>
- `bnode('quantities-qudt-md.ttl', 'b1')` [numeric value] 68
- `bnode('quantities-qudt-md.ttl', 'b1')` [unit] <http://qudt.org/vocab/unit/DEG_F>
- `qu_float(68, 68.0)`
- `qu_align(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`
- `qu_selected(iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

### `bnode('quantities-qudt-md.ttl', 'b1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 261.

### `bnode('quantities-qudt-md.ttl', 'b1')` [numeric value] 68

Clause 262.

### `bnode('quantities-qudt-md.ttl', 'b1')` [unit] <http://qudt.org/vocab/unit/DEG_F>

Clause 263.

### `qu_align(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

Clause 886:

`U` = <http://qudt.org/vocab/unit/DEG_F>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0>

- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### number(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 293.15000000000003e0)

Clause 253, line 11:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `O` = `literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 293.15000000000003e0

- `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [numeric value] `literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- md:value(`literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 293.15000000000003e0)

### `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [numeric value] `literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, [kelvin])

Clause 255, line 12:

`S` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `O` = [kelvin], `G` = default\_graph, `V` = [kelvin]

- `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [unit] [kelvin]
- md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)
- md:value([kelvin], [kelvin])

### `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` [unit] [kelvin]

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### number(`bnode('quantities-qudt-md.ttl', 'b1')`, 68)

Clause 253, line 11:

`S` = `bnode('quantities-qudt-md.ttl', 'b1')`, `O` = 68, `G` = default\_graph, `V` = 68

- `bnode('quantities-qudt-md.ttl', 'b1')` [numeric value] 68
- md:resource(`bnode('quantities-qudt-md.ttl', 'b1')`)
- md:value(68, 68)

### unit(`bnode('quantities-qudt-md.ttl', 'b1')`, <http://qudt.org/vocab/unit/DEG_F>)

Clause 255, line 12:

`S` = `bnode('quantities-qudt-md.ttl', 'b1')`, `O` = <http://qudt.org/vocab/unit/DEG_F>, `G` = default\_graph, `V` = <http://qudt.org/vocab/unit/DEG_F>

- `bnode('quantities-qudt-md.ttl', 'b1')` [unit] <http://qudt.org/vocab/unit/DEG_F>
- md:resource(`bnode('quantities-qudt-md.ttl', 'b1')`)
- md:value(<http://qudt.org/vocab/unit/DEG_F>, <http://qudt.org/vocab/unit/DEG_F>)

### [car] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('10.0 m/s', datatype('https://w3id.org/cdt/ucum'))`

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### [car] [normalized literal] `literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/measurements#speed>

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceUnit> <http://qudt.org/vocab/unit/KiloM-PER-HR>

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### [amplifier] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('100.0 1', datatype('https://w3id.org/cdt/ucum'))`

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### [amplifier] [normalized literal] `literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/measurements#gain>

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` <https://eyereasoner.github.io/eyemind/qudt#sourceUnit> <http://qudt.org/vocab/unit/DeciB>

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### [table] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('2.0 m', datatype('https://w3id.org/cdt/ucum'))`

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### [table] [normalized literal] `literal('2.0 m', datatype('https://w3id.org/cdt/length'))`

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/measurements#length>

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` <https://eyereasoner.github.io/eyemind/qudt#sourceUnit> <https://example.org/measurements#cubit>

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### [room] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('293.15000000000003 K', datatype('https://w3id.org/cdt/ucum'))`

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### [room] [normalized literal] `literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/measurements#temperature>

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <https://eyereasoner.github.io/eyemind/qudt#sourceUnit> <http://qudt.org/vocab/unit/DEG_F>

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])` <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity> `bnode('quantities-qudt-md.ttl', 'b1')`

Clause 917:

`B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `G` = default\_graph

- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), 'default_graph')`

### `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), 'default_graph')`

Clause 916:

`S` = [room], `P` = <https://example.org/measurements#temperature>, `Q` = `bnode('quantities-qudt-md.ttl', 'b1')`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceQuantity>, `U` = <http://qudt.org/vocab/unit/DEG_F>, `V` = 68.0e0, `T` = [kelvin], `Code` = K, `DT` = "https://w3id.org/cdt/temperature", `G` = default\_graph, `R` = 293.15000000000003e0, `N` = 293.15000000000003e0, `Digits` = "293.15000000000003", `Cs` = \["2", "9", "3", ".", "1", "5", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "0", "3"\], `L` = "293.15000000000003", `A` = "293.15000000000003 ", `Lexical` = 293.15000000000003 K, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`

- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`
- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`
- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`
- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(293.15000000000003, ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_chars('293.15000000000003', ['2', '9', '3', '.', '1', '5', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '3'])`
- `atom_concat('293.15000000000003', ' ', '293.15000000000003 ')`
- `atom_concat('293.15000000000003 ', 'K', '293.15000000000003 K')`

### `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`

Clause 918:

`B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `G` = default\_graph

- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

Clause 916:

`S` = [car], `P` = <https://example.org/measurements#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`

Clause 918:

`B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `G` = default\_graph

- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`

### `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`

Clause 916:

`S` = [amplifier], `P` = <https://example.org/measurements#gain>, `Q` = `literal('20 dB', datatype('https://w3id.org/cdt/dimensionless'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/DeciB>, `V` = 20.0e0, `T` = <http://qudt.org/vocab/unit/UNITLESS>, `Code` = "1", `DT` = "https://w3id.org/cdt/dimensionless", `G` = default\_graph, `R` = 100.0e0, `N` = 100.0e0, `Digits` = "100.0", `Cs` = \["1", "0", "0", ".", "0"\], `L` = "100.0", `A` = "100.0 ", `Lexical` = 100.0 1, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`

- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`
- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`
- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(100.0, ['1', '0', '0', '.', '0'])`
- `atom_chars('100.0', ['1', '0', '0', '.', '0'])`
- `atom_concat('100.0', ' ', '100.0 ')`
- `atom_concat('100.0 ', '1', '100.0 1')`

### `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('4 cb', datatype('https://w3id.org/cdt/length'))`

Clause 918:

`B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `G` = default\_graph

- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), 'default_graph')`

### `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), 'default_graph')`

Clause 916:

`S` = [table], `P` = <https://example.org/measurements#length>, `Q` = `literal('4 cb', datatype('https://w3id.org/cdt/length'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <https://example.org/measurements#cubit>, `V` = 4.0e0, `T` = [metre], `Code` = m, `DT` = "https://w3id.org/cdt/length", `G` = default\_graph, `R` = 2.0e0, `N` = 2.0e0, `Digits` = "2.0", `Cs` = \["2", ".", "0"\], `L` = "2.0", `A` = "2.0 ", `Lexical` = 2.0 m, `B` = `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`

- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`
- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`
- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(2.0, ['2', '.', '0'])`
- `atom_chars('2.0', ['2', '.', '0'])`
- `atom_concat('2.0', ' ', '2.0 ')`
- `atom_concat('2.0 ', 'm', '2.0 m')`

### question 2([room], 20)

Clause 6, line 40:

?thing = [room], ?degrees = 20

- celsius([room], 20)

### celsius([room], 20)

Clause 2, line 25:

?thing = [room], ?value = 293.15000000000003e0, ?degrees = 20

- si([room], 293.15000000000003e0, [kelvin])
- ?value must be a number or a date
- 20 = round(293.15000000000003e0 - 273.15)

### question 3(2)

Clause 8, line 41:

?number = 2

- tables(2)

### tables(2)

Clause 3, line 32:

?length = 2.0e0, ?number = 2

- si([table], 2.0e0, [metre])
- ?length must be a number
- 2 = round(4 / 2.0e0)

### check 1 holds([room], 20)

Clause 10, line 47:

?thing = [room], ?degrees = 20

- celsius([room], 20)
- ?degrees must be a number
- round(20 \* 9 / 5 + 32) = 68

### check 2 holds([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

Clause 14, line 53:

?thing = [car], ?value = 10.0e0, ?unit = <http://qudt.org/vocab/unit/M-PER-SEC>, ?any = ?A, ?other = ?B, `List0` = \[\[10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>\]\], `Total0` = 1, ?text = ?C, `List1` = \[10.0 m/s\], `Total1` = 1

- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- every \[?A, ?B\] for si([car], ?A, ?B): \[\[10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>\]\]
- 1 = count(\[\[10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>\]\])
- 1 = 1
- every ?C for text([car], ?C): \[10.0 m/s\]
- 1 = count(\[10.0 m/s\])
- 1 = 1

### check 2 holds([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)

Clause 14, line 53:

?thing = [amplifier], ?value = 100.0e0, ?unit = <http://qudt.org/vocab/unit/UNITLESS>, ?any = ?A, ?other = ?B, `List0` = \[\[100.0e0, <http://qudt.org/vocab/unit/UNITLESS>\]\], `Total0` = 1, ?text = ?C, `List1` = \[100.0 1\], `Total1` = 1

- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- every \[?A, ?B\] for si([amplifier], ?A, ?B): \[\[100.0e0, <http://qudt.org/vocab/unit/UNITLESS>\]\]
- 1 = count(\[\[100.0e0, <http://qudt.org/vocab/unit/UNITLESS>\]\])
- 1 = 1
- every ?C for text([amplifier], ?C): \[100.0 1\]
- 1 = count(\[100.0 1\])
- 1 = 1

### check 2 holds([table], 2.0e0, [metre])

Clause 14, line 53:

?thing = [table], ?value = 2.0e0, ?unit = [metre], ?any = ?A, ?other = ?B, `List0` = \[\[2.0e0, [metre]\]\], `Total0` = 1, ?text = ?C, `List1` = \[2.0 m\], `Total1` = 1

- si([table], 2.0e0, [metre])
- every \[?A, ?B\] for si([table], ?A, ?B): \[\[2.0e0, [metre]\]\]
- 1 = count(\[\[2.0e0, [metre]\]\])
- 1 = 1
- every ?C for text([table], ?C): \[2.0 m\]
- 1 = count(\[2.0 m\])
- 1 = 1

### check 2 holds([room], 293.15000000000003e0, [kelvin])

Clause 14, line 53:

?thing = [room], ?value = 293.15000000000003e0, ?unit = [kelvin], ?any = ?A, ?other = ?B, `List0` = \[\[293.15000000000003e0, [kelvin]\]\], `Total0` = 1, ?text = ?C, `List1` = \[293.15000000000003 K\], `Total1` = 1

- si([room], 293.15000000000003e0, [kelvin])
- every \[?A, ?B\] for si([room], ?A, ?B): \[\[293.15000000000003e0, [kelvin]\]\]
- 1 = count(\[\[293.15000000000003e0, [kelvin]\]\])
- 1 = 1
- every ?C for text([room], ?C): \[293.15000000000003 K\]
- 1 = count(\[293.15000000000003 K\])
- 1 = 1

### text([car], 10.0 m/s)

Clause 257, line 13:

`S` = [car], `O` = `literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, `G` = default\_graph, `V` = 10.0 m/s

- [car] [normalized literal] `literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`
- md:resource([car])
- md:value(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 10.0 m/s)

### text([amplifier], 100.0 1)

Clause 257, line 13:

`S` = [amplifier], `O` = `literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`, `G` = default\_graph, `V` = 100.0 1

- [amplifier] [normalized literal] `literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`
- md:resource([amplifier])
- md:value(`literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`, 100.0 1)

### text([table], 2.0 m)

Clause 257, line 13:

`S` = [table], `O` = `literal('2.0 m', datatype('https://w3id.org/cdt/length'))`, `G` = default\_graph, `V` = 2.0 m

- [table] [normalized literal] `literal('2.0 m', datatype('https://w3id.org/cdt/length'))`
- md:resource([table])
- md:value(`literal('2.0 m', datatype('https://w3id.org/cdt/length'))`, 2.0 m)

### text([room], 293.15000000000003 K)

Clause 257, line 13:

`S` = [room], `O` = `literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`, `G` = default\_graph, `V` = 293.15000000000003 K

- [room] [normalized literal] `literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`
- md:resource([room])
- md:value(`literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`, 293.15000000000003 K)

## Derived facts

### question 1(?D, ?E, ?F)

- question 1([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- question 1([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- question 1([table], 2.0e0, [metre])
- question 1([room], 293.15000000000003e0, [kelvin])

### si(?D, ?E, ?F)

- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- si([table], 2.0e0, [metre])
- si([room], 293.15000000000003e0, [kelvin])

### converted(?D, ?E)

- converted([car], `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- converted([amplifier], `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)
- converted([table], `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)
- converted([room], `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### number(?D, ?E)

- number(`bnode('quantities-qudt-md.ttl', 'b1')`, 68)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, 100.0e0)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, 2.0e0)
- number(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 293.15000000000003e0)

### unit(?D, ?E)

- unit(`bnode('quantities-qudt-md.ttl', 'b1')`, <http://qudt.org/vocab/unit/DEG_F>)
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, <http://qudt.org/vocab/unit/M-PER-SEC>)
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, <http://qudt.org/vocab/unit/UNITLESS>)
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, [metre])
- unit(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, [kelvin])

### `rdf(D, E, F, G)`

- `rdf(iri('https://example.org/measurements#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/measurements#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/measurements#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/measurements#speed'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `rdf(iri('https://example.org/measurements#amplifier'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), 'default_graph')`
- `rdf(iri('https://example.org/measurements#amplifier'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('100.0 1', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/measurements#amplifier'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/measurements#gain'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`
- `rdf(iri('https://example.org/measurements#table'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), 'default_graph')`
- `rdf(iri('https://example.org/measurements#table'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('2.0 m', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/measurements#table'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('2.0 m', datatype('https://w3id.org/cdt/length')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/measurements#length'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('https://example.org/measurements#cubit'), 'default_graph')`
- `rdf(iri('https://example.org/measurements#room'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), 'default_graph')`
- `rdf(iri('https://example.org/measurements#room'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('293.15000000000003 K', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/measurements#room'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/K'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/measurements#temperature'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), 'default_graph')`

### `ent_report(D, E, F, G)`

No answers.

### `qu_input(D, E, F, G, H, I, J, K, L, M)`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

### `qu_source(D, E, F, G)`

- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`
- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), 'default_graph')`
- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), 'default_graph')`

### question 2(?D, ?E)

- question 2([room], 20)

### celsius(?D, ?E)

- celsius([room], 20)

### question 3(?D)

- question 3(2)

### tables(?D)

- tables(2)

### check 1 holds(?D, ?E)

- check 1 holds([room], 20)

### check 1 fails(?D, ?E)

No answers.

### check 2 holds(?D, ?E, ?F)

- check 2 holds([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- check 2 holds([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- check 2 holds([table], 2.0e0, [metre])
- check 2 holds([room], 293.15000000000003e0, [kelvin])

### text(?D, ?E)

- text([car], 10.0 m/s)
- text([amplifier], 100.0 1)
- text([table], 2.0 m)
- text([room], 293.15000000000003 K)

### check 2 fails(?D, ?E, ?F)

No answers.

## Calls

### question 1(?A, ?B, ?C)

- question 1([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- question 1([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- question 1([table], 2.0e0, [metre])
- question 1([room], 293.15000000000003e0, [kelvin])

### si(?D, ?E, ?F)

- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- si([table], 2.0e0, [metre])
- si([room], 293.15000000000003e0, [kelvin])

### converted(?G, ?H)

- converted([car], `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- converted([amplifier], `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)
- converted([table], `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)
- converted([room], `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### number(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?I)

- number(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?J)

- unit(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, <http://qudt.org/vocab/unit/M-PER-SEC>)

### number(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, ?I)

- number(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, 100.0e0)

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, ?J)

- unit(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, <http://qudt.org/vocab/unit/UNITLESS>)

### number(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, ?I)

- number(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, 2.0e0)

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, ?J)

- unit(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, [metre])

### number(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?I)

- number(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, 293.15000000000003e0)

### unit(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?J)

- unit(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, [kelvin])

### `rdf(K, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), L, M)`

- `rdf(iri('https://example.org/measurements#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/measurements#amplifier'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), 'default_graph')`
- `rdf(iri('https://example.org/measurements#table'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), 'default_graph')`
- `rdf(iri('https://example.org/measurements#room'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), 'default_graph')`

### md:resource([car])

Yes.

### md:value(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?N)

- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### md:made(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?O)

- md:made(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### md:resource([amplifier])

Yes.

### md:value(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, ?N)

- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)

### md:made(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, ?P)

- md:made(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`, `skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)

### md:resource([table])

Yes.

### md:value(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, ?N)

- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)

### md:made(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, ?Q)

- md:made(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`, `skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)

### md:resource([room])

Yes.

### md:value(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?N)

- md:value(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### md:made(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, ?R)

- md:made(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`, `skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

### `ent_report(S, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), T, U)`

No answers.

### `qu_input(V, W, X, Y, Z, A1, B1, C1, D1, E1)`

- `qu_input(iri('https://example.org/measurements#car'), iri('https://example.org/measurements#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_input(iri('https://example.org/measurements#amplifier'), iri('https://example.org/measurements#gain'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/DeciB'), 20.0, iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'https://w3id.org/cdt/dimensionless', 'default_graph')`
- `qu_input(iri('https://example.org/measurements#table'), iri('https://example.org/measurements#length'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('https://example.org/measurements#cubit'), 4.0, iri('http://qudt.org/vocab/unit/M'), 'm', 'https://w3id.org/cdt/length', 'default_graph')`
- `qu_input(iri('https://example.org/measurements#room'), iri('https://example.org/measurements#temperature'), bnode('quantities-qudt-md.ttl', 'b1'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), iri('http://qudt.org/vocab/unit/DEG_F'), 68.0, iri('http://qudt.org/vocab/unit/K'), 'K', 'https://w3id.org/cdt/temperature', 'default_graph')`

### `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', F1)`

- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', _32, H1, I1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 0.2777777777777778, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', J1, K1)`

No answers.

### `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', L1)`

- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', _38, N1, O1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', P1, Q1)`

No answers.

### `srl_make('double', 10.0, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(10.0, S1)`

- `srl_float_value(10.0, 10.0)`

### `srl_float_operand(10.0)`

Yes.

### `srl_float_lexical(10.0, T1)`

- `srl_float_lexical(10.0, '10.0')`

### `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', F1)`

- `qu_ratio(20.0, iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 100.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', _46, V1, W1)`

No answers.

### `qu_log(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', X1, Y1)`

- `qu_log(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 10.0, 0.1)`

### `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', L1)`

- `qu_from_ratio(100.0, iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', 100.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', _51, A2, B2)`

- `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', C2, D2)`

No answers.

### `srl_make('double', 100.0, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 100.0, literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(100.0, E2)`

- `srl_float_value(100.0, 100.0)`

### `srl_float_operand(100.0)`

Yes.

### `srl_float_lexical(100.0, F2)`

- `srl_float_lexical(100.0, '100.0')`

### `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', F1)`

- `qu_ratio(4.0, iri('https://example.org/measurements#cubit'), 'default_graph', 2.0)`

### `qu_unit(iri('https://example.org/measurements#cubit'), 'default_graph', _58, H2, I2)`

- `qu_unit(iri('https://example.org/measurements#cubit'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'), 0.5, 0.0)`

### `qu_float(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), J2)`

- `qu_float(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 0.5)`

### `rv_valid(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')))`

Yes.

### `rv_datatype(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), K2)`

- `rv_datatype(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

### `rv_valid_as(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/2001/XMLSchema#decimal'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#decimal', '0.5')`

Yes.

### `srl_decimal_text('0.5', _63)`

- `srl_decimal_text('0.5', decimal(5, 1))`

### `srl_decimal_sign('', 5, M2)`

- `srl_decimal_sign('', 5, 5)`

### `srl_num(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), _65, O2)`

- `srl_num(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), 'decimal', decimal(5, 1))`

### `srl_read_number('decimal', '0.5', P2)`

- `srl_read_number('decimal', '0.5', decimal(5, 1))`

### `srl_decimal_text('0.5', Q2)`

- `srl_decimal_text('0.5', decimal(5, 1))`

### `srl_float_value(decimal(5, 1), R2)`

- `srl_float_value(decimal(5, 1), 0.5)`

### `srl_float_operand(decimal(5, 1))`

No.

### `srl_decimal_lexical(decimal(5, 1), S2)`

- `srl_decimal_lexical(decimal(5, 1), '0.5')`

### `srl_decimal_normal(decimal(5, 1), decimal(T2, U2))`

- `srl_decimal_normal(decimal(5, 1), decimal(5, 1))`

### `srl_decimal_normal_(5, 1, V2, W2)`

- `srl_decimal_normal_(5, 1, 5, 1)`

### `srl_point('5', 1, 0, X2)`

- `srl_point('5', 1, 0, '0.5')`

### `srl_zeros(0, Y2)`

- `srl_zeros(0, '')`

### `srl_decimal_prefix(5, Z2)`

- `srl_decimal_prefix(5, '')`

### `qu_offset(iri('https://example.org/measurements#cubit'), 'default_graph', A3)`

- `qu_offset(iri('https://example.org/measurements#cubit'), 'default_graph', 0.0)`

### `qu_log(iri('https://example.org/measurements#cubit'), 'default_graph', B3, C3)`

No answers.

### `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', L1)`

- `qu_from_ratio(2.0, iri('http://qudt.org/vocab/unit/M'), 'default_graph', 2.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', _81, E3, F3)`

- `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/M'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/M'), 'default_graph', G3, H3)`

No answers.

### `srl_make('double', 2.0, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 2.0, literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(2.0, I3)`

- `srl_float_value(2.0, 2.0)`

### `srl_float_operand(2.0)`

Yes.

### `srl_float_lexical(2.0, J3)`

- `srl_float_lexical(2.0, '2.0')`

### `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', F1)`

- `qu_ratio(68.0, iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', 293.15000000000003)`

### `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', _88, L3, M3)`

- `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 0.5555555555555556, 459.67)`

### `qu_custom(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', N3, O3)`

No answers.

### `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', L1)`

- `qu_from_ratio(293.15000000000003, iri('http://qudt.org/vocab/unit/K'), 'default_graph', 293.15000000000003)`

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', _93, Q3, R3)`

- `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/K'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/K'), 'default_graph', S3, T3)`

No answers.

### `srl_make('double', 293.15000000000003, literal(R1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 293.15000000000003, literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(293.15000000000003, U3)`

- `srl_float_value(293.15000000000003, 293.15000000000003)`

### `srl_float_operand(293.15000000000003)`

Yes.

### `srl_float_lexical(293.15000000000003, V3)`

- `srl_float_lexical(293.15000000000003, '293.15000000000003')`

### `qu_source(W3, iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), X3, Y3)`

- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), 'default_graph')`

### `qu_source(Z3, iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), A4, B4)`

- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`
- `qu_source(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), 'default_graph')`

### `qu_generic('https://w3id.org/cdt/speed')`

No.

### `qu_parsed('36 km/h', C4, 'default_graph', D4)`

- `qu_parsed('36 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 36.0)`

### `qu_token('km/h', E4, 'default_graph')`

- `qu_token('km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

### `srl_str(literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('km/h', datatype('http://www.w3.org/2001/XMLSchema#string')))`

No.

### `srl_text(literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')), 'km/h')`

No.

### `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), F4, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', _110)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', H4, _112, _113)`

- `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 0.2777777777777778, 0.0)`

### `qu_log(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', _114, _115)`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://www.w3.org/2002/07/owl#sameAs'), M4, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), N4, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), O4, 'default_graph')`

No answers.

### `rdf(P4, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

No answers.

### `rdf(Q4, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

No answers.

### `qu_datatype(R4, 'https://w3id.org/cdt/speed', _122, _123, 'default_graph')`

- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`

### `qu_profile(U4, 'https://w3id.org/cdt/speed', V4, W4, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`

No.

### `qu_profile(X4, Y4, Z4, A5, 'default_graph')`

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

### `qu_contract(iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`

Yes.

### `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), B5, C5, D5, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', E5)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), _135, _136)`

- `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 1.0, 0.0)`

### `qu_generic('https://w3id.org/cdt/dimensionless')`

No.

### `qu_parsed('20 dB', C4, 'default_graph', D4)`

- `qu_parsed('20 dB', iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 20.0)`

### `qu_token('dB', H5, 'default_graph')`

- `qu_token('dB', iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`

### `srl_str(literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('dB', datatype('http://www.w3.org/2001/XMLSchema#string')))`

No.

### `srl_text(literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')), 'dB')`

No.

### `qu_align(iri('http://qudt.org/vocab/unit/DeciB'), I5, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/DeciB'), iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', _139)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', K5, _141, _142)`

No answers.

### `qu_log(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', _143, _144)`

- `qu_log(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', 10.0, 0.1)`

### `rdf(iri('http://qudt.org/vocab/unit/DeciB'), iri('http://www.w3.org/2002/07/owl#sameAs'), P5, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/DeciB'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), Q5, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/DeciB'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), R5, 'default_graph')`

No answers.

### `rdf(S5, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`

No answers.

### `rdf(T5, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph')`

No answers.

### `qu_datatype(R4, 'https://w3id.org/cdt/dimensionless', _122, _123, 'default_graph')`

- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'https://w3id.org/cdt/dimensionless', iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'default_graph')`

### `qu_profile(U5, 'https://w3id.org/cdt/dimensionless', V5, W5, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'https://w3id.org/cdt/dimensionless', iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'default_graph')`

### `qu_contract(iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'default_graph')`

Yes.

### `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), B5, C5, D5, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#DimensionlessProfile'), 'https://w3id.org/cdt/dimensionless', iri('http://qudt.org/vocab/unit/UNITLESS'), '1', 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', E5)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/DeciB'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'))`

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'), _153, _154)`

- `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H0T0D1'), 1.0, 0.0)`

### `qu_log(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', _155, _156)`

No answers.

### `qu_generic('http://www.w3.org/2001/XMLSchema#string')`

No.

### `qu_parsed('cb', C4, 'default_graph', D4)`

No answers.

### `qu_generic('http://www.w3.org/2001/XMLSchema#decimal')`

No.

### `qu_parsed('0.5', C4, 'default_graph', D4)`

No answers.

### `qu_generic('https://w3id.org/cdt/length')`

No.

### `qu_parsed('4 cb', C4, 'default_graph', D4)`

- `qu_parsed('4 cb', iri('https://example.org/measurements#cubit'), 'default_graph', 4.0)`

### `qu_token('cb', B6, 'default_graph')`

- `qu_token('cb', iri('https://example.org/measurements#cubit'), 'default_graph')`

### `srl_str(literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')), literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Yes.

### `srl_text(literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')), 'cb')`

Yes.

### `qu_align(iri('https://example.org/measurements#cubit'), C6, 'default_graph')`

- `qu_align(iri('https://example.org/measurements#cubit'), iri('https://example.org/measurements#cubit'), 'default_graph')`

### `qu_dimension(iri('https://example.org/measurements#cubit'), 'default_graph', _159)`

- `qu_dimension(iri('https://example.org/measurements#cubit'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'))`

### `qu_unit(iri('https://example.org/measurements#cubit'), 'default_graph', E6, _161, _162)`

- `qu_unit(iri('https://example.org/measurements#cubit'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'), 0.5, 0.0)`

### `qu_log(iri('https://example.org/measurements#cubit'), 'default_graph', _163, _164)`

No answers.

### `rdf(iri('https://example.org/measurements#cubit'), iri('http://www.w3.org/2002/07/owl#sameAs'), J6, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/measurements#cubit'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), K6, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/measurements#cubit'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), L6, 'default_graph')`

No answers.

### `rdf(M6, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('https://example.org/measurements#cubit'), 'default_graph')`

No answers.

### `rdf(N6, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('https://example.org/measurements#cubit'), 'default_graph')`

No answers.

### `qu_datatype(R4, 'https://w3id.org/cdt/length', _122, _123, 'default_graph')`

- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'https://w3id.org/cdt/length', iri('http://qudt.org/vocab/unit/M'), 'm', 'default_graph')`

### `qu_profile(O6, 'https://w3id.org/cdt/length', P6, Q6, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'https://w3id.org/cdt/length', iri('http://qudt.org/vocab/unit/M'), 'm', 'default_graph')`

### `qu_contract(iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'default_graph')`

Yes.

### `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), B5, C5, D5, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#LengthProfile'), 'https://w3id.org/cdt/length', iri('http://qudt.org/vocab/unit/M'), 'm', 'default_graph')`

### `qu_dimension(iri('https://example.org/measurements#cubit'), 'default_graph', E5)`

- `qu_dimension(iri('https://example.org/measurements#cubit'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'))`

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'), _173, _174)`

- `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'), 1.0, 0.0)`

### `rdf(literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('quantities-qudt-md.ttl', 'b1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

Yes.

### `rdf(bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/numericValue'), T6, 'default_graph')`

- `rdf(bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/numericValue'), 68, 'default_graph')`

### `rdf(bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/unit'), U6, 'default_graph')`

- `rdf(bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### `qu_float(68, V6)`

- `qu_float(68, 68.0)`

### `rv_valid(68)`

Yes.

### `rv_datatype(68, W6)`

- `rv_datatype(68, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(68, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_num(68, _179, Y6)`

- `srl_num(68, 'integer', 68)`

### `srl_float_value(68, Z6)`

- `srl_float_value(68, 68.0)`

### `srl_float_operand(68)`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/DEG_F'), A7, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', _183)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', C7, _185, _186)`

- `qu_unit(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 0.5555555555555556, 459.67)`

### `qu_log(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', _187, _188)`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://www.w3.org/2002/07/owl#sameAs'), H7, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), I7, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/DEG_F'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), J7, 'default_graph')`

No answers.

### `rdf(K7, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

No answers.

### `rdf(L7, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', M7)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

### `qu_selected(iri('https://example.org/measurements#temperature'), N7, O7, P7, Q7, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

- `qu_selected(iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

### `qu_default(R7, S7, T7, U7, iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

- `qu_default(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), 'https://w3id.org/cdt/temperature', iri('http://qudt.org/vocab/unit/K'), 'K', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _203, _204)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _205, _206)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _207, _208)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _209, _210)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _211, _212)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _213, _214)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC2'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _215, _216)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _217, _218)`

- `qu_unit(iri('http://qudt.org/vocab/unit/K'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 1.0, 0.0)`

### `qu_ambiguous(iri('https://eyereasoner.github.io/eyemind/qudt#TemperatureProfile'), iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), 'default_graph')`

No.

### `qu_profile(L8, _220, N8, _222, 'default_graph')`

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

### `qu_unit(iri('http://qudt.org/vocab/unit/PA'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _223, _224)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/J'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _225, _226)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/W'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _227, _228)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _229, _230)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/A'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _231, _232)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/MOL'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _233, _234)`

No answers.

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'))`

No.

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloGM-PER-M3'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L0I0M0H1T0D0'), _235, _236)`

No answers.

### `rdf(iri('http://qudt.org/schema/qudt/QuantityValue'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(68, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('cb', datatype('http://www.w3.org/2001/XMLSchema#string')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('0.5', datatype('http://www.w3.org/2001/XMLSchema#decimal')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T0D0'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `qu_unit_target(iri('https://example.org/measurements#temperature'), iri('http://qudt.org/vocab/unit/DEG_F'), D9, E9, 'default_graph')`

No answers.

### `qu_resolved(iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

Yes.

### `qu_align(iri('http://qudt.org/vocab/unit/DEG_F'), _239, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/DEG_F'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### `rdf(G9, iri('http://qudt.org/schema/qudt/numericValue'), H9, I9)`

- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/numericValue'), 68, 'default_graph')`

### md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

Yes.

### md:value(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?J9)

- md:value(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 10.0e0)

### md:made(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?K9)

- md:made(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 10.0e0)

### md:read(float, "10.0", ?L9)

- md:read(float, "10.0", 10.0e0)

### md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')])`)

Yes.

### md:value(`literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?J9)

- md:value(`literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 100.0e0)

### md:made(`literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?M9)

- md:made(`literal('100.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 100.0e0)

### md:read(float, "100.0", ?N9)

- md:read(float, "100.0", 100.0e0)

### md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')])`)

Yes.

### md:value(`literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?J9)

- md:value(`literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 2.0e0)

### md:made(`literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?O9)

- md:made(`literal('2.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 2.0e0)

### md:read(float, "2.0", ?P9)

- md:read(float, "2.0", 2.0e0)

### md:resource(`skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')])`)

Yes.

### md:value(`literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?J9)

- md:value(`literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 293.15000000000003e0)

### md:made(`literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?Q9)

- md:made(`literal('293.15000000000003', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 293.15000000000003e0)

### md:read(float, "293.15000000000003", ?R9)

- md:read(float, "293.15000000000003", 293.15000000000003e0)

### md:resource(`bnode('quantities-qudt-md.ttl', 'b1')`)

Yes.

### md:value(68, ?J9)

- md:value(68, 68)

### md:made(68, ?S9)

- md:made(68, 68)

### `ent_report(T9, iri('http://qudt.org/schema/qudt/numericValue'), U9, V9)`

No answers.

### `rdf(W9, iri('http://qudt.org/schema/qudt/unit'), X9, Y9)`

- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#car'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/measurements#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#amplifier'), 'default_graph', '100.0 1', 'https://w3id.org/cdt/dimensionless', '100.0', iri('http://qudt.org/vocab/unit/UNITLESS'), iri('https://example.org/measurements#gain'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('20 dB', datatype('https://w3id.org/cdt/dimensionless')), iri('http://qudt.org/vocab/unit/DeciB')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/UNITLESS'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#table'), 'default_graph', '2.0 m', 'https://w3id.org/cdt/length', '2.0', iri('http://qudt.org/vocab/unit/M'), iri('https://example.org/measurements#length'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('4 cb', datatype('https://w3id.org/cdt/length')), iri('https://example.org/measurements#cubit')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M'), 'default_graph')`
- `rdf(skolem(916, 'B', [iri('https://example.org/measurements#room'), 'default_graph', '293.15000000000003 K', 'https://w3id.org/cdt/temperature', '293.15000000000003', iri('http://qudt.org/vocab/unit/K'), iri('https://example.org/measurements#temperature'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/vocab/unit/DEG_F')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/K'), 'default_graph')`
- `rdf(bnode('quantities-qudt-md.ttl', 'b1'), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/DEG_F'), 'default_graph')`

### md:value(<http://qudt.org/vocab/unit/M-PER-SEC>, ?Z9)

- md:value(<http://qudt.org/vocab/unit/M-PER-SEC>, <http://qudt.org/vocab/unit/M-PER-SEC>)

### md:made(<http://qudt.org/vocab/unit/M-PER-SEC>, ?A10)

- md:made(<http://qudt.org/vocab/unit/M-PER-SEC>, <http://qudt.org/vocab/unit/M-PER-SEC>)

### md:value(<http://qudt.org/vocab/unit/UNITLESS>, ?Z9)

- md:value(<http://qudt.org/vocab/unit/UNITLESS>, <http://qudt.org/vocab/unit/UNITLESS>)

### md:made(<http://qudt.org/vocab/unit/UNITLESS>, ?B10)

- md:made(<http://qudt.org/vocab/unit/UNITLESS>, <http://qudt.org/vocab/unit/UNITLESS>)

### md:value([metre], ?Z9)

- md:value([metre], [metre])

### md:made([metre], ?C10)

- md:made([metre], [metre])

### md:value([kelvin], ?Z9)

- md:value([kelvin], [kelvin])

### md:made([kelvin], ?D10)

- md:made([kelvin], [kelvin])

### md:value(<http://qudt.org/vocab/unit/DEG_F>, ?Z9)

- md:value(<http://qudt.org/vocab/unit/DEG_F>, <http://qudt.org/vocab/unit/DEG_F>)

### md:made(<http://qudt.org/vocab/unit/DEG_F>, ?E10)

- md:made(<http://qudt.org/vocab/unit/DEG_F>, <http://qudt.org/vocab/unit/DEG_F>)

### `ent_report(F10, iri('http://qudt.org/schema/qudt/unit'), G10, H10)`

No answers.

### question 2(?I10, ?J10)

- question 2([room], 20)

### celsius(?K10, ?L10)

- celsius([room], 20)

### si(?M10, ?N10, [kelvin])

- si([room], 293.15000000000003e0, [kelvin])

### md:ordered(293.15000000000003e0)

Yes.

### md:number(293.15000000000003e0)

Yes.

### md:is(?O10, `round(sub(293.15000000000003, decimal(27315, 2)))`)

- md:is(20, `round(sub(293.15000000000003, decimal(27315, 2)))`)

### md:eval(`round(sub(293.15000000000003, decimal(27315, 2)))`, ?P10)

- md:eval(`round(sub(293.15000000000003, decimal(27315, 2)))`, 20)

### md:eval\_args(\[`sub(293.15000000000003, decimal(27315, 2))`\], ?Q10)

- md:eval\_args(\[`sub(293.15000000000003, decimal(27315, 2))`\], \[20.000000000000057e0\])

### md:eval(`sub(293.15000000000003, decimal(27315, 2))`, ?R10)

- md:eval(`sub(293.15000000000003, decimal(27315, 2))`, 20.000000000000057e0)

### md:eval\_args(\[293.15000000000003e0, 273.15\], ?S10)

- md:eval\_args(\[293.15000000000003e0, 273.15\], \[293.15000000000003e0, 273.15\])

### md:apply(sub, \[293.15000000000003e0, 273.15\], ?T10)

- md:apply(sub, \[293.15000000000003e0, 273.15\], 20.000000000000057e0)

### md:floats(\[293.15000000000003e0, 273.15\], \[?U10, ?V10\])

- md:floats(\[293.15000000000003e0, 273.15\], \[293.15000000000003e0, 273.15e0\])

### md:floats(\[273.15\], \[?W10\])

- md:floats(\[273.15\], \[273.15e0\])

### md:float(273.15, ?X10)

- md:float(273.15, 273.15e0)

### md:srl\_float\_value(273.15, ?Y10)

- md:srl\_float\_value(273.15, 273.15e0)

### md:srl\_float\_operand(273.15)

No.

### md:srl\_decimal\_lexical(273.15, ?Z10)

- md:srl\_decimal\_lexical(273.15, "273.15")

### md:srl\_decimal\_normal(273.15, `decimal(A11, B11)`)

- md:srl\_decimal\_normal(273.15, 273.15)

### md:srl\_decimal\_normal\_(27315, 2, ?C11, ?D11)

- md:srl\_decimal\_normal\_(27315, 2, 27315, 2)

### md:srl\_point("27315", 5, 3, ?E11)

- md:srl\_point("27315", 5, 3, "273.15")

### md:srl\_decimal\_prefix(27315, ?F11)

- md:srl\_decimal\_prefix(27315, "")

### md:floats("\[\]", "\[\]")

Yes.

### md:apply(round, \[20.000000000000057e0\], ?G11)

- md:apply(round, \[20.000000000000057e0\], 20)

### question 3(?H11)

- question 3(2)

### tables(?I11)

- tables(2)

### si([table], ?J11, [metre])

- si([table], 2.0e0, [metre])

### md:number(2.0e0)

Yes.

### md:is(?K11, `round(div(4, 2.0))`)

- md:is(2, `round(div(4, 2.0))`)

### md:eval(`round(div(4, 2.0))`, ?L11)

- md:eval(`round(div(4, 2.0))`, 2)

### md:eval\_args(\[`div(4, 2.0)`\], ?M11)

- md:eval\_args(\[`div(4, 2.0)`\], \[2.0e0\])

### md:eval(`div(4, 2.0)`, ?N11)

- md:eval(`div(4, 2.0)`, 2.0e0)

### md:eval\_args(\[4, 2.0e0\], ?O11)

- md:eval\_args(\[4, 2.0e0\], \[4, 2.0e0\])

### md:apply(div, \[4, 2.0e0\], ?P11)

- md:apply(div, \[4, 2.0e0\], 2.0e0)

### md:floats(\[4, 2.0e0\], \[?Q11, ?R11\])

- md:floats(\[4, 2.0e0\], \[4.0e0, 2.0e0\])

### md:float(4, ?S11)

- md:float(4, 4.0e0)

### md:floats(\[2.0e0\], \[?T11\])

- md:floats(\[2.0e0\], \[2.0e0\])

### md:apply(round, \[2.0e0\], ?U11)

- md:apply(round, \[2.0e0\], 2)

### check 1 holds(?V11, ?W11)

- check 1 holds([room], 20)

### md:number(20)

Yes.

### md:compare(eq, `round(add(div(struct('md:native', mul(20, 9), [20]), 5), 32))`, 68)

Yes.

### md:eval(`round(add(div(struct('md:native', mul(20, 9), [20]), 5), 32))`, ?X11)

- md:eval(`round(add(div(struct('md:native', mul(20, 9), [20]), 5), 32))`, 68)

### md:eval\_args(\[`add(div(struct('md:native', mul(20, 9), [20]), 5), 32)`\], ?Y11)

- md:eval\_args(\[`add(div(struct('md:native', mul(20, 9), [20]), 5), 32)`\], \[68\])

### md:eval(`add(div(struct('md:native', mul(20, 9), [20]), 5), 32)`, ?Z11)

- md:eval(`add(div(struct('md:native', mul(20, 9), [20]), 5), 32)`, 68)

### md:eval\_args(\[`div(struct('md:native', mul(20, 9), [20]), 5)`, 32\], ?A12)

- md:eval\_args(\[`div(struct('md:native', mul(20, 9), [20]), 5)`, 32\], \[36, 32\])

### md:eval(`div(struct('md:native', mul(20, 9), [20]), 5)`, ?B12)

- md:eval(`div(struct('md:native', mul(20, 9), [20]), 5)`, 36)

### md:eval\_args(\[md:native(`mul(20, 9)`, \[20\]), 5\], ?C12)

- md:eval\_args(\[md:native(`mul(20, 9)`, \[20\]), 5\], \[180, 5\])

### md:eval(md:native(`mul(20, 9)`, \[20\]), ?D12)

- md:eval(md:native(`mul(20, 9)`, \[20\]), 180)

### md:all\_native(\[20\])

Yes.

### md:apply(div, \[180, 5\], ?E12)

- md:apply(div, \[180, 5\], 36)

### md:calculate(div, \[180, 5\], ?F12)

- md:calculate(div, \[180, 5\], 36)

### md:srl\_calculate(div, `decimal(180, 0)`, `decimal(5, 0)`, `decimal(G12, H12)`)

- md:srl\_calculate(div, `decimal(180, 0)`, `decimal(5, 0)`, `decimal(36, 0)`)

### md:srl\_decimal\_places(1, 36, ?I12)

- md:srl\_decimal\_places(1, 36, 0)

### md:srl\_decimal\_factors(1, 2, 0, ?J12, ?K12)

- md:srl\_decimal\_factors(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 2, 0, ?L12, ?M12)

- md:srl\_decimal\_factors\_(1, 2, 0, 1, 0)

### md:srl\_decimal\_factors(1, 5, 0, ?N12, ?O12)

- md:srl\_decimal\_factors(1, 5, 0, 1, 0)

### md:srl\_decimal\_factors\_(1, 5, 0, ?P12, ?Q12)

- md:srl\_decimal\_factors\_(1, 5, 0, 1, 0)

### md:srl\_decimal\_precision(1, 36, 1, 0, 0, ?R12)

- md:srl\_decimal\_precision(1, 36, 1, 0, 0, 0)

### md:srl\_decimal\_round(36, 0, 1, ?S12)

- md:srl\_decimal\_round(36, 0, 1, 36)

### md:srl\_decimal\_round\_(-1, 36, ?T12)

- md:srl\_decimal\_round\_(-1, 36, 36)

### md:srl\_decimal\_quotient\_sign(180, 5, 36, ?U12)

- md:srl\_decimal\_quotient\_sign(180, 5, 36, 36)

### md:srl\_float\_operand(`decimal(180, 0)`)

No.

### md:shortest(36, 0, ?V12)

- md:shortest(36, 0, 36)

### md:apply(add, \[36, 32\], ?W12)

- md:apply(add, \[36, 32\], 68)

### md:calculate(add, \[36, 32\], ?X12)

- md:calculate(add, \[36, 32\], 68)

### md:shortest(68, 0, ?Y12)

- md:shortest(68, 0, 68)

### md:apply(round, \[68\], ?Z12)

- md:apply(round, \[68\], 68)

### md:calculate(round, \[68\], ?A13)

- md:calculate(round, \[68\], 68)

### md:order(68, 68, ?B13)

- md:order(68, 68, "=")

### md:srl\_compare(68, 68, ?C13)

- md:srl\_compare(68, 68, "=")

### check 1 fails(?D13, ?E13)

No answers.

### check 1 holds([room], 20)

Yes.

### check 2 holds(?F13, ?G13, ?H13)

- check 2 holds([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)
- check 2 holds([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)
- check 2 holds([table], 2.0e0, [metre])
- check 2 holds([room], 293.15000000000003e0, [kelvin])

### si([car], ?I13, ?J13)

- si([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

### md:count(\[\[10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>\]\], ?K13)

- md:count(\[\[10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>\]\], 1)

### md:compare(eq, 1, 1)

Yes.

### md:order(1, 1, ?L13)

- md:order(1, 1, "=")

### md:srl\_compare(1, 1, ?M13)

- md:srl\_compare(1, 1, "=")

### text([car], ?N13)

- text([car], 10.0 m/s)

### md:count(\[10.0 m/s\], ?O13)

- md:count(\[10.0 m/s\], 1)

### si([amplifier], ?I13, ?J13)

- si([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)

### md:count(\[\[100.0e0, <http://qudt.org/vocab/unit/UNITLESS>\]\], ?K13)

- md:count(\[\[100.0e0, <http://qudt.org/vocab/unit/UNITLESS>\]\], 1)

### text([amplifier], ?N13)

- text([amplifier], 100.0 1)

### md:count(\[100.0 1\], ?O13)

- md:count(\[100.0 1\], 1)

### si([table], ?I13, ?J13)

- si([table], 2.0e0, [metre])

### md:count(\[\[2.0e0, [metre]\]\], ?K13)

- md:count(\[\[2.0e0, [metre]\]\], 1)

### text([table], ?N13)

- text([table], 2.0 m)

### md:count(\[2.0 m\], ?O13)

- md:count(\[2.0 m\], 1)

### si([room], ?I13, ?J13)

- si([room], 293.15000000000003e0, [kelvin])

### md:count(\[\[293.15000000000003e0, [kelvin]\]\], ?K13)

- md:count(\[\[293.15000000000003e0, [kelvin]\]\], 1)

### text([room], ?N13)

- text([room], 293.15000000000003 K)

### md:count(\[293.15000000000003 K\], ?O13)

- md:count(\[293.15000000000003 K\], 1)

### `rdf(P13, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), Q13, R13)`

- `rdf(iri('https://example.org/measurements#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(iri('https://example.org/measurements#amplifier'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless')), 'default_graph')`
- `rdf(iri('https://example.org/measurements#table'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('2.0 m', datatype('https://w3id.org/cdt/length')), 'default_graph')`
- `rdf(iri('https://example.org/measurements#room'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature')), 'default_graph')`

### md:value(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, ?S13)

- md:value(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 10.0 m/s)

### md:made(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, ?T13)

- md:made(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 10.0 m/s)

### md:value(`literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`, ?S13)

- md:value(`literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`, 100.0 1)

### md:made(`literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`, ?U13)

- md:made(`literal('100.0 1', datatype('https://w3id.org/cdt/dimensionless'))`, 100.0 1)

### md:value(`literal('2.0 m', datatype('https://w3id.org/cdt/length'))`, ?S13)

- md:value(`literal('2.0 m', datatype('https://w3id.org/cdt/length'))`, 2.0 m)

### md:made(`literal('2.0 m', datatype('https://w3id.org/cdt/length'))`, ?V13)

- md:made(`literal('2.0 m', datatype('https://w3id.org/cdt/length'))`, 2.0 m)

### md:value(`literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`, ?S13)

- md:value(`literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`, 293.15000000000003 K)

### md:made(`literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`, ?W13)

- md:made(`literal('293.15000000000003 K', datatype('https://w3id.org/cdt/temperature'))`, 293.15000000000003 K)

### `ent_report(X13, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), Y13, Z13)`

No answers.

### check 2 fails(?A14, ?B14, ?C14)

No answers.

### check 2 holds([car], 10.0e0, <http://qudt.org/vocab/unit/M-PER-SEC>)

Yes.

### check 2 holds([amplifier], 100.0e0, <http://qudt.org/vocab/unit/UNITLESS>)

Yes.

### check 2 holds([table], 2.0e0, [metre])

Yes.

### check 2 holds([room], 293.15000000000003e0, [kelvin])

Yes.

### text([car], 10.0 m/s)

Yes.

### celsius([room], 20)

Yes.

### text([amplifier], 100.0 1)

Yes.

### text([table], 2.0 m)

Yes.

### tables(2)

Yes.

[car]: https://example.org/measurements#car
[amplifier]: https://example.org/measurements#amplifier
[table]: https://example.org/measurements#table
[metre]: http://qudt.org/vocab/unit/M
[room]: https://example.org/measurements#room
[kelvin]: http://qudt.org/vocab/unit/K
[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[numeric value]: http://qudt.org/schema/qudt/numericValue
[unit]: http://qudt.org/schema/qudt/unit
[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
