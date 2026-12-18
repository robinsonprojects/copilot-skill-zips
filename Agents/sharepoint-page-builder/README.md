# SharePoint Page Builder

Turn approved page content and links into a single HTML page, a linked site or a native SharePoint web part plan. The homepage can search the generated set. Shorter pages can use compact cards or expandable instructions. You can change individual layouts without changing the rest of the site.

**[Download the complete v4 setup kit](sharepoint-page-builder.zip?raw=true)**

[Download the v4 Prompt Guide (Word)](../../docs/SharePoint%20Page%20Builder%20v4%20-%20Prompt%20Guide.docx?raw=true) for 37 prompts you can copy to build a site or change its layout, buttons, cards and search. The glossary explains 29 terms with examples.

## Set up the agent

1. Extract the download once and open **Start Here.html**. Leave the eight files in **Skills** zipped.
2. Create an agent in Microsoft 365 Copilot Agent Builder. Copy the [description and six prompt starters](copilot-setup-and-prompts-v4.txt) and the [instructions](agent-instructions.txt) into Configure.
3. Under **Skills → Add**, upload each of the eight skill ZIPs separately. The outer setup kit is for the person configuring the agent. [Microsoft setup guidance](https://learn.microsoft.com/en-us/plugins/agent-builder-add-skills)
4. Use **Try it** with the fictional trial below. Confirm that your environment supports file creation and the required skills before using real material.

## Try it

> Build the fictional Workplace services site using the bundled sample plan, pages and original inventories. Return the HTML upload ZIP, owner files, link audit and site review. Do not visit the sample links or publish anything.

Open **Example/Site/Upload/Home.html** in the extracted kit to compare. Search for **charger** and open **Return equipment**. Visit **At the office** to see inline steps and a document label. The example has three pages and ten tasks. All example addresses are fictional.

## Skills

| Skill | Purpose | Files |
| --- | --- | --- |
| SharePoint Link Extractor | Find link targets in Word, HTML and spreadsheet exports. Flag missing and repeated links. | [Source](../../skills/sharepoint-link-extractor/) · [Download ZIP](../../skills/sharepoint-link-extractor/sharepoint-link-extractor.zip?raw=true) |
| SharePoint Site Designer | Plan linked pages with shared navigation, a common design and page-specific changes. | [Source](../../skills/sharepoint-site-designer/) · [Download ZIP](../../skills/sharepoint-site-designer/sharepoint-site-designer.zip?raw=true) |
| SharePoint Page Layout Planner | Map source content and choose a layout for each SharePoint page or native web part plan. | [Source](../../skills/sharepoint-page-layout-planner/) · [Download ZIP](../../skills/sharepoint-page-layout-planner/sharepoint-page-layout-planner.zip?raw=true) |
| SharePoint UI Component Selector | Choose search, cards, lists and expandable groups for each reader task. | [Source](../../skills/sharepoint-ui-component-selector/) · [Download ZIP](../../skills/sharepoint-ui-component-selector/sharepoint-ui-component-selector.zip?raw=true) |
| SharePoint Card Builder | Create a custom HTML page with ranked search, suggestions, file labels and expandable groups. | [Source](../../skills/sharepoint-card-builder/) · [Download ZIP](../../skills/sharepoint-card-builder/sharepoint-card-builder.zip?raw=true) |
| SharePoint Site Packager | Build a linked site with distinct layouts, homepage search and breadcrumbs. | [Source](../../skills/sharepoint-site-packager/) · [Download ZIP](../../skills/sharepoint-site-packager/sharepoint-site-packager.zip?raw=true) |
| SharePoint Link Auditor | Compare original links with final pages and check menus, breadcrumbs and document links. | [Source](../../skills/sharepoint-link-auditor/) · [Download ZIP](../../skills/sharepoint-link-auditor/sharepoint-link-auditor.zip?raw=true) |
| SharePoint Site Consistency Reviewer | Check HTML pages for navigation, layout, search and accessibility issues before delivery. | [Source](../../skills/sharepoint-site-consistency-reviewer/) · [Download ZIP](../../skills/sharepoint-site-consistency-reviewer/sharepoint-site-consistency-reviewer.zip?raw=true) |

## Use your own material

> Rebuild the homepage and subpages I provide. Choose layouts by task, keep one visual style and preserve document destinations. Give me the HTML, editable files and both reviews. Flag missing sources and anything that needs manual testing. Do not publish.

Provide the audience, homepage URL and each subpage with its parent. If a page cannot be retrieved, supply an approved export with actual link targets. Keep the owner files and original artwork for revisions.

Use one audience per package. Anyone with the homepage can inspect indexed terms from the other pages. Keep restricted material separate. To limit search to one page, request page-only search. Linked document contents are outside the index.

Review all content before distribution. Test navigation, task links, mobile layout, accessibility and reader permissions in a safe draft location. The automated reviews check static files. They cannot certify accessibility or verify live access. Hosting and HTML upload support depend on your environment. [SharePoint HTML page guidance](https://support.microsoft.com/en-us/sharepoint/create-edit-publish-html-pages)
