# Dragon Ball Scouter

A small app to browse Dragon Ball fighters and build your own squad, made with Vue 3 and TypeScript. The data comes from the [Dragon Ball API](https://web.dragonball-api.com/documentation).

You can:

- search fighters by name and filter them by race
- open a fighter to see their details and transformations
- build a squad of up to 6 fighters, each with a nickname and a power level

The app is in French and English, and works on mobile.

## Run it

You need Node 24.12 or later (22.18+ also works).

```sh
npm install
npm run dev
```

Then open http://localhost:5173.

Other commands:

```sh
npm run build    # type-check and build
npm run preview  # serve the build locally
npm test         # run the tests
```

## Main choices

**All fighters are loaded once.** There are only 58 of them, so I get the full list in one request and filter it in the browser. Search is instant and there is no pagination to deal with.

**Search and race are in the URL.** You can refresh the page or share a link and keep the same results.

**The squad rules are in the Pinia store, not only in the form.** Six fighters max, no duplicates, valid nickname and power level. The form shows the errors, but the store has the last word. The squad is saved in localStorage, so it is still there after a refresh.

**The power level can't go above the fighter's max ki.** This one was less simple than it sounds, because the API sends ki as text: `25.000`, `160,000,000`, `90 Septillion`, `0` or even `unknown`. When it is a normal number, I use it as the limit. For everything else the limit is 999,999,999, which also keeps the number short enough to fit on the card.

**The tests are about the squad.** That is where the real rules are, and where a bug would be easy to miss: the limit of six, duplicates, validation, saving and reloading.

**No UI library.** The app is small, so plain CSS inside each component was enough.

## With more time

- Test the pages in a real browser, for example with Playwright. For now only the rules are tested automatically.
- Let people edit a squad member. Today you have to remove the fighter and add them again.
- Keep the search and filter when using the "Back to fighters" link. The browser's back button already does.
- Translate the descriptions. The API only has them in Spanish, so I show them as they are, with a note.

## How I used AI

I used Claude Code throughout this project, to write code, run checks and draft this README. I worked in small steps: I decided what to build next, asked for proposals before bigger changes, and tried the result. I reviewed the code, made my own edits, and committed and pushed it myself.

Some of the decisions that came from me: splitting the squad into smaller steps, using each fighter's max ki as the power level limit, hiding the fighter list when you add someone from their own page, and most of the look of the app.

---

Unofficial project. Dragon Ball and its characters belong to their respective owners.
