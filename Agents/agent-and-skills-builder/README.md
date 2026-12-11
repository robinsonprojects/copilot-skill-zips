# Agent and Skills Builder

Use this Microsoft 365 Copilot Agent Builder setup to plan an agent, review its source files, and package focused skills. Start with a goal and, when available, a representative file or an example of a good result.

![Workflow showing what the builder receives, when it uses each of its four skills, and what a build returns](how-it-works.png)

## Download and set up

1. [Download and extract the setup bundle](agent-and-skills-builder.zip?raw=true), or download the instructions and individual ZIPs below.
2. Open or create an agent in Microsoft 365 Copilot Agent Builder. Name it **Agent and Skills Builder** and paste the full [agent instructions](agent-instructions.txt) into **Configure → Instructions**.
3. In **Configure → Skills → Add**, upload each of the four skill ZIPs individually. The setup bundle contains the four upload files.
4. Use **Try it** to test the builder before sharing. [Microsoft Learn](https://learn.microsoft.com/en-us/plugins/agent-builder-add-skills)

## Included skills

| Skill | When it helps | Files |
| --- | --- | --- |
| Copilot Knowledge Readiness Review | Check whether a source is readable as knowledge or a Word template has fields the intended tool can populate. | [Source](skills/copilot-knowledge-readiness/) · [ZIP](skills/copilot-knowledge-readiness.zip?raw=true) |
| Copilot Source Analysis | Map intended answers or output fields to exact locations in example files, confirmed rules, and gaps. | [Source](skills/copilot-source-analysis/) · [ZIP](skills/copilot-source-analysis.zip?raw=true) |
| Skill Package Workbench | Build or revise a skill ZIP and test plan, or review an existing package. | [Source](skills/skill-package-workbench/) · [ZIP](skills/skill-package-workbench.zip?raw=true) |
| Instructions Character Counter | Measure exact counts for agent instructions or complete skill instructions. | [Source](skills/instructions-character-counter/) · [ZIP](skills/instructions-character-counter.zip?raw=true) |

## Try it

- **Review a template.** “Check this fictional Word request form for fields a tool can populate. Give me the gaps and what I should test.” Expect evidence, a readiness verdict, and pilot questions.
- **Map a source and build.** “Use this fictional policy excerpt to design an agent that answers routine and exception questions. Show where each answer comes from, then draft its instructions and any skill it needs.” Expect source locations, confirmed rules, and a test plan.
- **Count only.** “Count the exact text between the brackets in agent mode, excluding the brackets: [A B].” Expect a count of 3 without a rewrite.

The bundle and individual ZIPs were checked locally. Test skill activation, build outputs, and retrieval in the environment where the agent will be used.
