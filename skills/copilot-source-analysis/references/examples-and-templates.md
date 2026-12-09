# Examples and templates without an upload

Use the part that matches the request. The example is fictional. Its source locations and rules illustrate the shape of a response.

## Worked example for a ticket workbook

**Request:** Create a weekly report of closed tickets by queue. Show tickets missing a queue so the team can correct them.

| What the report needs | Fictional source location | Rule in this example |
|---|---|---|
| Ticket identity | `Tickets!A4`, `Ticket ID` | Keep the ID as text. Ask about duplicate IDs if the workbook has multiple rows for a ticket. |
| Reporting week | `Tickets!C4`, `Closed Date` | Use the week requested by the builder. The close date controls inclusion. |
| Queue | `Tickets!E4`, `Assigned Queue` | Count closed tickets by queue. Flag empty queues separately. |

**Example output using fictional data:** Service Desk has 12 closed tickets. Access Support has 8. One closed ticket has no queue. The report accounts for 21 tickets.

**What a file check would establish:** Whether the actual workbook uses these field names, where the data ends, whether Ticket ID is unique, and whether the values are usable. If the workbook has both Closed Date and Resolved Date, ask which date should drive the report unless the builder has already supplied that rule.

## Blank planning template

Fill in any known parts. Leave placeholders for decisions and source details still to be checked.

- **User and task** — [Who needs help and what are they trying to do?]
- **Trigger** — [What request or event starts the work?]
- **Source role** — [Which input supplies each piece of the expected result?]
- **Input layout** — [Sheet, table, heading, or range] and [how it can vary]
- **Output** — [What should the agent deliver?]
- **Decision or business rule** — [What should happen and who confirms it?]
- **Missing or ambiguous input** — [What can the agent still do? What must it ask for?]
- **Check** — [Known answer, realistic layout change, and a no-upload example request if relevant]

## Blank source map

| Output field or decision | Source and locator | Exact label | Rule or expected result | Evidence status | If missing or ambiguous |
|---|---|---|---|---|---|
| [What the result needs] | [File or excerpt, sheet/range or heading] | [Original label] | [How it is used] | [Observed, inferred, owner confirmed, or unverified] | [Continue, ask, or stop the affected result] |

For an example target skill or a blank `SKILL.md` starter, use the sections in [inspection and skill handoff](skill-handoff.md). Put sample values and locations in a clearly marked illustration. Use placeholders for real input contracts and decisions the builder has yet to verify.
