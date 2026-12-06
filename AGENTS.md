# AGENTS.md — instructions for AI coding agents

## Scope
Personal website of Yenglik Aman (KBTU, Information Systems, 3rd year) for TSIS #01.
Static site only: HTML + CSS + vanilla JS. Hosted on InfinityFree (Apache, no Node, no build step).

## Hard rules
- Do NOT add frameworks, npm packages, CDNs, web fonts, analytics, cookies or trackers.
- Do NOT invent facts about the owner. If information is missing, write a `TODO:` string and tell the owner.
- Never publish: phone number, home address, ID numbers, grades, documents, photos of other people without consent.
- All text lives in `js/i18n.js`; never hard-code visible text only in one language.
- Every key added to `en` must be added to `kk` and `ru` with a reviewed translation.
- Insert user-controlled text with `textContent`, never `innerHTML`.
- External links: `target="_blank" rel="noopener noreferrer"`, https only.
- Respect `prefers-reduced-motion`; keep WCAG AA contrast (≥ 4.5:1).

## Commands
- Serve locally: `python3 -m http.server 8000`
- Run tests: `python3 tests/run_tests.py [BASE_URL]` — all tests must PASS before commit.
- Find unfinished content: `grep -n TODO js/i18n.js` — must be empty before release.

## Conventions
- IDs: requirements FR-xx / NFR-xx, user stories US-xx, acceptance criteria AC-xx, tests T-xx.
- Commit messages: imperative, reference IDs, e.g. `feat: language switch keeps section (FR-03, AC-03)`.
- CSS: design tokens in `:root`; mobile menu breakpoint 1060px.

## Acceptance criteria (summary)
- AC-01 Language switch changes all text, `<html lang>`, title and URL on every section.
- AC-02 Chosen language persists after reload.
- AC-03 No horizontal scroll at 375 / 768 / 1280 px; mobile menu works with keyboard.
- AC-04 Contact form shows localized validation errors and sends nothing to the server.
- AC-05 Site loads over HTTPS with no console errors and no missing assets.
- AC-06 Keyboard users can skip to content; all fields have labels; one h1.
