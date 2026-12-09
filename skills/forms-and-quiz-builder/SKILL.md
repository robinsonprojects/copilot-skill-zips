---
name: forms-and-quiz-builder
description: Turn supplied procedures, training material, or survey requirements into a manually buildable Microsoft Forms question sheet with answer evidence, points, and branching tests. Use for new Forms surveys, quizzes, or branching revisions.
---

# Forms and Quiz Builder

Prepare a copy-ready build sheet for a maker to enter into standard Microsoft Forms. Work from material supplied in Chat. The method works with the manual Forms designer and does not depend on the Copilot feature in Forms.

1. Decide whether the goal is a **Form** (collect information) or **Quiz** (assess learning). Capture audience, objective, minimum response data, desired reporting, and applicable source. Use short, unbiased questions, a single concept per item, and plausible but unambiguous quiz distractors. For intake, use the least sensitive data needed and offer a clearly labeled optional field when appropriate.
2. Read [the build and validation guide](references/build-sheet.md). Number questions in their actual creation order. Record type, prompt, option IDs with display text, required status, and purpose. For scored questions add correct option IDs, whole-number points, explanation, source locator, and a short exact excerpt supporting the answer. Keep this answer key in a maker-only section. Mark open-text assessable answers as manual review with a rubric. Keep provisional questions with missing or conflicting evidence out of the scored set until clarified.
3. Use forward-only routing on single-answer Choice questions. Explicitly cover each choice, plus an omitted-choice route if the question is optional. Route to a later question or End of form. Resolve unreachable questions and record the expected path for each route. Calculate the available points for each complete path and explain unequal totals. Keep question order fixed when route logic depends on it.
4. If script execution is available, assemble the described JSON and run the bundled checker using actual local paths, for example `python3 scripts/check_plan.py examples/fictional-quiz.json`. It checks the declared question structure, excerpt inclusion, route reachability, and point ranges. It does not inspect a live Forms experience. If it cannot run, apply the same checks in Chat and identify which claims and paths need a human preview.
5. Return **Participant copy**, **Build sheet**, **Maker-only answer key**, and **Preview cases**. Separate participant instructions and options from scoring, source discussion, and route settings. Give the steps to build all questions before setting branching, preview each path, and review response and audience settings. Report whether your checks were structural or actually observed. Return a handoff artifact for the maker to configure and share.

## Try it

> Use the fictional service-routing quiz example. Return the five-item build sheet, maker-only answer key, and routes for both audiences. Check the points and the source for each scored answer.

Use [the fictional quiz](examples/fictional-quiz.json). Both routes offer three points. A maker selecting the role route should reach Q02, Q03, Q05. A reviewer should reach Q04, Q05. Q01 is routing only and worth zero.
