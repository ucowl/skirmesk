# Agent notes

## Rulebook text (`rules/`)

| File | What it is |
|------|------------|
| `rules/PLAYTESTGREAT HELM 0.4.0 (6 x 9 in).pdf` | Source: Great Helm playtest rulebook, beta 0.4.0, 198 pages, ~150 MB. Do not open it; use the text files. |
| `rules/text_raw.txt` | Full text of the PDF (`pdftotext -layout`, playtest watermark removed). 8,666 lines, ~50k words. Never read it whole. |
| `rules/text_refs.txt` | Line index into `text_raw.txt`, ~360 lines. Start here. |

### Looking something up

1. Grep the index for the topic:
   ```
   grep -i 'momentum' rules/text_refs.txt
   652-656      18       momentum > Gaining momentum
   ```
2. Read only that line range of `rules/text_raw.txt`: Read tool with `offset=652 limit=5` (limit = END - START + 1), or `sed -n '652,656p' rules/text_raw.txt`.
3. If the index has no matching entry, grep the text itself (`grep -n -i 'fumble' rules/text_raw.txt`), find the section or page that contains the hit line in `text_refs.txt`, and read that range for context.
4. For a "see page N" reference in the rules, look up page N in the PAGES table of `text_refs.txt`.

### Index format

- **SECTIONS**: `START-END  PAGES  group > title`. Line ranges are 1-based and inclusive. A group row (no `>`) spans all of its entries, so prefer the narrower entry rows.
- **PAGES**: `PAGE  START-END  title`, one row per book page. Individual scenarios (pages 60-101) and solo scenarios (pages 168-185) are only listed here, by name.
- Page numbers are the numbers printed in the book, which match the PDF page numbers.
- The book's own contents pages (pages 4-5) have wrong page numbers in places. Trust `text_refs.txt` over them.

### Quirks of `text_raw.txt`

- Two-column pages are extracted side by side, so a single line can hold text from both columns. Tables (weapons, armor, d6 lists) are aligned with spaces, not delimited.
- Each page's first line starts with a form feed (`\f`). Printed page numbers appear as lone numbers near the page edges.
- Full-page images show up as near-empty pages. Some image labels survive as stray characters (for example a lone `B` or `r`).

### Keeping line numbers valid

- Line 2 of `rules/text_refs.txt` holds the sha1 of the `text_raw.txt` it was built from. Check it with `shasum rules/text_raw.txt`. If the hashes differ, the line ranges are stale: fall back to grep and tell the user the index needs regenerating.
- Do not edit `rules/text_raw.txt`. Any added or removed line shifts every range after it.
