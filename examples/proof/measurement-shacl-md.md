# Proof in Logic Markdown

## Answers

### speed(?thing, ?value)

- speed([bicycle], 10.0e0)
- speed([car], 15.0e0)

### fast(?thing, ?text)

- fast([car], Speed must be at most 10 m/s.)

### fine(?thing)

- fine([bicycle])

### allowed(?kmh)

- allowed(36)

## Check results

### fast(?thing, ?text)

- [x] fast([car], Speed must be at most 10 m/s.)

### fine(?thing)

- [x] fine([bicycle])

## Steps

### question 1([bicycle], 10.0e0)

Clause 6, line 47:

?thing = [bicycle], ?value = 10.0e0

- speed([bicycle], 10.0e0)

### speed([bicycle], 10.0e0)

Clause 1, line 19:

?thing = [bicycle], ?quantity = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?value = 10.0e0

- converted([bicycle], `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- number(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)

### converted([bicycle], `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

Clause 252, line 10:

`S` = [bicycle], `O` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `G` = default\_graph, `V` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- [bicycle] [normalized quantity] `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`
- md:resource([bicycle])
- md:value(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### [bicycle] [normalized quantity] `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`

Clause 917:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `L` = 36 km/h, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#SpeedProfile>, `_0` = <http://qudt.org/vocab/unit/M-PER-SEC>, `_1` = m/s, `Specific` = "https://w3id.org/cdt/speed", `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0>

- `ent_base(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- not `qu_generic('https://w3id.org/cdt/speed')`
- `qu_parsed('36 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 36.0)`
- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_contract(iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`
- `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### `qu_parsed('36 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 36.0)`

Clause 912:

`L` = 36 km/h, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `G` = default\_graph, `V` = 36.0e0, `_0` = 36 km/h, `N` = "36", `Token` = km/h, `Local` = <http://qudt.org/vocab/unit/KiloM-PER-HR>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '36 km/h', ['36 km/h', '36', 'km/h'])`
- `float64('parse', '36', 0, 36.0)`
- `is_float(36.0)`
- `qu_token('km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

### `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

Clause 897:

`U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `G` = default\_graph, `_0` = <http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0>

- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### number(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)

Clause 254, line 11:

`S` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `O` = `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 10.0e0

- `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- md:value(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 10.0e0)

### `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### question 1([car], 15.0e0)

Clause 6, line 47:

?thing = [car], ?value = 15.0e0

- speed([car], 15.0e0)

### speed([car], 15.0e0)

Clause 1, line 19:

?thing = [car], ?quantity = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?value = 15.0e0

- converted([car], `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- number(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 15.0e0)

### converted([car], `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

Clause 252, line 10:

`S` = [car], `O` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `G` = default\_graph, `V` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- [car] [normalized quantity] `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`
- md:resource([car])
- md:value(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### [car] [normalized quantity] `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`

Clause 917:

`S` = [car], `P` = <https://example.org/readings#speed>, `L` = 54 km/h, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `Profile` = <https://eyereasoner.github.io/eyemind/qudt#SpeedProfile>, `_0` = <http://qudt.org/vocab/unit/M-PER-SEC>, `_1` = m/s, `Specific` = "https://w3id.org/cdt/speed", `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `Dim` = <http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0>

- `ent_base(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- not `qu_generic('https://w3id.org/cdt/speed')`
- `qu_parsed('54 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 54.0)`
- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_contract(iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`
- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`
- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`
- `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### `qu_parsed('54 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 54.0)`

Clause 912:

`L` = 54 km/h, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `G` = default\_graph, `V` = 54.0e0, `_0` = 54 km/h, `N` = "54", `Token` = km/h, `Local` = <http://qudt.org/vocab/unit/KiloM-PER-HR>

- `regex_find('^\\s*([+-]?(?:[0-9]+(?:\\.[0-9]*)?\u007c\\.[0-9]+)(?:[eE][+-]?[0-9]+)?)\\s+(.+?)\\s*$', '54 km/h', ['54 km/h', '54', 'km/h'])`
- `float64('parse', '54', 0, 54.0)`
- `is_float(54.0)`
- `qu_token('km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

### number(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 15.0e0)

Clause 254, line 11:

`S` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `O` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `G` = default\_graph, `V` = 15.0e0

- `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- md:resource(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- md:value(`literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 15.0e0)

### `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### [bicycle] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('10.0 m/s', datatype('https://w3id.org/cdt/ucum'))`

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### [bicycle] [normalized literal] `literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/M-PER-SEC>

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#speed>

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceUnit> <http://qudt.org/vocab/unit/KiloM-PER-HR>

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### [car] <https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral> `literal('15.0 m/s', datatype('https://w3id.org/cdt/ucum'))`

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### [car] [normalized literal] `literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://qudt.org/schema/qudt/QuantityValue>

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <http://qudt.org/schema/qudt/unit> <http://qudt.org/vocab/unit/M-PER-SEC>

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceProperty> <https://example.org/readings#speed>

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceUnit> <http://qudt.org/vocab/unit/KiloM-PER-HR>

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`

Clause 929:

`B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `G` = default\_graph

- `qu_source(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### `qu_source(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

Clause 927:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `Q` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 36.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 10.0e0, `N` = 10.0e0, `Digits` = "10.0", `Cs` = \["1", "0", ".", "0"\], `L` = "10.0", `A` = "10.0 ", `Lexical` = 10.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`
- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`
- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(10.0, ['1', '0', '.', '0'])`
- `atom_chars('10.0', ['1', '0', '.', '0'])`
- `atom_concat('10.0', ' ', '10.0 ')`
- `atom_concat('10.0 ', 'm/s', '10.0 m/s')`

### `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral> `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`

Clause 929:

`B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `G` = default\_graph

- `qu_source(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### `qu_source(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

Clause 927:

`S` = [car], `P` = <https://example.org/readings#speed>, `Q` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`, `Kind` = <https://eyereasoner.github.io/eyemind/qudt#sourceLiteral>, `U` = <http://qudt.org/vocab/unit/KiloM-PER-HR>, `V` = 54.0e0, `T` = <http://qudt.org/vocab/unit/M-PER-SEC>, `Code` = m/s, `DT` = "https://w3id.org/cdt/speed", `G` = default\_graph, `R` = 15.0e0, `N` = 15.0e0, `Digits` = "15.0", `Cs` = \["1", "5", ".", "0"\], `L` = "15.0", `A` = "15.0 ", `Lexical` = 15.0 m/s, `B` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`
- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`
- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `number_chars(15.0, ['1', '5', '.', '0'])`
- `atom_chars('15.0', ['1', '5', '.', '0'])`
- `atom_concat('15.0', ' ', '15.0 ')`
- `atom_concat('15.0 ', 'm/s', '15.0 m/s')`

### `skolem(964, 'Report', ['default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationReport>

Clause 966:

`Report` = `skolem(964, 'Report', ['default_graph'])`, `G` = default\_graph

- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`

### `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`

Clause 964:

`G` = default\_graph, `Report` = `skolem(964, 'Report', ['default_graph'])`

- `ent_graph('default_graph')`

### `ent_graph('default_graph')`

Clause 294:

`S` = [bicycle], `P` = <https://example.org/readings#speed>, `O` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`, `G` = default\_graph

- [bicycle] <https://example.org/readings#speed> `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`

### [bicycle] <https://example.org/readings#speed> `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`

Clause 264.

### `skolem(964, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#conforms> `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`

Clause 968:

`Report` = `skolem(964, 'Report', ['default_graph'])`, `G` = default\_graph

- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`
- `sh_any('default_graph')`

### `sh_any('default_graph')`

Clause 965:

`G` = default\_graph, `_0` = <https://example.org/readings#LimitShape>, `_1` = [car], `_2` = `bnode('measurement-shacl-md.ttl', 'list1')`, `_3` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `_4` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `_5` = sh\_none, `I` = sh\_c\_3, `_6` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_violation(iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`
- `sh_disallowed(iri('http://www.w3.org/ns/shacl#Violation'))`

### `sh_violation(iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

Clause 1131:

`F` = [car], `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3

- `sh_focus_1(iri('https://example.org/readings#car'), sh_via(0, iri('https://example.org/readings#car'), 'sh_target'))`
- `sh_issue_1(iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3')`

### `sh_focus_1(iri('https://example.org/readings#car'), sh_via(0, iri('https://example.org/readings#car'), 'sh_target'))`

Clause 1099:

`F` = [car], `X` = sh\_target, `V` = [car]

- `sh_focus_0(iri('https://example.org/readings#car'), 'sh_target')`
- `sh_values_0(iri('https://example.org/readings#car'), iri('https://example.org/readings#car'))`

### `sh_focus_0(iri('https://example.org/readings#car'), 'sh_target')`

Clause 1095:

`F` = [car]

- `sh_target_0(iri('https://example.org/readings#car'))`

### `sh_target_0(iri('https://example.org/readings#car'))`

Clause 1093:

`F` = [car], `_0` = `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`

- [car] <https://example.org/readings#speed> `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`
- `ent_resource(iri('https://example.org/readings#car'))`

### [car] <https://example.org/readings#speed> `literal('54 km/h', datatype('https://w3id.org/cdt/speed'))`

Clause 265.

### `sh_issue_1(iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3')`

Clause 1128:

`F` = [car], `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

- `sh_values_1(iri('https://example.org/readings#car'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- not `sh_bound_1_0(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_values_1(iri('https://example.org/readings#car'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Clause 1108:

`F` = [car], `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

- `sh_path_0(iri('https://example.org/readings#car'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_path_0(iri('https://example.org/readings#car'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Clause 1107:

`X` = [car], `V1` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `Y` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

- `sh_path_1(iri('https://example.org/readings#car'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`
- `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_path_1(iri('https://example.org/readings#car'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

Clause 1105:

`X` = [car], `Y` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- [car] [normalized quantity] `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`
- `ent_resource(iri('https://example.org/readings#car'))`

### `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Clause 1106:

`X` = `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `Y` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

- `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- `ent_resource(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

### `skolem(964, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#result> `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`

Clause 971:

`Result` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(964, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

Clause 970:

`S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Result` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`

- `sh_violation(iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationResult>

Clause 971:

`Result` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(964, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` [focus node] [car]

Clause 971:

`Result` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(964, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceShape> <https://example.org/readings#LimitShape>

Clause 971:

`Result` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(964, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceConstraintComponent> <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>

Clause 971:

`Result` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(964, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultSeverity> <http://www.w3.org/ns/shacl#Violation>

Clause 971:

`Result` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Report` = `skolem(964, 'Report', ['default_graph'])`, `Severity` = <http://www.w3.org/ns/shacl#Violation>

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_3', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultPath> `bnode('measurement-shacl-md.ttl', 'list1')`

Clause 972:

`R` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `bnode('measurement-shacl-md.ttl', 'list1')` \!= sh\_none

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#value> `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

Clause 973:

`R` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))` \!= sh\_none

### `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` [result message] `literal('Speed must be at most 10 m/s.', lang('en'))`

Clause 974:

`R` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `S` = <https://example.org/readings#LimitShape>, `F` = [car], `P` = `bnode('measurement-shacl-md.ttl', 'list1')`, `V` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `C` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `K` = sh\_none, `I` = sh\_c\_3, `X` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `Message` = `literal('Speed must be at most 10 m/s.', lang('en'))`

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_constraint_message('sh_c_3', literal('Speed must be at most 10 m/s.', lang('en')))`

### `bnode('measurement-shacl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> [normalized quantity]

Clause 975:

`_0` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `_1` = <https://example.org/readings#LimitShape>, `_2` = [car], `Path` = `bnode('measurement-shacl-md.ttl', 'list1')`, `_3` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `_4` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `_5` = sh\_none, `_6` = sh\_c\_3, `_7` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `S` = `bnode('measurement-shacl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = [normalized quantity]

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_path_statement(bnode('measurement-shacl-md.ttl', 'list1'), bnode('measurement-shacl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), 'default_graph')`

### `bnode('measurement-shacl-md.ttl', 'list1')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> `bnode('measurement-shacl-md.ttl', 'list2')`

Clause 975:

`_0` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `_1` = <https://example.org/readings#LimitShape>, `_2` = [car], `Path` = `bnode('measurement-shacl-md.ttl', 'list1')`, `_3` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `_4` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `_5` = sh\_none, `_6` = sh\_c\_3, `_7` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `S` = `bnode('measurement-shacl-md.ttl', 'list1')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = `bnode('measurement-shacl-md.ttl', 'list2')`

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_path_statement(bnode('measurement-shacl-md.ttl', 'list1'), bnode('measurement-shacl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), bnode('measurement-shacl-md.ttl', 'list2'), 'default_graph')`

### `bnode('measurement-shacl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#first> [numeric value]

Clause 975:

`_0` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `_1` = <https://example.org/readings#LimitShape>, `_2` = [car], `Path` = `bnode('measurement-shacl-md.ttl', 'list1')`, `_3` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `_4` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `_5` = sh\_none, `_6` = sh\_c\_3, `_7` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `S` = `bnode('measurement-shacl-md.ttl', 'list2')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#first>, `O` = [numeric value]

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_path_statement(bnode('measurement-shacl-md.ttl', 'list1'), bnode('measurement-shacl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://qudt.org/schema/qudt/numericValue'), 'default_graph')`

### `bnode('measurement-shacl-md.ttl', 'list2')` <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest> <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

Clause 975:

`_0` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `_1` = <https://example.org/readings#LimitShape>, `_2` = [car], `Path` = `bnode('measurement-shacl-md.ttl', 'list1')`, `_3` = `literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, `_4` = <http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent>, `_5` = sh\_none, `_6` = sh\_c\_3, `_7` = `sh_via(0, iri('https://example.org/readings#car'), 'sh_target')`, `G` = default\_graph, `S` = `bnode('measurement-shacl-md.ttl', 'list2')`, `P` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#rest>, `O` = <http://www.w3.org/1999/02/22-rdf-syntax-ns#nil>

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`
- `sh_path_statement(bnode('measurement-shacl-md.ttl', 'list1'), bnode('measurement-shacl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `sh_focus_0(iri('https://example.org/readings#bicycle'), 'sh_target')`

Clause 1095:

`F` = [bicycle]

- `sh_target_0(iri('https://example.org/readings#bicycle'))`

### `sh_target_0(iri('https://example.org/readings#bicycle'))`

Clause 1093:

`F` = [bicycle], `_0` = `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`

- [bicycle] <https://example.org/readings#speed> `literal('36 km/h', datatype('https://w3id.org/cdt/speed'))`
- `ent_resource(iri('https://example.org/readings#bicycle'))`

### `sh_focus_1(iri('https://example.org/readings#bicycle'), sh_via(0, iri('https://example.org/readings#bicycle'), 'sh_target'))`

Clause 1099:

`F` = [bicycle], `X` = sh\_target, `V` = [bicycle]

- `sh_focus_0(iri('https://example.org/readings#bicycle'), 'sh_target')`
- `sh_values_0(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#bicycle'))`

### `sh_path_0(iri('https://example.org/readings#bicycle'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Clause 1107:

`X` = [bicycle], `V1` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `Y` = `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

- `sh_path_1(iri('https://example.org/readings#bicycle'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`
- `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_path_1(iri('https://example.org/readings#bicycle'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

Clause 1105:

`X` = [bicycle], `Y` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`

- [bicycle] [normalized quantity] `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`
- `ent_resource(iri('https://example.org/readings#bicycle'))`

### `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Clause 1106:

`X` = `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `Y` = `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`

- `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])` [numeric value] `literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`
- `ent_resource(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

### question 2([car], Speed must be at most 10 m/s.)

Clause 8, line 48:

?thing = [car], ?text = Speed must be at most 10 m/s.

- fast([car], Speed must be at most 10 m/s.)

### fast([car], Speed must be at most 10 m/s.)

Clause 2, line 24:

?result = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, ?thing = [car], ?text = Speed must be at most 10 m/s.

- focus(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, [car])
- message(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, Speed must be at most 10 m/s.)

### focus(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, [car])

Clause 259, line 13:

`S` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `O` = [car], `G` = default\_graph, `V` = [car]

- `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` [focus node] [car]
- md:resource(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`)
- md:value([car], [car])

### message(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, Speed must be at most 10 m/s.)

Clause 261, line 14:

`S` = `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, `O` = `literal('Speed must be at most 10 m/s.', lang('en'))`, `G` = default\_graph, `V` = Speed must be at most 10 m/s.

- `skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])` [result message] `literal('Speed must be at most 10 m/s.', lang('en'))`
- md:resource(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`)
- md:value(`literal('Speed must be at most 10 m/s.', lang('en'))`, Speed must be at most 10 m/s.)

### question 3([bicycle])

Clause 10, line 49:

?thing = [bicycle]

- fine([bicycle])

### fine([bicycle])

Clause 4, line 33:

?thing = [bicycle], ?value = 10.0e0

- speed([bicycle], 10.0e0)
- not flagged([bicycle])

### flagged([car])

Clause 3, line 29:

?thing = [car], ?text = Speed must be at most 10 m/s.

- fast([car], Speed must be at most 10 m/s.)

### question 4(36)

Clause 12, line 50:

?kmh = 36

- allowed(36)

### allowed(36)

Clause 5, line 40:

?shape = <https://example.org/readings#LimitShape>, ?most = 10, ?kmh = 36

- limit(<https://example.org/readings#LimitShape>, 10)
- ?most must be a number
- 36 = 10 \* 3.6

### limit(<https://example.org/readings#LimitShape>, 10)

Clause 262, line 15:

`S` = <https://example.org/readings#LimitShape>, `O` = 10, `G` = default\_graph, `V` = 10

- <https://example.org/readings#LimitShape> [at most] 10
- md:resource(<https://example.org/readings#LimitShape>)
- md:value(10, 10)

### <https://example.org/readings#LimitShape> [at most] 10

Clause 275.

### check 1 holds([car], Speed must be at most 10 m/s.)

Clause 14, line 56:

?thing = [car], ?text = Speed must be at most 10 m/s., ?value = 15.0e0

- fast([car], Speed must be at most 10 m/s.)
- speed([car], 15.0e0)
- ?value must be a number or a date
- 15.0e0 \> 10

### check 2 holds([bicycle])

Clause 18, line 61:

?thing = [bicycle], ?value = 10.0e0

- fine([bicycle])
- speed([bicycle], 10.0e0)
- ?value must be a number or a date
- 10.0e0 \<= 10

### text([bicycle], 10.0 m/s)

Clause 256, line 12:

`S` = [bicycle], `O` = `literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, `G` = default\_graph, `V` = 10.0 m/s

- [bicycle] [normalized literal] `literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`
- md:resource([bicycle])
- md:value(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 10.0 m/s)

### text([car], 15.0 m/s)

Clause 256, line 12:

`S` = [car], `O` = `literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`, `G` = default\_graph, `V` = 15.0 m/s

- [car] [normalized literal] `literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`
- md:resource([car])
- md:value(`literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 15.0 m/s)

## Derived facts

### question 1(?A, ?B)

- question 1([bicycle], 10.0e0)
- question 1([car], 15.0e0)

### speed(?A, ?B)

- speed([bicycle], 10.0e0)
- speed([car], 15.0e0)

### converted(?A, ?B)

- converted([bicycle], `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- converted([car], `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### number(?A, ?B)

- number(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)
- number(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 15.0e0)

### `rdf(A, B, C, D)`

- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#speed'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('15.0 m/s', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('15.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#speed'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### `ent_report(A, B, C, D)`

- `ent_report(skolem(964, 'Report', ['default_graph']), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationReport'), 'default_graph')`
- `ent_report(skolem(964, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#conforms'), literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean')), 'default_graph')`
- `ent_report(skolem(964, 'Report', ['default_graph']), iri('http://www.w3.org/ns/shacl#result'), skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/ns/shacl#ValidationResult'), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/readings#car'), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceShape'), iri('https://example.org/readings#LimitShape'), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#sourceConstraintComponent'), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultSeverity'), iri('http://www.w3.org/ns/shacl#Violation'), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultPath'), bnode('measurement-shacl-md.ttl', 'list1'), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#value'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('Speed must be at most 10 m/s.', lang('en')), 'default_graph')`
- `ent_report(bnode('measurement-shacl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), 'default_graph')`
- `ent_report(bnode('measurement-shacl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), bnode('measurement-shacl-md.ttl', 'list2'), 'default_graph')`
- `ent_report(bnode('measurement-shacl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://qudt.org/schema/qudt/numericValue'), 'default_graph')`
- `ent_report(bnode('measurement-shacl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`

### `qu_input(A, B, C, D, E, F, G, H, I, J)`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`

### `qu_source(A, B, C, D)`

- `qu_source(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `qu_source(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### `sh_report(A, B)`

- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`

### `sh_violation(A, B, C, D, E, F, G, H, I)`

- `sh_violation(iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

### `sh_result(A, B, C, D, E, F, G, H, I, J)`

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

### `ent_graph(A)`

- `ent_graph('default_graph')`

### `sh_focus_0(A, B)`

- `sh_focus_0(iri('https://example.org/readings#bicycle'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/readings#car'), 'sh_target')`

### `sh_focus_1(A, B)`

- `sh_focus_1(iri('https://example.org/readings#bicycle'), sh_via(0, iri('https://example.org/readings#bicycle'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/readings#car'), sh_via(0, iri('https://example.org/readings#car'), 'sh_target'))`

### `sh_path_0(A, B)`

- `sh_path_0(iri('https://example.org/readings#bicycle'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `sh_path_0(iri('https://example.org/readings#car'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_target_0(A)`

- `sh_target_0(iri('https://example.org/readings#bicycle'))`
- `sh_target_0(iri('https://example.org/readings#car'))`

### `sh_target_1(A)`

No answers.

### `sh_path_1(A, B)`

- `sh_path_1(iri('https://example.org/readings#bicycle'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`
- `sh_path_1(iri('https://example.org/readings#car'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

### `sh_path_2(A, B)`

- `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`
- `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### question 2(?A, ?B)

- question 2([car], Speed must be at most 10 m/s.)

### fast(?A, ?B)

- fast([car], Speed must be at most 10 m/s.)

### focus(?A, ?B)

- focus(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, [car])

### message(?A, ?B)

- message(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, Speed must be at most 10 m/s.)

### question 3(?A)

- question 3([bicycle])

### fine(?A)

- fine([bicycle])

### flagged(?A)

- flagged([car])

### question 4(?A)

- question 4(36)

### allowed(?A)

- allowed(36)

### limit(?A, ?B)

- limit(<https://example.org/readings#LimitShape>, 10)

### check 1 holds(?A, ?B)

- check 1 holds([car], Speed must be at most 10 m/s.)

### check 1 fails(?A, ?B)

No answers.

### check 2 holds(?A)

- check 2 holds([bicycle])

### check 2 fails(?A)

No answers.

### text(?A, ?B)

- text([bicycle], 10.0 m/s)
- text([car], 15.0 m/s)

## Calls

### question 1(?A, ?B)

- question 1([bicycle], 10.0e0)
- question 1([car], 15.0e0)

### speed(?C, ?D)

- speed([bicycle], 10.0e0)
- speed([car], 15.0e0)

### converted(?E, ?F)

- converted([bicycle], `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)
- converted([car], `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### number(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?G)

- number(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 10.0e0)

### number(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?G)

- number(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, 15.0e0)

### `rdf(H, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), I, J)`

- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`

### md:resource([bicycle])

Yes.

### md:value(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?K)

- md:value(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### md:made(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?L)

- md:made(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### md:resource([car])

Yes.

### md:value(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?K)

- md:value(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### md:made(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, ?M)

- md:made(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`, `skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

### `ent_report(N, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), O, P)`

No answers.

### `qu_input(Q, R, S, T, U, V, W, X, Y, Z)`

- `qu_input(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 36.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`
- `qu_input(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 54.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'https://w3id.org/cdt/speed', 'default_graph')`

### `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', A1)`

- `qu_ratio(36.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 10.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', _27, C1, D1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 0.2777777777777778, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', E1, F1)`

No answers.

### `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', G1)`

- `qu_from_ratio(10.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 10.0)`

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', _33, I1, J1)`

- `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 1.0, 0.0)`

### `qu_custom(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`

No.

### `qu_log(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', K1, L1)`

No answers.

### `srl_make('double', 10.0, literal(M1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 10.0, literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(10.0, N1)`

- `srl_float_value(10.0, 10.0)`

### `srl_float_operand(10.0)`

Yes.

### `srl_float_lexical(10.0, O1)`

- `srl_float_lexical(10.0, '10.0')`

### `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', A1)`

- `qu_ratio(54.0, iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 15.0)`

### `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', G1)`

- `qu_from_ratio(15.0, iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', 15.0)`

### `srl_make('double', 15.0, literal(M1, datatype('http://www.w3.org/2001/XMLSchema#double')))`

- `srl_make('double', 15.0, literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `srl_float_value(15.0, P1)`

- `srl_float_value(15.0, 15.0)`

### `srl_float_operand(15.0)`

Yes.

### `srl_float_lexical(15.0, Q1)`

- `srl_float_lexical(15.0, '15.0')`

### `qu_source(R1, iri('https://eyereasoner.github.io/eyemind/qudt#sourceQuantity'), S1, T1)`

No answers.

### `qu_source(U1, iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), V1, W1)`

- `qu_source(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `qu_source(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### `qu_generic('https://w3id.org/cdt/speed')`

No.

### `qu_parsed('36 km/h', X1, 'default_graph', Y1)`

- `qu_parsed('36 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 36.0)`

### `qu_token('km/h', Z1, 'default_graph')`

- `qu_token('km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

### `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), A2, 'default_graph')`

- `qu_align(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', _53)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', C2, _55, _56)`

- `qu_unit(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 0.2777777777777778, 0.0)`

### `qu_log(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', _57, _58)`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://www.w3.org/2002/07/owl#sameAs'), H2, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('http://www.w3.org/2004/02/skos/core#exactMatch'), I2, 'default_graph')`

No answers.

### `rdf(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), iri('https://eyereasoner.github.io/eyemind/qudt#alignedQudtUnit'), J2, 'default_graph')`

No answers.

### `rdf(K2, iri('http://www.w3.org/2002/07/owl#sameAs'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

No answers.

### `rdf(L2, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`

No answers.

### `qu_datatype(M2, 'https://w3id.org/cdt/speed', _65, _66, 'default_graph')`

- `qu_datatype(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`

### `qu_profile(P2, 'https://w3id.org/cdt/speed', Q2, R2, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`

### `qu_custom_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`

No.

### `qu_profile(S2, T2, U2, V2, 'default_graph')`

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

### `qu_contract(iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'default_graph')`

Yes.

### `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), W2, X2, Y2, 'default_graph')`

- `qu_profile(iri('https://eyereasoner.github.io/eyemind/qudt#SpeedProfile'), 'https://w3id.org/cdt/speed', iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'm/s', 'default_graph')`

### `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', Z2)`

- `qu_dimension(iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

### `qu_dimension(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'))`

Yes.

### `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), _78, _79)`

- `qu_unit(iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph', iri('http://qudt.org/vocab/dimensionvector/A0E0L1I0M0H0T-1D0'), 1.0, 0.0)`

### `qu_parsed('54 km/h', X1, 'default_graph', Y1)`

- `qu_parsed('54 km/h', iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph', 54.0)`

### `rdf(literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/readings#speed'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://example.org/readings#LimitShape'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('measurement-shacl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://qudt.org/schema/qudt/numericValue'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(bnode('measurement-shacl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(1, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(10, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `rdf(literal('Speed must be at most 10 m/s.', lang('en')), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`

No.

### `sh_report(C3, D3)`

- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`

### `sh_any('default_graph')`

Yes.

### `sh_violation(_82, _83, _84, _85, _86, _87, K3, _89, 'default_graph')`

- `sh_violation(iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

### `sh_result(M3, N3, O3, P3, Q3, R3, S3, T3, U3, V3)`

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

### `sh_report(W3, 'default_graph')`

- `sh_report(skolem(964, 'Report', ['default_graph']), 'default_graph')`

### `sh_result(_101, _102, _103, A4, _105, _106, _107, _108, _109, G4)`

- `sh_result(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

### `sh_result(H4, _112, _113, _114, _115, _116, source(N4), _118, _119, Q4)`

No answers.

### `sh_result(_121, _122, _123, _124, _125, _126, source(X4), _128, _129, A5)`

No answers.

### `sh_result(B5, _132, _133, _134, _135, _136, sparql(H5, _138, _139), _140, _141, M5)`

No answers.

### `sh_result(_143, _144, _145, _146, _147, _148, sparql(T5, _150, _151), _152, _153, Y5)`

No answers.

### `sh_result(Z5, _156, _157, _158, _159, _160, sparql(_161, _162, H6), _164, _165, K6)`

No answers.

### `ent_graph(L6)`

- `ent_graph('default_graph')`

### `rdf(M6, N6, O6, P6)`

- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#speed'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedUcumLiteral'), literal('15.0 m/s', datatype('https://w3id.org/cdt/ucum')), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('15.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://qudt.org/schema/qudt/QuantityValue'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/unit'), iri('http://qudt.org/vocab/unit/M-PER-SEC'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceProperty'), iri('https://example.org/readings#speed'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceUnit'), iri('http://qudt.org/vocab/unit/KiloM-PER-HR'), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(iri('https://example.org/readings#SpeedShape'), iri('http://www.w3.org/ns/shacl#targetSubjectsOf'), iri('https://example.org/readings#speed'), 'default_graph')`
- `rdf(iri('https://example.org/readings#SpeedShape'), iri('http://www.w3.org/ns/shacl#property'), iri('https://example.org/readings#LimitShape'), 'default_graph')`
- `rdf(bnode('measurement-shacl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), 'default_graph')`
- `rdf(bnode('measurement-shacl-md.ttl', 'list1'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), bnode('measurement-shacl-md.ttl', 'list2'), 'default_graph')`
- `rdf(bnode('measurement-shacl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#first'), iri('http://qudt.org/schema/qudt/numericValue'), 'default_graph')`
- `rdf(bnode('measurement-shacl-md.ttl', 'list2'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#rest'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#nil'), 'default_graph')`
- `rdf(iri('https://example.org/readings#LimitShape'), iri('http://www.w3.org/ns/shacl#path'), bnode('measurement-shacl-md.ttl', 'list1'), 'default_graph')`
- `rdf(iri('https://example.org/readings#LimitShape'), iri('http://www.w3.org/ns/shacl#minCount'), 1, 'default_graph')`
- `rdf(iri('https://example.org/readings#LimitShape'), iri('http://www.w3.org/ns/shacl#maxCount'), 1, 'default_graph')`
- `rdf(iri('https://example.org/readings#LimitShape'), iri('http://www.w3.org/ns/shacl#maxInclusive'), 10, 'default_graph')`
- `rdf(iri('https://example.org/readings#LimitShape'), iri('http://www.w3.org/ns/shacl#message'), literal('Speed must be at most 10 m/s.', lang('en')), 'default_graph')`

### `sh_focus_0(Q6, R6)`

- `sh_focus_0(iri('https://example.org/readings#bicycle'), 'sh_target')`
- `sh_focus_0(iri('https://example.org/readings#car'), 'sh_target')`

### `sh_focus_1(S6, T6)`

- `sh_focus_1(iri('https://example.org/readings#bicycle'), sh_via(0, iri('https://example.org/readings#bicycle'), 'sh_target'))`
- `sh_focus_1(iri('https://example.org/readings#car'), sh_via(0, iri('https://example.org/readings#car'), 'sh_target'))`

### `sh_issue_1(iri('https://example.org/readings#bicycle'), U6, V6, W6, X6, Y6)`

No answers.

### `sh_values_1(iri('https://example.org/readings#bicycle'), Z6)`

- `sh_values_1(iri('https://example.org/readings#bicycle'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_path_0(iri('https://example.org/readings#bicycle'), A7)`

- `sh_path_0(iri('https://example.org/readings#bicycle'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `ent_count([literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))], B7)`

- `ent_count([literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))], 1)`

### `ent_count([], C7)`

- `ent_count([], 0)`

### `sh_bound_1_0(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Yes.

### `rv_order(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, '<')`

No.

### `rv_valid(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Yes.

### `rv_datatype(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), D7)`

- `rv_datatype(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/2001/XMLSchema#double'))`

### `rv_valid_as(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/2001/XMLSchema#double'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#double', '10.0')`

Yes.

### `rv_binary_range('http://www.w3.org/2001/XMLSchema#double', '10.0')`

Yes.

### `rv_valid(10)`

Yes.

### `rv_datatype(10, E7)`

- `rv_datatype(10, iri('http://www.w3.org/2001/XMLSchema#integer'))`

### `rv_valid_as(10, iri('http://www.w3.org/2001/XMLSchema#integer'))`

Yes.

### `srl_pair(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, _187, G7, H7)`

- `srl_pair(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, 'double', 10.0, 10.0)`

### `srl_num(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), I7, J7)`

- `srl_num(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'double', 10.0)`

### `srl_read_number('double', '10.0', K7)`

- `srl_read_number('double', '10.0', 10.0)`

### `srl_num(10, L7, M7)`

- `srl_num(10, 'integer', 10)`

### `srl_promote('double', 'integer', N7)`

- `srl_promote('double', 'integer', 'double')`

### `srl_numeric_value('double', 10.0, O7)`

- `srl_numeric_value('double', 10.0, 10.0)`

### `srl_numeric_value('double', 10, P7)`

- `srl_numeric_value('double', 10, 10.0)`

### `srl_float_value(10, Q7)`

- `srl_float_value(10, 10.0)`

### `srl_float_operand(10)`

Yes.

### `srl_value_compare(10.0, 10.0, '<')`

No.

### `rv_text_value(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), R7)`

No answers.

### `rv_temporal(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), S7, T7, U7)`

No answers.

### `rv_order(literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, '=')`

Yes.

### `srl_value_compare(10.0, 10.0, '=')`

Yes.

### `sh_issue_1(iri('https://example.org/readings#car'), U6, V6, W6, X6, Y6)`

- `sh_issue_1(iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3')`

### `sh_values_1(iri('https://example.org/readings#car'), V7)`

- `sh_values_1(iri('https://example.org/readings#car'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_path_0(iri('https://example.org/readings#car'), W7)`

- `sh_path_0(iri('https://example.org/readings#car'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `ent_count([literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))], X7)`

- `ent_count([literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))], 1)`

### `sh_bound_1_0(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

No.

### `rv_order(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, '<')`

No.

### `rv_valid(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

Yes.

### `rv_datatype(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), Y7)`

- `rv_datatype(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/2001/XMLSchema#double'))`

### `rv_valid_as(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/2001/XMLSchema#double'))`

Yes.

### `rv_lexical('http://www.w3.org/2001/XMLSchema#double', '15.0')`

Yes.

### `rv_binary_range('http://www.w3.org/2001/XMLSchema#double', '15.0')`

Yes.

### `srl_pair(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, _207, A8, B8)`

- `srl_pair(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, 'double', 15.0, 10.0)`

### `srl_num(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), C8, D8)`

- `srl_num(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'double', 15.0)`

### `srl_read_number('double', '15.0', E8)`

- `srl_read_number('double', '15.0', 15.0)`

### `srl_numeric_value('double', 15.0, F8)`

- `srl_numeric_value('double', 15.0, 15.0)`

### `srl_value_compare(15.0, 10.0, '<')`

No.

### `rv_text_value(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), G8)`

No answers.

### `rv_temporal(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), H8, I8, J8)`

No answers.

### `rv_order(literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 10, '=')`

No.

### `srl_value_compare(15.0, 10.0, '=')`

No.

### `sh_target_0(K8)`

- `sh_target_0(iri('https://example.org/readings#bicycle'))`
- `sh_target_0(iri('https://example.org/readings#car'))`

### `rdf(L8, iri('https://example.org/readings#speed'), _220, 'default_graph')`

- `rdf(iri('https://example.org/readings#bicycle'), iri('https://example.org/readings#speed'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://example.org/readings#speed'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### `ent_resource(iri('https://example.org/readings#bicycle'))`

Yes.

### `ent_resource(iri('https://example.org/readings#car'))`

Yes.

### `rdf(N8, iri('http://www.w3.org/ns/shacl#shape'), iri('https://example.org/readings#SpeedShape'), 'default_graph')`

No answers.

### `sh_target_1(O8)`

No answers.

### `rdf(P8, iri('http://www.w3.org/ns/shacl#shape'), iri('https://example.org/readings#LimitShape'), 'default_graph')`

No answers.

### `sh_path_1(Q8, R8)`

- `sh_path_1(iri('https://example.org/readings#bicycle'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`
- `sh_path_1(iri('https://example.org/readings#car'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

### `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), S8)`

- `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), S8)`

- `sh_path_2(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')))`

### `rdf(T8, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), U8, 'default_graph')`

- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity'), skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), 'default_graph')`

### `rdf(V8, iri('http://qudt.org/schema/qudt/numericValue'), W8, 'default_graph')`

- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`

### `ent_resource(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

Yes.

### `ent_resource(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]))`

Yes.

### `sh_violation(X8, Y8, Z8, A9, B9, C9, D9, E9, F9)`

- `sh_violation(iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph')`

### `rdf(G9, iri('http://qudt.org/schema/qudt/numericValue'), H9, I9)`

- `rdf(skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`
- `rdf(skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')]), iri('http://qudt.org/schema/qudt/numericValue'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), 'default_graph')`

### md:resource(`skolem(927, 'B', [iri('https://example.org/readings#bicycle'), 'default_graph', '10.0 m/s', 'https://w3id.org/cdt/speed', '10.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('36 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

Yes.

### md:value(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?J9)

- md:value(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 10.0e0)

### md:made(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?K9)

- md:made(`literal('10.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 10.0e0)

### md:read(float, "10.0", ?L9)

- md:read(float, "10.0", 10.0e0)

### md:resource(`skolem(927, 'B', [iri('https://example.org/readings#car'), 'default_graph', '15.0 m/s', 'https://w3id.org/cdt/speed', '15.0', iri('http://qudt.org/vocab/unit/M-PER-SEC'), iri('https://example.org/readings#speed'), iri('https://eyereasoner.github.io/eyemind/qudt#sourceLiteral'), literal('54 km/h', datatype('https://w3id.org/cdt/speed')), iri('http://qudt.org/vocab/unit/KiloM-PER-HR')])`)

Yes.

### md:value(`literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?J9)

- md:value(`literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 15.0e0)

### md:made(`literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, ?M9)

- md:made(`literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double'))`, 15.0e0)

### md:read(float, "15.0", ?N9)

- md:read(float, "15.0", 15.0e0)

### `ent_report(O9, iri('http://qudt.org/schema/qudt/numericValue'), P9, Q9)`

No answers.

### question 2(?R9, ?S9)

- question 2([car], Speed must be at most 10 m/s.)

### fast(?T9, ?U9)

- fast([car], Speed must be at most 10 m/s.)

### focus(?V9, ?W9)

- focus(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, [car])

### message(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, ?X9)

- message(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`, Speed must be at most 10 m/s.)

### `rdf(Y9, iri('http://www.w3.org/ns/shacl#focusNode'), Z9, A10)`

No answers.

### `ent_report(B10, iri('http://www.w3.org/ns/shacl#focusNode'), C10, D10)`

- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#focusNode'), iri('https://example.org/readings#car'), 'default_graph')`

### md:resource(`skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph'])`)

Yes.

### md:value([car], ?E10)

- md:value([car], [car])

### md:made([car], ?F10)

- md:made([car], [car])

### `rdf(G10, iri('http://www.w3.org/ns/shacl#resultMessage'), H10, I10)`

No answers.

### `ent_report(J10, iri('http://www.w3.org/ns/shacl#resultMessage'), K10, L10)`

- `ent_report(skolem(970, 'Result', [iri('https://example.org/readings#LimitShape'), iri('https://example.org/readings#car'), bnode('measurement-shacl-md.ttl', 'list1'), literal('15.0', datatype('http://www.w3.org/2001/XMLSchema#double')), iri('http://www.w3.org/ns/shacl#MaxInclusiveConstraintComponent'), 'sh_none', 'sh_c_3', sh_via(0, iri('https://example.org/readings#car'), 'sh_target'), 'default_graph']), iri('http://www.w3.org/ns/shacl#resultMessage'), literal('Speed must be at most 10 m/s.', lang('en')), 'default_graph')`

### md:value(`literal('Speed must be at most 10 m/s.', lang('en'))`, ?M10)

- md:value(`literal('Speed must be at most 10 m/s.', lang('en'))`, Speed must be at most 10 m/s.)

### question 3(?N10)

- question 3([bicycle])

### fine(?O10)

- fine([bicycle])

### flagged([bicycle])

No.

### flagged([car])

Yes.

### question 4(?P10)

- question 4(36)

### allowed(?Q10)

- allowed(36)

### limit(?R10, ?S10)

- limit(<https://example.org/readings#LimitShape>, 10)

### md:number(10)

Yes.

### md:is(?T10, `mul(10, decimal(36, 1))`)

- md:is(36, `mul(10, decimal(36, 1))`)

### md:eval(`mul(10, decimal(36, 1))`, ?U10)

- md:eval(`mul(10, decimal(36, 1))`, 36)

### md:eval\_args(\[10, 3.6\], ?V10)

- md:eval\_args(\[10, 3.6\], \[10, 3.6\])

### md:apply(mul, \[10, 3.6\], ?W10)

- md:apply(mul, \[10, 3.6\], 36)

### md:calculate(mul, \[10, 3.6\], ?X10)

- md:calculate(mul, \[10, 3.6\], 36)

### md:shortest(360, 1, ?Y10)

- md:shortest(360, 1, 36)

### md:shortest(36, 0, ?Z10)

- md:shortest(36, 0, 36)

### `rdf(A11, iri('http://www.w3.org/ns/shacl#maxInclusive'), B11, C11)`

- `rdf(iri('https://example.org/readings#LimitShape'), iri('http://www.w3.org/ns/shacl#maxInclusive'), 10, 'default_graph')`

### md:resource(<https://example.org/readings#LimitShape>)

Yes.

### md:value(10, ?D11)

- md:value(10, 10)

### md:made(10, ?E11)

- md:made(10, 10)

### `ent_report(F11, iri('http://www.w3.org/ns/shacl#maxInclusive'), G11, H11)`

No answers.

### check 1 holds(?I11, ?J11)

- check 1 holds([car], Speed must be at most 10 m/s.)

### speed([car], ?K11)

- speed([car], 15.0e0)

### md:ordered(15.0e0)

Yes.

### md:number(15.0e0)

Yes.

### md:compare(gt, 15.0e0, 10)

Yes.

### md:order(15.0e0, 10, ?L11)

- md:order(15.0e0, 10, "\>")

### md:floats(\[15.0e0, 10\], \[?M11, ?N11\])

- md:floats(\[15.0e0, 10\], \[15.0e0, 10.0e0\])

### md:floats(\[10\], \[?O11\])

- md:floats(\[10\], \[10.0e0\])

### md:float(10, ?P11)

- md:float(10, 10.0e0)

### md:floats("\[\]", "\[\]")

Yes.

### md:srl\_compare(15.0e0, 10.0e0, ?Q11)

- md:srl\_compare(15.0e0, 10.0e0, "\>")

### check 1 fails(?R11, ?S11)

No answers.

### check 1 holds([car], Speed must be at most 10 m/s.)

Yes.

### check 2 holds(?T11)

- check 2 holds([bicycle])

### speed([bicycle], ?U11)

- speed([bicycle], 10.0e0)

### md:ordered(10.0e0)

Yes.

### md:number(10.0e0)

Yes.

### md:compare(le, 10.0e0, 10)

Yes.

### md:order(10.0e0, 10, ?V11)

- md:order(10.0e0, 10, "=")

### md:floats(\[10.0e0, 10\], \[?W11, ?X11\])

- md:floats(\[10.0e0, 10\], \[10.0e0, 10.0e0\])

### md:srl\_compare(10.0e0, 10.0e0, ?Y11)

- md:srl\_compare(10.0e0, 10.0e0, "=")

### check 2 fails(?Z11)

No answers.

### check 2 holds([bicycle])

Yes.

### text([car], 15.0 m/s)

Yes.

### `rdf(A12, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), B12, C12)`

- `rdf(iri('https://example.org/readings#bicycle'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('10.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`
- `rdf(iri('https://example.org/readings#car'), iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), literal('15.0 m/s', datatype('https://w3id.org/cdt/speed')), 'default_graph')`

### md:value(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, ?D12)

- md:value(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 10.0 m/s)

### md:made(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, ?E12)

- md:made(`literal('10.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 10.0 m/s)

### md:value(`literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`, ?D12)

- md:value(`literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 15.0 m/s)

### md:made(`literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`, ?F12)

- md:made(`literal('15.0 m/s', datatype('https://w3id.org/cdt/speed'))`, 15.0 m/s)

### `ent_report(G12, iri('https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral'), H12, I12)`

No answers.

### text([bicycle], 10.0 m/s)

Yes.

### fast([car], Speed must be at most 10 m/s.)

Yes.

### fine([bicycle])

Yes.

### allowed(36)

Yes.

[bicycle]: https://example.org/readings#bicycle
[car]: https://example.org/readings#car
[normalized quantity]: https://eyereasoner.github.io/eyemind/qudt#normalizedQuantity
[numeric value]: http://qudt.org/schema/qudt/numericValue
[normalized literal]: https://eyereasoner.github.io/eyemind/qudt#normalizedCdtLiteral
[focus node]: http://www.w3.org/ns/shacl#focusNode
[result message]: http://www.w3.org/ns/shacl#resultMessage
[at most]: http://www.w3.org/ns/shacl#maxInclusive
