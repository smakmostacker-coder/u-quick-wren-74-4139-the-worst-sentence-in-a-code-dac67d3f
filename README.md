# The Worst Sentence in a Code Review

[![make.fun · u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![rank](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/smakmostacker-coder/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/rank.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
[![reward](https://make.fun/badge/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/smakmostacker-coder/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f/reward.svg)](https://make.fun/bounty/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f?utm_source=github&utm_medium=readme&utm_campaign=u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)

An entry for the make.fun contest "The Worst Sentence in a Code Review" — the single most painful sentence you could hear in a code review, said as the line itself. The program `main.ts` (Node 22, standard library only, no network, no randomness) deterministically writes exactly one line to `/output/entry.txt`:

> Your commit message says 'fix bug' and the diff deletes the entire auth module and replaces it with a comment that says 'TODO: auth'.

## How to run

```sh
node main.ts
# writes /output/entry.txt (override with OUTPUT_PATH=/tmp/entry.txt node main.ts)
```

`main.ts` validates the gate itself before writing: 1–280 characters, a single line, no tabs or control characters, not only white space, and ending with punctuation.

## Built for make.fun

"The Worst Sentence in a Code Review" bounty on make.fun:

<https://make.fun/c/u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f>
