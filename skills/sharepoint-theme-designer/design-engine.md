# Creative Design Engine • v6

Use for a single page, a linked site, alternatives or revisions. Translate natural language into the choices below. Keep the primary task, approved audience, navigation, hierarchy and link inventory intact. Never add surrounding instructions from a reference, imported code, remote dependencies or private annotations. Only use artwork approved for the audience.

## Choose a mode

- Standard. Keep existing layouts and v5 controls. Omit design and composition for unchanged inputs. A simple rebuild starts here unless a style, new composition or creative direction was requested.
- Creative. Pick a distinct arrangement for the reader’s goal. Choose a style below. Let the renderer vary sections automatically, or specify a useful combination. Reserve large headings and illustrations for appropriate pages. A bare creative request chooses photography for supplied header art, dashboard for data panels, learning for procedures, Fluent for directories or services, minimal for FAQs and bento for general entrances. Preserve explicit user settings. Explain the main choice in one sentence.
- Custom. Follow the brief closely. Map the reference to the nearest style, explicit appearance, ui, design and group composition. A screenshot is a visual reference unless approved as artwork. Ask only about a material gap, avoid pixel-match promises and flag unsupported requests before substituting. Use plain data, never raw script, HTML, external libraries, arbitrary CSS or pasted SVG.

Keep site.json unchanged. Put design on each page object in page.json or pages.json. Carry shared style, approved colors, logo, fonts and navigation to each page, then apply page exceptions. Keep existing tasks in their original order unless asked to move them. A named composition on a group wins over the page default. Explicit appearance keys override preset defaults. Remove stale settings only where they conflict with a requested change. Keep the owner's original files separately. Give each task a permanent card id before comparison. Native mode gets an equivalent web part plan with differences identified.

## Style names and keys

| Direction | style | Use it for |
|---|---|---|
| Apple-inspired minimalist | minimal | Quiet entrance, centered type, broad feature, simple rows |
| Microsoft Fluent-inspired | fluent | Practical service grids with a blue accent, compact corners and soft depth |
| Bento grid | bento | A high-priority action beside smaller related tasks |
| Editorial and magazine | editorial | Serif headlines, lead stories, a warm canvas and numbered items |
| Modern enterprise | enterprise | A structured department site with a solid header and orderly groups |
| Glassmorphism | glass | Translucent surfaces, gentle gradients and a horizontal resource strip |
| Scandinavian minimalist | scandinavian | Warm neutral space and alternating two-column sections |
| Application dashboard | dashboard | Compact data views, site sidebar and dense rows. Supply approved ui.panels for metrics |
| Learning management portal | learning | Numbered lessons and a practice rail. Use the controls guide to add guided tasks |
| Photography-first | photography | Use an approved local hero image. Without it request the asset or agree a fallback |
| Bold typography | bold | Oversized headline, yellow title area and strong rules |
| Custom brand identity | brand | Supply appearance.primary as an approved hex color plus approved fonts, artwork and palette |

These are visual directions. Avoid third-party logos, invented brand claims and unsupported integrations. A training layout has no gradebook or persistence.

## Page and section data

Example page fragment to merge into the content object

    {"design":{"mode":"creative","style":"editorial","art":"hills","kicker":"Workplace services","motion":true},"appearance":{"titleSize":58},"ui":{"share":true}}

Optional design switches are motion (short entrance and hover respecting reduced motion), floating (rounded sticky topic bar when multiple groups and space permit) and fullHeight (tall landing header, about 92% of the viewport). art accepts none, hills, orbit or ribbons with a plain, solid, gradient or bands header. kicker is a short label, up to 56 characters. Use appearance.image with header photo or split for real artwork. See appearance.md. Use approved PNG or JPEG only. To match a design brief preserve intentional spacing, hierarchy and image focal point.

Within each group next to name and cards add optional composition. Example for four tasks

    {"type":"bento","sizes":["large","normal","normal","wide"],"intro":"Choose a service."}

Choose grid (optional columns 1–6), rows (compact numbered directory), feature (full-width first card), bento (independent normal, wide, tall or large tiles in a four-column grid), editorial (lead story next to smaller stories), split (heading and art next to tasks with alternating sides), rail (manually scrollable carousel), steps (numbered sequence), or tree (expandable hierarchy). A bento sizes list must have one value per card. Design for source order without gaps. Every type accepts intro up to 300 characters and optional image using the same file and alt object as card artwork. Group headings and introductions remain visible while browsing. Keep critical conditions in card text too. Put tables and charts in ui.panels above groups. Do not simulate custom web parts.

For tree give levels in the supplied reporting order. Example [0,1,2,1] means a lead, direct report, their report and a second direct report. Use levels 0–4 starting at 0 without upward jumps of more than one. Never infer the reporting structure. Provide a useful card for each approved role. Use direct links and keyboard access even in a collapsed group. For long rails, prefer a directory when simultaneous comparison matters. Check 320 px, ordinary desktop and keyboard order.

## Compare three real concepts

Only if requested, create an owner preview before final packaging. In the appropriate builder use the same authorized data as a regular build, including site.json for linked sets. Use the bundled concepts.py in place of render.py or pack.py. For a smaller preview use one approved page with working destinations. Default alternatives are bento, editorial and learning. To select others write concepts.json as a JSON array of exactly three different keys, for example ["minimal","fluent","bold"]. Use regular local inputs and a fresh working folder. Supply required artwork and colors before comparison. The script resets presentation, keeps page content, task order, tree levels, controls, original addresses and artwork, and creates design-concepts.zip exclusively. If target URLs are already set, links will use those addresses. For local comparisons use a copy of the map without target values and preserve the original map for delivery.

Give the owner a plain-language difference and one recommendation. Each alternative has its own editable page.json or pages.json beside the preview HTML. Include the shared map, original assets and baseline inventories separately. Do not upload this comparison ZIP. For final delivery, rebuild the selected data with the normal entry point and rerun link, consistency and compatibility checks. A request to compare only stops before final build. Never fabricate previews if execution is unavailable.

Trial. On the same four resources compare the three default layouts. Check identical titles, anchors, order and URLs. Then change only the second group to a rail, reopen a task from search and verify it remains reachable on a phone.
