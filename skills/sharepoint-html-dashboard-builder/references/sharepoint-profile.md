# SharePoint Site Pages profile

Start with [the v4 section contract](v4-section-contract.md) and the [fictional example](../examples/project-intake.json). The template uses the workspace HTML Dashboard Builder v4 section schema. Existing v4 JSON can be reused directly, including output from Export Preflight under the datasets object. Older legacy-dashboard configurations need conversion to the section schema. Read the table below where it modifies the base contract.

| Feature | SharePoint edition |
|---|---|
| Sections | Narrative, callouts, lists, metrics, bar and line charts, tables, accordions, and keyboard-friendly tabs. Charts and tables use the included snapshot. |
| Filters | Dataset dropdowns update bound charts, metrics, and records. Table search, sorting, pagination, and Show all are local to that table. Figures and notes retain their stated source scope. |
| Contents | Inline section buttons and Back to contents focus and scroll inside the iframe. A requested sticky contents panel becomes inline. Navigation set to none stays disabled. |
| Optional source links | Labels, dates and notes are retained. Source URLs are omitted by default. Repeat the link-host option for approved exact DNS hosts. The renderer keeps credential-free HTTPS source links only for those hosts. Links still depend on SharePoint policy and the reader's access. |
| Browser-dependent actions | Requested table exports are removed and reported at build time. The page has no print, clipboard, browser storage, automatic data refresh, or outbound API workflow. Use an independently approved file handoff when users need a CSV. |
| Assets and size | One HTML file containing the CSS, JavaScript and snapshot. The builder refuses output of 10,000,000 bytes or more. Graphics come from the chart data and native markup. A size error leaves a clear choice of a smaller, disclosed snapshot or more than one page. |

The content remains a snapshot. Filtering controls what a reader sees at that moment, and the file still contains the original rows supplied to the renderer. Use only rows and fields authorized for everyone who can view or download it.

## Draft preview

1. Upload the generated HTML from Site Pages using **Create or upload → Upload HTML page**. Site permission and HTML-file settings apply. The Agent Builder skill ZIP is for Copilot, and the generated HTML file is the SharePoint upload.
2. Open the draft. Try a contents button, a dropdown, a tab, and a table search. Compare a filtered count with the input. Check optional source links with a reader account. Confirm the intended audience before publishing.
3. If a source link fails, check the site's HTML Field Security policy. If the page fails to render, record the exact location and action that failed. Avoid changing site security to make a page work.

Microsoft documents the 10 MB HTML limit, sandboxed iframe, support for inline JavaScript, restrictions on outbound requests and browser storage, and the policy for links outside SharePoint. [Create, upload, edit, and publish HTML pages](https://support.microsoft.com/en-us/sharepoint/create-edit-publish-html-pages)
