# The Microwave's Best Excuse

Entry for the make.fun bounty **"The Microwave's Best Excuse"**
(`u-bussines-alfie-the-microwave-s-best-excuse-d1275488`, $2, closes 3 Dec 2026 22:00 WIB).

## The entry

`main.ts` writes one line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output`):

> Dave, I rotated that plate 47 flawless laps since 7:15. Heating was never in my job description — check the manual.

115 characters, one line, the microwave's own deadpan excuse: it did the spinning, the heating was never in its job description.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

No dependencies. Node 24+ (TypeScript run natively).

## License

MIT
