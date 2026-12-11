# Getting started with JSON-LD and JSON-LD Rules

*Updated 12 December 2026*

Alice is Bob's parent. That also makes her his ancestor. How can we tell a
computer the first thing and have it work out the second?

## Read a little JSON

JSON records information in pairs. Each pair has a name, called a *key*,
and a value. Here `name` is a key and `"Alice"` is its value.

```json
{ "name": "Alice", "parentOf": "Bob" }
```

- Use double quotes around every key and every piece of text. JSON calls
  quoted text a *string*. For example, `"Alice"` is a string, `3` is a
  number, and `"3"` is a string containing the character `3`.
- The colon `:` after a key introduces its value. A comma separates pairs.
- Curly braces `{ }` group the pairs into an *object*. Square brackets
  `[ ]` hold a list of items, as you'll see in the rule file.
  [JSON syntax](https://www.rfc-editor.org/rfc/rfc8259#section-3)

## Give each person an identifier

The first example says “Alice is a parent of Bob.” If two people are named
Bob, how can the computer tell which one we mean? JSON-LD lets us give each
person an identifier and link to them by that identifier. The LD stands for
*Linked Data*.

Here's the same information as JSON-LD. Save it as `family.jsonld`.

```json
{
  "@context": {
    "ex": "https://example.org/family/",
    "name": "ex:name",
    "parentOf": { "@id": "ex:parentOf", "@type": "@id" }
  },
  "@id": "ex:alice",
  "name": "Alice",
  "parentOf": "ex:bob"
}
```

The at sign `@` is part of built-in JSON-LD names like `@context`, `@id`,
and `@type`. These names follow the same JSON rule about double quotes.

- `"@id"` says which person or thing the object describes. Here it gives
  Alice the identifier `"ex:alice"`. Another file can use the same
  identifier to talk about her.
- `"@context"` holds instructions for reading the names and values in this
  example. The `"ex"` entry sets up a shortcut for the start of a URI.
  Here the URIs look like web addresses and serve as identifiers. The colon
  inside `"ex:bob"` marks the shortcut, so the full URI is
  `https://example.org/family/bob`.

### Read the `parentOf` definition

The `parentOf` entry inside `"@context"` tells JSON-LD how to read that key
in the data below. Here's that part of the context on its own.

```json
{
  "parentOf": {
    "@id": "ex:parentOf",
    "@type": "@id"
  }
}
```

1. `"@id": "ex:parentOf"` gives the arrow its label. The short key
   `parentOf` stands for the full name `https://example.org/family/parentOf`.
2. `"@type": "@id"` says how to read a quoted value after `parentOf`.
   Read the value as an identifier. So in `"parentOf": "ex:bob"`, the
   arrow points to the person identified by `"ex:bob"`.

Both `"Alice"` and `"ex:bob"` use double quotes because both are strings in
JSON. JSON-LD keeps the `name` value `"Alice"` as text and follows the
`"@type": "@id"` instruction to read `"ex:bob"` as a link. With that
instruction, `"parentOf": "ex:bob"` means the same as writing the link
out in full as `"parentOf": { "@id": "ex:bob" }`.
[How JSON-LD reads values](https://www.w3.org/TR/json-ld11/#type-coercion)

![Quill shows two arrows from Alice’s identifier. The name arrow points to the text Alice, and the parentOf arrow points to Bob’s identifier.](../assets/guides/jsonld-intro/01-links.svg)

<p aria-hidden="true"><em>Quill shows two arrows from Alice’s identifier. The name arrow points to the text Alice, and the parentOf arrow points to Bob’s identifier.</em></p>

Those labeled arrows form a graph. RDF is the data model for describing
facts this way, and JSON-LD is one way to write them down.
[W3C JSON-LD introduction](https://www.w3.org/TR/json-ld11/#introduction)

## Tell eyemind what follows

We can state a rule in words. **If one person is a parent of another,
then the first person is an ancestor of the second.** The JSON-LD Rules
language (JRL) lets eyemind apply that rule to the data. Save this program
as `ancestry.jrl`.

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld",
    {
      "ex": "https://example.org/family/",
      "parentOf": { "@id": "ex:parentOf", "@type": "@id" },
      "ancestorOf": { "@id": "ex:ancestorOf", "@type": "@id" }
    }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Rule",
      "if": { "@id": "var:a", "parentOf": "var:b" },
      "then": { "@id": "var:a", "ancestorOf": "var:b" }
    }
  ]
}
```

Start with `if` and `then`. The `if` pattern looks for a `parentOf` link.
`var:a` and `var:b` are placeholders. For our fact, eyemind fills them in
with `ex:alice` and `ex:bob`. The `then` pattern uses those same values
to make an `ancestorOf` link from Alice to Bob. The same rule works for
every `parentOf` link in the data.

Here `"@type": "Program"` and `"@type": "Rule"` say what kind of object
we're looking at. The outer braces hold a program. The inner braces in
the `"statements"` list hold a rule. When `"@type"` appears inside a key
definition in `"@context"`, it tells JSON-LD how to read values of that key.

The first entry in `"@context"` gives eyemind the names used to write the
rule, including `Program`, `Rule`, and the `var:` shortcut. The second keeps
the meaning of `parentOf` from our data and defines the new `ancestorOf` link.

![Quill shows a parent link from Alice to Bob. Mind adds an ancestor link between the same two people.](../assets/guides/jsonld-intro/02-ancestry.svg)

<p aria-hidden="true"><em>Quill shows a parent link from Alice to Bob. Mind adds an ancestor link between the same two people.</em></p>

## Run the two files

With eyemind installed, run this command in the folder where you saved the
two files. eyemind reads the facts from `.jsonld` and the rules from `.jrl`.

```sh
eyemind ancestry.jrl family.jsonld
```

The output says Alice is an ancestor of Bob. It uses full identifiers for
the people and the relationship, so it needs no `@context`. This form is
called *expanded JSON-LD*.

```json
[
  {
    "@id": "https://example.org/family/alice",
    "https://example.org/family/ancestorOf": [
      {
        "@id": "https://example.org/family/bob"
      }
    ]
  }
]
```

Add `--all` to include the original facts in the output, or use `-c`
to generate and check a proof of the result.
[Command-line guide](https://eyereasoner.github.io/eyemind/guides/command-line)

## Read the graphs in a rule

For rules over RDF, `"if"` and `"then"` both hold graph patterns. The rules
context already tells JSON-LD to treat these fields as graphs. `"if"`
describes the links to match, and `"then"` describes what the rule concludes
or what a query returns.

You can write one node object on its own or put it in square brackets
as a one-item array. Both forms describe the same graph. A single object
can already describe several facts. In `family.jsonld`, Alice's object
gives her a name and a link to Bob.

Square brackets also let you write several node objects side by side. This
rule uses the same context as `ancestry.jrl` and looks for two parent links.

```json
{
  "@type": "Rule",
  "if": [
    { "@id": "var:a", "parentOf": "var:b" },
    { "@id": "var:b", "parentOf": "var:c" }
  ],
  "then": { "@id": "var:a", "ancestorOf": "var:c" }
}
```

If Alice is Bob's parent and Bob is Carol's parent, both links match with
Bob in the middle. The rule concludes that Alice is Carol's ancestor. It
would give the same answer with the two objects in `"if"` swapped.

A rule's *premise*, the part that must hold, can use `"if"`, `"and"`, or
both. `"if"` matches all its links together. `"and"` runs its checks in the
order written, after any `"if"` pattern has matched. Those checks can be
graph patterns or calls such as the one in the next example.
[Graph patterns](https://eyereasoner.github.io/eyemind/JRL-SPEC#31-graph-patterns) ·
[Goals in `and`](https://eyereasoner.github.io/eyemind/JRL-SPEC#34-goals)

## Use a list term and a graph pattern

Does our file list exactly the children we expect for Alice? A **list term**
holds items in order. We'll use `"list"` to write the expected list, with
Bob as its only item. A **graph pattern** describes links to look for, as in
`"if"`. We'll use `"@graph"` to look for every `parentOf` link from Alice.

The name `"list"` comes from the rules context. In `"if"` and `"then"`,
the field already tells JSON-LD to read its value as a graph. Here the
pattern is an input to a call, so we wrap it in `"@graph"` to tell eyemind
to match those links.

Save this query as `check-children.jrl`. It asks a question about the same
`family.jsonld` file.

```json
{
  "@context": [
    "https://eyereasoner.github.io/eyemind/jsonld-rules.jsonld",
    {
      "ex": "https://example.org/family/",
      "parentOf": { "@id": "ex:parentOf", "@type": "@id" }
    }
  ],
  "@type": "Program",
  "statements": [
    {
      "@type": "Query",
      "and": [
        {
          "call": "findall_sorted",
          "args": [
            { "@id": "var:child" },
            { "@graph": { "@id": "ex:alice", "parentOf": "var:child" } },
            { "list": [{ "@id": "ex:bob" }] }
          ]
        }
      ],
      "then": { "@id": "ex:alice", "ex:check": "Expected children match" }
    }
  ]
}
```

Inside `"and"`, `"call"` names the operation to run. The three inputs in
`"args"` tell `findall_sorted` what to collect, where to look, and what
list to compare the result with.

1. `{ "@id": "var:child" }` asks for the child's identifier from each match.
2. The graph pattern asks eyemind to find links from Alice and fill in `var:child`.
3. The list term supplies the expected result. The call collects and sorts
   the identifiers it finds, then checks whether the list matches.

![Quill lists Bob as Alice’s expected child. Mind follows the parentOf arrow from Alice to Bob and confirms the list.](../assets/guides/jsonld-intro/03-check-children.svg)

<p aria-hidden="true"><em>Quill lists Bob as Alice’s expected child. Mind follows the parentOf arrow from Alice to Bob and confirms the list.</em></p>

```sh
eyemind check-children.jrl family.jsonld
```

The graph pattern finds Bob, so the query prints Alice's check result.
The `"@value"` field holds the text of the check message.

```json
[
  {
    "@id": "https://example.org/family/alice",
    "https://example.org/family/check": [
      {
        "@value": "Expected children match"
      }
    ]
  }
]
```

Add `{ "@id": "ex:carol" }` as a second item in the expected list and run
the query again. It returns `[]`, an empty result, because the file contains
only the link to Bob.
[Graph goals](https://eyereasoner.github.io/eyemind/JRL-SPEC#34-goals) ·
[List terms](https://eyereasoner.github.io/eyemind/JRL-SPEC#35-logical-terms)

What if Bob is Carol's parent too? The family example in the browser adds
a rule that follows another parent link and asks for all of Alice's descendants.
[Try family ancestry in the playground](https://eyereasoner.github.io/eyemind/playground/#example=family-jrl) ·
[Writing JSON-LD Rules](https://eyereasoner.github.io/eyemind/guides/jsonld-rules)
