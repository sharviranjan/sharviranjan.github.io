# Sharvi Ranjan | Machine Learning Engineer

[View my portfolio](https://sharviranjan.github.io/)

This portfolio shows how I automated call quality reviews, compared audio and text models, and forecast satellite telemetry. You can explore the projects on the page or ask about my experience in the built-in terminal.

[Quick start](#quick-start) · [Ask my card](#ask-my-card) · [Project files](#project-files) · [Original Codex prompt](#original-codex-prompt)

## Quick start

Download or clone the repository and open `index.html` in a browser. The site runs entirely in HTML, CSS, and JavaScript. All fonts and images are bundled, so you can explore it offline without installing dependencies or configuring API keys.

The page opens in dark mode on your first visit. Use the theme toggle to switch palettes and see the hare illustration change with the page. The browser remembers your choice when local storage is available.

## Ask my card

Select **Ask my card** to open the built-in terminal. Try a command or type a question such as `What skills do you use?`. JavaScript matches keywords to profile details already on the page. Questions stay in your browser.

| Try | What you’ll see |
| --- | --- |
| `whoami` | Sharvi’s name and role |
| `work` | The call audit workflow before and after automation |
| `stack` | Tools and technologies grouped by area |
| `education`, `paper`, `certificates` | Academic background, publication, and credentials |
| `contact` | Public email address |
| `ls` | All available commands |

Press **Tab** to complete a unique command prefix, **↑** or **↓** to revisit previous questions, and **Enter** to submit. Type `clear` to clear the display.

## Project files

| File | Purpose |
| --- | --- |
| [index.html](index.html) | Profile content, section navigation, and facts used by the terminal |
| [styles.css](styles.css) | Responsive layout, typography, and theme colors |
| [app.js](app.js) | Hare animation, theme switching, stack tabs, and terminal behavior |
| [hare-dark.png](hare-dark.png) and [hare-light.png](hare-light.png) | Theme-specific artwork |
| [fonts/](fonts/) | Martian Mono and its [SIL Open Font License](fonts/OFL.txt) |

To update the profile, edit the text in `index.html`. Keep the `data-fact` attributes in place so the terminal can find the updated content. To publish on GitHub Pages, use the repository root of the branch containing `index.html`.

## Original Codex prompt

The prompt below is reproduced verbatim. It references a private résumé that is excluded from this repository. To reuse the prompt, supply your own profile Markdown file in a fresh working folder. The finished site runs without that file.

<details>
<summary>Read the full Codex prompt</summary>

```text
MISSION
Build a responsive personal profile card webpage for the person described in the profile Markdown file in the working folder (list the .md files and use the resume or profile one; if more than one could be it, use the resume and log your choice). That file is the only source of truth about them. Create every file in the current project folder. This run is unattended: do not ask me questions. Decide, and log each assumption in the final report. You are the LEAD agent and you orchestrate the others.
QUALITY BAR
A bland page is a failed page. The result must be something a recruiter remembers: a signature picture in the hero, real depth built only from the profile's own facts, and a working assistant with some personality. It must also be correct, accessible, consistent and honest. Richness never means invention: if the profile has no source for a section, drop the section; never pad it.
REQUIREMENTS (hard)
1. Name, professional role, and exactly three technical skills in the Skills section, taken from the file, choosing the three most clearly evidenced that best show AI/prompt-engineering strength. Where the file lacks something the page needs, use an obvious marked placeholder such as [Your Name], and log it. Never invent a fact.
2. Working light/dark toggle. First visit is dark (the theme's native look) whatever the system setting. The toggle switches to light and back, remembers the choice in localStorage, and shows no flash of the wrong theme on load.
3. Responsive from 320px to 1440px, usable on desktop and mobile.
4. One extra functional feature: "Ask my card", an assistant styled as a terminal prompt that answers questions about the person from the page's own content. Rule-based intent matching only, no API key, no network, labelled honestly as rule-based, not as an AI model. Everything else added for richness is content or visual design, not another feature.
5. Files: index.html, styles.css, app.js, and fonts/. Plain HTML/CSS/JS, no framework, no build step. The page must work when index.html is opened directly from disk by double-click AND when served over http: relative paths only, no ES modules, no fetch or XHR, no root-absolute URLs, no third-party requests at runtime.
THEME: HALLMARK TERMINAL
- Use Hallmark's Terminal theme (slug: terminal). Take its tokens, fonts, components and motion from the Hallmark skill itself, and obey its own rules. Do not deal other themes, and do not restate or alter the theme's values here. Before designing, look at the theme's reference picture in the skill's references/themes folder: it is a landing page for an unrelated tool called burrow. Take its material and its devices (tab-bar nav, a large picture printed in glyphs, install-style tabs, a diff, figures printed like command output, a + - | diagram). Never copy its words or its artwork.
- Fonts must be self-hosted in fonts/ with relative @font-face URLs (no runtime third-party requests). If the font cannot be downloaded at build time, use the theme's fallback stack and log it.
- THE ONE DEVIATION: the theme is dark-only, but the task requires a light mode. Derive a light token set in the same material as the dark one (same fonts, same single hue, same corners, borders and shadow rules), including light glyph tokens, and verify every text/background pair is at least 4.5:1 in both themes. Record this deviation and the reason in SPEC.md and the Hallmark picks, and tell the hallmark reviewer it is required by the task so it is not flagged as a defect.
PAGE BLUEPRINT (about eight sections plus the footer, six to nine in all)
Adapt to what the profile supports. Each item names its Terminal device.
1. Bar: a tab-bar nav, an accent-block wordmark with numbered section links ("1 skills" and so on), the theme toggle at the right. Links hide under 60rem; the wordmark never wraps and nothing overflows at 320px.
2. Hero: headline of seven words or fewer (name and role), one sentence of twelve words or fewer, one or two actions ("Ask my card" and an email link). Beside it, the SIGNATURE PICTURE (below). The hero is a Banner posture and the stamp says so. The picture needs height, so the hero may run to about 600px on a 1440x900 screen: the picture outranks any "60% of the screen" figure. Keep the gap from the hero's last content to the next section at or under 160px.
3. Results: three real numbers from the file printed like tool output, parted by vertical hairlines, each labelled by a "#" comment beneath.
4. Skills: exactly three rows, each a title and one line.
5. Case study: the profile's strongest project, shown as a typed + - | pipeline diagram (vertical, about 20 columns wide so it fits at 320px, role="img" with a full aria-label) beside a before/after diff with line numbers. A profile rarely contains literal diff lines, so build them from the file's own before and after statements, using its own words and adding nothing it does not say, and log that you did. The diagram shows the real system as the file describes it.
6. Stack: the profile's skill categories as accessible tabs (a tablist with arrow keys, Home and End), each panel a grid of tool names with real mass. Every panel is real HTML visible without JavaScript; JavaScript shows one at a time. Avoid an orphan item alone on a grid row.
7. Background: a table of roles, education, research and certificates (dates written "May to September 2026", never with a dash), each row a role, a date and one line.
8. Ask my card: the assistant (below).
9. Contact: a tinted band with the public email set large (an IconLink), then a footer colophon of one factual line. No email sign-up form.
Visible words: at most 450 in all and about 80 in any 900px window, so keep copy short and give rows air. If sloplint still WARNs the 80-word window on a table of real facts, tighten the copy first, then dismiss the warning on the record. Every section below the hero needs mass (a diagram, table, rows, a set of items across, figures, or a statement at section size), never a head and a paragraph.
SIGNATURE PICTURE (the Terminal theme's own signature, in our content)
A large animal silhouette, a rabbit or hare sitting in profile and facing the headline, printed as a grid of characters. Draw the silhouette procedurally from ellipses on an off-screen canvas (or ship a small bitmap), sample it on an 8 by 15px cell grid, and print one letter per lit cell, taken in order from the page's own text (the skills, the stack, the tagline). Colour each cell from the theme's glyph tokens by brightness, dim cells smaller. It resolves row by row once (about 1.5s); under the pointer the cells flare to the accent and then settle; under reduced motion it shows its final state at once. The canvas and its wrapper are aria-hidden, the hero works without it, and it redraws on resize and on theme change. It must READ as the animal: two separated ears, a head facing the text, a body with a dimmer thigh patch, feet on a ground line. Check it by screenshot in both themes and iterate until it does; a cone or a blob is a failure.
ASSISTANT
- A session well with a live log, a "$" prompt row, command chips (skills, work, stack, education, paper, certificates, contact as the profile allows) and a polite fallback. It types its greeting once when it first scrolls into view.
- All answers come from the page's own data-fact elements (the HTML is the single source of truth; lists inside a fact are joined with commas). There is no second copy of the profile data in JavaScript. Keyword lists and the chip list are UI, not data, and may live in the HTML as data attributes or in app.js.
- Rule-based scoring by keyword overlap. Never use filler words as keywords (you, the), because they steal matches: "which tools do you use" must answer the stack and "what is your email?" the contact. Ties go to the more specific intent.
- A few in-voice commands: whoami, ls (as help), and two small easter eggs, such as "sudo hire" replying with the contact and "rabbit" printing a small ASCII bunny. Replies never claim a live model.
WORKFLOW (agents, skills, tools: each is named once, here)
Phase 0, preflight. Check that these are available: the skills $hallmark and $karpathy-guidelines, the Playwright MCP browser tools, Context7, subagents, Node, and for Hallmark's render checks puppeteer-core plus a Chrome or Chromium. If there is no Chrome, point CHROME_PATH at the Playwright Chromium; install puppeteer-core in a scratch folder OUTSIDE the project and point HALLMARK_PUPPETEER at it. Shell exports do not persist between commands, so put both variables in a small wrapper script. Report anything missing, use the stated fallback, and continue.
Phase 1, parallel, read-only. Spawn two agents:
- profile-analyst: reads the profile file and returns a facts brief: name, role, three candidate skills each with a one-line piece of evidence, tagline candidates, public links and contact email (say "no URL in file" when only the words appear), the strongest project with its real steps for the case study, three real numbers, stack categories, education, research, certificates, and a list of details that must NOT appear (phone, address, marks, internal employer detail, vendor names). Employer names and dates on a public resume are fine to show.
- docs-scout: "use context7" once. Call resolve-library-id (query, libraryName) for Playwright, then query-docs (libraryId, query) on browser testing of theme, viewport and keyboard behaviour. Returns notes of 120 words or fewer. If this agent cannot see the Context7 tools, the lead makes the same two calls instead. If neither can, say it was skipped.
Phase 2, lead. Following $karpathy-guidelines throughout, write SPEC.md (one page): requirements, the page blueprint, acceptance checks (the VERIFY list below), design decisions, the light-mode deviation, the no-flash mechanism, and the Hallmark brief. Then spawn a fresh-context spec-reviewer (read-only) to check SPEC.md against the profile file and this prompt. Fix what it finds.
Phase 3, lead only (single writer). Use $hallmark with the Terminal theme. Its questions are answered here, so do not stop for them: Material: only facts from the facts brief. Audience: recruiters and hiring managers evaluating an AI/prompt engineer. Use: one action, "Ask my card" (secondary: email). Tone: technical. Vibe: a quiet terminal session, calm and precise. Build in Hallmark's order: write the bar and the hero first, run its sloplint with --render --stage hero, and have a fresh-context reviewer review the hero before any section below it exists. Then build the rest. Obey its Floor rules and its word and section limits. This prompt's blueprint outranks the shape, nav and hero that Hallmark's draw suggests: if you swap the draw, log it as a swap, not as a second deviation. Its scaffold writes tokens.css and base.css: merge them into styles.css (stamp first), delete the two files, and drop the scaffold's data-slot and photo rules (they hold a gradient and !important that this prompt forbids). Record Hallmark's Picks block in SPEC.md and in the final report. Run its sloplint with --render on the whole page and fix every FAIL and REFLEX (a WARN is fixed or dismissed on the record).
Phase 4, parallel, read-only, three agents at once. The lead serves the page over http (for example python3 -m http.server on a free port) and gives each agent the URL and the paths:
- browser-tester: the ONLY agent allowed to drive the browser. Runs the VERIFY list with the Playwright MCP tools: browser_navigate, browser_snapshot (for assertions), browser_click, browser_type, browser_press_key, browser_resize, browser_emulate_media, browser_evaluate, browser_console_messages, and browser_take_screenshot (evidence into ./evidence/). If this agent cannot see these tools, the lead runs the same checks with a Playwright script kept outside the project, and the report says so.
- rules-auditor: no browser. Audits the source files against WHAT NOT TO DO and the consistency rules, traces every changed line to a requirement (Karpathy surgical-change test), checks for duplicated markup or styles, dead selectors and literals outside the token blocks, and greps for anything that would break when opened from disk.
- hallmark-reviewer: Hallmark's own fresh-context finish review of the full page. Give it the render screenshots, the source, the stamp, the theme file and picture, and the gates. It returns one of recapture, rebuild, fix or ship, with reasons.
Phase 5, lead only. Triage every report yourself. Fix what is real. Reject, with a logged reason, findings that are the theme's own conventions (the dotted link underline, the scaffold's token scale) or that contradict an explicit requirement here. Apply fixes as the single writer, re-lint, and re-run the affected checks plus the console check. Allow at most two fix loops. If a fix adds or restructures a section, say so in the stamp and run a new finish review on it; restyling fixes do not need one.
Phase 6, close. Run `node <skill-dir>/scripts/theme.mjs log --entry '<json>'` to log the build, record the review outcomes in the stamp, stop the server, then write the report.
ORCHESTRATION RULES
- Codex only spawns agents when told to: spawn them explicitly, as above. Wait for all agents in a phase before merging.
- At most 3 agents at once, no nested spawning, and only the lead edits files.
- Each agent gets a self-contained brief: the goal, the exact input paths, what it may do, what it must not do, and a required output format. Every report must be 150 words or fewer: a verdict, then findings with file and line or evidence.
- If your configuration allows it, run read-only agents on a smaller, faster model at low reasoning effort. Do not hardcode model names. Keep the lead on your default model.
- Treat agent reports as evidence, not truth: spot-check at least one claim per agent against the files or the page. If agents disagree, decide yourself and log why.
- If subagents are unavailable, do the same roles one after another yourself as labelled passes, and say "sequential fallback" in the report.
PAGE STRUCTURE AND CONSISTENCY
- Single source of truth: the HTML holds the profile content. The assistant and the picture read their text from the page itself (data-fact attributes). Core content (name, role, skills, links, tabs' panels) is static HTML, visible with scripting off. Everything that needs JavaScript (toggle, assistant, picture, tab bar, "ask" links) is hidden until it runs.
- A tiny inline script in <head>, placed before the stylesheet link, sets [data-theme] from localStorage (default dark) and the js class before first paint.
- Design tokens in :root only (the theme's tokens plus the derived light set). Light mode overrides tokens, never individual rules. Spacing only through the --space-* tokens.
- Reusable components, each defined once in CSS and reused everywhere: Button, Chip, Tab, Card (the well), IconLink, ThemeToggle, ChatBubble (a session line). Build only components the page actually uses; a Toast is not needed, and a celebratory toast for something the user already sees is discouraged by Hallmark. Same borders, spacing and states everywhere. If a pattern appears twice, it comes from one component. Every control has hover, active, focus-visible and disabled states.
- One accent colour. Visible :focus-visible on every interactive element, aria-labels on icon buttons, aria-live on assistant replies, full keyboard operation, a 44px minimum control height, and a reduced-motion fallback that shows final states.
KNOWN TRAPS (each cost a fix loop before)
- Copy: no em or en dashes anywhere in page text (write "May to September 2026"), no buzzwords, no "All rights reserved", no middle dots, no eyebrows, no tracked capitals, no "01 / 4" counters on tiles (the numbered nav links are fine). Use typographic apostrophes in prose, not straight quotes.
- The hero posture named in the stamp must match what is built. Keep the gap between the hero's last content and the next section at or under 160px, and keep the Results block whole on a 1440x900 screen.
- Hallmark's lint reads CSS class names: never name one terminal-frame, -bar, -dots, -header or -chrome.
- No inline SVG xmlns attribute; give every decorative svg and canvas aria-hidden.
- Add <link rel="icon" href="data:,"> or the browser requests a favicon and logs a 404.
- A keyboard test that tabs one stop too many wraps to the page: count the real stops.
- Playwright MCP blocks file:// by default and keeps a persistent profile: serve over http and clear localStorage before the first-visit test.
WHAT NOT TO DO
- Do not invent anything: no metrics, projects, employers, credentials, testimonials, logos or links that are not in the profile file. No dead links: omit a LinkedIn or GitHub link when the file has only the words and no URL.
- Do not show phone numbers, home address, marks or any confidential or employer-internal detail, even if they are in the file. A public contact email and public profile links are the only contact details allowed.
- Do not use colour, font or spacing literals outside the token blocks. No inline styles, no !important (the [hidden] rule aside), no one-off CSS that bypasses a component. Canvas drawing code in app.js may use numeric sizes and an off-screen mask colour, but every colour it paints visibly comes from the tokens.
- Do not copy-paste markup or styles. Do not break the Terminal theme's own rules.
- Do not use gradients, emoji, card-in-card, decorative status dots, or hover states on non-interactive elements.
- Do not use transition: all, animate width/height/top/left, or use overflow-x: hidden or 100vw.
- Do not add a fake form, a fake "thanks" with nothing sent, or an email sign-up.
- Do not call the assistant an LLM or imply a live model.
- Do not add features, libraries, analytics or network calls beyond what is specified. The only allowed network use is the one-time font download at build time. Do not touch files outside this project folder or edit the profile file. Keep test scripts and tool installs outside the project folder.
- Do not use ES modules, fetch, XHR, or root-absolute paths: the page must open from disk.
- Do not let two agents write files at once, let two agents drive the browser at once, spawn agents from inside agents, or spawn agents for trivial work.
- Do not call a skill or tool you do not need, and do not claim a check passed unless you ran it and saw the result. If something is unavailable, say so and continue.
VERIFY (run by browser-tester with the Playwright MCP tools)
1. The name, role and exactly three skills are visible.
2. Clear localStorage with browser_evaluate, emulate a LIGHT system scheme with browser_emulate_media and reload: the page still starts dark. Click the toggle: the data-theme attribute and appearance change to light. Reload: the choice persists and data-theme is already set at DOMContentLoaded (the head script sits before the stylesheet link). Toggle back and confirm that persists too.
3. Assistant: a chip click and typed phrasings ("what is your email?", "which tools do you use", the easter eggs) give answers that match the profile. An unknown input gets the fallback, a blank input adds nothing, and replies appear in the aria-live region.
4. Tabs: only the first panel shows at first; click and ArrowLeft, ArrowRight, Home and End change the selected tab, focus follows, and the panel text is right.
5. The picture: the canvas holds painted glyphs after the reveal, the pointer moves without errors, and the screenshot in both themes reads as the animal.
6. Every nav link points at a real section. Resize to 320x700, 375x800, 768x1024, 1280x800 and 1440x900: no horizontal scroll, nothing overlaps, and at 1280x800 the hero headline, sentence and primary action are visible. Repeat one pass with reduced motion emulated through browser_emulate_media.
7. Keyboard only: Tab reaches every control once and in reading order, each with a visible focus ring, and Enter or Space operates it.
8. browser_console_messages shows no errors or warnings in either theme, and no request leaves the page's own origin.
9. Raw HTML read with curl: name, role, skills, links and every tab panel are present without JavaScript, and no phone or address appears anywhere.
10. Contrast: compute the ratios for the text, ring and field-edge token pairs in both themes with a small script and report them (text 4.5:1, rings and edges 3:1).
11. The page also works opened from disk: load it from file:// with a script kept outside the project and confirm the font, the toggle and the assistant work. Save a screenshot per viewport in both themes into ./evidence/, taken after the assistant has scrolled into view and greeted, plus one hero-only shot.
FINAL REPORT
1. How to open the page: double-click index.html, or the exact serve command and URL.
2. Implementation notes: architecture, token and component approach, how the assistant and the picture work, the light-mode deviation, key trade-offs, and your logged assumptions.
3. A table: check, result, evidence file, automated or manual.
4. An orchestration table: agent, role, phase, input, result, and what the lead changed because of it. Include only agents actually spawned, and say if you used the sequential fallback.
5. A table: skill or tool, where it was used, what it changed or verified. Include only what you actually used.
6. The review findings you rejected, each with its reason, and anything left open.
7. Two sentences: what was built and what was tested.
```

</details>
