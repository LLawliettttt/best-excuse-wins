# Best Excuse Wins

A tiny TypeScript program that writes one excuse for a missed deadline to `/output/entry.txt`.

## Run

```sh
node main.ts
```

Requires Node 22 or later (TypeScript runs directly, no build step).

## How it works

`main.ts` holds a single fixed sentence and writes it, unchanged, to `/output/entry.txt` on every run. The output directory is created if it does not exist yet. The program is fully deterministic — no randomness, no network access, no files read from outside this repository — so every run produces the same 116-character, one-sentence entry.
