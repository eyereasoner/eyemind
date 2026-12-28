# Proof in Logic Markdown

## Answers

### onList(?title)

| title |
| --- |
| Moby Whale |
| Counting Stars |

### waiting(?title, ?reason)

| title | reason |
| --- | --- |
| Rivers of Ice | Name an author. |

## Steps

### question 1(Moby Whale)

Clause 6, line 58:

| ?title |
| --- |
| Moby Whale |

- onList(Moby Whale)

### onList(Moby Whale)

Clause 4, line 43:

| ?book | ?title |
| --- | --- |
| <https://example.org/books#whale> | Moby Whale |

- suitable(<https://example.org/books#whale>)
- title(<https://example.org/books#whale>, Moby Whale)
- not incomplete(<https://example.org/books#whale>)

### suitable(<https://example.org/books#whale>)

Clause 2, line 33:

| ?book | ?topic | ?theme |
| --- | --- | --- |
| <https://example.org/books#whale> | <https://example.org/topics#whales> | [science](https://example.org/topics#science) |

- topic(<https://example.org/books#whale>, <https://example.org/topics#whales>)
- under(<https://example.org/topics#whales>, [science](https://example.org/topics#science))
- theme([science](https://example.org/topics#science))

### topic(<https://example.org/books#whale>, <https://example.org/topics#whales>)

Clause 230, line 18:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#whale> | <https://example.org/topics#whales> | default\_graph | <https://example.org/topics#whales> |

- <https://example.org/books#whale> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#whales>
- md:resource(<https://example.org/books#whale>)
- md:value(<https://example.org/topics#whales>, <https://example.org/topics#whales>)

### <https://example.org/books#whale> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#whales>

Clause 246.

### under(<https://example.org/topics#whales>, [science](https://example.org/topics#science))

Clause 232, line 19:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/topics#whales> | [science](https://example.org/topics#science) | default\_graph | [science](https://example.org/topics#science) |

- <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)
- md:resource(<https://example.org/topics#whales>)
- md:value([science](https://example.org/topics#science), [science](https://example.org/topics#science))

### <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

Clause 842:

| `S` | `M` | `G` | `O` |
| --- | --- | --- | --- |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph | [science](https://example.org/topics#science) |

- <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#biology>
- <https://example.org/topics#biology> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#biology>

Clause 820:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |

- <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#biology>

### <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#biology>

Clause 239.

### <https://example.org/topics#biology> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

Clause 820:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

Clause 238.

### title(<https://example.org/books#whale>, Moby Whale)

Clause 228, line 17:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#whale> | `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph | Moby Whale |

- <https://example.org/books#whale> [title](http://purl.org/dc/terms/title) `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#whale>)
- md:value(`literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Moby Whale)

### <https://example.org/books#whale> [title](http://purl.org/dc/terms/title) `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 244.

### question 1(Counting Stars)

Clause 6, line 58:

| ?title |
| --- |
| Counting Stars |

- onList(Counting Stars)

### onList(Counting Stars)

Clause 4, line 43:

| ?book | ?title |
| --- | --- |
| <https://example.org/books#stars> | Counting Stars |

- suitable(<https://example.org/books#stars>)
- title(<https://example.org/books#stars>, Counting Stars)
- not incomplete(<https://example.org/books#stars>)

### suitable(<https://example.org/books#stars>)

Clause 2, line 33:

| ?book | ?topic | ?theme |
| --- | --- | --- |
| <https://example.org/books#stars> | <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) |

- topic(<https://example.org/books#stars>, <https://example.org/topics#astronomy>)
- under(<https://example.org/topics#astronomy>, [science](https://example.org/topics#science))
- theme([science](https://example.org/topics#science))

### topic(<https://example.org/books#stars>, <https://example.org/topics#astronomy>)

Clause 230, line 18:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#stars> | <https://example.org/topics#astronomy> | default\_graph | <https://example.org/topics#astronomy> |

- <https://example.org/books#stars> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#astronomy>
- md:resource(<https://example.org/books#stars>)
- md:value(<https://example.org/topics#astronomy>, <https://example.org/topics#astronomy>)

### <https://example.org/books#stars> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#astronomy>

Clause 250.

### under(<https://example.org/topics#astronomy>, [science](https://example.org/topics#science))

Clause 232, line 19:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph | [science](https://example.org/topics#science) |

- <https://example.org/topics#astronomy> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)
- md:resource(<https://example.org/topics#astronomy>)
- md:value([science](https://example.org/topics#science), [science](https://example.org/topics#science))

### <https://example.org/topics#astronomy> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

Clause 820:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

### <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

Clause 240.

### title(<https://example.org/books#stars>, Counting Stars)

Clause 228, line 17:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#stars> | `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph | Counting Stars |

- <https://example.org/books#stars> [title](http://purl.org/dc/terms/title) `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#stars>)
- md:value(`literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Counting Stars)

### <https://example.org/books#stars> [title](http://purl.org/dc/terms/title) `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 248.

### suitable(<https://example.org/books#ice>)

Clause 2, line 33:

| ?book | ?topic | ?theme |
| --- | --- | --- |
| <https://example.org/books#ice> | <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) |

- topic(<https://example.org/books#ice>, <https://example.org/topics#glaciers>)
- under(<https://example.org/topics#glaciers>, [science](https://example.org/topics#science))
- theme([science](https://example.org/topics#science))

### topic(<https://example.org/books#ice>, <https://example.org/topics#glaciers>)

Clause 230, line 18:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#ice> | <https://example.org/topics#glaciers> | default\_graph | <https://example.org/topics#glaciers> |

- <https://example.org/books#ice> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#glaciers>
- md:resource(<https://example.org/books#ice>)
- md:value(<https://example.org/topics#glaciers>, <https://example.org/topics#glaciers>)

### <https://example.org/books#ice> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#glaciers>

Clause 253.

### under(<https://example.org/topics#glaciers>, [science](https://example.org/topics#science))

Clause 232, line 19:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph | [science](https://example.org/topics#science) |

- <https://example.org/topics#glaciers> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)
- md:resource(<https://example.org/topics#glaciers>)
- md:value([science](https://example.org/topics#science), [science](https://example.org/topics#science))

### <https://example.org/topics#glaciers> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

Clause 820:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

### <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

Clause 241.

### title(<https://example.org/books#ice>, Rivers of Ice)

Clause 228, line 17:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#ice> | `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph | Rivers of Ice |

- <https://example.org/books#ice> [title](http://purl.org/dc/terms/title) `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#ice>)
- md:value(`literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Rivers of Ice)

### <https://example.org/books#ice> [title](http://purl.org/dc/terms/title) `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 252.

### title(<https://example.org/books#bread>, Bread for Beginners)

Clause 228, line 17:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#bread> | `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph | Bread for Beginners |

- <https://example.org/books#bread> [title](http://purl.org/dc/terms/title) `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(<https://example.org/books#bread>)
- md:value(`literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Bread for Beginners)

### <https://example.org/books#bread> [title](http://purl.org/dc/terms/title) `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 255.

### incomplete(<https://example.org/books#ice>)

Clause 3, line 39:

| ?problem | ?book |
| --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <https://example.org/books#ice> |

- report(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

### report(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)

Clause 235, line 20:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <https://example.org/books#ice> | default\_graph | <https://example.org/books#ice> |

- `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [focus node](http://www.w3.org/ns/shacl#focusNode) <https://example.org/books#ice>
- md:resource(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`)
- md:value(<https://example.org/books#ice>, <https://example.org/books#ice>)

### `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [focus node](http://www.w3.org/ns/shacl#focusNode) <https://example.org/books#ice>

Clause 890:

| `Result` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Report` | `Severity` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#Violation> |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

Clause 889:

| `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Result` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` |

- `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

### `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`

Clause 1033:

| `F` | `X` | `P` | `V` | `C` | `K` | `I` |
| --- | --- | --- | --- | --- | --- | --- |
| <https://example.org/books#ice> | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 |

- `sh_focus_1(iri('https://example.org/books#ice'), sh_via(0, iri('https://example.org/books#ice'), 'sh_target'))`
- `sh_issue_1(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1')`

### `sh_focus_1(iri('https://example.org/books#ice'), sh_via(0, iri('https://example.org/books#ice'), 'sh_target'))`

Clause 1018:

| `F` | `X` | `V` |
| --- | --- | --- |
| <https://example.org/books#ice> | sh\_target | <https://example.org/books#ice> |

- `sh_focus_0(iri('https://example.org/books#ice'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#ice'), iri('https://example.org/books#ice'))`

### `sh_focus_0(iri('https://example.org/books#ice'), 'sh_target')`

Clause 1014:

| `F` |
| --- |
| <https://example.org/books#ice> |

- `sh_target_0(iri('https://example.org/books#ice'))`

### `sh_target_0(iri('https://example.org/books#ice'))`

Clause 1012:

| `F` |
| --- |
| <https://example.org/books#ice> |

- `sh_instance(iri('https://example.org/books#ice'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#ice'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/books#ice> | <https://example.org/books#Book> | default\_graph |

- <https://example.org/books#ice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#ice'))`

### <https://example.org/books#ice> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 251.

### `sh_issue_1(iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1')`

Clause 1030:

| `F` | `V` | `Values` | `N` |
| --- | --- | --- | --- |
| <https://example.org/books#ice> | ?A | "\[\]" | 0 |

- `findall_sorted(A, sh_values_1(iri('https://example.org/books#ice'), A), [])`
- `ent_count([], 0)`
- 0 \< 1

### `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`

Clause 883:

| `G` | `Report` |
| --- | --- |
| default\_graph | `skolem(883, 'Report', ['default_graph'])` |

- `ent_graph('default_graph')`

### `ent_graph('default_graph')`

Clause 294:

| `S` | `P` | `O` | `G` |
| --- | --- | --- | --- |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#broader> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

### topic(<https://example.org/books#bread>, <https://example.org/topics#baking>)

Clause 230, line 18:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/books#bread> | <https://example.org/topics#baking> | default\_graph | <https://example.org/topics#baking> |

- <https://example.org/books#bread> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#baking>
- md:resource(<https://example.org/books#bread>)
- md:value(<https://example.org/topics#baking>, <https://example.org/topics#baking>)

### <https://example.org/books#bread> [subject](http://purl.org/dc/terms/subject) <https://example.org/topics#baking>

Clause 257.

### under(<https://example.org/topics#biology>, [science](https://example.org/topics#science))

Clause 232, line 19:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph | [science](https://example.org/topics#science) |

- <https://example.org/topics#biology> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)
- md:resource(<https://example.org/topics#biology>)
- md:value([science](https://example.org/topics#science), [science](https://example.org/topics#science))

### under(<https://example.org/topics#whales>, <https://example.org/topics#biology>)

Clause 232, line 19:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph | <https://example.org/topics#biology> |

- <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#biology>
- md:resource(<https://example.org/topics#whales>)
- md:value(<https://example.org/topics#biology>, <https://example.org/topics#biology>)

### under(<https://example.org/topics#baking>, <https://example.org/topics#cooking>)

Clause 232, line 19:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph | <https://example.org/topics#cooking> |

- <https://example.org/topics#baking> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#cooking>
- md:resource(<https://example.org/topics#baking>)
- md:value(<https://example.org/topics#cooking>, <https://example.org/topics#cooking>)

### <https://example.org/topics#baking> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#cooking>

Clause 820:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |

- <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#cooking>

### <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#cooking>

Clause 242.

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#biology>

Clause 822:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#whales>

Clause 822:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |

- <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#biology>

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#astronomy>

Clause 822:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#glaciers>

Clause 822:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#broader> [science](https://example.org/topics#science)

### <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#narrower> <https://example.org/topics#baking>

Clause 822:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |

- <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#broader> <https://example.org/topics#cooking>

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#biology>

Clause 824:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#biology> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

Clause 824:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |

- <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#biology>

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#astronomy>

Clause 824:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#astronomy> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#glaciers>

Clause 824:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#glaciers> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#baking>

Clause 824:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |

- <https://example.org/topics#baking> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#cooking>

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

Clause 843:

| `S` | `M` | `G` | `O` |
| --- | --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#biology> | default\_graph | <https://example.org/topics#whales> |

- [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#biology>
- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

### <http://www.w3.org/2004/02/skos/core#Concept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#Concept> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#ConceptScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#ConceptScheme> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#Collection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#Collection> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#Class'))`

### <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#member> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#label>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#label>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2000/01/rdf-schema#label>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2000/01/rdf-schema#label'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral'))`

### <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#note>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#note'))`

### <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#note> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#note> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'))`

### <http://www.w3.org/2004/02/skos/core#notation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#DatatypeProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#notation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#DatatypeProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'))`

### <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#ConceptScheme>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#ConceptScheme> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#ConceptScheme>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#ConceptScheme> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#Concept> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#inScheme>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#inScheme> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#inScheme'))`

### <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#hasTopConcept>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#hasTopConcept> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#Concept> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#Concept> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#semanticRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive)

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

### <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrower>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrower> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrowerTransitive>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### <http://www.w3.org/2004/02/skos/core#member> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#Collection>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#Collection> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/2000/01/rdf-schema#domain> <http://www.w3.org/2004/02/skos/core#OrderedCollection>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#OrderedCollection> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#domain'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'))`

### <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/2000/01/rdf-schema#subClassOf> <http://www.w3.org/2004/02/skos/core#Collection>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | <http://www.w3.org/2004/02/skos/core#Collection> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/2000/01/rdf-schema#range> <http://www.w3.org/1999/02/22-rdf-syntax-ns#List>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#List> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2000/01/rdf-schema#range'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#List'))`

### <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#FunctionalProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#closeMatch>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#closeMatch> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#broader>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#broader> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#broader'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#narrower>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#narrower> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#mappingRelation>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> <http://www.w3.org/2004/02/skos/core#related>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#related> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2000/01/rdf-schema#subPropertyOf'), iri('http://www.w3.org/2004/02/skos/core#related'))`

### <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/2002/07/owl#inverseOf> <http://www.w3.org/2004/02/skos/core#narrowMatch>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrowMatch> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#inverseOf'), iri('http://www.w3.org/2004/02/skos/core#narrowMatch'))`

### <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'))`

### [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>

Clause 845:

| `G` | `S` | `P` | `O` |
| --- | --- | --- | --- |
| default\_graph | <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> |

- `ent_graph('default_graph')`
- `sk_schema(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'))`

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science](https://example.org/topics#science)

Clause 816:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#biology> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

Clause 816:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |

- <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#biology>

### <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science](https://example.org/topics#science)

Clause 816:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#astronomy> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science](https://example.org/topics#science)

Clause 816:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#glaciers> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#cooking>

Clause 816:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |

- <https://example.org/topics#baking> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <https://example.org/topics#cooking>

### <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science](https://example.org/topics#science)

Clause 816:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#whales> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#whales> [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) [science](https://example.org/topics#science)

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

Clause 817:

| `S` | `O` | `G` |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#biology> | default\_graph |

- [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#biology>

### <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#whales>

Clause 817:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#biology> | <https://example.org/topics#whales> | default\_graph |

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#astronomy>

Clause 817:

| `S` | `O` | `G` |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#astronomy> | default\_graph |

- [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#astronomy>

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#glaciers>

Clause 817:

| `S` | `O` | `G` |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#glaciers> | default\_graph |

- [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#glaciers>

### <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#baking>

Clause 817:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#cooking> | <https://example.org/topics#baking> | default\_graph |

- <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#baking>

### [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#whales>

Clause 817:

| `S` | `O` | `G` |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#whales> | default\_graph |

- [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <https://example.org/topics#whales>

### <https://example.org/topics#biology> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 814:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#biology> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science](https://example.org/topics#science)

### <https://example.org/topics#whales> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 814:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |

- <https://example.org/topics#whales> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

### <https://example.org/topics#astronomy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 814:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#astronomy> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science](https://example.org/topics#science)

### <https://example.org/topics#glaciers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 814:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |

- <https://example.org/topics#glaciers> <http://www.w3.org/2004/02/skos/core#semanticRelation> [science](https://example.org/topics#science)

### <https://example.org/topics#baking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 814:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |

- <https://example.org/topics#baking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#cooking>

### [science](https://example.org/topics#science) <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 814:

| `S` | `O` | `G` |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#biology> | default\_graph |

- [science](https://example.org/topics#science) <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#biology>

### <https://example.org/topics#cooking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>

Clause 814:

| `S` | `O` | `G` |
| --- | --- | --- |
| <https://example.org/topics#cooking> | <https://example.org/topics#baking> | default\_graph |

- <https://example.org/topics#cooking> <http://www.w3.org/2004/02/skos/core#semanticRelation> <https://example.org/topics#baking>

### `skolem(883, 'Report', ['default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationReport>

Clause 885:

| `Report` | `G` |
| --- | --- |
| `skolem(883, 'Report', ['default_graph'])` | default\_graph |

- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`

### `skolem(883, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#conforms> `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))`

Clause 887:

| `Report` | `G` |
| --- | --- |
| `skolem(883, 'Report', ['default_graph'])` | default\_graph |

- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`
- `sh_any('default_graph')`

### `sh_any('default_graph')`

Clause 884:

| `G` | `_0` | `_1` | `_2` | `_3` | `_4` | `_5` | `I` | `_6` | `Severity` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| default\_graph | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | <http://www.w3.org/ns/shacl#Violation> |

- `sh_violation(bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`
- `sh_disallowed(iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(883, 'Report', ['default_graph'])` <http://www.w3.org/ns/shacl#result> `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`

Clause 890:

| `Result` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Report` | `Severity` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#Violation> |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#ValidationResult>

Clause 890:

| `Result` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Report` | `Severity` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#Violation> |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceShape> `bnode('reading-list-md.ttl', 'b1')`

Clause 890:

| `Result` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Report` | `Severity` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#Violation> |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#sourceConstraintComponent> <http://www.w3.org/ns/shacl#MinCountConstraintComponent>

Clause 890:

| `Result` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Report` | `Severity` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#Violation> |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultSeverity> <http://www.w3.org/ns/shacl#Violation>

Clause 890:

| `Result` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Report` | `Severity` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#Violation> |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_report(skolem(883, 'Report', ['default_graph']), 'default_graph')`
- `sh_constraint('sh_c_1', iri('http://www.w3.org/ns/shacl#Violation'))`

### `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` <http://www.w3.org/ns/shacl#resultPath> <http://purl.org/dc/terms/creator>

Clause 891:

| `R` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- <http://purl.org/dc/terms/creator> \!= sh\_none

### `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [message](http://www.w3.org/ns/shacl#resultMessage) `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 893:

| `R` | `S` | `F` | `P` | `V` | `C` | `K` | `I` | `X` | `G` | `Message` |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph | `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

- `sh_result(skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph']), bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph')`
- `sh_constraint_message('sh_c_1', literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string')))`

### `sh_focus_0(iri('https://example.org/books#whale'), 'sh_target')`

Clause 1014:

| `F` |
| --- |
| <https://example.org/books#whale> |

- `sh_target_0(iri('https://example.org/books#whale'))`

### `sh_target_0(iri('https://example.org/books#whale'))`

Clause 1012:

| `F` |
| --- |
| <https://example.org/books#whale> |

- `sh_instance(iri('https://example.org/books#whale'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#whale'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/books#whale> | <https://example.org/books#Book> | default\_graph |

- <https://example.org/books#whale> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#whale'))`

### <https://example.org/books#whale> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 243.

### `sh_focus_0(iri('https://example.org/books#stars'), 'sh_target')`

Clause 1014:

| `F` |
| --- |
| <https://example.org/books#stars> |

- `sh_target_0(iri('https://example.org/books#stars'))`

### `sh_target_0(iri('https://example.org/books#stars'))`

Clause 1012:

| `F` |
| --- |
| <https://example.org/books#stars> |

- `sh_instance(iri('https://example.org/books#stars'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#stars'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/books#stars> | <https://example.org/books#Book> | default\_graph |

- <https://example.org/books#stars> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#stars'))`

### <https://example.org/books#stars> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 247.

### `sh_focus_0(iri('https://example.org/books#bread'), 'sh_target')`

Clause 1014:

| `F` |
| --- |
| <https://example.org/books#bread> |

- `sh_target_0(iri('https://example.org/books#bread'))`

### `sh_target_0(iri('https://example.org/books#bread'))`

Clause 1012:

| `F` |
| --- |
| <https://example.org/books#bread> |

- `sh_instance(iri('https://example.org/books#bread'), iri('https://example.org/books#Book'), 'default_graph')`

### `sh_instance(iri('https://example.org/books#bread'), iri('https://example.org/books#Book'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/books#bread> | <https://example.org/books#Book> | default\_graph |

- <https://example.org/books#bread> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>
- `ent_resource(iri('https://example.org/books#bread'))`

### <https://example.org/books#bread> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <https://example.org/books#Book>

Clause 254.

### `sh_focus_1(iri('https://example.org/books#whale'), sh_via(0, iri('https://example.org/books#whale'), 'sh_target'))`

Clause 1018:

| `F` | `X` | `V` |
| --- | --- | --- |
| <https://example.org/books#whale> | sh\_target | <https://example.org/books#whale> |

- `sh_focus_0(iri('https://example.org/books#whale'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#whale'), iri('https://example.org/books#whale'))`

### `sh_focus_1(iri('https://example.org/books#stars'), sh_via(0, iri('https://example.org/books#stars'), 'sh_target'))`

Clause 1018:

| `F` | `X` | `V` |
| --- | --- | --- |
| <https://example.org/books#stars> | sh\_target | <https://example.org/books#stars> |

- `sh_focus_0(iri('https://example.org/books#stars'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#stars'), iri('https://example.org/books#stars'))`

### `sh_focus_1(iri('https://example.org/books#bread'), sh_via(0, iri('https://example.org/books#bread'), 'sh_target'))`

Clause 1018:

| `F` | `X` | `V` |
| --- | --- | --- |
| <https://example.org/books#bread> | sh\_target | <https://example.org/books#bread> |

- `sh_focus_0(iri('https://example.org/books#bread'), 'sh_target')`
- `sh_values_0(iri('https://example.org/books#bread'), iri('https://example.org/books#bread'))`

### `sh_path_0(iri('https://example.org/books#whale'), literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Clause 1024:

| `X` | `Y` |
| --- | --- |
| <https://example.org/books#whale> | `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

- <https://example.org/books#whale> <http://purl.org/dc/terms/creator> `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- `ent_resource(iri('https://example.org/books#whale'))`

### <https://example.org/books#whale> <http://purl.org/dc/terms/creator> `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 245.

### `sh_path_0(iri('https://example.org/books#stars'), literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Clause 1024:

| `X` | `Y` |
| --- | --- |
| <https://example.org/books#stars> | `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

- <https://example.org/books#stars> <http://purl.org/dc/terms/creator> `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- `ent_resource(iri('https://example.org/books#stars'))`

### <https://example.org/books#stars> <http://purl.org/dc/terms/creator> `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 249.

### `sh_path_0(iri('https://example.org/books#bread'), literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string')))`

Clause 1024:

| `X` | `Y` |
| --- | --- |
| <https://example.org/books#bread> | `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

- <https://example.org/books#bread> <http://purl.org/dc/terms/creator> `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- `ent_resource(iri('https://example.org/books#bread'))`

### <https://example.org/books#bread> <http://purl.org/dc/terms/creator> `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))`

Clause 256.

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#Concept> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#Concept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Concept'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#ConceptScheme> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#ConceptScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#Collection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#Collection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#Collection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Collection'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), iri('http://www.w3.org/2002/07/owl#Class'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#OrderedCollection> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#Class>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#inScheme'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#inScheme> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#inScheme'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#hasTopConcept> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#topConceptOf> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#semanticRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broader'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#broader> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broader'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrower'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#narrower> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrower'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#related'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#member'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#member> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#member'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#memberList'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#mappingRelation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broadMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#broadMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broadMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#narrowMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#ObjectProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#ObjectProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#prefLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#prefLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#prefLabel'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#altLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#altLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#altLabel'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#hiddenLabel> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#changeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#changeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#changeNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#definition'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#definition> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#definition'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#editorialNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#editorialNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#editorialNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#example'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#example> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#example'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#historyNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#historyNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#historyNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#scopeNote'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#scopeNote> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#scopeNote'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#note'), iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#note> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#note> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#AnnotationProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#note'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#notation'), iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#notation> | <http://www.w3.org/2002/07/owl#DatatypeProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#notation> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#DatatypeProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#notation'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#memberList'), iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#FunctionalProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#memberList> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#FunctionalProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#memberList'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#related'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#related> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#related'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#relatedMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#closeMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#closeMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#SymmetricProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |

- [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#narrowerTransitive> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

### `sh_instance(iri('http://www.w3.org/2004/02/skos/core#exactMatch'), iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |

- <http://www.w3.org/2004/02/skos/core#exactMatch> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2002/07/owl#TransitiveProperty>
- `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

### `sh_instance(iri('https://example.org/books#BookShape'), iri('http://www.w3.org/ns/shacl#NodeShape'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/books#BookShape> | <http://www.w3.org/ns/shacl#NodeShape> | default\_graph |

- <https://example.org/books#BookShape> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#NodeShape>
- `ent_resource(iri('https://example.org/books#BookShape'))`

### <https://example.org/books#BookShape> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/ns/shacl#NodeShape>

Clause 258.

### `sh_instance(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

- <https://example.org/topics#biology> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#biology'))`

### `sh_instance(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

- <https://example.org/topics#whales> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#whales'))`

### `sh_instance(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/topics#astronomy> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

- <https://example.org/topics#astronomy> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#astronomy'))`

### `sh_instance(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/topics#glaciers> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

- <https://example.org/topics#glaciers> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#glaciers'))`

### `sh_instance(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/topics#baking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

- <https://example.org/topics#baking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#baking'))`

### `sh_instance(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

- [science](https://example.org/topics#science) <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#science'))`

### `sh_instance(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#Concept'), 'default_graph')`

Clause 852:

| `X` | `C` | `G` |
| --- | --- | --- |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

- <https://example.org/topics#cooking> <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> <http://www.w3.org/2004/02/skos/core#Concept>
- `ent_resource(iri('https://example.org/topics#cooking'))`

### question 2(Rivers of Ice, Name an author.)

Clause 8, line 59:

| ?title | ?reason |
| --- | --- |
| Rivers of Ice | Name an author. |

- waiting(Rivers of Ice, Name an author.)

### waiting(Rivers of Ice, Name an author.)

Clause 5, line 49:

| ?book | ?title | ?problem | ?reason |
| --- | --- | --- | --- |
| <https://example.org/books#ice> | Rivers of Ice | `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | Name an author. |

- suitable(<https://example.org/books#ice>)
- title(<https://example.org/books#ice>, Rivers of Ice)
- report(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, <https://example.org/books#ice>)
- reason(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, Name an author.)

### reason(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, Name an author.)

Clause 237, line 21:

| `S` | `O` | `G` | `V` |
| --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph | Name an author. |

- `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` [message](http://www.w3.org/ns/shacl#resultMessage) `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`
- md:resource(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`)
- md:value(`literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`, Name an author.)

## Derived facts

### question 1(?B)

| ?B |
| --- |
| Moby Whale |
| Counting Stars |

### onList(?B)

| ?B |
| --- |
| Moby Whale |
| Counting Stars |

### suitable(?B)

| ?B |
| --- |
| <https://example.org/books#whale> |
| <https://example.org/books#stars> |
| <https://example.org/books#ice> |

### title(?B, ?C)

| ?B | ?C |
| --- | --- |
| <https://example.org/books#whale> | Moby Whale |
| <https://example.org/books#stars> | Counting Stars |
| <https://example.org/books#ice> | Rivers of Ice |
| <https://example.org/books#bread> | Bread for Beginners |

### incomplete(?B)

| ?B |
| --- |
| <https://example.org/books#ice> |

### topic(?B, ?C)

| ?B | ?C |
| --- | --- |
| <https://example.org/books#whale> | <https://example.org/topics#whales> |
| <https://example.org/books#stars> | <https://example.org/topics#astronomy> |
| <https://example.org/books#ice> | <https://example.org/topics#glaciers> |
| <https://example.org/books#bread> | <https://example.org/topics#baking> |

### under(?B, ?C)

| ?B | ?C |
| --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> |
| <https://example.org/topics#whales> | [science](https://example.org/topics#science) |

### `rdf(B, C, D, E)`

| ?B | ?C | ?D | ?E |
| --- | --- | --- | --- |
| <https://example.org/topics#biology> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <https://example.org/topics#cooking> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#baking> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#baking> | default\_graph |
| <https://example.org/topics#whales> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#whales> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#Concept> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#ConceptScheme> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#Collection> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#note> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#notation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#DatatypeProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#ConceptScheme> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#ConceptScheme> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#inScheme> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#hasTopConcept> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrower> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#Collection> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#OrderedCollection> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | <http://www.w3.org/2004/02/skos/core#Collection> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#List> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#FunctionalProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#closeMatch> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#broader> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#narrower> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#related> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrowMatch> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#cooking> | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#baking> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#whales> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

### `ent_report(B, C, D, E)`

| ?B | ?C | ?D | ?E |
| --- | --- | --- | --- |
| `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/ns/shacl#ValidationReport> | default\_graph |
| `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#conforms> | `literal('false', datatype('http://www.w3.org/2001/XMLSchema#boolean'))` | default\_graph |
| `skolem(883, 'Report', ['default_graph'])` | <http://www.w3.org/ns/shacl#result> | `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | default\_graph |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/ns/shacl#ValidationResult> | default\_graph |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | [focus node](http://www.w3.org/ns/shacl#focusNode) | <https://example.org/books#ice> | default\_graph |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <http://www.w3.org/ns/shacl#sourceShape> | `bnode('reading-list-md.ttl', 'b1')` | default\_graph |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <http://www.w3.org/ns/shacl#sourceConstraintComponent> | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | default\_graph |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <http://www.w3.org/ns/shacl#resultSeverity> | <http://www.w3.org/ns/shacl#Violation> | default\_graph |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <http://www.w3.org/ns/shacl#resultPath> | <http://purl.org/dc/terms/creator> | default\_graph |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | [message](http://www.w3.org/ns/shacl#resultMessage) | `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |

### `ent_graph(B)`

| ?B |
| --- |
| default\_graph |

### `sh_report(B, C)`

| ?B | ?C |
| --- | --- |
| `skolem(883, 'Report', ['default_graph'])` | default\_graph |

### `sh_violation(B, C, D, E, F, G, H, I, J)`

| ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph |

### `sh_result(B, C, D, E, F, G, H, I, J, K)`

| ?B | ?C | ?D | ?E | ?F | ?G | ?H | ?I | ?J | ?K |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph |

### `sh_focus_0(B, C)`

| ?B | ?C |
| --- | --- |
| <https://example.org/books#whale> | sh\_target |
| <https://example.org/books#stars> | sh\_target |
| <https://example.org/books#ice> | sh\_target |
| <https://example.org/books#bread> | sh\_target |

### `sh_focus_1(B, C)`

| ?B | ?C |
| --- | --- |
| <https://example.org/books#whale> | `sh_via(0, iri('https://example.org/books#whale'), 'sh_target')` |
| <https://example.org/books#stars> | `sh_via(0, iri('https://example.org/books#stars'), 'sh_target')` |
| <https://example.org/books#ice> | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` |
| <https://example.org/books#bread> | `sh_via(0, iri('https://example.org/books#bread'), 'sh_target')` |

### `sh_path_0(B, C)`

| ?B | ?C |
| --- | --- |
| <https://example.org/books#whale> | `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))` |
| <https://example.org/books#stars> | `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))` |
| <https://example.org/books#bread> | `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `sh_target_0(B)`

| ?B |
| --- |
| <https://example.org/books#whale> |
| <https://example.org/books#stars> |
| <https://example.org/books#ice> |
| <https://example.org/books#bread> |

### `sh_instance(B, C, D)`

| ?B | ?C | ?D |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#Concept> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#ConceptScheme> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#Collection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#note> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#notation> | <http://www.w3.org/2002/07/owl#DatatypeProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#FunctionalProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <https://example.org/books#whale> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#stars> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#ice> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#bread> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#BookShape> | <http://www.w3.org/ns/shacl#NodeShape> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

### report(?B, ?C)

| ?B | ?C |
| --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <https://example.org/books#ice> |

### question 2(?B, ?C)

| ?B | ?C |
| --- | --- |
| Rivers of Ice | Name an author. |

### waiting(?B, ?C)

| ?B | ?C |
| --- | --- |
| Rivers of Ice | Name an author. |

### reason(?B, ?C)

| ?B | ?C |
| --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | Name an author. |

## Calls

### question 1(?A)

| ?A |
| --- |
| Moby Whale |
| Counting Stars |

### onList(?B)

| ?B |
| --- |
| Moby Whale |
| Counting Stars |

### suitable(?C)

| ?C |
| --- |
| <https://example.org/books#whale> |
| <https://example.org/books#stars> |
| <https://example.org/books#ice> |

### title(<https://example.org/books#whale>, ?D)

| ?D |
| --- |
| Moby Whale |

### incomplete(<https://example.org/books#whale>)

No.

### title(<https://example.org/books#stars>, ?D)

| ?D |
| --- |
| Counting Stars |

### incomplete(<https://example.org/books#stars>)

No.

### title(<https://example.org/books#ice>, ?D)

| ?D |
| --- |
| Rivers of Ice |

### incomplete(<https://example.org/books#ice>)

Yes.

### topic(?E, ?F)

| ?E | ?F |
| --- | --- |
| <https://example.org/books#whale> | <https://example.org/topics#whales> |
| <https://example.org/books#stars> | <https://example.org/topics#astronomy> |
| <https://example.org/books#ice> | <https://example.org/topics#glaciers> |
| <https://example.org/books#bread> | <https://example.org/topics#baking> |

### under(<https://example.org/topics#whales>, ?G)

| ?G |
| --- |
| <https://example.org/topics#biology> |
| [science](https://example.org/topics#science) |

### under(<https://example.org/topics#astronomy>, ?G)

| ?G |
| --- |
| [science](https://example.org/topics#science) |

### under(<https://example.org/topics#glaciers>, ?G)

| ?G |
| --- |
| [science](https://example.org/topics#science) |

### under(<https://example.org/topics#baking>, ?G)

| ?G |
| --- |
| <https://example.org/topics#cooking> |

### `rdf(H, iri('http://purl.org/dc/terms/subject'), I, J)`

| ?H | ?I | ?J |
| --- | --- | --- |
| <https://example.org/books#whale> | <https://example.org/topics#whales> | default\_graph |
| <https://example.org/books#stars> | <https://example.org/topics#astronomy> | default\_graph |
| <https://example.org/books#ice> | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/books#bread> | <https://example.org/topics#baking> | default\_graph |

### md:resource(<https://example.org/books#whale>)

Yes.

### md:value(<https://example.org/topics#whales>, ?K)

| ?K |
| --- |
| <https://example.org/topics#whales> |

### md:made(<https://example.org/topics#whales>, ?L)

| ?L |
| --- |
| <https://example.org/topics#whales> |

### md:resource(<https://example.org/books#stars>)

Yes.

### md:value(<https://example.org/topics#astronomy>, ?K)

| ?K |
| --- |
| <https://example.org/topics#astronomy> |

### md:made(<https://example.org/topics#astronomy>, ?M)

| ?M |
| --- |
| <https://example.org/topics#astronomy> |

### md:resource(<https://example.org/books#ice>)

Yes.

### md:value(<https://example.org/topics#glaciers>, ?K)

| ?K |
| --- |
| <https://example.org/topics#glaciers> |

### md:made(<https://example.org/topics#glaciers>, ?N)

| ?N |
| --- |
| <https://example.org/topics#glaciers> |

### md:resource(<https://example.org/books#bread>)

Yes.

### md:value(<https://example.org/topics#baking>, ?K)

| ?K |
| --- |
| <https://example.org/topics#baking> |

### md:made(<https://example.org/topics#baking>, ?O)

| ?O |
| --- |
| <https://example.org/topics#baking> |

### `ent_report(P, iri('http://purl.org/dc/terms/subject'), Q, R)`

No answers.

### `rdf(S, iri('http://www.w3.org/2004/02/skos/core#prefLabel'), T, U)`

No answers.

### `rdf(V, iri('http://www.w3.org/2004/02/skos/core#altLabel'), W, X)`

No answers.

### `rdf(Y, iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'), Z, A1)`

No answers.

### `rdf(B1, iri('http://www.w3.org/2004/02/skos/core#changeNote'), C1, D1)`

No answers.

### `rdf(E1, iri('http://www.w3.org/2004/02/skos/core#definition'), F1, G1)`

No answers.

### `rdf(H1, iri('http://www.w3.org/2004/02/skos/core#editorialNote'), I1, J1)`

No answers.

### `rdf(K1, iri('http://www.w3.org/2004/02/skos/core#example'), L1, M1)`

No answers.

### `rdf(N1, iri('http://www.w3.org/2004/02/skos/core#historyNote'), O1, P1)`

No answers.

### `rdf(Q1, iri('http://www.w3.org/2004/02/skos/core#scopeNote'), R1, S1)`

No answers.

### `rdf(T1, iri('http://www.w3.org/2004/02/skos/core#inScheme'), U1, V1)`

No answers.

### `rdf(W1, iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'), X1, Y1)`

No answers.

### `rdf(Z1, iri('http://www.w3.org/2004/02/skos/core#topConceptOf'), A2, B2)`

No answers.

### `rdf(C2, iri('http://www.w3.org/2004/02/skos/core#semanticRelation'), D2, E2)`

| ?C2 | ?D2 | ?E2 |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |
| <https://example.org/topics#whales> | [science](https://example.org/topics#science) | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <https://example.org/topics#baking> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#whales> | default\_graph |

### `rdf(F2, iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), G2, H2)`

| ?F2 | ?G2 | ?H2 |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |
| <https://example.org/topics#whales> | [science](https://example.org/topics#science) | default\_graph |

### `rdf(I2, iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), J2, K2)`

| ?I2 | ?J2 | ?K2 |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <https://example.org/topics#baking> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#whales> | default\_graph |

### `rdf(L2, iri('http://www.w3.org/2004/02/skos/core#related'), M2, N2)`

No answers.

### `rdf(O2, iri('http://www.w3.org/2004/02/skos/core#mappingRelation'), P2, Q2)`

No answers.

### `rdf(R2, iri('http://www.w3.org/2004/02/skos/core#broader'), S2, T2)`

| ?R2 | ?S2 | ?T2 |
| --- | --- | --- |
| <https://example.org/topics#biology> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | <https://example.org/topics#cooking> | default\_graph |

### `rdf(U2, iri('http://www.w3.org/2004/02/skos/core#narrower'), V2, W2)`

| ?U2 | ?V2 | ?W2 |
| --- | --- | --- |
| [science](https://example.org/topics#science) | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <https://example.org/topics#baking> | default\_graph |

### `rdf(X2, iri('http://www.w3.org/2004/02/skos/core#member'), Y2, Z2)`

No answers.

### `rdf(A3, iri('http://www.w3.org/2004/02/skos/core#memberList'), B3, C3)`

No answers.

### `rdf(D3, iri('http://www.w3.org/2004/02/skos/core#closeMatch'), E3, F3)`

No answers.

### `rdf(G3, iri('http://www.w3.org/2004/02/skos/core#exactMatch'), H3, I3)`

No answers.

### `rdf(J3, iri('http://www.w3.org/2004/02/skos/core#broadMatch'), K3, L3)`

No answers.

### `rdf(M3, iri('http://www.w3.org/2004/02/skos/core#narrowMatch'), N3, O3)`

No answers.

### `rdf(P3, iri('http://www.w3.org/2004/02/skos/core#relatedMatch'), Q3, R3)`

No answers.

### `rdf(iri('https://example.org/topics#science'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), S3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), S3, 'default_graph')`

| ?S3 |
| --- |
| [science](https://example.org/topics#science) |

### `rdf(iri('https://example.org/topics#cooking'), iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), S3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#biology'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

| ?T3 |
| --- |
| <https://example.org/topics#whales> |

### `rdf(iri('https://example.org/topics#whales'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#astronomy'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#glaciers'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/topics#baking'), iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'), T3, 'default_graph')`

No answers.

### `ent_graph(U3)`

| ?U3 |
| --- |
| default\_graph |

### `rdf(V3, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'), W3)`

No answers.

### `rdf(X3, Y3, Z3, A4)`

| ?X3 | ?Y3 | ?Z3 | ?A4 |
| --- | --- | --- | --- |
| <https://example.org/topics#biology> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <https://example.org/topics#cooking> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#narrower> | <https://example.org/topics#baking> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#baking> | default\_graph |
| <https://example.org/topics#whales> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | [science](https://example.org/topics#science) | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <https://example.org/topics#whales> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#Concept> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#ConceptScheme> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#Collection> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2000/01/rdf-schema#label> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#PlainLiteral> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#note> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#note> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#notation> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#DatatypeProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#ConceptScheme> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#ConceptScheme> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#inScheme> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#hasTopConcept> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrower> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#Collection> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2000/01/rdf-schema#domain> | <http://www.w3.org/2004/02/skos/core#OrderedCollection> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/2000/01/rdf-schema#subClassOf> | <http://www.w3.org/2004/02/skos/core#Collection> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2000/01/rdf-schema#range> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#List> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#FunctionalProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#closeMatch> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#broader> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#narrower> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#mappingRelation> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2000/01/rdf-schema#subPropertyOf> | <http://www.w3.org/2004/02/skos/core#related> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2002/07/owl#inverseOf> | <http://www.w3.org/2004/02/skos/core#narrowMatch> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#cooking> | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | [science](https://example.org/topics#science) | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#whales> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#astronomy> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#baking> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#semanticRelation> | <https://example.org/topics#whales> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#broader> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#broader> | <https://example.org/topics#biology> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/2004/02/skos/core#broader> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/2004/02/skos/core#broader> | [science](https://example.org/topics#science) | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/2004/02/skos/core#broader> | <https://example.org/topics#cooking> | default\_graph |
| <https://example.org/books#whale> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#whale> | [title](http://purl.org/dc/terms/title) | `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#whale> | <http://purl.org/dc/terms/creator> | `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#whale> | [subject](http://purl.org/dc/terms/subject) | <https://example.org/topics#whales> | default\_graph |
| <https://example.org/books#stars> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#stars> | [title](http://purl.org/dc/terms/title) | `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#stars> | <http://purl.org/dc/terms/creator> | `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#stars> | [subject](http://purl.org/dc/terms/subject) | <https://example.org/topics#astronomy> | default\_graph |
| <https://example.org/books#ice> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#ice> | [title](http://purl.org/dc/terms/title) | `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#ice> | [subject](http://purl.org/dc/terms/subject) | <https://example.org/topics#glaciers> | default\_graph |
| <https://example.org/books#bread> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#bread> | [title](http://purl.org/dc/terms/title) | `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#bread> | <http://purl.org/dc/terms/creator> | `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#bread> | [subject](http://purl.org/dc/terms/subject) | <https://example.org/topics#baking> | default\_graph |
| <https://example.org/books#BookShape> | <http://www.w3.org/1999/02/22-rdf-syntax-ns#type> | <http://www.w3.org/ns/shacl#NodeShape> | default\_graph |
| <https://example.org/books#BookShape> | <http://www.w3.org/ns/shacl#targetClass> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#BookShape> | <http://www.w3.org/ns/shacl#property> | `bnode('reading-list-md.ttl', 'b1')` | default\_graph |
| `bnode('reading-list-md.ttl', 'b1')` | <http://www.w3.org/ns/shacl#path> | <http://purl.org/dc/terms/creator> | default\_graph |
| `bnode('reading-list-md.ttl', 'b1')` | <http://www.w3.org/ns/shacl#minCount> | 1 | default\_graph |
| `bnode('reading-list-md.ttl', 'b1')` | <http://www.w3.org/ns/shacl#message> | `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |

### `sh_report(B4, C4)`

| ?B4 | ?C4 |
| --- | --- |
| `skolem(883, 'Report', ['default_graph'])` | default\_graph |

### `sh_any('default_graph')`

Yes.

### `sh_violation(_107, _108, _109, _110, _111, _112, J4, _114, 'default_graph')`

| ?_107 | ?_108 | ?_109 | ?_110 | ?_111 | ?_112 | ?J4 | ?_114 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` |

### `sh_result(L4, M4, N4, O4, P4, Q4, R4, S4, T4, U4)`

| ?L4 | ?M4 | ?N4 | ?O4 | ?P4 | ?Q4 | ?R4 | ?S4 | ?T4 | ?U4 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph |

### `sh_report(V4, 'default_graph')`

| ?V4 |
| --- |
| `skolem(883, 'Report', ['default_graph'])` |

### `sh_result(_126, _127, _128, Z4, _130, _131, _132, _133, _134, F5)`

| ?_126 | ?_127 | ?_128 | ?Z4 | ?_130 | ?_131 | ?_132 | ?_133 | ?_134 | ?F5 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph |

### `sh_result(G5, _137, _138, _139, _140, _141, source(M5), _143, _144, P5)`

No answers.

### `sh_result(_146, _147, _148, _149, _150, _151, source(W5), _153, _154, Z5)`

No answers.

### `sh_result(A6, _157, _158, _159, _160, _161, sparql(G6, _163, _164), _165, _166, L6)`

No answers.

### `sh_result(_168, _169, _170, _171, _172, _173, sparql(S6, _175, _176), _177, _178, X6)`

No answers.

### `sh_result(Y6, _181, _182, _183, _184, _185, sparql(_186, _187, G7), _189, _190, J7)`

No answers.

### `sh_focus_0(K7, L7)`

| ?K7 | ?L7 |
| --- | --- |
| <https://example.org/books#whale> | sh\_target |
| <https://example.org/books#stars> | sh\_target |
| <https://example.org/books#ice> | sh\_target |
| <https://example.org/books#bread> | sh\_target |

### `sh_focus_1(M7, N7)`

| ?M7 | ?N7 |
| --- | --- |
| <https://example.org/books#whale> | `sh_via(0, iri('https://example.org/books#whale'), 'sh_target')` |
| <https://example.org/books#stars> | `sh_via(0, iri('https://example.org/books#stars'), 'sh_target')` |
| <https://example.org/books#ice> | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` |
| <https://example.org/books#bread> | `sh_via(0, iri('https://example.org/books#bread'), 'sh_target')` |

### `sh_issue_1(iri('https://example.org/books#whale'), O7, P7, Q7, R7, S7)`

No answers.

### `sh_values_1(iri('https://example.org/books#whale'), T7)`

| ?T7 |
| --- |
| `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `sh_path_0(iri('https://example.org/books#whale'), U7)`

| ?U7 |
| --- |
| `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `ent_count([literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))], V7)`

| ?V7 |
| --- |
| 1 |

### `ent_count([], W7)`

| ?W7 |
| --- |
| 0 |

### `sh_issue_1(iri('https://example.org/books#stars'), O7, P7, Q7, R7, S7)`

No answers.

### `sh_values_1(iri('https://example.org/books#stars'), X7)`

| ?X7 |
| --- |
| `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `sh_path_0(iri('https://example.org/books#stars'), Y7)`

| ?Y7 |
| --- |
| `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `ent_count([literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))], Z7)`

| ?Z7 |
| --- |
| 1 |

### `sh_issue_1(iri('https://example.org/books#ice'), O7, P7, Q7, R7, S7)`

| ?O7 | ?P7 | ?Q7 | ?R7 | ?S7 |
| --- | --- | --- | --- | --- |
| <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 |

### `sh_values_1(iri('https://example.org/books#ice'), A8)`

No answers.

### `sh_path_0(iri('https://example.org/books#ice'), B8)`

No answers.

### `sh_issue_1(iri('https://example.org/books#bread'), O7, P7, Q7, R7, S7)`

No answers.

### `sh_values_1(iri('https://example.org/books#bread'), C8)`

| ?C8 |
| --- |
| `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `sh_path_0(iri('https://example.org/books#bread'), D8)`

| ?D8 |
| --- |
| `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `ent_count([literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))], E8)`

| ?E8 |
| --- |
| 1 |

### `sh_target_0(F8)`

| ?F8 |
| --- |
| <https://example.org/books#whale> |
| <https://example.org/books#stars> |
| <https://example.org/books#ice> |
| <https://example.org/books#bread> |

### `sh_instance(G8, iri('https://example.org/books#Book'), 'default_graph')`

| ?G8 |
| --- |
| <https://example.org/books#whale> |
| <https://example.org/books#stars> |
| <https://example.org/books#ice> |
| <https://example.org/books#bread> |

### `rdf(H8, iri('http://www.w3.org/ns/shacl#shape'), iri('https://example.org/books#BookShape'), 'default_graph')`

No answers.

### `rdf(I8, iri('http://www.w3.org/1999/02/22-rdf-syntax-ns#type'), J8, K8)`

| ?I8 | ?J8 | ?K8 |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#Concept> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#ConceptScheme> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#Collection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#note> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#notation> | <http://www.w3.org/2002/07/owl#DatatypeProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#FunctionalProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/books#whale> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#stars> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#ice> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#bread> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#BookShape> | <http://www.w3.org/ns/shacl#NodeShape> | default\_graph |

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Concept'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#ConceptScheme'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#Collection'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#OrderedCollection'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#inScheme'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hasTopConcept'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#topConceptOf'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#semanticRelation'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broader'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrower'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#related'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowerTransitive'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#member'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#memberList'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#mappingRelation'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#closeMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#exactMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#broadMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#narrowMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#relatedMatch'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#prefLabel'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#altLabel'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#hiddenLabel'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#changeNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#definition'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#editorialNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#example'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#historyNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#scopeNote'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#note'))`

Yes.

### `ent_resource(iri('http://www.w3.org/2004/02/skos/core#notation'))`

Yes.

### `ent_resource(iri('https://example.org/topics#biology'))`

Yes.

### `ent_resource(iri('https://example.org/topics#whales'))`

Yes.

### `ent_resource(iri('https://example.org/topics#astronomy'))`

Yes.

### `ent_resource(iri('https://example.org/topics#glaciers'))`

Yes.

### `ent_resource(iri('https://example.org/topics#baking'))`

Yes.

### `ent_resource(iri('https://example.org/topics#science'))`

Yes.

### `ent_resource(iri('https://example.org/topics#cooking'))`

Yes.

### `ent_resource(iri('https://example.org/books#whale'))`

Yes.

### `ent_resource(iri('https://example.org/books#stars'))`

Yes.

### `ent_resource(iri('https://example.org/books#ice'))`

Yes.

### `ent_resource(iri('https://example.org/books#bread'))`

Yes.

### `ent_resource(iri('https://example.org/books#BookShape'))`

Yes.

### `sh_instance(L8, M8, N8)`

| ?L8 | ?M8 | ?N8 |
| --- | --- | --- |
| <http://www.w3.org/2004/02/skos/core#Concept> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#ConceptScheme> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#Collection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#OrderedCollection> | <http://www.w3.org/2002/07/owl#Class> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#inScheme> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hasTopConcept> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#topConceptOf> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#semanticRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broader> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrower> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#member> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#mappingRelation> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#broadMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#ObjectProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#prefLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#altLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#hiddenLabel> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#changeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#definition> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#editorialNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#example> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#historyNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#scopeNote> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#note> | <http://www.w3.org/2002/07/owl#AnnotationProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#notation> | <http://www.w3.org/2002/07/owl#DatatypeProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#memberList> | <http://www.w3.org/2002/07/owl#FunctionalProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#related> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#relatedMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#closeMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#SymmetricProperty> | default\_graph |
| [falls under](http://www.w3.org/2004/02/skos/core#broaderTransitive) | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#narrowerTransitive> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <http://www.w3.org/2004/02/skos/core#exactMatch> | <http://www.w3.org/2002/07/owl#TransitiveProperty> | default\_graph |
| <https://example.org/books#whale> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#stars> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#ice> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#bread> | <https://example.org/books#Book> | default\_graph |
| <https://example.org/books#BookShape> | <http://www.w3.org/ns/shacl#NodeShape> | default\_graph |
| <https://example.org/topics#biology> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#whales> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#astronomy> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#glaciers> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#baking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| [science](https://example.org/topics#science) | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |
| <https://example.org/topics#cooking> | <http://www.w3.org/2004/02/skos/core#Concept> | default\_graph |

### `rdf(iri('http://www.w3.org/2002/07/owl#Class'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#ObjectProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#AnnotationProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#DatatypeProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#FunctionalProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#SymmetricProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2002/07/owl#TransitiveProperty'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('https://example.org/books#Book'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/ns/shacl#NodeShape'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(iri('http://www.w3.org/2004/02/skos/core#Concept'), iri('http://www.w3.org/2000/01/rdf-schema#subClassOf'), O8, 'default_graph')`

No answers.

### `rdf(P8, iri('http://purl.org/dc/terms/creator'), Q8, 'default_graph')`

| ?P8 | ?Q8 |
| --- | --- |
| <https://example.org/books#whale> | `literal('A. Shore', datatype('http://www.w3.org/2001/XMLSchema#string'))` |
| <https://example.org/books#stars> | `literal('B. Night', datatype('http://www.w3.org/2001/XMLSchema#string'))` |
| <https://example.org/books#bread> | `literal('C. Oven', datatype('http://www.w3.org/2001/XMLSchema#string'))` |

### `sh_violation(R8, S8, T8, U8, V8, W8, X8, Y8, Z8)`

| ?R8 | ?S8 | ?T8 | ?U8 | ?V8 | ?W8 | ?X8 | ?Y8 | ?Z8 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `bnode('reading-list-md.ttl', 'b1')` | <https://example.org/books#ice> | <http://purl.org/dc/terms/creator> | sh\_none | <http://www.w3.org/ns/shacl#MinCountConstraintComponent> | sh\_none | sh\_c\_1 | `sh_via(0, iri('https://example.org/books#ice'), 'sh_target')` | default\_graph |

### md:resource(<https://example.org/topics#biology>)

Yes.

### md:value([science](https://example.org/topics#science), ?A9)

| ?A9 |
| --- |
| [science](https://example.org/topics#science) |

### md:made([science](https://example.org/topics#science), ?B9)

| ?B9 |
| --- |
| [science](https://example.org/topics#science) |

### md:resource(<https://example.org/topics#whales>)

Yes.

### md:value(<https://example.org/topics#biology>, ?A9)

| ?A9 |
| --- |
| <https://example.org/topics#biology> |

### md:made(<https://example.org/topics#biology>, ?C9)

| ?C9 |
| --- |
| <https://example.org/topics#biology> |

### md:resource(<https://example.org/topics#astronomy>)

Yes.

### md:resource(<https://example.org/topics#glaciers>)

Yes.

### md:resource(<https://example.org/topics#baking>)

Yes.

### md:value(<https://example.org/topics#cooking>, ?A9)

| ?A9 |
| --- |
| <https://example.org/topics#cooking> |

### md:made(<https://example.org/topics#cooking>, ?D9)

| ?D9 |
| --- |
| <https://example.org/topics#cooking> |

### `ent_report(E9, iri('http://www.w3.org/2004/02/skos/core#broaderTransitive'), F9, G9)`

No answers.

### `rdf(H9, iri('http://purl.org/dc/terms/title'), I9, J9)`

| ?H9 | ?I9 | ?J9 |
| --- | --- | --- |
| <https://example.org/books#whale> | `literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#stars> | `literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#ice> | `literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |
| <https://example.org/books#bread> | `literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |

### md:value(`literal('Moby Whale', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

| ?K9 |
| --- |
| Moby Whale |

### md:value(`literal('Counting Stars', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

| ?K9 |
| --- |
| Counting Stars |

### md:value(`literal('Rivers of Ice', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

| ?K9 |
| --- |
| Rivers of Ice |

### md:value(`literal('Bread for Beginners', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K9)

| ?K9 |
| --- |
| Bread for Beginners |

### `ent_report(L9, iri('http://purl.org/dc/terms/title'), M9, N9)`

No answers.

### report(?O9, ?P9)

| ?O9 | ?P9 |
| --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <https://example.org/books#ice> |

### `rdf(Q9, iri('http://www.w3.org/ns/shacl#focusNode'), R9, S9)`

No answers.

### `ent_report(T9, iri('http://www.w3.org/ns/shacl#focusNode'), U9, V9)`

| ?T9 | ?U9 | ?V9 |
| --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | <https://example.org/books#ice> | default\_graph |

### md:resource(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`)

Yes.

### md:value(<https://example.org/books#ice>, ?W9)

| ?W9 |
| --- |
| <https://example.org/books#ice> |

### md:made(<https://example.org/books#ice>, ?X9)

| ?X9 |
| --- |
| <https://example.org/books#ice> |

### question 2(?Y9, ?Z9)

| ?Y9 | ?Z9 |
| --- | --- |
| Rivers of Ice | Name an author. |

### waiting(?A10, ?B10)

| ?A10 | ?B10 |
| --- | --- |
| Rivers of Ice | Name an author. |

### report(?C10, <https://example.org/books#whale>)

No answers.

### report(?C10, <https://example.org/books#stars>)

No answers.

### report(?C10, <https://example.org/books#ice>)

| ?C10 |
| --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` |

### reason(`skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])`, ?D10)

| ?D10 |
| --- |
| Name an author. |

### `rdf(E10, iri('http://www.w3.org/ns/shacl#resultMessage'), F10, G10)`

No answers.

### `ent_report(H10, iri('http://www.w3.org/ns/shacl#resultMessage'), I10, J10)`

| ?H10 | ?I10 | ?J10 |
| --- | --- | --- |
| `skolem(889, 'Result', [bnode('reading-list-md.ttl', 'b1'), iri('https://example.org/books#ice'), iri('http://purl.org/dc/terms/creator'), 'sh_none', iri('http://www.w3.org/ns/shacl#MinCountConstraintComponent'), 'sh_none', 'sh_c_1', sh_via(0, iri('https://example.org/books#ice'), 'sh_target'), 'default_graph'])` | `literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))` | default\_graph |

### md:value(`literal('Name an author.', datatype('http://www.w3.org/2001/XMLSchema#string'))`, ?K10)

| ?K10 |
| --- |
| Name an author. |

### onList(Moby Whale)

Yes.

### onList(Rivers of Ice)

No.

### onList(Bread for Beginners)

No.
