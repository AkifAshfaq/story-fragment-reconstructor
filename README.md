# Story Fragment Reconstructor

A JavaScript data-cleaning and reconstruction pipeline that processes shuffled, incomplete, and duplicated story fragments into a complete, ordered narrative.

## How It Works

The pipeline runs through 5 sequential steps:

1. **Compact (`compactFragments`):** Filters out `undefined` / empty slots from sparse arrays and logs `[COMPACTED]`.
2. **Sort (`sortFragments`):** Sorts fragments in ascending order by `id` using a custom **Bubble Sort** implementation (preserving stability without built-in `.sort()`).
3. **Deduplicate (`dedupeFragments`):** Removes duplicate entries sharing the same `id`, keeping only the first occurrence and logging `[DEDUPED]` once per duplicate ID.
4. **Fill Missing Gaps (`fillMissingFragments`):** Detects missing IDs between the lowest and highest ID, inserts `{ id, text: "[...]" }` placeholders, and logs `[FILLED]`.
5. **Assemble (`assembleStory`):** Joins all fragment texts into a single newline-separated story string.

## How to Run

Make sure you have [Node.js](https://nodejs.org/) installed, then run:

```bash
node index.js
