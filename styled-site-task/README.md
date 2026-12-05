# Styled Site Task

The multi-page HTML site from homework 2 (Головна, Про нас, Статті, Галерея, Контакти, Якорі), now styled with CSS in the same look as the [Simple Site](../simplesite) project: Roboto, primary blue `#34547a`, light grey `#edeef0`, uppercase spaced navigation.

All the pages and their content from homework 2 are kept; only classes and styles were added.

## What the task asked for and where it is

| Requirement                                                      | How it's done                                                                                                                                                          |
| ---------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Content in a limited-width container with side padding, centered | `.container`: max 1110px of content, 20px padding, `margin: auto`. Used inside the header, main and footer of every page.                                              |
| Same menu and footer on every page                               | Identical `.header` and `.footer` markup on all 6 pages. The current page's link gets `.nav__link--active` and `aria-current="page"`.                                  |
| Structured form                                                  | `.form` is max 720px wide with inner padding. Fields sit in a two-column `.form__grid` with the label above each field; radios and checkboxes are in `.form__options`. |
| Gallery, three images per row                                    | `.gallery` is a CSS grid with `repeat(3, 1fr)`. Photos keep one 3:4 ratio with `object-fit: cover`, so they are no longer stretched.                                   |
| No ID selectors                                                  | The CSS uses only classes and tags. IDs remain only where HTML needs them: `label for` and the anchors on the Якорі page.                                              |
| Valid HTML and CSS                                               | Checked with the W3C validators (see below).                                                                                                                           |
| Formatted code                                                   | Prettier with format-on-save in VS Code.                                                                                                                               |

Fixes on the way: `style.css` was not linked to any page, gallery images had `width="400" height="300"` on portrait photos, the table used the obsolete `border="1"` attribute, and the `<hr>` / `<br>` tags used for spacing were replaced by CSS.

## Validation

- **HTML:** every page passes https://validator.w3.org/ with no errors and no warnings. The only notes are "info" messages about the `/>` on void elements, which Prettier always adds and which are allowed in HTML.
- **CSS:** https://jigsaw.w3.org/css-validator/ reports the stylesheet as valid with 0 errors. Its warnings only say that CSS variables can't be checked statically.

## Getting started

Open `index.html` in a browser, or use the Live Server extension in VS Code.

To format the code:

```bash
npm install
npm run format
```

## Project structure

```
styled-site-task/
├── index.html
├── pages/
│   ├── about.html
│   ├── articles.html
│   ├── gallery.html
│   ├── contacts.html
│   └── anchors.html
├── css/
│   └── style.css
├── images/
│   └── photo1.jpg … photo6.jpg
├── .prettierrc.json
├── .editorconfig
├── .vscode/settings.json   format on save with Prettier
└── package.json
```
