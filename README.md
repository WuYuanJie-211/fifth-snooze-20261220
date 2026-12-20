# fifth-snooze-20261220

[![make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/WuYuanJie-211/fifth-snooze-20261220/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)
[![reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31/WuYuanJie-211/fifth-snooze-20261220/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-text-from-your-58430a31)

Entry for the make.fun bounty "The Funniest One-Line Text From Your Alarm Clock After the Fifth Snooze".

The program writes a single one-line entry (1-139 characters) to `/output/entry.txt` as UTF-8.

## Run

```sh
node main.ts
```

This creates the output directory if needed, writes the entry directly to
`/output/entry.txt` with mode `0644`, then reads it back and asserts the
content, the 1-139 character length, and the file mode before exiting 0.

For local verification without touching `/output`, set `ENTRY_OUT`:

```sh
ENTRY_OUT=/tmp/entry.txt node main.ts
```

## Output

- Path: `/output/entry.txt` (or `$ENTRY_OUT` when set)
- Encoding: UTF-8, single line, 1-139 characters
- Mode: `0644`

## License

MIT — see `LICENSE`.
