\# Codex Task: Create HTML Presentation Viewer



You are working in a local project folder for an internal product training presentation about warehouse racking systems.



Project structure:



\- brief.md

\- technical-rules.md

\- speaker-notes.md

\- outline.md

\- visuals-needed.md

\- assets-index.md

\- slides/deck.md

\- assets/

\- export/



Goal:



Create a simple browser-based HTML presentation from `slides/deck.md`.



Requirements:



1\. Create:

&#x20;  - index.html

&#x20;  - styles.css

&#x20;  - script.js



2\. The presentation should:

&#x20;  - run locally in a browser;

&#x20;  - show one slide at a time;

&#x20;  - support keyboard navigation with ArrowRight / ArrowLeft and Space;

&#x20;  - show slide number;

&#x20;  - support images from the `assets/` folder;

&#x20;  - support video slides, especially:

&#x20;    `assets/05-push-back/04-push-back-carts-animation.mp4`



3\. Parse `slides/deck.md` using `---` as slide separator.



4\. For each slide:

&#x20;  - first Markdown heading becomes slide title;

&#x20;  - bullet lists should render as bullets;

&#x20;  - image paths listed under `Visual:` should render as images;

&#x20;  - image paths listed under `Alternative visual:` should not be rendered by default;

&#x20;  - video paths listed under `Video:` should render as `<video controls muted loop>`;

&#x20;  - text under `Speaker notes:` should not appear on the main slide by default.



5\. Add a speaker notes panel:

&#x20;  - toggle with the `N` key;

&#x20;  - speaker notes should be visible only when toggled on;

&#x20;  - notes should appear below or beside the slide, not mixed into the main content.



6\. Visual style:

&#x20;  - clean technical look;

&#x20;  - dark background or neutral background;

&#x20;  - large slide title;

&#x20;  - minimal decoration;

&#x20;  - images should fit inside the slide area without distortion;

&#x20;  - support side-by-side images when a slide has two Visual image paths;

&#x20;  - avoid overly decorative or “startup pitch deck” design.



7\. Do not rewrite the slide content unless needed for parsing.

8\. Do not change asset filenames.

9\. Do not move image or video files.

10\. If a referenced file is missing, show a visible placeholder with the missing path instead of crashing.

## Brand Style

Use the Speedrack West brand notes from:

brand/brand-notes.md

Apply the brand style to the HTML presentation:

- light technical layout;
- white / light grey background;
- dark grey text;
- Dark Azure (#146B87) for structural accents;
- Halloween Orange (#F1582B) for key highlights;
- Montserrat-style headings;
- SF Pro Text / system font for body text;
- minimal decoration;
- no startup-pitch style;
- no heavy gradients;
- no excessive animation.

If logo files exist in `brand/`, use a small logo on the title slide and optionally a small mark in the slide footer.
If logo files do not exist, do not invent a logo.



After creating the files, explain how to open the presentation locally.

## Large Assets

Some image files may be large.

For this first pass:
- do not optimize or overwrite image files;
- make the presentation lazy-load images where possible;
- use CSS so large images fit the slide area without distortion;
- do not embed images as base64;
- keep file paths as normal local paths.

Asset optimization will be handled in a separate step later.

