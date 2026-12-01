---
id: the-map-of-a-reading
number: 9
title: The map of a reading
subject: map
status: draft
lang: en
stage:
  built: "MAP and the judgment of a record at level 5; the verbs units, readings and agree; the map ayouni_chapter of the house"
  designed: "rules and measures that read the words of every script, as the anchors of a reading already do"
evidence: ["prosa/book/examples/ch09, run on 2026-12-01", "prosa/doc/PULL.md", "prosa/doc/language/DECLARATIONS.md, MAP", "prosa/styles/ayouni/ayouni.proz, ayouni_chapter"]
---

A map is the shape a house gives to a reading: the reader cuts a text into units and marks what pulls in each one, and the court checks the record against the text. In this chapter I declare the map of a lesson of three short sections. We cut the lesson into units, read it, and let the court compute what my reading says. Then a record quotes the page wrongly, and the court refuses it.

[AUTHOR: where the idea of the map came to you, and the credit you choose to give, when you choose to give it.]

## A lawful page that loses its reader

The last five chapters judged a text against a law: its words, its patterns, its form, its measure. A text that passes all of them is lawful. Is it read?

Take a chapter of a thousand words in a row, with no run, no figure and no table. It can pass every rule of chapters 3 to 7, and a reader still stops in the middle of it. The court of words has nothing to say there, because nothing in it is forbidden.

So a text has two properties. It is lawful, and the court decides. It pulls its reader from one part to the next, and a reader decides. Chapter 8 left that second judgment to a reader in a free file. A map keeps the judgment with the reader, and gives it a shape the court can check.

## A lesson and its map

Here is a lesson of three short sections, a page of the sort a house of programmers writes every week. Its question is the one of chapter 3, on the page of a site tour that listed what its project lacked.

```markdown
# The court refuses a page

Why does the court refuse line 5 of the page of the tour?

## The answer

Line 5 lists what the project lacks, and the house refuses a list of lacks: the rule `lack_listed` matches "nobody has".

## The run

Run the court on the page. It prints two refusals on line 5, with the code `LACK_LISTED`.
```

And here is the law the example declares for it, in a file named `law.proz`.

```proz
DEFINE MAP lesson_map (
  MARKS [question, run, defect, bridge],
  SCALE AT_MOST 5,
  ACTIONS [keep, tighten, show, move, cut],
  LOW AT_MOST 2,
  LEDGER kept,
  EVIDENCE "FRAMEWORK.md C1: run it, then read it"
)

DEFINE READING pull (
  ON lesson,
  ASKS "Unit by unit: what makes the reader go on?",
  MAP lesson_map,
  RECORDS "readings"
)
```

A `MAP` holds five things. `MARKS` names what may pull a reader through a unit: here a question, a run, a defect left in the reader's hands, a bridge to what comes next. The map of my house names six, each a habit of my writing framework: the question, the run, the defect, the stake, the true particular and the bridge. `SCALE` gives the pull a number, from 1 to 5, and a house says what each step means. `LOW` says which units are low: here 2 and under. `ACTIONS` lists what a reader may propose for a unit, and the first one keeps it as it is. `LEDGER kept` asks the reader to name what the text keeps back, and the court then holds three laws on the record.

The `READING` of chapter 8 gains one field, `MAP`, and its record now has a shape. My house gives each step of the scale one meaning, so that two readers score on one scale.

| The pull | What the reader says of the unit |
|---|---|
| 5 | I could not stop here |
| 4 | I wanted the next unit |
| 3 | I went on willingly |
| 2 | I could have stopped here |
| 1 | The unit pushed me away |

## A page cut into units

The court cuts the page for us. The verb `units` prints a record to fill, one unit per section, with the first words and the last words of each one already quoted.

```text
> prosa units lesson.md
---
reading: 
reader: 
date: 
---

tension central: 

## Unit 1

from: Why does the court refuse line 5
to: 5 of the page of the tour?
marks: 
pull: 
opens: 
raises: 
pays: 
leaves: 
because: 
action: 
```

Two more blocks follow, of the same shape. The two quotations are the anchors of a unit: its first words and its last words. The cut is a proposal: a reader may cut the page otherwise, so long as the units follow each other and cover it.

I fill each block as I read. A tension is a thing the page makes me want and keeps back, and this page has one, its question. I name it `central`. Then, for each unit, I say what pulls, how strongly, what the unit does to the tension, why, and what I would do. A unit opens a tension, raises it, pays it, or leaves it in the reader's hands.

Here is my record, its three units and the tension they move:

```markdown
tension central: Why does the court refuse line 5 of the page?

## Unit 1

from: Why does the court refuse line 5
to: 5 of the page of the tour?
marks: question
pull: 4
opens: central
because: The page opens on the question its reader brought.
action: keep

## Unit 2

from: Line 5 lists what the project lacks,
to: lacks: the rule lack_listed matches "nobody has".
marks: none
pull: 2
pays: central
because: The answer comes before the run that should give it.
action: move

## Unit 3

from: Run the court on the page. It
to: on line 5, with the code LACK_LISTED.
marks: run
pull: 2
because: The run shows what the reader already knows.
action: move
```

The curve is in the three pulls: 4, 2, 2. The second unit pays the tension the first one opened, and the third moves nothing.

## What the court computes

The record is saved under the folder the reading names, and the verb `readings` judges it.

```text
> prosa readings first.proz
recorded  pull  lesson.md
    asks: Unit by unit: what makes the reader go on?
    record: readings/lesson.pull.md
    map: lesson_map, 3 units, 53 of 53 words covered, curve 4 2 2
    lesson.md:7  warning  LEDGER_EMPTY  unit 2
        At the end of the unit 2 no tension is open: the reader can stop there.
    lesson.md:7  warning  UNIT_WITHOUT_MARK  unit 2
        Nothing pulls the reader through the unit 2: its mark is none.
    lesson.md:11  warning  UNIT_MOVES_NOTHING  unit 3
        The unit 3 opens, raises, pays and leaves nothing.
1 recorded, 0 due
```

The court found every quotation in the page, and the units cover its 53 words. Then it read my marks and raised three warnings, each on the line where its unit starts.

Read them together, and they tell one story. The page answers its question in its second section. From there nothing is kept back, and the reader can stop. The run comes last, and it shows what the reader already knows.

The three warnings come from three laws, and the `LEDGER kept` of the map asks for them.

| The law | What it asks of a text | Its findings |
|---|---|---|
| The debt law | It opens a tension before it pays it, and it pays what it opened | `PAID_BEFORE_OPENED`, `NEVER_PAID` |
| The motion law | Each unit opens, raises, pays or leaves a tension | `UNIT_MOVES_NOTHING` |
| The continuity law | Before the last unit, one tension at least is open | `LEDGER_EMPTY`, `CENTRAL_LATE`, `CENTRAL_SILENT` |

The findings are mine. The court computed them from my marks, and a reader with other marks gets other findings. What the court adds is the rule: the same marks give the same findings on every machine.

## The run before the answer

The repair is one move: the run goes before the answer. The page `lesson-repaired.md` holds the same three sections in that order, and `repaired.proz` binds it to the same law.

```text
> prosa readings repaired.proz
recorded  pull  lesson-repaired.md
    asks: Unit by unit: what makes the reader go on?
    record: readings/lesson-repaired.pull.md
    map: lesson_map, 3 units, 53 of 53 words covered, curve 4 4 4
1 recorded, 0 due
```

Silence, and a flat curve at 4. In the record of the repaired page, the run raises the tension and the answer pays it:

```markdown
## Unit 2

from: Run the court on the page. It
to: on line 5, with the code LACK_LISTED.
marks: run
pull: 4
raises: central
```

The run puts two refusals on the screen that the reader cannot explain yet, and the answer pays them. That is the habit of chapter 3, run it and then read it, seen as a ledger.

## A quotation the page lacks

An AI model writes a record like mine in a few seconds. Can it be believed?

Each unit quotes the page at both ends, and the court looks for the words. Here is the same record with one word changed in the second unit, "lists" written as "names", saved in another folder that `misread.proz` names.

```text
> prosa readings misread.proz
refused   pull  lesson.md
    asks: Unit by unit: what makes the reader go on?
    record: misread/lesson.pull.md
    map: lesson_map, 3 units, 31 of 53 words covered, curve 4 2 2
    misread/lesson.pull.md:19  error  ANCHOR_NOT_FOUND  unit 2
        The text does not hold the words the unit 2 starts on: "Line 5 names what the project lacks,".
0 recorded, 0 due, 1 refused
```

Refused, and the court computed no law: a record that quotes words the page lacks is no reading of that page. The court compares an anchor word by word, in lower case, and leaves out punctuation, accents and the marks of code: the backticks around `lack_listed` count for nothing, and a changed word counts. The rule cuts both ways. When I rewrite a section, the record that quoted it fails, and the section waits for a new reading.

A quotation found proves that a record reads this page. It proves nothing of the reading itself: for that, a second reader reads the same page. Here a second record, written for the example, scores the lesson 4, 4 and 1.

```text
> prosa agree readings/lesson.pull.md second/lesson.pull.md
3 units in each record; 3 start on the same words.
Pull: equal in 1, one point apart or less in 2, mean difference 1.00 point.
Contested units, two points apart or more: unit 2 (pulls 2 and 4).
```

The two readers agree on the opening and contest the answer. An editor's hour goes to unit 2.

## Where it stands

Built: `MAP`, the field `MAP` of a `READING`, the judgment of a record at level 5, the verbs `units`, `readings` and `agree`, and the map `ayouni_chapter` of my house.

Designed: rules and measures that read the words of every script, as the anchors of a reading already do.

## In your hands

Take a page you wrote last month and cut it with `prosa units`. Name its central tension in one sentence. If you cannot, that is your first finding.

Then read the page yourself, unit by unit, and save the record. Where a unit hands a tension to its reader, an exercise for instance, the unit leaves it. Ask a colleague or an AI model to read the same page under the same map, and run `prosa agree` on the two records. Start with the units you contest: a second look is worth its time there.

A court, its excuses, its readings and the maps of its readings: now the law is whole. The next chapter puts its first subject under it, the AI agent that drafts my pages.
