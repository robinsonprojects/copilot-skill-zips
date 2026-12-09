# Included UI SDK adapter

Package version: 1.0.0. UI SDK: `@ui-sdk/core` and `@ui-sdk/react` 0.1.0-beta.1. The runtime was compiled before packaging and includes React dependencies; it uses no remote imports. UI SDK is beta.

## What the adapter contains

`assets/vendor/` defines `globalThis.CopilotUiSdkControls` with:

- `version` and `uiSdkVersion` identifiers.
- `mountSearch(host, options)`: mounts a UI SDK Field/Label/Input. Options are `id`, `label`, initial `value`, and `onChange(value)`. Returns `setValue(value)` and `unmount()`.
- `mountSelect(host, options)`: mounts UI SDK Select, Label, Trigger, Value, Content, List, Item, Indicator, and optionally Input/Empty. Options are `id`, `label`, `items` as `{value,label}` strings, initial `value`, `searchable`, and `onChange(value)`. Returns `setValue(value)` and `unmount()`. The dashboard reserves `*` as the all-values option and uses encoded IDs for actual data choices.
- `mountDetails(host)`: mounts one controlled UI SDK Dialog/Content/Title/Description/Close. Returns `open({title,description,fields,trigger})`, where fields are `{label,value}` strings and trigger is the button to receive focus after close, plus `unmount()`.

`setValue` synchronizes a mounted control without invoking its callback. The application sets its own filter state during reset, then synchronizes the controls. Normal user changes run callbacks and update the results. Searchable selectors provide choice search, highlight, selection, dismissal, and focus behavior through UI SDK. Record-detail triggers are native buttons that open the SDK dialog with an explicit return-focus target.

`assets/dashboard-runtime.js` owns filtering, calculations, chart, table, pagination, optional export, and the adapter wiring. `templates/dashboard.html` owns layout, styles, and injection markers. The Python assembler embeds both runtimes and the configuration; the generated HTML needs no sibling asset files.

## Boundaries

There is no `createAgent` bridge, model, WebMCP registration, connector, API, telemetry, persistence, or live data retrieval in this adapter. Copilot uses the package to generate an artifact; it does not automatically gain control of the running page. Do not claim that the UI SDK file grants new tools or tenant permissions.

Do not add unsupported imports or try to recreate the minified bundle from prose. This version does not include multiselect, calendars, trees, drag and drop, or arbitrary custom UI SDK primitives. Those require a deliberately rebuilt and retested adapter. Keep the third-party notices bundled with any copied runtime.

The runtime is readable/executable code, not a knowledge reference to be summarized. Use file operations to preserve its bytes and the provided assembler to embed it. If the host cannot execute Python or read the packaged assets, report that limit; do not claim that an opaque bundle was successfully included without evidence.

Sources: [UI SDK repository](https://github.com/vercel-labs/ui), plus the version-matched package documentation used for Input, Select, and Dialog. `assets/runtime-provenance.json` records versions and asset hashes for this package.
