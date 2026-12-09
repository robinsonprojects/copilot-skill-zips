# Fictional Word benchmark

Run from the extracted skill root with fresh output paths. The source document and payload are fictional. Do not supply real work data for the first tenant smoke test.

## Create and inspect

```sh
python3 scripts/word_design.py create --input examples/tool-loan-report.json --output tool-loan-brief.docx --render-dir brief-preview
```

Open the result. Look for the decision at the top, three semantic headings with levels 1, 2, and 1, an editable three-row data table with repeat headers, a native numbered list, an editable link, and a footer page field. Verify inventory values of 12, 7, and 5 against the input. In a supported preview the brief should be readable, with no clipped text or headings separated from their content. The structural audit of the supplied creation example should have zero findings.

## Optional repair benchmark with a separately supplied file

Use the separate fictional test file only if available. Otherwise audit and repair a copy of the generated brief and verify that no unnecessary edits are applied.

```sh
python3 scripts/word_design.py audit --input flawed-tool-loan.docx --report tool-loan-audit.json
python3 scripts/word_design.py repair --input flawed-tool-loan.docx --output tool-loan-repaired.docx --report tool-loan-repair.json --header-table 1 --fit-table 1 --render-dir tool-loan-comparison
```

The audit should report the over-wide fixed table, its non-repeating first row, four sequential blank paragraphs, a heading-level jump, disabled Keep with next and widow control, excessive direct spacing, and an explicit break after an isolated heading. A local preview may place portions of the table outside available page space. Inspect the supplied heading before the authored explicit break to see whether it is visually isolated.

The repair should report exactly three applied changes for this fixture: `enabled_keep_next`, `enabled_repeat_header`, and `fit_fixed_table_width`. The after-audit should omit both table findings. It should retain the break-after-heading finding and defer touching that heading's Keep with next because the next block is an authored page break. Verify the original source stays intact. The repair report should list only `word/document.xml` as changed, and confirm preservation of the other package-member payloads and the remaining document XML.

When rendering is available, inspect paired previews, including the rightmost column and each table continuation, before describing any layout improvement. Fitting the wide table may add pages from wrapping, so verify the font remains legible and confirm that all 26 data rows and the checkout-note hyperlink still exist in the editable DOCX. The spacer-only gaps and the intentionally isolated heading remain open for editorial review. Page counts vary with renderer and fonts.
