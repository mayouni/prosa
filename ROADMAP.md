# The Prosa roadmap

The roadmap of Prosa is the list of its ten milestones, each with its state on 2026-12-01 and the work that remains. Every
figure on this page comes from a command anyone can run again.

## The state of each milestone

| Milestone | State | Measured |
|---|---|---|
| M1. The language and the reference court | Built | Language 0.2, court 0.2.1: 84 of 84 fixtures pass at levels 1 to 4 and 26 of 26 at level 5; 51 diagnostic codes in contract 0.2 |
| M2. The AYOUNI house as the first style | Built | Lint parity on 123 pages; voice gate parity on 151 of 153 files |
| M3. The agent loop: hook, MCP server, brief | Built | The hook and the three MCP tools ran on test input |
| M4. A book chapter under the court | Open for the author | First verdicts recorded: 14 findings, 3 true |
| M5. The Haro twin and the Zig binary | Built | Zig: 232 of 232 cases identical. Wasm: 84 of 84 fixtures. Twin: 73 of 84 fixtures, 11 named seams |
| M6. The drift measure | Built | 36.5 colons per thousand words in the 2026 drafts, 15.1 in the Ring book |
| M7. A second house | Example only | `styles/plain_manual` passes on 4 files |
| M8. The website | Built | 14 pages in the Docket theme, with the Why and AI & agents sections of the family, set in IBM Plex, 0 findings across 15 files; Zayn's UI audit passed K01 to K37 at six widths, by Day and by Night, on 2026-11-27 |
| M9. The book | Draft | 12 chapters, about 11,000 words, 0 findings across 15 files |
| M10. The pull of a text | Built | The kind `MAP` and the judgment of a record at level 5; the 12 pull readings of the book are recorded: 83 units, 5 findings of their readers |

## What remains

**For the author.**

- M4 asks for the author's remarks on one governed chapter and one free chapter, counted side by side. The count is his.
- The book holds 24 `[AUTHOR: ...]` holes and seven `ALLOW` declarations in `book/book.proz`. Each waits for a ruling.
- Two style rules gave false findings in the trial: `calques` on the word "hole", the framework's own term, and `hedges` on "kind of"
  as a noun. The author rules on each.
- The drift run proposes an upper bound on colons and lower bounds on questions and exclamations.
- Chapter 6 of the book says the Refinement manuscript was written with an AI agent. The claim is inferred and waits for
  confirmation.
- The decisions taken on his delegation on 2026-11-30 are in `doc/DECISIONS.md`, each with its alternatives and its reason.
  He overrules one by editing it.
- Chapter 9, "The map of a reading", teaches the kind `MAP` with three runs on a lesson of three sections. It holds one
  marker for the author: where the idea of the map came from, and the credit he chooses to give.

**For the book.**

- The 12 pull readings are in `book/readings/`, with the map of the whole book in its `README.md`. The nine low units of
  the first readings were repaired on 2026-12-01, and the pages were read again. Fresh readers, AI models, now mark 2 units
  low outside the section "Where it stands", in chapters 2 and 3, each with the action they propose. The author rules on
  each, and on the remarks the readers give chapter by chapter.

**For the court.**

Court 0.2.1 carries language 0.2, which the author ruled on 2026-11-30 from `doc/PULL.md`.

- A `MAP` gives a reading its shape: units, marks, a scale, actions and the laws of a ledger of tensions.
- At level 5 the court judges the record of a reading under a map. A record that quotes words the text lacks is refused,
  and each law the record breaks is a warning on the text.
- The measure `PROSE_RUNS_OVER` counts the stretches of prose with no run, table or figure, and the house bounds it for a
  chapter.
- A profile that names a form with `ON` judges the forms that extend it, as the specification says of every rule.
- On an HTML page the beats of a prose run are the `pre` blocks: a table and a figure of a page are read as prose there.
- A marker left for the author, a block that opens on `[AUTHOR:`, stands outside the words of a reading, and `prosa units`
  keeps an underscore in the anchors it prints. Both repairs are of 2026-12-01, in court 0.2.1.
- The anchors of a reading read words of any script. Rules and measures read Latin words: opening them to other scripts
  asks for one table of letters shared by the two courts.

Court 0.1.1 closes the six gaps the trial found. Each has a fixture, and the Zig binary judges each one as the reference
court does.

- `SAY_ONCE` excuses the subject's plural as it excuses the subject: "five commitments" stands twice under the subject
  "commitment".
- Two matches of one `PATTERN` with `SAYS` on one line are two findings.
- A file that two pieces bind is judged once per piece, and each finding names its piece and its style.
- A `HEADINGS` field with one bare heading is a list of one. Court 0.1.0 stopped on it.
- A declaration named `constructor` is a name like any other: the maps of names have no prototype.
- `readHtml` reads the 3 MB page of the Zayn book in about 1 second, against 126 seconds before, with the same model on 48
  pages and on 20,000 generated pages of unclosed tags.

**For the Zig binary.**

- It carries `check`, `measure`, `conformance` and `version`. The commands `brief`, `drift`, `readings`, `units`, `agree` and `pack` stay with
  the JavaScript court, as does the readings block of level 5.
- The WebAssembly build (203 KB) gives the same findings as the reference court on 84 of 84 fixtures. `prosa_check`
  judges one declaration on one text, and `prosa_check_files` judges it on a map of named texts in place of a folder:
  a `FILE` or `FILES` of a `PIECE` and the `FILE` of an `ALLOW` resolve in the map.

**For the Haro twin.**

- The eleven seams are listed in `haro/twin-expected.csv`. The ratchet lets the list shrink and refuses its growth.

**For the site and the repository.**

- The site is published at <https://mayouni.github.io/prosa/> by a workflow of GitHub Pages on every push that touches
  `site/`.
- The Docket theme sets the site on a paper ground with black ink, a blue link and a yellow signal. It holds two themes, Day
  and Night, and "System" follows the reader's system. The front page carries a docket: the first finding of five real runs
  of the court on fixtures of the suite.
- IBM Plex Sans and IBM Plex Mono are carried in `site/fonts/` under the SIL Open Font License, in four Latin1 files of 79
  KB in all. Each page preloads them, and a face that arrives late is left for the next page: nothing moves once painted
  (K22).
- Zayn's UI audit raises one finding per page on the trail: it takes the root of the Zayn repository as the site's root. The
  trail of each page starts at the Prosa front page.
- The three house checkers stay in service in their own repositories. Their retirement is the author's decision.
- M7 becomes real when a house outside Softanza writes its own `.proz`.

## The commands behind the figures

```
node tools/prosa/cli.js conformance
node tools/prosa/cli.js conformance conformance/readings --level 5
node tools/prosa/cli.js readings book/book.proz
node tools/prosa/cli.js check prosa.proz
node tools/prosa/cli.js check site/site.proz
node tools/prosa/cli.js check book/book.proz
node tools/prosa/cli.js pack --check
node tools/prosa/parity.js
node tools/prosa/wasm-parity.js
node haro/judge-prosa-court.js
node tools/parity/lint-parity.js <folder>
```
