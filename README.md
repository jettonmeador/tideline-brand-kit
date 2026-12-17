# tideline-brand-kit

Brand kit and living style guide for Tideline Learning Studio (a fictional learning design team that makes learning tools for teachers, instructional designers and corporate trainers).

Open `index.html` in a browser to see the style guide.

## What's here

| Path | What it is |
|---|---|
| `index.html` | Living style guide: logo, colors with contrast ratings, type scale, spacing, buttons, cards, quiz choices, callouts, form fields, navigation bar, charts, voice & tone, illustration style. Every example has a Copy code button. |
| `tokens.css` | Every color, type size, spacing step, radius and shadow as CSS variables. |
| `components.css` | Reusable `.tl-` components built only from tokens. |
| `assets/logo/` | Mark, wordmark, reversed wordmark and stacked lockup as SVG (text outlined). |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | Favicons. |
| `CLAUDE.md` | Standing rules for every studio project: use the tokens, meet WCAG AA. |
| `scripts/check-a11y.cjs` | Contrast and accessibility check (`npm run check`). |
| `directions/` | Archive of the three original visual directions. Calm & Editorial was chosen. |

## Using the kit in a project

```html
<link rel="stylesheet" href="tokens.css">
<link rel="stylesheet" href="components.css">
<body class="tl-base">
```

## Checking accessibility

```bash
npm install
npm i --no-save playwright && npx playwright install chromium
npm run check
```
