# SharePoint Page Builder v6

Turn approved content into one HTML page, a linked site or a plan for native SharePoint web parts. Give the homepage site-wide search and choose a layout for each subpage. A directory can use filters, a procedure can walk readers through steps and a support page can open with a compact list of contacts.

**[Download the complete v6 setup kit](sharepoint-page-builder.zip?raw=true)** · [Download the Word prompt guide](../../docs/SharePoint%20Page%20Builder%20v6%20-%20Prompt%20Guide.docx?raw=true)

## Set up the agent

1. Extract the kit once and open **Start Here.html**. Compare the bento, editorial and learning demos. Leave the eight ZIPs in **Skills** compressed.
2. In Microsoft 365 Copilot Agent Builder, copy the [name, description and six starter prompts](copilot-setup-and-prompts-v6.txt) and [agent instructions](agent-instructions.txt) into the configuration.
3. Add each ZIP from **Skills** individually. The five standalone packages in **Optional** are for other agents. Their capabilities are included in the eight core uploads. [Microsoft setup guidance](https://learn.microsoft.com/en-us/plugins/agent-builder-add-skills)
4. Check that file creation and skill execution are available. Try the fictional site before using real material.

**Upgrading** — Save your current settings, source files and editable page data. Replace the instructions, description and prompts. From v4, replace all eight uploads. From v5, keep Link Extractor and Link Auditor and replace the other six. When migrating v4 links, supply the original card order so the agent can map numbered links to stable task IDs.

## Choose a design

Site Designer includes the Creative Design Engine. Card Builder and Site Packager render the designs for one page or an entire site.

| Mode | When to use it |
| --- | --- |
| Standard | Keep an existing layout and update content or controls. |
| Creative | Let the agent choose a style and mix section layouts to suit each task. |
| Custom | Supply a brief, approved images, colors or a screenshot. Identify what should stay the same. |

The [12-page guide](../../docs/SharePoint%20Page%20Builder%20v6%20-%20Prompt%20Guide.docx?raw=true) includes prompts for all 12 styles and a glossary. You can combine nine section types, from compact rows to expandable hierarchies.

## Compare three designs

> Show the bundled Workplace services site in bento, editorial and learning styles. Keep the same tasks and links. Recommend one for mobile use. Leave the fictional links unopened.

In each preview, search for **charger** on Home and open **Return equipment**. Compare the same three pages and ten tasks. Keep the preview ZIP for review only.

> Use option B. Make the office page compact. Keep all task IDs and links. Return the reader ZIP, editable files, link audit, site review and compatibility report.

## Use your own material

> Redesign [homepage URL] and [subpage URLs] in Creative mode. Vary the layouts, put site search on Home and preserve all links. Flag access gaps. Do not publish.

Supply the audience and parent page for each subpage. If a page is inaccessible, provide an approved export with actual link targets. Save the owner files and artwork for revisions. Keep the inventories and reports separate from reader HTML.

Use one audience per site. Anyone with the homepage can inspect indexed terms from the other pages. Keep restricted material separate. Search indexes the generated tasks and excludes the contents of linked documents.

Test navigation, task links, mobile layout, accessibility and reader permissions in a draft location. Static checks cannot certify accessibility or confirm live access. Hosting and HTML upload support depend on your environment. [SharePoint HTML page guidance](https://support.microsoft.com/en-us/sharepoint/create-edit-publish-html-pages)

## Eight core uploads

| Skill | Purpose | Files |
| --- | --- | --- |
| SharePoint Link Extractor | Collect link targets from approved exports and identify file types, duplicates and missing addresses. | [Source](../../skills/sharepoint-link-extractor/) · [Download ZIP](../../skills/sharepoint-link-extractor/sharepoint-link-extractor.zip?raw=true) |
| SharePoint Site Designer | Choose Standard, Creative or Custom mode, coordinate styles and map linked pages. | [Source](../../skills/sharepoint-site-designer/) · [Download ZIP](../../skills/sharepoint-site-designer/sharepoint-site-designer.zip?raw=true) |
| SharePoint Page Layout Planner | Choose layouts by task, mix section types and turn procedures into guided steps. | [Source](../../skills/sharepoint-page-layout-planner/) · [Download ZIP](../../skills/sharepoint-page-layout-planner/sharepoint-page-layout-planner.zip?raw=true) |
| SharePoint UI Component Selector | Choose cards, filters, carousels, trees and charts for each task. | [Source](../../skills/sharepoint-ui-component-selector/) · [Download ZIP](../../skills/sharepoint-ui-component-selector/sharepoint-ui-component-selector.zip?raw=true) |
| SharePoint Card Builder | Render one searchable page with mixed layouts, interactive tasks and three optional design previews. | [Source](../../skills/sharepoint-card-builder/) · [Download ZIP](../../skills/sharepoint-card-builder/sharepoint-card-builder.zip?raw=true) |
| SharePoint Site Packager | Build linked HTML pages or compare three site designs with shared navigation and search. | [Source](../../skills/sharepoint-site-packager/) · [Download ZIP](../../skills/sharepoint-site-packager/sharepoint-site-packager.zip?raw=true) |
| SharePoint Link Auditor | Compare original links with the final pages and check menus, breadcrumbs and task anchors. | [Source](../../skills/sharepoint-link-auditor/) · [Download ZIP](../../skills/sharepoint-link-auditor/sharepoint-link-auditor.zip?raw=true) |
| SharePoint Site Consistency Reviewer | Review layout styles, page structure, accessibility basics, navigation, search and compatibility. | [Source](../../skills/sharepoint-site-consistency-reviewer/) · [Download ZIP](../../skills/sharepoint-site-consistency-reviewer/sharepoint-site-consistency-reviewer.zip?raw=true) |

## Optional standalone skills

Use these individually when building a different agent.

| Skill | Purpose | Files |
| --- | --- | --- |
| SharePoint Compatibility Tester | Inspect HTML dependencies, size and task targets before testing a draft in SharePoint. | [Source](../../skills/sharepoint-compatibility-tester/) · [Download ZIP](../../skills/sharepoint-compatibility-tester/sharepoint-compatibility-tester.zip?raw=true) |
| SharePoint Data Visualization | Create sortable snapshot tables, bar charts, timelines and comparisons. | [Source](../../skills/sharepoint-data-visualization/) · [Download ZIP](../../skills/sharepoint-data-visualization/sharepoint-data-visualization.zip?raw=true) |
| SharePoint Guided Experiences | Turn procedures into checklists, step-by-step guides and branching questions. | [Source](../../skills/sharepoint-guided-experiences/) · [Download ZIP](../../skills/sharepoint-guided-experiences/sharepoint-guided-experiences.zip?raw=true) |
| SharePoint Interactive Components | Build directories with combined filters, list views, tabs and copy buttons. | [Source](../../skills/sharepoint-interactive-components/) · [Download ZIP](../../skills/sharepoint-interactive-components/sharepoint-interactive-components.zip?raw=true) |
| SharePoint Theme Designer | Apply approved colors, type, artwork and spacing to a page or design preview. | [Source](../../skills/sharepoint-theme-designer/) · [Download ZIP](../../skills/sharepoint-theme-designer/sharepoint-theme-designer.zip?raw=true) |
