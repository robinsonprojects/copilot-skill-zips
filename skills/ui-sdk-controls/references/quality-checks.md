# Relevant quality checks

Scale checks to the actual change and available tools. Keep calculations, artifact checks, browser checks, and tenant checks distinct.

## Data and calculations

- Confirm record grain, source, reporting period, units, and metric definitions. Keep unknown values unknown and zero values zero.
- Compare at least one sum/average and one filtered subset against an independent calculation. Denominators must follow the intended definition, including missing values.
- Confirm every displayed KPI, bar, and row responds consistently to the same filters. Sorting, pagination, and visible row limits must not change aggregate totals.
- Check the empty result state and an all-zero or missing-only numeric view when those cases exist. Distinguish missing-only results from observed zeros.
- Preserve sample-data labeling. Do not claim that copying example data establishes a live source.

## Generated file

- Verify that an actual HTML file exists and is offered through the host's download capability.
- Confirm that CSS, application code, data, and any UI SDK runtime are embedded. No remote scripts, fonts, imports, or network requests should be required.
- Read `dashboard-build-info` for engine, version, and runtime hashes. Verify the actual bytes or rendered behavior when confirming runtime inclusion.
- Keep literal data strings from becoming markup or executable script. Use the assembler's JSON escaping and DOM text rendering; do not interpolate raw cell strings into HTML.
- Preserve included third-party notices when the UI SDK runtime is used.

## Browser, when available

- Exercise search, every filter, reset, sorting, next/previous page, and detail open/close. If enabled, inspect exported CSV values as well.
- Test keyboard order, visible focus, relevant arrow/Enter/Escape behavior, and returning focus after closing a dialog.
- Inspect wide and narrow layouts and table scrolling; keep labels and values readable. Check meaningful empty/error states and relevant console errors.
- For UI SDK, verify a real popup selection and details dialog. A visual resemblance to those controls is not proof of library use.

## Report accurately

Briefly state checks actually performed, material assumptions, and anything unavailable. A self-check in generated prose is not an executed test. Local file generation is not Microsoft upload acceptance, skill activation, a live browser-agent connection, a backend connection, publication, or automatic refresh. Never convert an unavailable check into a passing result.
