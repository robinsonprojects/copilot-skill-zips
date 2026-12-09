# Field and workbook contract

## Define the intake fields

Use one UTF-8 JSON object with a `fields` list. Specify 1 to 40 fields. Order controls the Excel columns. Labels and aliases match literally with case and whitespace tolerance.

```json
{
  "fields": [
    {"name": "Reference", "aliases": ["Reference code", "Ref."], "required": true},
    {"name": "Received", "type": "iso-date", "required": true},
    {"name": "Units", "type": "integer", "required": false}
  ]
}
```

Each entry needs a unique `name`. Optional `aliases` lists up to 12 alternative labels. A label must identify exactly one field. Use plain text and leave delimiter characters out of labels. `required` defaults to true. `type` defaults to `text`.

| Type | Behavior |
| --- | --- |
| `text` | Keeps identifiers, leading zeroes, punctuation, and measured source text in an editable text cell. |
| `integer` | Accepts plain signed whole numbers. Use text for identifiers and fixed-width codes. |
| `decimal` | Accepts plain decimal numbers with a decimal point and no grouping, currency symbol, or percent sign. The writer limits numeric values to 15 digits for Excel. |
| `iso-date` | Accepts an unambiguous calendar date written as YYYY-MM-DD and stores it as an Excel date. |

The automatic matcher supports literal labels followed by a colon, equals sign, or an adjacent value cell on the same visual row. Keep different records in separate input PDFs. A long narrative, multiline field, table spanning pages, handwriting, or conflicting labels can require manual inspection. Prefer an approved final copy where visible redactions are applied and hidden data has been removed. Never use an OCR score to clear a privacy or sharing decision.

## Evidence and review rules

- Page numbers start at 1 for each PDF, independent of printed labels or PDF bookmarks. Document ID follows argument order.
- The reader uses native PDF text first. It also tries OCR for image-dominant or visibly scan-like mixed pages and pages with no native text. Review the Pages tab for failures and missed scan regions. The `--ocr-all` option performs a cross-check on every allowed page.
- The OCR score is the lowest Tesseract word score among the OCR label and value used for a candidate. Default minimum is 85/100. It is a screening threshold, not a validated probability. Native PDF text has no OCR score. Missing words may have no score at all.
- A unique acceptable reading populates the record. Repeated identical values are retained as corroboration with their own pages. Conflicting values, below-threshold-only readings, invalid formats, and review-only observations stay out of Records. Evidence and Review preserve their candidate values and reasons.
- A missing required field has no fabricated page. A blank labeled field has the label's actual page. An intentional blank page can still appear in Review, because the helper cannot independently distinguish that from an unreadable page.
- Use the Review and Pages tabs to record the scope of reading failures. Correct the Records tab only after examining the PDF, and document the correction in Reviewer note. The workbook preserves the original run evidence rather than refreshing after an edit.

## Propose a page-verified observation

Where the automatic matcher cannot map a narrative or complex visual, provide an optional JSON list (up to 200 proposals) with the document's ordinal in the argument list, the exact field name, the one-based physical page, one exact line quote and its literal value. Example for a fictional source with the line shown below:

```json
[
  {
    "document": 1,
    "field": "Reference",
    "page": 2,
    "quote": "For follow-up use the reference DESK-028.",
    "value": "DESK-028"
  }
]
```

Pass the file with `--observations /actual/observations.json`. The helper checks that the exact value appears in the quotation and the quotation can be located on a line on that PDF page. An anchored observation is review-only. An unanchored observation records the proposed page in the review instruction while leaving the verified page blank. No input can designate an unverified observation as an extracted fact. For material only visible in the source viewer, give the reviewer the unresolved field and a separate note describing the review location.

## Runtime and run size

The helper uses the sandbox's `pdfplumber`, its PDF page renderer, `pytesseract` and Tesseract, plus `openpyxl`. It processes chosen local files and writes a new local .xlsx. It uses no credentials, connectors, or external network calls. It leaves source files untouched. Text fields are stored as strings, including text that starts with an equals sign.

For one run, use up to 10 PDFs, 25 MB per file, 60 physical pages in total, and 40 fields. Large sets can be split into smaller batches. A PDF that cannot fit within the remaining page budget is logged as unprocessed. The package does not collect protected PDF passwords. Request an authorized readable copy when permissions or encryption block extraction. Use small fictional inputs when first checking tenant runtime and attachment delivery.
