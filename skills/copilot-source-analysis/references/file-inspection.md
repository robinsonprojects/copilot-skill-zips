# File inspection

Start with the actual files relevant to the requested result. Identify which were opened, which tools or views were available, which areas were examined, and where extraction stopped. Cite only locations verified from the input. If the file appears in a search result or attachment list but its contents are unavailable, record that separately from inspected coverage.

## Run the structure inspector

Use the packaged `scripts/inspect_source.py` through the host's file-analysis sandbox when the script, interpreter, and approved attachment are accessible. Pass the attachment path as a single argument through the runner. Substitute actual paths for the placeholders in these examples.

```text
python scripts/inspect_source.py ATTACHMENT.xlsx
python scripts/inspect_source.py ATTACHMENT.xlsx --sheet Operations --range A5:E9
python scripts/inspect_source.py ATTACHMENT.xlsx --sheet Operations --header-range A4:E4
python scripts/inspect_source.py ATTACHMENT.docx
```

- **Excel:** The script lists workbook tabs and their visibility. By default it profiles `A1:AN40` of up to eight worksheets. Check `profiled_window` and `worksheets_without_profile`. Use `--sheet` and `--range` to inspect a relevant window of up to 200 rows and 80 columns. Use `--header-range` with `--sheet` only for a range confirmed as headers by the user, a named table, or a reliable view. It returns stored labels and number formats for that range. Text-only candidate rows are leads to verify. Column counts include every row in the profiled window, including headers or subtotals inside that window. Use a confirmed detail range before treating these as record counts.
- **Word:** The script identifies styled or outlined headings and top-level tables in the first 250 body blocks. Block numbers are positions in the document body. Use a layout-aware view to verify pagination, visual reading order, text boxes, nested tables, scanned content, and any labels or exceptions that affect the result.
- **Output and fallback:** Success returns JSON with `status: ok`. Use its locations and coverage in the source map. The helper reads the local file and prints structural evidence. It does not emit detail rows, body text, formula expressions, or recalculated values. Sheet names, headings, and requested header cells may still contain sensitive information. Keep them in the authorized context. A missing tool, unreadable file, size limit (20 MiB file or 40 MiB expanded), or unsupported format calls for an available native reader or a minimal approved excerpt. Report what remains unverified.

## Excel and other workbooks

1. **Map the workbook.** Inventory visible and, where accessible, hidden worksheets, tables, named ranges, and summary views. Mark the role of each region for this request. Note the intended grain, such as one row per person per period. Confirm the data boundary using anchors and local checks. Mark titles above the table, merged or multirow headers, repeated headers, split tables, blank rows, hidden regions, subtotals, and footnotes that may be mistaken for records.
2. **Map the fields.** Record exact displayed headers and locators. For multirow headers capture the full label path. Note collisions, duplicate labels, unlabeled columns, field types and units, date formats, and identifiers that must retain leading zeros. Distinguish a raw input, formula, lookup, displayed value, and subtotal. State whether formulas, cached values, and dependencies were accessible. Do not claim recalculation or refresh from a cached display.
3. **Test the structure.** Inspect across the tabs and relevant portions of each table, including the end and known exceptions. Use a reliable full-range scan when coverage, counts, or uniqueness matter and report when this was not possible. Check blanks, zeros, errors, duplicates at the intended grain, mixed types, filters and hidden rows if visible to the reader, and month columns that repeat or change. When rows are joined across sources, measure missing keys, unmatched rows, and duplicates on each side with available tools before relying on the join. Ask before folding duplicates, choosing an alias, or changing the grain.
4. **Translate into runtime checks.** Prefer confirmed header signatures, Excel tables, named ranges, and stable anchors over sample row or column positions. Keep original and proposed normalized labels paired. Normalization that collapses distinct fields needs an explicit exception. Verify that reordered or newly added columns cannot silently shift the meaning of a required field.

## CSV or TSV

Check delimiter, encoding or failed decoding, quoting, repeated headers, ragged records, mixed types, leading zeros, date interpretation, and the distinction between empty fields and missing records. Report when the source was previewed as rendered text rather than parsed. Delimited files do not expose worksheet layout, formulas, or hidden ranges.

## Word, PDF, slide decks, and scans

1. **Map the document.** Identify heading hierarchy, section order, tables, forms, repeated page headers or footers, footnotes, appendices, and callouts. Record version, date, or status only when visible. Cite the heading path, page or slide if verified, and the table name, row, or field where needed.
2. **Check the layout when meaning depends on it.** Look for multiple columns, wrapping, merged table cells, content continued across pages, checkboxes, embedded images, tracked changes, and exceptions outside the main body. Use a layout-aware view when available. State when a text extraction cannot show row alignment, reading order, checkboxes, or visually encoded meaning. Flag scanned or low-confidence text. Ask for a readable copy or a targeted excerpt when needed.
3. **Identify precedence and exceptions.** Locate main rules, eligibility conditions, exceptions, effective dates, and superseded passages. Ask which approved version prevails when sources disagree or authority is unclear. A heading, comment, example, or earlier draft is insufficient to establish an approved rule on its own.

## When the source cannot answer the question

Identify the smallest follow-up that resolves the affected result. A header-only export can establish labels and some layout. A sanitized fixture can establish structure and example behavior. Neither establishes live permissions, workbook-wide quality, or how future versions behave. If access remains partial, carry that limit into the inspection report and any downstream draft.
