# Input format for the HTML UI Kit

Pass a UTF-8 JSON object to `scripts/build_ui.py`. See the three runnable files in `examples/`. Required text must contain at least one non-space character. Upper limits count characters after trimming.

| Field | Format |
|---|---|
| `mode` | Required. `dashboard`, `explorer`, or `workflow` |
| `title` | Required, up to 100 characters |
| `summary` | Optional, up to 320 characters |
| `source` | Required, up to 280 characters. Plain text with source, date or period, scope, and fictional label when applicable |
| `groupLabel` | Optional for records, up to 28 characters. Default `Team` |
| `dateLabel` | Optional for records, up to 28 characters. Default `Target date` |
| `statusOrder` | Dashboard or explorer. One to eight unique status names (up to 48 characters each). First three get dashboard cards. Keep the full list in the chart and filters |
| `records` | Dashboard or explorer. Zero to 250 records. Each has a required `name` (120 characters), required `status` from `statusOrder`, optional `group` (80 characters), optional ISO `date` (`YYYY-MM-DD`), and optional `detail` (800 characters). Use a missing field, empty string or JSON null for optional missing values |
| `workflow` | Required for workflow mode, optional for dashboard. Object with optional `title` (100 characters, default `Process map`) and one to 24 ordered `steps`. The first step is the entry |
| `workflow.steps[]` | Each step has a unique `id` (lowercase letters, digits, hyphens, max 40, starts with a letter), `title` (100 characters), `body` (800 characters), and optional `next` with up to six distinct branches. A branch has `to` (an existing step ID) and `label` (70 characters). Target IDs must differ within a step. All steps must be reachable from the entry. Return paths and loops are supported |

Each record contributes one count. The dashboard's counts and status bars follow the search and dropdown filters. The bar scale is the number of matching records. Choose the explorer if the primary task is finding and comparing records. Use a dashboard for counts. Use a workflow for documented sequence or decision logic.

Use plain text in all content fields. Browser actions operate on data included in the file. A diagram link moves to the named step and highlights it. Blank record groups display as “Unassigned” and appear under a “Missing [group label]” filter. A blank date displays as an em dash. Date sorting places missing dates last. If a specialized format or more data is needed, agree on the report's scope and use an appropriate renderer.
