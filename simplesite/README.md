# Simple Site UK-EN

Final project: a responsive one-page portfolio for a freelance designer, built from the
[Figma design](https://www.figma.com/design/0AJ044qDtJVGznIF4X0hLx/Simple-Site-UK-EN?node-id=0-1)
with HTML, SCSS and vanilla JavaScript.

## Live demo

GitHub Pages: https://flawedlikeu.github.io/hillel-course-homeworks/simplesite/

## What's on the page

| Section      | Contents                                                                   |
| ------------ | -------------------------------------------------------------------------- |
| Header       | Navigation with dropdown submenus, hero with call-to-action                |
| About Me     | Short introduction                                                         |
| Experience   | Six key numbers on a blue band                                             |
| Works        | Projects grouped by **tabs**: Branding, Web Design, Illustration           |
| How I Work   | Recent works list, process **accordion**, contact form, skills and a quote |
| Testimonials | Client feedback **slider**                                                 |
| Footer       | Contacts, navigation and social links                                      |

## Interactive elements

All of them are plain JavaScript in [`js/main.js`](js/main.js), with no libraries.

- **Burger menu** (≤ 991px). A fixed top bar with a burger button opens the menu as a dropdown
  panel. It closes on a link click, on <kbd>Esc</kbd> (focus returns to the button), on a click
  outside and when the screen grows to desktop size. `aria-expanded` and the button label follow
  the state.
- **Tabs** in _Works_. Follow the WAI-ARIA tabs pattern: <kbd>←</kbd> <kbd>→</kbd>
  <kbd>Home</kbd> <kbd>End</kbd> move between tabs, only the active tab is in the tab order.
  The _Works_ submenu items open the matching tab.
- **Slider** in _Testimonials_. Arrows, dots, keyboard arrows and swipe on touch screens; it loops
  from the last slide to the first. Hidden slides are `inert`, so the keyboard never lands on them.
  On phones the arrows move next to the dots.
- **Accordion** in _How I Work_ uses native `<details>`. The _Process_ submenu items open the
  matching step.
- **Contact form** uses the browser's own validation; on submit it shows a thank-you message
  instead of reloading the page.

Without JavaScript the site still works: the menu is shown as a plain list and the testimonials
stack one under another.

## SCSS

The styles are written in SCSS only; `css/styles.css` is generated from it.

```
scss/
├── main.scss              entry point
├── abstracts/
│   ├── _variables.scss    colors, typography, spacing, breakpoints
│   └── _mixins.scss       media queries, buttons, cards, focus ring, helpers
├── base/_typography.scss  reset, base elements, headings
├── layout/                container, section title and lead
├── components/            one file per block: header, burger, navbar, hero, about,
│                          experience, works, workspace, accordion, form, sidebar,
│                          testimonials, footer
└── utilities/             visually-hidden
```

- Modules are connected with `@use` / `@forward`.
- Class names follow BEM, and SCSS nesting (`&__element`, `&--modifier`) mirrors it.
- Breakpoints live in mixins: `tablet-down` (≤ 991px), `mobile-down` (≤ 575px),
  `min-width-down` (≤ 374px) and `desktop-up`.
- Repeated patterns are mixins: `button()`, `card`, `section-padding`, `section-text`,
  `caps()`, `focus-ring()`.

## Responsive layout

| Width     | Layout                                                                       |
| --------- | ---------------------------------------------------------------------------- |
| > 991px   | Full navigation with hover submenus, 3-column works grid, 3-column workspace |
| 576–991px | Burger menu, 2-column works grid, form on top and two side columns below     |
| ≤ 575px   | One column everywhere, full-width buttons, slider arrows beside the dots     |

## Testing and validation

- **HTML**: [validator.w3.org](https://validator.w3.org/) reports no errors and no warnings (only
  "info" notes about the `/>` on void elements, which Prettier adds).
- **CSS**: [jigsaw.w3.org](https://jigsaw.w3.org/css-validator/) reports the compiled stylesheet
  as valid, with no errors and no warnings.
- Checked in Chromium at 1280px, 768px and 375px: no horizontal scroll, every menu link lands on
  its section below the fixed bar, all interactive elements work with mouse and keyboard.
- Uses only widely supported features (CSS Grid, Flexbox, `aspect-ratio`, `inert`), available in
  current Chrome, Firefox, Safari and Edge.

## Getting started

Open `index.html` in a browser, or use the Live Server extension in VS Code.

To work on the styles:

```bash
npm install
npm run watch:css
```

| Command             | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `npm run build:css` | Compile `scss/main.scss` into `css/styles.css`      |
| `npm run watch:css` | Recompile on every SCSS change                      |
| `npm run format`    | Format HTML, SCSS, JS, JSON and Markdown (Prettier) |

## Project structure

```
simplesite/
├── index.html
├── css/styles.css     compiled from SCSS, do not edit by hand
├── scss/              source styles
├── js/main.js         burger, tabs, slider, deep links, form
├── images/
│   ├── project.svg
│   └── works/         project covers
└── package.json
```

## Design reference

- Font: Roboto (400, 500)
- Primary color: `#34547a`
- Background: `#edeef0`
- Muted text: `#727272`
- Minimum supported width: 375px
