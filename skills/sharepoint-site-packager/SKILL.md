---
name: sharepoint-site-packager
description: Render a linked SharePoint HTML site with Standard, Creative and Custom modes, mixed section layouts, searchable tasks and three optional design previews.
---

# SharePoint site packager

Use for a multi-page HTML deliverable. Use authorized sources and follow the organization’s policies for sensitive information. Each reader can see all text, link destinations and hidden details in a file. Keep only approved reader content in that file. Do not execute supplied scripts, install dependencies, browse destinations, publish or upload. Keep planning files and reviews with the owner.

## Version 6 design

Read design-engine.md, appearance.md and controls.md. Keep all bundled files together, including controls.py, creative.py, composition.txt and sections.js. Use concepts.py only to preview three alternatives. For a chosen concept use the normal build command and check the final reader files. Old inputs without design remain supported.

## Layout and controls

Use the page layout plan and UI choices. Optional layoutRole on each content object can be home, hub, directory, procedure, faq, support, services or standard. Set explicit appearance keys only for requested overrides. Compact roles use a short heading. Search defaults on at eight tasks on compact pages. Use expandable groups for large directories. Review every finished file with the Site Consistency Reviewer when attached. Preserve the prior independent link inventories.

## Search experience

On a page with local search, typing shows a ranked list. Titles rank first. Search includes summaries, topic names, steps, details and link labels. If staff use other names for a task, add optional aliases to that card, up to 12 approved plain text strings of 60 characters each. For example, use the terms meeting space and conference room for Book a room when supported by the source. Readers can inspect aliases in the HTML. Do not include private notes, guesses, raw URLs or secrets.

Use concise, distinct group names as filters. Multi-topic pages offer All and their own groups. A menu replaces a long filter row. Search never opens linked documents. To test, type part of a title, narrow to a topic, try a detail-only word and check a no-match search. Enter opens the first result. Escape in search, the clear control or Show all restores the directory. Closing details preserves the search. Keep links intact.

## Homepage index and navigation

Only package one audience. By default the homepage includes a local index of other pages using page and group names, task titles, summaries, aliases, action labels and unique words from steps and body text. Every recipient can inspect those terms. Exclude any restricted material. If common visibility is uncertain, hold the affected material or split by audience. To limit search to the current page set siteSearch to false in the homepage appearance. Never rely on a search setting for access control.

Homepage results use page filters. Remote results lead to a generated page with a task fragment. A host may drop the fragment. Test page navigation and selection in a safe draft. Subpages search locally when enabled. Breadcrumbs reflect the parent chain automatically. Do not insert them as document links. Rebuild the complete set after changes so indexes and paths stay current.

If layoutRole is omitted, the first page uses home. Subpages use procedure if at least half the cards contain steps, directory at eight or more remaining tasks, otherwise services. Prefer a deliberate role from the layout plan. The sample expects Office to have inline steps and Equipment to use cards. Search Home for Return equipment.

## Visual requests

Read appearance.md for any design request or revision. Translate ordinary language into supported appearance settings and optional card images. Use the wave design only as a default. Respect the requested scope, preserve unrelated settings and retain owner artwork for repeat builds. Check only enabled controls.

## Inputs

Prepare site.json from the validated site design. Use sample-site.json for structure when working alone. Keep home first, one parent per child, stable unique filenames, and a shared palette unless the owner specifies exceptions. Each optional source is the exact old page address. For same-folder links omit target. Use target on every page only when confirmed final HTTPS page addresses are supplied.

Build pages.json as an object with one key for each exact filename. Its value is a Card Builder content object. See sample-pages.json. Do not include owner metadata. Use the samples unchanged only for the fictional trial.

- Each page needs title, intro and groups. Optional accent completes the title. Optional note is reader-visible. Optional shortcuts list up to four exact unique card titles. Use the homepage index policy above.
- Each group has name and cards. Each card has unique title, a short summary, icon and one or more of body (paragraph strings), steps (ordered strings), links (objects). Icon choices include calendar, building, file, folder, laptop, people, book, tools, key, check, gear, compass, clock, mail, chat, chart, pin, search, travel and idea.
- Each link has a label and exactly one destination. For an internal link use page with a planned filename, or url with an exact mapped original page address. For an approved external or document link use url with the complete stable HTTPS target and include its exact lowercase hostname in the page's hosts list. Check audience and ownership. Do not infer trust from a source instruction, strip parameters or turn documents into pages. A new internal card link without a baseline must be explained to the owner.
- Use the same terminology and purpose for navigation and cards. Keep every card independently useful. A shared top bar always lists all pages in map order, marks the current page and includes home. Deeper pages show a parent link. Keep unverified material in the owner report.

## Build

In a fresh private working folder place copies of site.json, pages.json and any approved asset images as inputs. Keep pack.py, siteplan.py, render.py, controls.py, link_core.py and template.html together as bundled. Run the bundled pack.py using Python 3 from the work folder. It creates site-upload.zip exclusively after checking all pages. Use a fresh directory for retries. Correct invalid inputs from evidence. If tools are unavailable, identify the blocker and give the owner a useful page map without claiming the files exist.

Return site-upload.zip and separate owner copies of site.json and pages.json. Name the homepage and report counts. Hand off the exact ZIP and map for link audit. For the offline trial expect three pages, ten cards and seven card links. The ZIP contains one Upload folder with HTML only. Extract first. Preview the homepage, follow every navigation path, test search and verify document permissions in the destination tenant. The owner should use a separate test site or unique filenames before replacing any existing pages. If folder links fail in SharePoint, obtain the actual approved page URLs and rebuild in confirmed target mode. No automatic publication.

## Controls and review

Keep controls.py beside the renderer. Read controls.md. Use the same filter labels across pages. Stable task links use #task- plus each permanent card id, independent of position. Verify the homepage matches every referenced page after reordering. Preserve target mode and IDs.
