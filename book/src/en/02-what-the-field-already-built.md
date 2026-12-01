---
id: what-the-field-already-built
number: 2
title: What the field already built
subject: field
status: draft
lang: en
stage:
  built: "the parity of the court's twelve measures with the house lint, run on 81 English pages and 42 French pages of three AYOUNI books"
  designed: "the retirement of the house's three checkers in favour of one declaration"
evidence: ["prosa/doc/PROPOSAL.md, section 3 and Sources", "prosa/tools/parity/lint-parity.js, run on 2026-11-26", "ayouni/writing-framework/tools/style_lint.py"]
---

The field of prose governance is everything people built to hold a text to rules: linters, controlled languages, the measures of style, the catalogues of what AI models overuse. In this chapter I read it family by family and say what each one gives. I add the three checkers my own house wrote, and I run one of them beside the court. Then I say where the field leads, and what I kept from it.

A word on my sources. I cite each work by its title and year, and the list is the one my proposal for Prosa was written from, in `doc/PROPOSAL.md`.

## The linters

A linter is a program that reads a text against rules and reports each breach with its line. Programmers know linters for code. For prose the field has three that I name: Vale, textlint and proselint.

What they give is large. The rules are files, kept in the repository beside the text. The linter knows the markup, so it reads the sentence and skips the code sample. And it runs in CI, the checks that a repository runs on every change. The Thoughtworks Technology Radar lists Vale among its tools, and the handbook of PostHog has a page named "Vale and prose linting".

A rule of Vale is a small YAML file with a regular expression in it: a formula of characters that matches text. Here is a rule of that shape, written for this page, which flags two intensifiers:

```yaml
extends: existence
message: "Consider removing '%s'."
level: warning
ignorecase: true
tokens:
  - very
  - really
```

A programmer reads it. A writer asks a programmer.

## The controlled languages

A controlled language is a natural language cut down on purpose: a fixed lexicon, and one meaning for each word. ASD-STE100, Simplified Technical English, is an industry's standard for its technical manuals. Kuhn surveyed one hundred such languages ("A Survey and Classification of Controlled Natural Languages", Computational Linguistics, 2014).

They prove one thing at the scale of an industry: one thing, one word works.

The price is the language itself. The standard chooses the lexicon, for everyone.

A house can keep the proof and choose its own words. Here is one entry of the lexicon of my house, declared in the language this book teaches:

```proz
DEFINE TERM programmer (
  MEANS "the person who writes programs",
  REFUSES [developer, developers],
  MENTIONS skipped,
  EVIDENCE "FRAMEWORK.md section 4: developer for programmer is a forbidden word"
)
```

One thing, one word, and the word is mine. Chapter 4 runs it.

## The measures of style

Stylometry is the measure of a style by counting small features: the length of sentences, the rate of a function word, the share of a mark. Mosteller and Wallace, Burrows, and Biber with his set of features showed that a voice is measurable, as a distribution of such features.

Their question was: who wrote this? Mine is the next one. If a voice can be measured, can a draft be held to the measure?

## The catalogues of AI habits

The newest family lists what AI models write too often.

| The work | What it gives |
|---|---|
| "Signs of AI writing" | A guide that Wikipedia's editors keep, reported by TechCrunch on 20 November 2025 |
| The studies of excess vocabulary, cited in chapter 1 | Such lists, with their counts |
| Antislop (Paech and co-authors, "Antislop: A Comprehensive Framework for Identifying and Eliminating Repetitive Patterns in Language Models", ICLR 2026) | A sampler, the part of the runtime that picks each next word of an AI model, which steps back when a banned phrase appears, and a profiler that finds the patterns a model overuses against a human baseline |
| LintMe ("Linting Style and Substance in READMEs", CHI 2026) | Detection with deterministic checks, and repair with an AI model |
| The handbook of PostHog | The same division of work |

Antislop goes to the source, and the last two works join a linter to a model.

These catalogues are true of the average. Are they true of me?

In the first chapter of my first AYOUNI book I wrote: "The bottleneck of our age is not writing. It is admission." A general list of AI habits would refuse that sentence, for its "not this, but that". It is mine, and I keep it. The same pattern is noise in one house and voice in another.

## Three checkers of my own

My house is part of the field. Before Prosa it had written three checkers, each for one kind of text.

| The checker | The text it reads |
|---|---|
| `style_lint.py` | The books |
| `check_public.py voice` | The public pages |
| `zayn site shell` | The Zayn site |

They carried my rules, in three programs, in two programming languages.

So the first thing I asked of the court was modest: give the same numbers as the lint I already trust. Here is the run on the third book.

```text
> node tools/parity/lint-parity.js D:/GitHub/ayouni/books/zayn-book/src/en
parity with style_lint.py on 23 page(s) of D:/GitHub/ayouni/books/zayn-book/src/en (en)
  words                 23 of 23
  sentences             23 of 23
  median                23 of 23
  long                  23 of 23
  excl                  23 of 23
  questions             23 of 23
  colon_per_k           23 of 23
  dash_per_k            23 of 23
  ellipses              23 of 23
  colon_leads           23 of 23
  one_sentence_paras    23 of 23
  paragraphs            23 of 23
  calques               23 of 23
  intensifiers          23 of 23
  hedges                23 of 23
  superlatives          23 of 23
  forbidden             23 of 23
  emoji                 23 of 23
```

Every line agrees! The first twelve are the measures: words, sentences, the median, the long sentences, the marks, the paragraphs. The last six are word lists. I ran the same command on the two other books and on the French edition of the first, on 26 November 2026: the twelve measures are equal on each of 81 English pages and 42 French pages.

Two programs, written apart, one answer. That is what a definition buys when it is written down to the word.

## What I kept, and where the field leads

One more family reads a text by its structure: Swales's move analysis holds that a genre is a fixed sequence of rhetorical moves, and RAAMove is a corpus annotated after him. A chapter of mine has such moves too, an opening that says what it will do and a close that is a bridge.

Here is each family once more, with the one thing Prosa took from it and the place where the family stands ahead.

| The family | What Prosa kept | Where the family leads |
|---|---|---|
| The linters | The rule as a file in the repository | Adoption: Vale stands on the Thoughtworks Technology Radar and in the handbook of PostHog |
| The controlled languages | One thing, one word, with the lexicon chosen by the house | An industry's standard: Simplified Technical English |
| The measures of style | The voice as a measure, turned into a contract | The science: the work of Mosteller and Wallace, of Burrows and of Biber |
| The catalogues of AI habits | A set of habits that a house may adopt or decline | The sampler: Antislop acts while the AI model writes, word by word, and the court reads the page after it is written |
| The moves of a genre | The form, which chapter 7 declares | The corpus: RAAMove |
| My three checkers | Every rule they carried | They stay in service in their own repositories |

Prosa stands at language 0.2, with one house.

[AUTHOR: a tool of this field that you used yourself before Prosa, if there is one, and what you remember of it.]

## In your hands

Open the configuration of a prose linter, yours or a public one. Pick three rules. For each, look for the answer to one question: who asked for this rule, and on what day?

Write down what you find. Chapter 3 starts from that question, and from a remark I made once too often.
