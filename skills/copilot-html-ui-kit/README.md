# Copilot HTML UI Kit

Add this skill to a Microsoft 365 Copilot Agent Builder agent so it can create downloadable HTML from information it already works with.

| Use it to create | Included controls |
|---|---|
| **Dashboard** | Summary counts, a status chart, search, dropdown filters, sorting and a reset button |
| **Record explorer** | Searchable table with dropdowns, date and name sorting, and expandable record details |
| **Workflow diagram** | Clickable branches, visible destinations, step details and a link back to the first step |

## Add it to an existing agent

1. Open your agent in Microsoft 365 Copilot Agent Builder.
2. Go to **Configure → Skills → Add** and upload the complete `copilot-html-ui-kit.zip`. Keep it zipped for upload. Review the skill information and files.
3. Open **Try it** and use the prompt below. If you prefer, start creating or editing an agent from **Agents & Skills**.
4. Download the HTML the agent returns. Open that file in your browser to try the controls. Save the agent once your test passes.

If **Skills → Add** is unavailable, check with your Microsoft 365 administrator. Microsoft documents restrictions on end-user uploads in tenants that use Purview Information Barriers. Start with the [Agent Builder upload instructions](https://learn.microsoft.com/en-us/plugins/agent-builder-add-skills) and the [skill support matrix](https://learn.microsoft.com/en-us/plugins/declarative-agent-skills).

## Try it

> Use the Copilot HTML UI Kit skill. Create a downloadable dashboard from its fictional project intake example. Include the counts, status chart, filterable records and intake process. Use the bundled renderer and attach the finished HTML.

The fictional dashboard starts with **12 total records**, including **3 Needs review**, **6 In progress**, and **3 Complete**. Pick **Operations** to see **4 records** and matching counts. Combine it with **In progress** to see **2 records**. Reset the filters, expand **Vendor onboarding guide**, and follow **Details missing** in the intake process to **Ask for missing details**.

Other prompts you can try:

- “Use the HTML UI Kit to make a downloadable record explorer from these approved rows. Group by team, keep the target dates, and include expandable descriptions. [Paste the rows.]”
- “Use the HTML UI Kit to turn these process steps into a clickable diagram. Label each branch with the condition that leads to the next step. [Paste steps and decisions.]”

An optional sentence for your agent’s instructions, if you want to make the skill more discoverable:

> When the user requests a downloadable HTML dashboard, record explorer, or workflow diagram, use the Copilot HTML UI Kit skill and return the finished HTML as a downloadable file.

## What to expect

The skill adds an **HTML output capability**. The interactive controls run in the downloaded browser file. Copilot displays and previews files according to your tenant and client settings. The HTML contains a snapshot, including any records currently hidden by filters. Share it only with people allowed to see the full snapshot. The controls run locally and have no live data connection, background refresh, or write-back.

For a browser preview before upload, ask the sender for the companion `html-ui-kit-preview.html`. The example configurations and renderer are also in the ZIP. See `references/input-format.md` inside the ZIP for the fields and limits.
