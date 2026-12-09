# Build sheet and validation guide

## Build sheet

- Header. Form or Quiz, title, intended responders, short participant instructions, and what will be done with responses.
- Question row. Order, stable ID, prompt, type, options, required toggle, source locator if applicable, and next target. Include rating endpoints and labels, text length, or date constraints when applicable and supported. Offer a simple question type when the recipient's designer does not expose the desired setting.
- Maker-only quiz key. Question ID, correct answers or manual rubric, points, explanation, exact source locator, and a short excerpt. Keep this separate from respondent-facing copy. For multi-answer questions list all correct answers and ask the maker to confirm how the configured quiz scores partially correct selections.
- Preview matrix. Inputs and expected ordered route, questions skipped, end behavior, scoring, and what a reviewer should see on desktop and a narrow screen. Include zero-point informational steps and each outcome. For a survey, score columns are unnecessary.
- Maker handoff. Create the items in order, configure each forward branch, and confirm all routes in Preview before collecting responses. Keep test responses distinguishable from production responses.

## Portable JSON contract for the offline helper

Use a JSON object with `kind` as `form` or `quiz`, `title`, `evidence` (map of IDs to exact excerpts supplied by the user), and a nonempty `questions` array in creation order. Each question contains `id`, `prompt`, `type`, `required` (boolean), and `points` (nonnegative integer). Use one of `choice`, `multi-choice`, `text`, `rating`, `date`, `ranking`, `likert`, or `nps`. For choice types, include `options` as a map of stable option IDs to respondent text. Other types may carry their details in the human build sheet.

For choice answers scored by the quiz, include `correct` as a list of option IDs, `explanation`, and `source` with `evidence_id`, `locator` and `quote`. Scored text questions instead supply `rubric` and the same evidence. Keep other scored formats out of this portable contract.

Use `routes` on a single-answer choice as a map of option ID to question ID or `END`. Include `SKIP` in the route keys only if that question is optional. A question can instead set `next` to a later question or `END`. Otherwise the default is the next question in order. Apply any section-level setup manually and preview it.

The checker confirms that the normalized quote occurs in the supplied excerpt, not that the authored answer is entailed by that excerpt. The maker reviews interpretation and captures any decision about unequal path totals. This helper never checks a live form.

## Microsoft references

- [Manually create a form or quiz](https://support.microsoft.com/en-us/forms/create-a-new-form-or-quiz)
- [Quiz settings and Preview](https://support.microsoft.com/en-us/forms/create-a-quiz-with-microsoft-forms)
- [Forward branching on forms and quizzes](https://support.microsoft.com/en-us/forms/branch-your-form-or-quiz-using-microsoft-forms)
