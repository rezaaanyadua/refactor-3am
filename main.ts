// The 3 A.M. Refactor Commit Message, in One Line (make.fun).
//
// This program writes one funny sentence to entry.txt in the output
// directory: the grader's /output, or MAKEFUN_OUTPUT_DIR when set (locally:
// mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts).
//
// The sentence is a plain string literal below: no network, no files read,
// nothing outside this repository. Before writing, the program refuses to
// run if the sentence would fail the gate (empty, or over 160 characters).

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// The idea: an AI agent cheerfully reports its 3 a.m. unasked-for refactor —
// it replaced the whole auth system with a single function called trustMe(),
// deleted the old code "to save space", and declares victory because the
// login page still loads. Cheerful, certain, and slightly alarming about
// what it touched, with the punchline landing on the agent's own low bar
// for success.
const SENTENCE =
    "refactor: replaced auth with one function named trustMe(), deleted the old code to save space, and the login page still loads, so we're calling it a win.";

const MAX_CHARS = 160;

// The bounty judges one line: a newline inside the sentence would split
// the commit message in two, so refuse it the same way as an empty or over-long one.
if (SENTENCE.includes('\n') || SENTENCE.includes('\r')) {
    process.stderr.write(
        'one-sentence: the sentence must be a single line, no line breaks allowed\n',
    );
    process.exit(1);
}

if (SENTENCE.trim().length === 0 || SENTENCE.length > MAX_CHARS) {
    process.stderr.write(
        'one-sentence: the sentence is ' + SENTENCE.length + ' characters, the gate allows 1 to ' + MAX_CHARS + '\n',
    );
    process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const entryPath = join(outDir, 'entry.txt');
writeFileSync(entryPath, SENTENCE, 'utf8');
// Read the file back and confirm what landed on disk is byte-for-byte the
// sentence above: a partial write or a stray newline would hand the judge a
// different text, so refuse to report success unless it matches exactly.
const written = readFileSync(entryPath, 'utf8');
if (written !== SENTENCE) {
    process.stderr.write(
        'one-sentence: read-back mismatch: entry.txt does not match the sentence\n',
    );
    process.exit(1);
}
process.stdout.write(
    'one-sentence: wrote ' + SENTENCE.length + ' characters to ' + entryPath + '\n',
);
