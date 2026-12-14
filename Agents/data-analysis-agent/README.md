# Data Analysis Agent

[Download the setup bundle](data-analysis-agent.zip?raw=true) · [Try eight fictional examples](pilot/TEST-CASES.md)

Use this Microsoft 365 Copilot agent to answer questions like “Did completion rates fall in both groups, or did the mix of work change?” It checks which rows it can read, shows the counts behind each rate and flags results that need more evidence.

## Set up or update the agent

1. Extract the setup bundle once. Leave the four ZIPs inside **skills** compressed.
2. Open or create **Data Analysis Agent** in Agent Builder. Save a copy of your current settings before updating. Paste the full [agent instructions](agent-instructions.txt) into **Configure → Instructions**.
3. Under **Configure → Skills → Add**, upload the four ZIPs individually. Replace earlier copies of the same skills. If you use the single [Data Analysis skill](../../skills/data-analysis/), choose one setup to avoid overlapping instructions.
4. Make sure the agent has an approved calculation tool for file analysis and charts. Run the test below in **Try it** and check which files, rows and calculations the agent actually used. [Microsoft’s upload guide](https://learn.microsoft.com/en-us/plugins/agent-builder-add-skills)

## Included skills

| Skill | What it checks or produces | Files |
| --- | --- | --- |
| Analysis Planning | A question, metric definition, eligible population and plan for checking results | [Source](skills/analysis-planning/) · [ZIP](skills/analysis-planning.zip?raw=true) |
| Data Quality Review | Missing values, duplicate keys and extra rows introduced by a join | [Source](skills/data-quality-review/) · [ZIP](skills/data-quality-review.zip?raw=true) |
| Descriptive Comparison | Counts, pooled rates and changes with denominators and checks against totals | [Source](skills/descriptive-comparison/) · [ZIP](skills/descriptive-comparison.zip?raw=true) |
| Analysis Reporting | A summary, table or chart with gaps and limitations clearly marked | [Source](skills/analysis-reporting/) · [ZIP](skills/analysis-reporting.zip?raw=true) |

## Try it with four rows

Attach [changing-mix.csv](pilot/changing-mix.csv) from the pilot folder and ask the following question.

> Each row represents a group for one complete month. Compare April and May completion rates overall and by group. Divide total completed by total eligible. Did both groups get worse? Show the counts behind your answer.

| Group | April | May |
| --- | ---: | ---: |
| A | 81/90 (90%) | 10/10 (100%) |
| B | 1/10 (10%) | 18/90 (20%) |
| **Overall** | **82/100 (82%)** | **28/100 (28%)** |

Both groups improved by 10 percentage points. The overall rate fell by 54 percentage points because Group B, which had the lower rate, accounted for 90% of eligible work in May compared with 10% in April. These rows cannot tell you why the mix changed.

Version 1.0.4 includes checks for missing count pairs, empty selections and changes in group size. The examples and formula drafts were checked locally. Verify activation, calculations and downloads in your environment before using the agent with authorized work data.
