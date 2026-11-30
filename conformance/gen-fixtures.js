// gen-fixtures.js : writes the conformance fixtures. Each case is a refused declaration or text and its lawful twin.
//   node conformance/gen-fixtures.js      then      node tools/prosa/cli.js conformance --manifest
'use strict';
const fs = require('fs'), path = require('path'); const dir = path.join(__dirname, 'fixtures');
fs.rmSync(dir, { recursive: true, force: true }); fs.mkdirSync(dir, { recursive: true });
const EV = 'EVIDENCE "The author, 2026-11-26: a ruling written for this fixture"';
const style = (holds, extra) => `DEFINE STYLE house (\n  HOLDS [${holds}]\n)\n${extra || ''}`;
const piece = (file, more) => `DEFINE PIECE the_page (\n  FILE "${file}",\n  FOLLOWS house${more ? ',\n  ' + more : ''}\n)\n`;
let n = 0;
// proz(name, expected, source[, text]) writes name.proz (and name.md when a text is given)
function proz(name, expected, src, text) {
  fs.writeFileSync(path.join(dir, name + '.proz'), `// Expected: ${expected}\n${src}`); n++;
  if (text !== undefined) fs.writeFileSync(path.join(dir, name + '.md'), text);
}
const termRule = `DEFINE TERM programmer (\n  MEANS "the person who writes programs",\n  REFUSES [developer, developers],\n  MENTIONS skipped,\n  ${EV}\n)\n`;
const page = body => `# The court of Prosa\n\n${body}\n`;

// ---- level 1: syntax
proz('unexpected-token', 'UNEXPECTED_TOKEN', `DEFINE STYLE house (\n  HOLDS [a_rule] ;\n)\n`);
proz('unexpected-token-lawful', 'none', `DEFINE STYLE house (\n  LANGUAGES [en]\n)\n`);
proz('unterminated-string', 'UNTERMINATED_STRING', `DEFINE STYLE house (\n  MEASURED_FROM "books/ring\n)\n`);
proz('unterminated-string-lawful', 'none', `DEFINE STYLE house (\n  MEASURED_FROM "books/ring"\n)\n`);
proz('unknown-kind', 'UNKNOWN_KIND', `DEFINE VIBE loud (\n  LANGUAGES [en]\n)\n`);
proz('unknown-kind-lawful', 'none', `DEFINE STYLE loud (\n  LANGUAGES [en]\n)\n`);
proz('unknown-field', 'UNKNOWN_FIELD', `DEFINE STYLE house (\n  COLOUR "blue"\n)\n`);
proz('duplicate-field', 'DUPLICATE_FIELD', `DEFINE STYLE house (\n  LANGUAGES [en],\n  LANGUAGES [fr]\n)\n`);
proz('duplicate-field-lawful', 'none', `DEFINE STYLE house (\n  LANGUAGES [en, fr]\n)\n`);
proz('duplicate-declaration', 'DUPLICATE_DECLARATION', `DEFINE STYLE house (\n  LANGUAGES [en]\n)\nDEFINE STYLE house (\n  LANGUAGES [fr]\n)\n`);
proz('missing-field', 'MISSING_FIELD', `DEFINE ZONE hero (\n  EXEMPT_FROM [SAY_ONCE]\n)\n`);
proz('missing-field-lawful', 'none', `DEFINE ZONE hero (\n  EXEMPT_FROM [SAY_ONCE],\n  REASON "The hero holds the tagline the author ruled"\n)\n`);
proz('bad-value', 'BAD_VALUE', `DEFINE PROFILE voice (\n  DASHES SOMETIMES,\n  ${EV}\n)\n`);
proz('bad-value-lawful', 'none', `DEFINE PROFILE voice (\n  DASHES AT_MOST 4 PER_THOUSAND,\n  ${EV}\n)\n`);

// ---- level 2: the declaration by itself
proz('rule-without-evidence', 'RULE_WITHOUT_EVIDENCE', `DEFINE TERM programmer (\n  MEANS "the person who writes programs",\n  REFUSES [developer]\n)\n`);
proz('rule-without-evidence-lawful', 'none', termRule);
proz('unknown-reference', 'UNKNOWN_REFERENCE', style('programmer'));
proz('unknown-reference-lawful', 'none', style('programmer', termRule));
proz('adoption-cycle', 'ADOPTION_CYCLE', `DEFINE STYLE house (\n  ADOPTS [press]\n)\nDEFINE STYLE press (\n  ADOPTS [house]\n)\n`);
proz('adoption-cycle-lawful', 'none', `DEFINE STYLE house (\n  ADOPTS [press]\n)\nDEFINE STYLE press (\n  LANGUAGES [en]\n)\n`);
proz('term-refused-and-required', 'TERM_REFUSED_AND_REQUIRED', style('programmer, plain_words', termRule + `DEFINE WORDLIST plain_words (\n  REFUSES [programmer, coder],\n  CODE PLAIN_WORD,\n  ${EV}\n)\n`));
proz('term-refused-and-required-lawful', 'none', style('programmer, plain_words', termRule + `DEFINE WORDLIST plain_words (\n  REFUSES [coder],\n  CODE PLAIN_WORD,\n  ${EV}\n)\n`));
const pat = (refused, written) => `DEFINE PATTERN lack_listed (\n  MATCHES ["not yet", "never" WITHIN 3 "run"],\n  CODE LACK_LISTED,\n  REFUSED "${refused}",\n  WRITTEN "${written}",\n  ${EV}\n)\n`;
proz('example-not-refused', 'EXAMPLE_NOT_REFUSED', pat('The verifier checks the declaration.', 'The verifier checks the declaration.'));
proz('example-not-lawful', 'EXAMPLE_NOT_LAWFUL', pat('The audit was never once run.', 'The audit is not yet written.'));
proz('example-lawful', 'none', pat('The audit was never once run.', 'The verifier checks the declaration.'));
const form = fields => `DEFINE FORM page (\n  ${fields},\n  ${EV}\n)\n`;
proz('piece-without-subject', 'PIECE_WITHOUT_SUBJECT', style('') + form('TITLE_HOLDS subject') + piece('piece-with-subject-lawful.md', 'FORM page'));
proz('piece-with-subject-lawful', 'none', style('') + form('TITLE_HOLDS subject') + piece('piece-with-subject-lawful.md', 'FORM page,\n  SUBJECT "court"'), page('The court of Prosa judges a text against its declared style.'));
proz('bound-inverted', 'BOUND_INVERTED', `DEFINE PROFILE voice (\n  EXCLAMATIONS BETWEEN 4 AND 1 PER_THOUSAND,\n  ${EV}\n)\n`);
proz('bound-inverted-lawful', 'none', `DEFINE PROFILE voice (\n  EXCLAMATIONS BETWEEN 1 AND 4 PER_THOUSAND,\n  ${EV}\n)\n`);

// ---- level 3: the text against the rules
const withTerm = file => style('programmer', termRule) + piece(file);
proz('term-synonym', 'TERM_SYNONYM', withTerm('term-synonym.md'), page('A developer writes the rule once.'));
proz('term-synonym-lawful', 'none', withTerm('term-synonym-lawful.md'), page('A programmer writes the rule once. The word "developer" is only mentioned here, and `developer` is a name in code.'));
const withList = file => style('forbidden_words', `DEFINE WORDLIST forbidden_words (\n  REFUSES [leverage WRITE "use", "in order to" WRITE "to", "utili*" WRITE "use"],\n  CODE FORBIDDEN_WORD, SEVERITY error,\n  ${EV}\n)\n`) + piece(file);
proz('wordlist', 'FORBIDDEN_WORD', withList('wordlist.md'), page('The court utilizes the declaration in order to judge.'));
proz('wordlist-lawful', 'none', withList('wordlist-lawful.md'), page('The court uses the declaration to judge.'));
const withPattern = file => style('lack_listed', pat('The audit was never once run.', 'The verifier checks the declaration.')) + piece(file);
proz('pattern', 'LACK_LISTED', withPattern('pattern.md'), page('The audit is not yet written.'));
proz('pattern-lawful', 'none', withPattern('pattern-lawful.md'), page('The audit reads the page. It never stops. A run takes one second.'));
const withStart = file => style('opens_on_and', `DEFINE PATTERN opens_on_and (\n  MATCHES ["However"],\n  AT sentence_start,\n  CODE OPENS_ON_HOWEVER,\n  ${EV}\n)\n`) + piece(file);
proz('pattern-position', 'OPENS_ON_HOWEVER', withStart('pattern-position.md'), page('The court reads the page. However, it skips the code.'));
proz('pattern-position-lawful', 'none', withStart('pattern-position-lawful.md'), page('The court reads the page. It skips the code, however long the code is.'));
const withForm = (file, fields, more) => style('') + form(fields) + piece(file, 'FORM page' + (more ? ',\n  ' + more : ''));
proz('title-too-long', 'TITLE_TOO_LONG', withForm('title-too-long.md', 'TITLE_WORDS AT_MOST 6'), '# A map of what a person writes across every page\n\nThe map lists the pages.\n');
proz('title-too-long-lawful', 'none', withForm('title-too-long-lawful.md', 'TITLE_WORDS AT_MOST 6'), page('The court judges a text.'));
proz('title-without-subject', 'TITLE_WITHOUT_SUBJECT', withForm('title-without-subject.md', 'TITLE_HOLDS subject', 'SUBJECT "court"'), '# Where the law sits\n\nThe court judges a text.\n');
proz('title-with-subject-lawful', 'none', withForm('title-with-subject-lawful.md', 'TITLE_HOLDS subject', 'SUBJECT "court"'), page('The court judges a text.'));
proz('lede-without-subject', 'LEDE_WITHOUT_SUBJECT', withForm('lede-without-subject.md', 'FIRST_SENTENCE_HOLDS subject', 'SUBJECT "court"'), page('Every text meets a judge. The court is that judge.'));
proz('lede-with-subject-lawful', 'none', withForm('lede-with-subject-lawful.md', 'FIRST_SENTENCE_HOLDS subject', 'SUBJECT "court"'), page('The court judges a text against its declared style.'));
proz('subject-not-found', 'SUBJECT_NOT_FOUND', withForm('subject-not-found.md', 'TITLE_HOLDS subject', 'SUBJECT_FROM front_matter'), '---\ntitle: The court of Prosa\n---\n\nThe court judges a text.\n');
proz('subject-found-lawful', 'none', withForm('subject-found-lawful.md', 'TITLE_HOLDS subject', 'SUBJECT_FROM front_matter'), '---\ntitle: The court of Prosa\nsubject: court\n---\n\nThe court judges a text.\n');
proz('say-once', 'SAY_ONCE', withForm('say-once.md', 'SAY_ONCE FIRST 150', 'SUBJECT "court"'), page('The court refuses every forbidden sentence by name.\n\n## What the court refuses\n\nThe court names every forbidden sentence it refuses.'));
proz('say-once-lawful', 'none', withForm('say-once-lawful.md', 'SAY_ONCE FIRST 150', 'SUBJECT "court"'), page('The court refuses every forbidden sentence by name.\n\n## The five levels\n\nEach level judges one layer of a text.'));
const H = 'HEADINGS ["The field", "The principle", "In your hands"]';
proz('heading-missing', 'HEADING_MISSING', withForm('heading-missing.md', H), page('The court judges.\n\n## The field\n\nOne.\n\n## In your hands\n\nTwo.'));
proz('heading-out-of-order', 'HEADING_OUT_OF_ORDER', withForm('heading-out-of-order.md', H), page('The court judges.\n\n## The principle\n\nOne.\n\n## The field\n\nTwo.\n\n## In your hands\n\nThree.'));
proz('headings-lawful', 'none', withForm('headings-lawful.md', H), page('The court judges.\n\n## The field\n\nOne.\n\n## The principle\n\nTwo.\n\n## In your hands\n\nThree.'));
proz('heading-case', 'HEADING_NOT_SENTENCE_CASE', withForm('heading-case.md', 'HEADING_CASE sentence'), page('The court judges.\n\n## What The Court Refuses Today\n\nOne.'));
proz('heading-case-lawful', 'none', withForm('heading-case-lawful.md', 'HEADING_CASE sentence'), page('The court judges.\n\n## What the court refuses today\n\nOne.'));
const C = 'CLOSES_WITHOUT ["summary", "in conclusion"]';
proz('closes-on-summary', 'CLOSES_ON_SUMMARY', withForm('closes-on-summary.md', C), page('The court judges.\n\n## Summary\n\nThe court judged.'));
proz('closes-lawful', 'none', withForm('closes-lawful.md', C), page('The court judges.\n\n## Where the next chapter goes\n\nThe next chapter measures a voice.'));
const HO = 'HOLES_CLOSED_AT [review, published]';
proz('hole-open', 'HOLE_OPEN', withForm('hole-open.md', HO), '---\ntitle: The court of Prosa\nstatus: review\n---\n\nThe court judged [AUTHOR: number of pages] pages.\n');
proz('hole-draft-lawful', 'none', withForm('hole-draft-lawful.md', HO), '---\ntitle: The court of Prosa\nstatus: draft\n---\n\nThe court judged [AUTHOR: number of pages] pages.\n');
const allow = (file, holds) => withPattern(file) + `DEFINE ALLOW quoted_record (\n  FILE "${file}",\n  LINE_HOLDS "${holds}",\n  EXCUSES LACK_LISTED,\n  REASON "The line quotes the record"\n)\n`;
proz('allow-stale', 'ALLOW_STALE', allow('allow-stale.md', 'not yet signed'), page('The release is signed.'));
proz('allow-lawful', 'none', allow('allow-lawful.md', 'not yet signed'), page('The record of that day reads: the release is not yet signed.'));
const zone = file => withPattern(file) + `DEFINE ZONE record (\n  EXEMPT_FROM [LACK_LISTED],\n  REASON "A zone that quotes the project record"\n)\n`;
proz('zone-lawful', 'none', zone('zone-lawful.md'), page('The court judges.\n\n<!-- prosa:zone record -->\n\nThe audit is not yet written.\n\n<!-- prosa:end -->\n\nThe court judges again.'));
proz('zone-ended', 'LACK_LISTED', zone('zone-ended.md'), page('The court judges.\n\n<!-- prosa:zone record -->\n\nThe audit reads the page.\n\n<!-- prosa:end -->\n\nThe audit is not yet written.'));
proz('piece-file-not-found', 'PIECE_FILE_NOT_FOUND', style('') + piece('no-such-page.md'));
// a declaration named like a property of a JavaScript object is a name like any other
const ctor = file => style('constructor', `DEFINE TERM constructor (\n  MEANS "the function that builds an object",\n  REFUSES [ctor],\n  ${EV}\n)\n`) + piece(file);
proz('name-constructor', 'TERM_SYNONYM', ctor('name-constructor.md'), page('The ctor builds the object.'));
proz('name-constructor-lawful', 'none', ctor('name-constructor-lawful.md'), page('The constructor builds the object.'));
// HEADINGS with one bare word asks for one heading
proz('headings-bare-word', 'HEADING_MISSING', withForm('headings-bare-word.md', 'HEADINGS "In your hands"'), page('The court judges.\n\n## The field\n\nOne.'));
proz('headings-bare-word-lawful', 'none', withForm('headings-bare-word-lawful.md', 'HEADINGS "In your hands"'), page('The court judges.\n\n## In your hands\n\nOne.'));
// SAY_ONCE excuses the plural of the subject as it excuses the subject
proz('say-once-plural-lawful', 'none', withForm('say-once-plural-lawful.md', 'SAY_ONCE FIRST 150', 'SUBJECT "commitment"'), page('Each commitment states one principle.\n\n## Five commitments\n\nThe five commitments decide what the language declares.'));
// two matches of one PATTERN with SAYS on one line are two findings
const says = file => style('lack_listed', `DEFINE PATTERN lack_listed (\n  MATCHES ["not yet"],\n  CODE LACK_LISTED,\n  SAYS "The text states a lack: state what stands.",\n  ${EV}\n)\n`) + piece(file);
proz('pattern-says-twice', 'LACK_LISTED', says('pattern-says-twice.md'), page('The audit is not yet written, and the index is not yet built.'));
// two pieces on one file: each finding names the piece and the style that raised it
proz('two-pieces', 'FORBIDDEN_WORD, TERM_SYNONYM', `DEFINE STYLE house (\n  HOLDS [programmer]\n)\nDEFINE STYLE plain (\n  HOLDS [forbidden_words]\n)\n` + termRule +
  `DEFINE WORDLIST forbidden_words (\n  REFUSES [leverage WRITE "use"],\n  CODE FORBIDDEN_WORD, SEVERITY error,\n  ${EV}\n)\n` +
  `DEFINE PIECE the_page (\n  FILE "two-pieces.md",\n  FOLLOWS house\n)\nDEFINE PIECE the_plain_page (\n  FILE "two-pieces.md",\n  FOLLOWS plain\n)\n`, page('A developer can leverage the rule.'));

// ---- level 4: the measure
const long = 'The court reads the page and then it reads the page again and then it reads every other page of the book and then it reads the site and the posts and the letters and the notes and every line that a reader may one day meet in print. ';
const short = 'The court reads. It judges. It names the rule. ';
const prof = file => style('voice', `DEFINE PROFILE voice (\n  SENTENCES_OVER 40 AT_MOST 10 PER_HUNDRED,\n  DASHES AT_MOST 4 PER_THOUSAND,\n  SENTENCE_MEDIAN 6 WITHIN 4,\n  MIN_WORDS 50,\n  ${EV}\n)\n`) + piece(file);
proz('off-profile', 'OFF_PROFILE', prof('off-profile.md'), page((long + long + short).trim() + '\n\n' + 'The court — the judge — reads — and names — the rule — every time.'));
proz('on-profile-lawful', 'none', prof('on-profile-lawful.md'), page((short.repeat(8) + long).trim()));
proz('profile-silent-lawful', 'none', prof('profile-silent-lawful.md'), page('The court — the judge — reads.'));
const budget = file => style('intensifiers', `DEFINE WORDLIST intensifiers (\n  REFUSES [very, really, simply],\n  AT_MOST 4 PER_THOUSAND,\n  CODE INTENSIFIER,\n  ${EV}\n)\n`) + piece(file);
proz('budget-over', 'INTENSIFIER', budget('budget-over.md'), page('The court is very strict and really simply fair.'));
proz('budget-under-lawful', 'none', budget('budget-under-lawful.md'), page(short.repeat(90) + 'The court is very strict.'));
const fence = '```\nprosa check page.proz\n```';
const runBound = file => style('run_bound', `DEFINE PROFILE run_bound (\n  PROSE_RUNS_OVER 30 AT_MOST 40 PER_HUNDRED,\n  MIN_WORDS 20,\n  CODE LONG_PROSE_RUN,\n  ${EV}\n)\n`) + piece(file);
proz('prose-runs-over', 'LONG_PROSE_RUN', runBound('prose-runs-over.md'), page(short.repeat(4).trim() + '\n\n' + fence + '\n\n' + short.repeat(4).trim()));
proz('prose-runs-lawful', 'none', runBound('prose-runs-lawful.md'), page(short.repeat(4).trim() + '\n\n' + fence + '\n\n' + short.trim() + '\n\n| Code | Line |\n|---|---|\n| LACK_LISTED | 11 |\n\n' + short.trim()));

// a profile that names a form judges the forms that extend it, as every other rule does
const onForm = (file, form) => `DEFINE FORM chapter (\n  TITLE_WORDS AT_MOST 8,\n  ${EV}\n)\nDEFINE FORM book_chapter (\n  EXTENDS chapter,\n  ${EV}\n)\nDEFINE FORM leaflet (\n  TITLE_WORDS AT_MOST 8,\n  ${EV}\n)\n` + style('run_bound', `DEFINE PROFILE run_bound (\n  ON [chapter],\n  PROSE_RUNS_OVER 30 AT_MOST 40 PER_HUNDRED,\n  MIN_WORDS 20,\n  CODE LONG_PROSE_RUN,\n  ${EV}\n)\n`) + piece(file, 'FORM ' + form);
const twoRuns = page(short.repeat(4).trim() + '\n\n' + fence + '\n\n' + short.repeat(4).trim());
proz('profile-on-extended-form', 'LONG_PROSE_RUN', onForm('profile-on-extended-form.md', 'book_chapter'), twoRuns);
proz('profile-on-other-form-lawful', 'none', onForm('profile-on-other-form-lawful.md', 'leaflet'), twoRuns);

// ---- language 0.2: the map of a reading, at levels 1 and 2
const pageForm = `DEFINE FORM page (\n  TITLE_WORDS AT_MOST 8,\n  ${EV}\n)\n`;
const mapDecl = (more, evidence) => `DEFINE MAP pull_map (\n  MARKS [question, run, bridge],\n  SCALE AT_MOST 5,\n  ACTIONS [keep, tighten, cut],\n  LOW AT_MOST 2,\n  LOW_RUN AT_MOST 1,\n  OPENS AT_LEAST 3,\n  CLOSES AT_LEAST 3,\n  UNCOVERED AT_MOST 5,\n  LEDGER kept,\n  CENTRAL_SILENT AT_MOST 2${more || ''}${evidence === false ? '' : ',\n  ' + EV}\n)\n`;
const readingDecl = m => `DEFINE READING pull (\n  ON page,\n  ASKS "Unit by unit: what makes the reader go on?",\n  ${m ? 'MAP ' + m + ',\n  ' : ''}RECORDS "readings"\n)\n`;
proz('map-lawful', 'none', pageForm + mapDecl() + readingDecl('pull_map'));
proz('map-without-evidence', 'RULE_WITHOUT_EVIDENCE', pageForm + mapDecl('', false) + readingDecl('pull_map'));
proz('map-without-marks', 'MISSING_FIELD', pageForm + `DEFINE MAP pull_map (\n  SCALE AT_MOST 5,\n  ${EV}\n)\n`);
proz('map-ledger-bad-value', 'BAD_VALUE', pageForm + mapDecl().replace('LEDGER kept', 'LEDGER open'));
proz('map-scale-inverted', 'BOUND_INVERTED', pageForm + mapDecl().replace('SCALE AT_MOST 5', 'SCALE BETWEEN 5 AND 1'));
proz('reading-unknown-map', 'UNKNOWN_REFERENCE', pageForm + mapDecl() + readingDecl('other_map'));
proz('reading-map-is-a-form', 'UNKNOWN_REFERENCE', pageForm + readingDecl('page'));
console.log('wrote ' + n + ' fixtures to conformance/fixtures');

// ---- level 5: the record of a reading under a map. These fixtures are judged by `prosa conformance conformance/readings --level 5`.
const rdir = path.join(__dirname, 'readings');
fs.rmSync(rdir, { recursive: true, force: true }); fs.mkdirSync(path.join(rdir, 'readings'), { recursive: true });
let rn = 0;
const text5 = `# The court of Prosa\n\nWhy does a court refuse a sentence? It reads the rule first.\n\n## The run\n\nRun the court on the page. It prints one finding.\n\n## The close\n\nThe next page gives the repair. Change the line and run it again.\n`;
const unit = (name, o) => `## Unit ${name}\n\n` + Object.keys(o).filter(k => o[k] !== undefined).map(k => k + ': ' + o[k]).join('\n') + '\n';
const base = () => ({
  tensions: { central: 'Why does a court refuse a sentence?' },
  units: [
    { from: 'Why does a court', to: 'reads the rule first.', marks: 'question', pull: 4, opens: 'central', because: 'The page opens on the question of its reader.', action: 'keep' },
    { from: 'Run the court on', to: 'prints one finding.', marks: 'run', pull: 4, raises: 'central', because: 'The run shows the refusal.', action: 'keep' },
    { from: 'The next page gives', to: 'run it again.', marks: 'bridge', pull: 4, leaves: 'central', because: 'The close hands the repair to the reader.', action: 'keep' },
  ],
});
// reading5(name, expected, change[, opts]) writes name.proz, name.md and readings/name.pull.md; change edits the lawful record
function reading5(name, expected, change, opts) {
  opts = opts || {}; const r = base(); if (change) change(r);
  const record = '---\nreading: pull\nreader: a fixture\n---\n\n' + Object.keys(r.tensions).map(k => 'tension ' + k + ': ' + r.tensions[k]).join('\n') + '\n\n' + (r.order || [0, 1, 2]).map(k => unit(k + 1, r.units[k])).join('\n');
  const src = style('', (opts.zone || '') + pageForm + (opts.free ? '' : (opts.map || mapDecl)(opts.more)) + readingDecl(opts.free ? '' : 'pull_map')) + piece(name + '.md', 'FORM page');
  fs.writeFileSync(path.join(rdir, name + '.proz'), `// Expected: ${expected}\n${src}`);
  fs.writeFileSync(path.join(rdir, name + '.md'), opts.text || text5);
  fs.writeFileSync(path.join(rdir, 'readings', name + '.pull.md'), opts.record || record); rn++;
}
reading5('reading-lawful', 'none');
reading5('reading-free-lawful', 'none', null, { free: true, record: 'The page reads well. Its second section is short.\n' });
reading5('anchor-not-found', 'ANCHOR_NOT_FOUND', r => { r.units[1].from = 'Run the judge on'; });
reading5('unit-out-of-order', 'UNIT_OUT_OF_ORDER', r => { r.order = [0, 2, 1]; });
reading5('unknown-mark', 'UNKNOWN_MARK', r => { r.units[1].marks = 'suspense'; });
reading5('unknown-action', 'UNKNOWN_ACTION', r => { r.units[1].action = 'polish'; });
reading5('pull-off-scale', 'PULL_OFF_SCALE', r => { r.units[1].pull = 7; });
reading5('unknown-tension', 'UNKNOWN_TENSION', r => { r.units[1].raises = 'secret'; });
reading5('unit-field-missing', 'UNIT_FIELD_MISSING', r => { r.units[1].because = undefined; });
reading5('record-without-units', 'RECORD_WITHOUT_UNITS', null, { record: 'tension central: Why does a court refuse a sentence?\n' });
reading5('text-not-covered', 'TEXT_NOT_COVERED', r => { r.units[1].from = 'It prints one'; r.units[1].to = 'one finding.'; });
reading5('cold-opening', 'COLD_OPENING', r => { r.units[0].pull = 2; r.units[0].action = 'tighten'; });
reading5('weak-close', 'WEAK_CLOSE', r => { r.units[2].pull = 2; r.units[2].action = 'tighten'; });
reading5('low-run', 'LOW_RUN, WEAK_CLOSE', r => { for (const k of [1, 2]) { r.units[k].pull = 2; r.units[k].action = 'tighten'; } });
reading5('low-unit-kept', 'LOW_UNIT_KEPT', r => { r.units[1].pull = 2; });
reading5('low-allowed-lawful', 'none', r => { r.units[1].pull = 2; r.units[1].marks = 'none'; }, { more: ',\n  LOW_ALLOWED_IN ["The run"]' });
reading5('low-in-zone-lawful', 'none', r => { r.units[1].pull = 2; }, {
  zone: `DEFINE ZONE stage (\n  EXEMPT_FROM [LOW_UNIT_KEPT],\n  REASON "The form fixes this section"\n)\n`,
  text: text5.replace('Run the court on the page. It prints one finding.', '<!-- prosa:zone stage -->\n\nRun the court on the page. It prints one finding.\n\n<!-- prosa:end -->'),
});
reading5('unit-without-mark', 'UNIT_WITHOUT_MARK', r => { r.units[1].marks = 'none'; });
reading5('paid-before-opened', 'PAID_BEFORE_OPENED', r => { r.tensions.repair = 'How is the sentence repaired?'; r.units[1].pays = 'repair'; });
reading5('never-paid', 'NEVER_PAID', r => { r.tensions.repair = 'How is the sentence repaired?'; r.units[1].opens = 'repair'; });
reading5('unit-moves-nothing', 'UNIT_MOVES_NOTHING', r => { r.units[1].raises = undefined; });
reading5('ledger-empty', 'LEDGER_EMPTY', r => { r.tensions.repair = 'How is the sentence repaired?'; r.units[1].raises = undefined; r.units[1].pays = 'central'; r.units[2].leaves = 'repair'; r.units[2].opens = 'repair'; });
reading5('central-late', 'CENTRAL_LATE', r => { r.tensions.repair = 'How is the sentence repaired?'; r.units[0].opens = 'repair'; r.units[1].raises = undefined; r.units[1].opens = 'central'; r.units[2].leaves = 'central, repair'; });
reading5('central-silent', 'CENTRAL_SILENT', r => { r.tensions.repair = 'How is the sentence repaired?'; r.units[1].raises = undefined; r.units[1].opens = 'repair'; r.units[2].leaves = 'central, repair'; }, { map: more => mapDecl(more).replace('CENTRAL_SILENT AT_MOST 2', 'CENTRAL_SILENT AT_MOST 0') });
// a hole for the author stands outside the reader's text: its words are left out of the count
reading5('hole-outside-units-lawful', 'none', null, { text: text5.replace('It reads the rule first.\n', 'It reads the rule first.\n\n[AUTHOR: the page, the project and the day when you first saw a court refuse a sentence of yours.]\n') });
// a house that writes in Arabic: the text carries its vowel marks, the record quotes it without them
reading5('anchor-arabic-lawful', 'none', r => {
  r.tensions = { central: 'لماذا ترفض المحكمة جملة؟' };
  r.units = [{ from: 'لماذا ترفض المحكمة', to: 'القاعدة أولا', marks: 'question', pull: 4, opens: 'central', leaves: 'central', because: 'النص يفتح بسؤال القارئ.', action: 'keep' }]; r.order = [0];
}, { text: '# محكمة النص\n\nلماذا ترفضُ المحكمةُ جملةً؟ تقرأُ القاعدةَ أوّلًا.\n' });
console.log('wrote ' + rn + ' fixtures to conformance/readings');
