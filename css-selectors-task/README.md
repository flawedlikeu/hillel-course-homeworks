# CSS Selectors Task

A page with 10 elements, each coloured by its own CSS rule. The text of every element describes the selector that applies to it and its weight (specificity: id = 100, class / attribute = 10, tag = 1).

| # | Selector | Kind | Weight |
| --- | --- | --- | --- |
| 1 | `h1` | tag | 1 |
| 2 | `.note` | class | 10 |
| 3 | `#intro` | id | 100 |
| 4 | `[data-type="info"]` | attribute | 10 |
| 5 | `div em` | descendant (nested) | 2 |
| 6 | `ul > li` | child | 2 |
| 7 | `p.warning` | sequence: tag + class | 11 |
| 8 | `h3.subtitle[data-level]` | sequence: tag + class + attribute | 21 |
| 9 | `div#box > p.text` | combination: tag + id + child + tag + class | 112 |
| 10 | `div.gallery li[data-index]` | combination: tag + class + descendant + tag + attribute | 22 |

Every rule matches exactly one element, and wrapper elements (`div`, `ul`, `ol`, the `p` around `em`) have no styles, so each colour on the page comes only from the rule described in its text.

## Validation

- HTML: https://validator.w3.org/ — no errors, no warnings.
- CSS: https://jigsaw.w3.org/css-validator/ — valid, no errors, no warnings (even at the strictest warning level).

## Run

Open `index.html` in a browser.
