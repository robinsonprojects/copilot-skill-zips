# Input coverage

Pass the earlier file first and the revised file second. Mixed formats are accepted. The files should contain readable, comparable versions of the same procedure. Use matching heading wording where possible, especially when exporting or preparing excerpts.

| Format | Compared material and references |
|---|---|
| UTF-8 Markdown or plain text (`.md`, `.markdown`, `.txt`) | Nonblank source lines. An ATX heading starts with one to six `#` characters followed by a space. Heading text is treated as a section boundary. Other heading styles are compared as ordinary lines. The report uses source line numbers and heading paths. |
| Word (`.docx`) | Main-body paragraphs, ordinary inline hyperlink labels, and rows of top-level body tables. Section headings use Word outline levels or built-in Heading 1–9 styles. References use body paragraph numbers or table and row numbers, in document order. |

Word layout, formatting, generated list labels and field values, hyperlink destinations, annotations, notes, headers, footers, nested tables, content controls, and embedded or image text are outside the local comparison. Word runs marked as hidden and field instructions are excluded. Word files with unresolved tracked changes in the main document are rejected. To compare current wording, supply separate readable versions or export the intended versions as Markdown or text. PDFs and older binary Word files need a readable export. State any remaining extraction gaps.

## Run the local comparison

Run from the extracted skill folder with Python 3.10 or later. The script uses the standard library and reads only the supplied files.

```sh
python3 scripts/review_changes.py examples/equipment-checkout-earlier.md examples/equipment-checkout-revised.md --output checkout-review.md
```

Omit `--output` for standard output. Use a new output filename for each file run. The supplied example should produce one edit, one addition, and one removal. Section references in the report describe the input files. If you extracted only part of a procedure, state that limitation when sharing the report.

Matching uses the full heading path and comparable text in order. Repeated heading paths require manual alignment if the versions differ. A unique identical body in unpaired sections can suggest a rename or move. The report asks for confirmation before treating those sections as counterparts. Text changes include changes in the spelling, punctuation, or spacing of nonblank lines or blocks. Blank lines and Word formatting are outside the comparison.
