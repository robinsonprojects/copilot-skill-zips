# Design changes in ordinary language

Read the latest approved version first. Copy the page data, change only what the user asked for and keep the rest, including links, IDs, filenames and prior design choices. With only old HTML, inspect inert markup for text, destinations and styling. Do not run or copy its code. Account for anything you cannot recover. Keep a screenshot as visual guidance unless explicitly supplied as artwork.

Set optional appearance on page.json or on individual page objects inside pages.json. Never put it in site.json. For sitewide edits merge the same requested keys on all affected pages. Preserve other local differences. If the request names only one page, leave siblings alone. If scope matters and is unclear, ask one short question. New subpages inherit the approved site design unless directed otherwise. Rebuild from a fresh copy. Give back updated data with the rendered files, identify changes and note any remaining limitations.

## Examples of appearance objects

“Remove the waves, make the header shorter and use three columns. Show details in place.”
    {"header":"solid","primary":"#006B62","headerColor":"#113D42","headerPadding":22,"titleSize":40,"width":1250,"columns":3,"icons":false,"details":"inline"}

“Put my photo next to the title, add our logo and align everything left.”
    {"header":"split","align":"left","image":{"file":"asset-office.jpg","alt":"Reception beside the main entrance"},"logo":{"file":"asset-logo.png","alt":"Workplace services"},"imageHeight":220,"logoWidth":112}

## Choices

Omit fields to use the current defaults. Remove image when changing away from split or photo. Remove incompatible settings only where needed for the requested effect. Use an actual color value for user-supplied brand colors. State any inferred shades.

- header — waves (original), plain (white), gradient (soft wash), bands (angular), solid, photo (darkened full background) or split (art alongside text, stacks on phones). align — left or center. focus — top, bottom, center, left or right for header cropping.
- primary and secondary set accents. headerColor sets a solid fill for solid, split or waves. background sets the page, surface sets cards. Use #RRGGBB. Saturated or pale accents may darken for legibility. Preview contrast, keyboard focus, title wrapping and any cropped artwork. Use a simple solid alternative if contrast is poor.
- layout — cards or list. columns 1–6 across when space allows. A list uses one. font — system, humanist, classic or serif. details — dialog or inline.
- Boolean switches — search, shortcuts, filters (topic row), sticky (short topic row on larger screens), icons (including arrows), shadows and backToTop. Use true or false. Keep actual shortcut titles in the page shortcuts array. Site navigation stays available. Keep a valid icon key on every card for future revisions. Select distinct, relevant icons where possible.
- Whole pixels — width 540–1920 (maximum content width), gap 6–48, padding 8–44 inside cards, radius 0–36, headerPadding 8–120 vertically, heroHeight 0–640 and cardHeight 0–420 (minimums), titleSize 26–96, textSize 15–22, searchWidth 240–1300, readerWidth 420–1100, imageHeight 48–440 for split, logoWidth 32–360. Size adapts to the available window. To shorten a page reduce padding, condense the header, adjust columns or move supporting text into details. Do not hide required content or clip to a fixed height.

## Supplied artwork

Use only files the user authorizes for all readers. Ask for the actual upload if only a URL or screenshot is available. Review visible sensitive details, including backgrounds. Use a local copy named asset- plus 1–60 letters, digits, hyphens or underscores and a lowercase .jpg, .jpeg or .png extension beside the input JSON. No remote references. The renderer uses installed Pillow for still JPEG or PNG only, maximum 6 MB and 16 megapixels each, 4.5 MB after re-encoding. Do not install software. Request smaller artwork if needed. Each HTML must stay under 10 MB, the full site's HTML at most 40 MB. Count repeated images each time.

Use file and alt for every image. Describe meaningful content briefly, up to 200 characters. Use an empty alt for decoration. Set appearance.image for photo or split, appearance.logo for a logo, or image directly on a card for a cropped thumbnail in place of its icon. The HTML embeds the image. Keep original files and the filename mapping with the owner for future edits. Do not add originals to Upload.

Check both phone and desktop layouts, visible controls and final link audit where available. If a request falls outside these settings, explain what is missing and propose the closest option for approval. Do not silently substitute, invent a feature or insert arbitrary HTML, CSS or scripts.

## Additional controls

In appearance, suggestions enables ranked title suggestions and approximate matches after ordinary matching finds nothing. One missing, extra, incorrect or transposed letter is supported in words of at least four typed characters. expandable adds accessible group toggles. badges shows file indicators. All are booleans. Suggestions and badges default on. Expandable defaults on at 12 or more cards across multiple groups. The initial state is open. Explicit settings override the role defaults.

For an external HTTPS link specify optional kind as App for a verified application or PDF, Word, Excel, PowerPoint or External for known types. Recognized file extensions determine type automatically. Do not assign a kind to an internal route. The original URL stays unchanged.
Use siteSearch only in the homepage appearance. It defaults on for the approved single-audience set.
