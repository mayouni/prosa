# The pull of a text

The pull of a text is what makes its reader go on from one unit to the next. Language 0.2 holds it in this way: a reader
marks the pull unit by unit, and the court holds that record to account. The author ruled the five points at the end of
this page on 30 November 2026, and every figure below comes from a command listed there.

## A lawful text and a text that pulls

The court of language 0.1 judged whether a text is lawful: its words, its patterns, its form and its measures. Under that
court the Prosa book gave 0 findings across 14 files, and its first chapter holds 1,002 words in a row with no run, no
figure and no table within reach. A reader feels the length, and a court of words stayed silent.

The house wrote the same remark twice on 30 November 2026. Decision AWF-17 says of a chapter the author sent back: "The
lint and the style court were green on that text". Decision AWF-18 says of a figure used in 353 places: "no court of the
house caught it".

So a text has two properties.

| Property | The question | Who answered in 0.1 |
|---|---|---|
| Lawful | Does the text keep the rules of its house? | The court, levels 1 to 4 |
| Pull | Does the reader want the next unit? | A reader, in a free record of level 5 |

An editor of novels works on the second property with a map: the text cut into units, and for each unit what pulls, how
strongly, why, and what to do. Language 0.2 takes one idea from that practice, the map, and builds the rest from the model
below.

## The ledger of a text

The model has five words.

- **A unit** is a span of the text that does one job for the reader. The units follow each other and cover the text.
- **A tension** is a thing the text makes the reader want and has kept back: an answer, an outcome, a result, a skill.
- **A move** is what a unit does to a tension. It opens one, raises one, pays one, or leaves one in the reader's hands.
- **A mark** names what pulls in a unit. Each house declares its own list.
- **The pull** of a unit is a number on the scale of the house.

The tensions of a text and the moves of its units make a ledger, and three laws hold on it.

1. **The debt law.** A text pays what it opened, and it opens before it pays. An answer that stands before its question is
   an explanation the reader did not ask for.
2. **The motion law.** Each unit moves the ledger. A unit that opens, raises, pays and leaves nothing gives the reader the
   state they came with.
3. **The continuity law.** Before the last unit, one tension at least is open. The central tension opens in the first
   unit, each stretch of the text touches it, and the end pays it or hands it over.

The same ledger reads a story and a lesson. The domain changes what a tension is and what pays it.

| | A novel | A chapter that teaches programming |
|---|---|---|
| Who wants | A character, and the reader through the character | The reader, with the editor open |
| A tension | A desire, a danger, a secret, a bond under strain | A question, a run whose answer is awaited, a defect |
| A payment | An event that changes the story | The answer of the machine, then the principle read from it |
| A leak | A cause explained before the scene needs it | A principle stated before the run that calls for it |

For the AYOUNI house, each mark is a habit that a commitment of the writing framework already names.

| Mark | The habit | Commitment |
|---|---|---|
| `question` | A question put to the reader or to the machine, answered within the page | C6 |
| `run` | A thing the reader runs, then its exact answer | C1 |
| `defect` | The wrong version shown, or a defect left in the reader's hands | C2 |
| `stake` | What the point means for people, for the craft or for the country | C10 |
| `particular` | A true particular of the author | C4 |
| `bridge` | The hand-over to what comes next | C9 |

"Run it, then read it" is the debt law at the size of a paragraph: the run opens, and the reading of its answer pays. The
house refuses the teaser and the riddle by a rule of its style, and the map changes nothing there: a unit pulls by a
question or a run, in plain sentences.

## What the reader decides and what the court decides

The reader, a person or an AI model, decides five things for each unit: where it starts and ends, its marks, its pull, the
reason, and the action. The court decides whether that record is lawful, then computes the laws on it.

| The court checks | Finding |
|---|---|
| The record holds units, and each unit holds its fields | `RECORD_WITHOUT_UNITS`, `UNIT_FIELD_MISSING` |
| Each unit quotes its first words and its last words, and the text holds them in that order | `ANCHOR_NOT_FOUND`, `UNIT_OUT_OF_ORDER` |
| The units cover the text | `TEXT_NOT_COVERED` |
| Each mark, each action and each tension is declared, and each pull is on the scale | `UNKNOWN_MARK`, `UNKNOWN_ACTION`, `UNKNOWN_TENSION`, `PULL_OFF_SCALE` |
| The first unit and the last unit reach the bound of the map | `COLD_OPENING`, `WEAK_CLOSE` |
| Low units in a row stay within the bound | `LOW_RUN` |
| A low unit carries a repair, and a unit carries a mark | `LOW_UNIT_KEPT`, `UNIT_WITHOUT_MARK` |
| The debt law | `PAID_BEFORE_OPENED`, `NEVER_PAID` |
| The motion law | `UNIT_MOVES_NOTHING` |
| The continuity law | `LEDGER_EMPTY`, `CENTRAL_LATE`, `CENTRAL_SILENT` |

A finding of the first four rows is an error on the record: the court refuses a reading that quotes words the text lacks.
A finding of the other rows is a warning on the text, at the line where the unit starts: it is the reader's judgment,
computed by the court.

Three consequences follow.

- **An AI model's reading is checked before it is believed.** Each unit quotes the text, and the court finds the quotation
  or refuses the record.
- **A reading lives as long as the text it quotes.** When the author rewrites a unit, its anchor fails, and the reading of
  that unit is due again. `ALLOW_STALE` holds the same rule for an excuse.
- **Two readings of one text are compared unit by unit.** `prosa agree` counts the units on which two readers agree and
  lists the units they contest. The editor's time goes to the contested units.

An anchor is compared word by word, in lower case, with accents and vowel marks removed. For an anchor the court reads a
word as a run of letters of any script, so the record of a house that writes in Arabic is checked by the same court. Rules
and measures keep the Latin word of language 0.1.

## The declaration

Language 0.2 adds one kind, `MAP`, one field on `READING` and one measure on `PROFILE`. Each value has a shape that the
grammar of 0.1 parses. The house declares the map in `styles/ayouni/ayouni.proz`, and a book binds it with a reading on
its own form.

```proz
DEFINE MAP ayouni_chapter (
  MARKS [question, run, defect, stake, particular, bridge],
  SCALE AT_MOST 5,
  ACTIONS [keep, tighten, show, move, merge, cut],
  LOW AT_MOST 2,
  LOW_RUN AT_MOST 1,
  OPENS AT_LEAST 3,
  CLOSES AT_LEAST 4,
  UNCOVERED AT_MOST 60,
  LEDGER kept,
  CENTRAL_SILENT AT_MOST 2,
  LOW_ALLOWED_IN ["Where it stands"],
  EVIDENCE "FRAMEWORK.md 0.8: each mark is a habit of C1, C2, C4, C6, C9 or C10, and C3 fixes the section Where it stands"
)

DEFINE READING pull (
  ON book_chapter,
  ASKS "Unit by unit: what makes the reader go on?",
  MAP ayouni_chapter,
  RECORDS "readings"
)
```

The record is a file a person or an AI model writes. It names the tensions of the text, then gives one block per unit.

```markdown
tension central: Where does the court stop, and who judges what it leaves?
tension fates: What happens to each of the four sentences of the page?

## Unit 3

from: Here is a short page for a
to: teaches more than a clean verdict does.
marks: question, run, defect
pull: 5
raises: central
pays: fates
because: The reader marks the page before the court does, and the run answers with one refusal where three were expected.
action: keep
```

The measure `PROSE_RUNS_OVER N` counts the prose runs longer than N words. A run is the prose between two beats, and a beat
is a code block, a table or a figure. The measure gives a count to a check that commitment C1 left to a reader: "no
paragraph of abstract nouns without a run or a figure within reach".

## What the court measured

The figures were read on 30 November and 1 December 2026, on court 0.2.0.

**One chapter read under the map.** An AI model, Claude Fable 5.2, read chapter 8 of the Prosa book under the map of the
house. The record cuts the chapter into 7 units and covers 1,053 of its 1,074 words. The curve is 3, 2, 5, 4, 4, 2, 5. The
court found every anchor. Unit 6, the section "Where it stands", pulls at 2 with the mark `none`: the map names that
section in `LOW_ALLOWED_IN`, and the reading stands with 0 findings.

**The whole book read under the map.** Two fresh readers, AI models, read the ten other pages on 30 November. The 11 records
held 76 units, and the court found every anchor. 17 units were low, and 8 of those were the section "Where it stands". The
court computed 15 findings from the readers' marks: `UNIT_WITHOUT_MARK` seven times, `LEDGER_EMPTY` four times, and once
each `LOW_RUN`, `COLD_OPENING`, `WEAK_CLOSE` and `UNIT_MOVES_NOTHING`.

**The book read again after its repair.** On 1 December the nine low units were repaired, chapter 9 was written, and the
revised pages were read again. The 12 records hold 83 units: 11 are low, and 9 of those are the section "Where it stands".
The court computes 5 findings: `LEDGER_EMPTY` three times and `UNIT_WITHOUT_MARK` twice. The map of the book is in
`book/readings/README.md`.

**The suite of level 5.** The folder `conformance/readings` holds 26 fixtures, and 26 pass. A record with a rewritten
quotation is refused as `ANCHOR_NOT_FOUND`, and a record with two units exchanged as `UNIT_OUT_OF_ORDER`. A text in
Arabic that carries its vowel marks is found by a record that quotes it without them.

**The prose runs of two books.**

| Corpus | Prose runs | Median | Nine in ten at or under |
|---|---|---|---|
| The book the author wrote alone in 2020, chapters 1 to 9 | 522 | 60 words | 320 words |
| The Prosa book, chapters 3 to 10 | 50 | 104 words | 376 words |

The author's own book reaches a run, a table or a figure after 60 words of prose at the median. The Prosa book, drafted
with an AI agent, reached one after 104. The table gives the Prosa book as it stood at commit `9b260ad`: under the bound of
ruling 4 the court raised the warning `PROSE_RUN_LONG` on 8 of its 11 files, chapters 1, 2, 3, 5, 6, 8, 9 and 10. Each one was
repaired the same day with a table or a declaration within reach, as `doc/DECISIONS.md` lists. Chapters 3 to 10 now hold 58
prose runs, with nine in ten at 274 words or under, and the court is silent on the 14 files of the book.

**A private record.** The laws were also computed on an editor's map of one novel, a record kept outside this repository.
Its figures stay with the author.

## The five rulings of the author

The author accepted the five points on 30 November 2026.

1. **The words.** `pull` for the property, `MAP` for the kind, `mark`, `tension`, and the four moves `opens`, `raises`,
   `pays`, `leaves`. The codes follow the words: a unit with no mark is `UNIT_WITHOUT_MARK`.
2. **The split.** A record that fails its anchors or its vocabulary is an error of level 5. A finding of the laws is a
   warning. The court computes the laws only on a lawful record.
3. **The map of the house.** The six marks, the scale of 1 to 5, a low unit at 2 or under, one low unit in a row at most.
   The section "Where it stands" is low by commitment C3: the map names it in `LOW_ALLOWED_IN`, and a declared `ZONE`
   excuses a finding of the laws as it excuses any other.
4. **The bound on prose runs.** The profile `ring_runs` of the house judges every chapter: `PROSE_RUNS_OVER 320 AT_MOST 10
   PER_HUNDRED`. The bound comes from the author's book of 2020, where nine runs in ten stand at 320 words or under by the
   court's count. The experiment that came before the ruling counted 316 with its own rule for a word.
5. **The credit.** The idea of the map came to the author from the unpublished work of an editor of novels. This page names
   no person and quotes no line of that work. The credit line is the author's to write, with the editor's consent. On the same day the author ruled that no page names
   anyone until he says so.

The reference court carries the whole of it since court 0.2.0, and court 0.2.1 holds the two repairs of 1 December. The Zig binary and the WebAssembly build carry the kind,
the field and the measure, at levels 1 to 4. Level 5 stays with the JavaScript court, beside the command `readings`.

## The commands behind the figures

```
node tools/prosa/cli.js units book/src/en/08-the-reading-beside-the-court.md
node tools/prosa/cli.js readings book/book.proz
node tools/prosa/cli.js check book/book.proz --level 5
node tools/prosa/cli.js conformance conformance/readings --level 5
node tools/prosa/cli.js measure book/src/en/01-*.md
node tools/prosa/cli.js measure book/src/en/0[3-9]-*.md book/src/en/10-*.md
node tools/prosa/cli.js measure ../ayouni/books/ring-book/manuscript/text/ch0*.md
node tools/prosa/cli.js agree <record A> <record B>
```
