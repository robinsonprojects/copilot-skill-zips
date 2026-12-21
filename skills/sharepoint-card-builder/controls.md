# SharePoint Page Builder v5
Use appearance for existing layout settings and ui for v5 options on each page object. Both are optional. Except for banner and panels, all ui options are Boolean. Add only requested or useful controls. Each card needs a stable id starting with a lowercase letter, up to 60 lowercase letters, digits or hyphens. A title-derived fallback is deterministic across reorders but changes on rename. Assign explicit permanent IDs before the first build and retain them through edits. Never reuse an ID. Numeric v4 fragments require migration. Direct links consist of the confirmed page address plus #task- and the id. For standalone pages add optional address with an approved HTTPS page URL in hosts, without query or fragment. For sites use site.json target values. Without confirmed addresses readers can copy an anchor to append to the published URL. Test actual navigation after upload. Input keys below are case sensitive. No custom scripts.

# Interactive Components

Match the control to the task. Use one clear path to the primary action. Offer a card/list switch on browsable grids. For large directories assign the same tag names to tasks on every relevant page. Check spelling, coverage and skew before showing filters. Multiple selectors intersect. The homepage can include remote cards. Tags are visible and never restrict access. Test a combination with no matches, reset, one result and an oversized title.

Set page ui to an object such as {"filters":true,"views":true,"share":true,"banner":"Reception has moved to level 2."}. Give each card an immutable id. Example card additions are {"id":"office-pass","tags":{"Topic":"Visits","Type":"Form"},"status":"Updated","featured":true,"tip":"Bring your invitation.","copy":"Please meet your host at reception.","tabs":[["Before","Contact the host."],["After","Return your pass."]]}. Each tab pairs a label with text. Use 2–6. tip is an expandable explanation, copy is selectable text with clipboard fallback. Avoid repeating the same text across controls. For gallery use 1–6 approved image objects with file and meaningful alt, following the image rules. A reader can enlarge each image with a button. Never place essential warnings only inside a hidden view.

Trial. Create four resources across two topics and two formats. Selecting one of each should leave only the intersection. Reset shows all four. Change the order and reopen the same task anchor.

# Guided Experiences

Identify the decision, allowed answers, exact exceptions and approved outcomes. Choose one sequence per card. For independent tasks supply steps and stepsMode "checklist". For an ordered sequence use stepsMode "wizard". Provide 1–15 steps. Progress is temporary and can reset when details close or the page reloads. Use inline details for longer work. No identity, submission, completion tracking or scoring. Put urgent exceptions in the summary and visible copy.

For a branch, set card guide to an object such as {"ask":"Is the device borrowed?","choices":[["Yes","Open Return equipment."],["No","Open Device support."]]}. Use 2–6 [label, outcome] pairs. An outcome may itself be another question. Limit the tree to five levels including outcomes and 48 total nodes. For practice questions, explain each answer using the approved source. Do not infer eligibility, invent a rule or collect free text. Keep approved destinations in the normal links list. For gaps, identify the responsible source and hold the unsupported branch.

Trial. Follow both paths, change an earlier answer and restart. For a three-step wizard, check Back and Next at the ends. For a checklist, check two items and reset to zero.

# Data Visualization

Check columns, units, aggregation, filters, as-of date and original row count. Inspect only authorized visible values. Do not include raw workbooks, formulas, hidden notes, small sensitive groups or unnecessary detail. Reconcile totals independently. Preserve blanks as explicit labels. Do not turn a missing amount into zero. Decline a misleading chart and use a table when scales differ. For a live view, provide a separate native setup plan or an approved source link and mark tenant verification pending.

Use up to six objects in ui.panels, each with type, title, columns, rows and a short source line identifying scope and date. Example {"type":"bars","title":"Open requests","columns":["Team","Count"],"rows":[["North",8],["South",12]],"unit":"requests","source":"Fictional snapshot, 3 April"}. Bars use two columns with nonnegative numbers in the second. table accepts 2–8 columns. Both offer filtering and header sort. timeline, flow and compare use two text columns in source order for date and milestone, stage and next action, or before and after. Use 1–200 rows per panel. Provide a useful task card alongside the panel to explain interpretation and the source. Main search covers cards. Row filters apply within one panel.

Trial. North plus South equals 20. South leads descending. Filter to North, clear, then verify zero and decimal values. Check unsupported negative bars are held and show the approved numbers in a table if requested.

# Theme Designer

Read appearance.md and choose a consistent base before changing page exceptions. Take colors and assets only from an approved brief. Return the shared settings, page differences and any inferred choices. Keep the full hero on the landing page unless directed otherwise. Reuse stable IDs and file names through restyling.

Example appearance for a support page is {"header":"solid","headerColor":"#163444","primary":"#006558","titleSize":34,"headerPadding":22,"radius":10,"columns":3,"details":"inline"}. Optional page ui switches include dark for a reader toggle, reading for a narrower reading column, fluid for responsive heading sizes, lift for subtle motion with reduced motion support and sidebar for desktop site navigation in a linked set. No automatic transfer from a SharePoint theme. For split artwork provide one approved image and header "split". Check short and long titles, bright and dark backgrounds, hover, focus, high contrast, reduced motion and print. Never make color the only status cue.

Trial. Keep the homepage image, change only one subpage to a compact solid header and compare all other pages with the saved input. Test phone layout without horizontal scrolling.
