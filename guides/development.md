# Testing and releasing eyemind

*Updated 10 December 2026*

![Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.](../assets/guides/development/01-tests.svg)

<p aria-hidden="true"><em>Quill edits a program. Mind runs the saved examples and Checker compares the results and proofs.</em></p>

## Run the tests

`npm test` runs the unit, example, conformance, command-line and
playground tests, plus upstream suites. Set `CHROME` to the Chrome
executable for browser tests. On a small machine, cap the full run:

```sh
systemd-run --user --scope -q -p MemoryMax=3G -p MemorySwapMax=0 -- npm test
```

Run `npm test -- -k skolem` to select by test name or
`EYEMIND_PROPERTY_SCALE=20 npm test -- -k properties` for more generated
cases. To mutate every eligible saved proof, run
`EYEMIND_PROOF_FORGERIES_ALL=1 npm test -- unit -k 'a forged proof of examples'`.
`node test/browser.mjs` runs the extended browser workflows as well. A
`-k` filter can select one of those workflows through `npm test`.

Example tests compare saved conclusions and proofs and check each saved
proof. After an intentional example change, regenerate its files with
`node tools/update-examples.js [NAME ...]` and review the diff.

## Upstream suites and benchmarks

`npm run sync` refreshes the upstream suites in `.cache/`, the QUDT
catalog and benchmark inputs, and records their revisions in
`test/upstream.json`. GitHub Actions keeps the suites of `.cache/` between
runs, keyed on that file, so a run fetches them again only after a sync
changes it. A full test run writes `REPORT.md`. Full
and filtered runs refresh the W3C EARL reports. `npm run bench` runs the
RDF reasoning and Jelly codec benchmarks.
[Upstream test inputs](https://github.com/eyereasoner/eyemind/blob/main/test/UPSTREAM.md) ·
[Test report](https://github.com/eyereasoner/eyemind/blob/main/REPORT.md) ·
[Benchmarks](https://github.com/eyereasoner/eyemind/blob/main/bench/README.md)

Each language suite accepts `--command` to test another implementation.
[Logic Script](https://eyereasoner.github.io/eyemind/conformance/) ·
[Logical English](https://eyereasoner.github.io/eyemind/le-conformance/) ·
[Prolog](https://eyereasoner.github.io/eyemind/pl-conformance/)

## Publish a release

From a clean checkout, run `./release patch "Describe the changes"`.
The script checks out and updates `main`, tests, bumps the version,
refreshes the release reports, and pushes the release commit and its
annotated tag. The workflows publish the site, GitHub release and npm
package. Use `node tools/submit-reports.js --dry-run` to inspect the EARL
submissions before opening the W3C pull requests.
[EARL reports](https://github.com/eyereasoner/eyemind/blob/main/reports/README.md)

To publish an existing tag, run the **Publish to npm** workflow manually with
the release tag. Select **Verify the package without publishing** for a
dry run. [npm publishing workflow](https://github.com/eyereasoner/eyemind/blob/main/.github/workflows/publish-npm.yml)
