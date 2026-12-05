# Simple Site UK-EN

Final project: a responsive one-page portfolio for a freelance designer, built from the
[Figma design](https://www.figma.com/design/0AJ044qDtJVGznIF4X0hLx/Simple-Site-UK-EN?node-id=0-1)
with HTML and SCSS only — no JavaScript.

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

## Interactive elements (pure CSS, no JavaScript)

All interactivity is built with HTML form controls and CSS selectors — the page has no `<script>` at all.

- **Burger menu** (≤ 991px). A visually hidden checkbox (`.navbar__toggle`) and a `<label class="burger">`. `.navbar__toggle:checked ~ .navbar__list` shows the menu, and the same state turns the three lines into a cross. Works with the keyboard: <kbd>Tab</kbd> to the burger, <kbd>Space</kbd> to toggle.
- **Tabs** in _Works_. Three visually hidden radio buttons and three `<label>`s styled as tabs. `radio:nth-of-type(N):checked` highlights tab N and shows panel N. Radios give keyboard support for free: <kbd>Tab</kbd> into the group, <kbd>←</kbd> <kbd>→</kbd> to switch.
- **Slider** in _Testimonials_. The same radio technique: radio N moves the track with `transform: translateX(-100% * (N - 1))`, highlights dot N and shows the arrows for slide N. Arrows and dots are labels, so they loop from the last slide to the first. Keyboard: <kbd>←</kbd> <kbd>→</kbd> on the focused dot.
- **Dropdown submenus** on desktop open with `:hover` and `:focus-within`, so they also work from the keyboard.
- **Accordion** in _How I Work_ uses native `<details>` / `<summary>`.
- **Contact form** relies on the browser's built-in validation (`required`, `type="email"`).

The tab and slider rules are generated with an SCSS `@for` loop, so adding a tab or a slide only means changing `$works-tabs-count` or `$slides-count`.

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
- Loops (`@for`) generate the `:checked` rules for tabs and slides.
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
- Checked in Chromium at 1280px, 768px and 375px: no horizontal scroll, the burger, tabs and slider
  work with mouse clicks and with the keyboard.
- Uses only widely supported features (CSS Grid, Flexbox, `aspect-ratio`, `:checked`, `:focus-within`), available in
  current Chrome, Firefox, Safari and Edge.

## Getting started

Open `index.html` in a browser, or use the Live Server extension in VS Code.

To work on the styles:

```bash
npm install
npm run watch:css
```

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `npm run build:css` | Compile `scss/main.scss` into `css/styles.css`  |
| `npm run watch:css` | Recompile on every SCSS change                  |
| `npm run format`    | Format HTML, SCSS, JSON and Markdown (Prettier) |

## Project structure

```
simplesite/
├── index.html
├── css/styles.css     compiled from SCSS, do not edit by hand
├── scss/              source styles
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
