# SharePoint Interactive Experience Builder v3

Turn a brief, screenshots or approved artwork into an interactive HTML activity. Employees can explore choices, get feedback or calculate an estimate before deciding whether to send selected answers to Microsoft Forms.

**[Download the complete v3 kit](sharepoint-interactive-experience-builder.zip?raw=true)** · [Reference and revision prompts](reference-brief.txt)

## Try the examples first

Extract the kit once and open **Start Here.html** in a browser. All three previews work offline.

- **Choose your room** lets you select a learning format by clicking a spot in an illustrated studio or using a matching text option.
- **How do you learn?** asks the same questions with a gallery of geometric posters. Try the group table in both designs. Change your answer to independent practice and check that the group size disappears.
- **The time study** updates an estimate as you adjust the frequency, duration and percentage saved. Use the result as an illustration.

Each example includes an editable plan and a question map. The studio illustration was generated for this example. Keep the original image with the plan for later edits.

## Set up a separate agent

1. In Microsoft 365 Copilot Agent Builder, use the [name, description and starter prompts](copilot-setup-and-prompts-v3.txt) and paste the [agent instructions](agent-instructions.txt).
2. Under **Configure → Skills → Add**, upload the five individual ZIPs in the kit’s **Skills** folder. Keep each skill compressed.
3. In **Try it**, request the poster preview and verify that you can download it. Then attach the kit’s **Examples/art01.png** and try the studio prompt. Test changes with fictional inputs before using your own material.

| Skill | What it does |
| --- | --- |
| [Designer](../../skills/sharepoint-creative-designer/) | Plans the decisions, results and answers to collect. |
| [References](../../skills/sharepoint-creative-references/) | Identifies which elements to borrow and which pictures to embed. |
| [Engine](../../skills/sharepoint-creative-engine/) | Builds the HTML and checks the Forms link. |
| [Revisions](../../skills/sharepoint-creative-revisions/) | Preserves approved content and answer mappings during edits. |
| [Reviewer](../../skills/sharepoint-creative-reviewer/) | Helps check the design, keyboard access, calculations and form mapping. |

Use Standard to keep an established design, Creative for a new composition or Custom for specific references. The agent needs file creation and skill execution. Embedding raster images requires file access and an approved Python environment with Pillow. Image understanding and generation depend on the available tools. The vector examples need no image service.

## Connect to Forms

Start with the map for your chosen activity. Create a Microsoft Forms Text question for each captured value. Make conditional questions optional in Forms. Create a pre-filled link using only the assigned test markers. Give that link to the agent privately if permitted. Put only the connected employee HTML in the final SharePoint embed.

**Review & Submit** opens a separate Microsoft Forms tab. Employees verify the answers and select **Submit** there. Values are editable and visible in the link, so use only short, non-sensitive answers. Anyone with the page can extract the complete embedded pictures, even when visually cropped.

The kit includes a handoff brief for [SharePoint Page Builder](../sharepoint-page-builder/). Test your environment’s file permissions, embed support, pre-filled answers and actual response receipt separately. This release includes local examples and setup files. It does not provision an agent, form, flow or automatic routing.

[Microsoft Agent Builder guidance](https://learn.microsoft.com/en-us/plugins/agent-builder-add-skills) · [Pre-filled Microsoft Forms links](https://techcommunity.microsoft.com/blog/microsoftformsblog/pre-fill-responses-in-your-microsoft-forms/4144232)
