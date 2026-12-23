# Society Management System: Colour and Typography

## Primary palette: Civic Blue (recommended)

| Token | Light | Dark | Use |
|---|---|---|---|
| primary | #155EAB | #6CB2F0 | Buttons, links, active navigation |
| on-primary | #FFFFFF | #0F151C | Text on primary |
| primary-soft | #E8F1FB | #1B2F45 | Selected rows, highlights |
| background | #F6F8FA | #0F151C | Page |
| surface | #FFFFFF | #18212B | Cards, tables, sheets |
| text | #17212B | #E8EDF2 | Body and headings |
| text-muted | #52606D | #A7B4C0 | Labels, hints |
| border | #D5DCE3 | #2E3A47 | Dividers |
| success | #1B7F4B | #5CCB8F | Paid, approved, resolved |
| warning | #8F5B00 | #F0B44C | Due soon, pending |
| danger | #B42318 | #FF8A80 | Overdue, rejected, SLA breach |

## Alternative themes

| Theme | Primary | Soft | Accent | Feel |
|---|---|---|---|---|
| Garden Teal | #0F6E68 | #E3F4F2 | #B45309 | Calm, residential |
| Modern Indigo | #4338CA | #EEF0FF | #0E7490 | Tech product |

Swap only the brand colours. Keep the success, warning and danger colours, and always pair them with an icon or text label.

## Typography

- **English and numbers:** Inter
- **Hindi and Marathi:** Noto Sans Devanagari
- **Fallback:** system-ui, sans-serif

| Style | Web size / line | Mobile size / line | Weight |
|---|---|---|---|
| Display (dues amount) | 32 / 40 | 28 / 36 | 700 |
| H1 | 24 / 32 | 22 / 30 | 700 |
| H2 | 20 / 28 | 18 / 26 | 600 |
| Body | 14 / 22 | 16 / 24 | 400 |
| Label and button | 14 / 20 | 14 / 20 | 600 |
| Caption | 12 / 18 | 12 / 18 | 400 |

- Use tabular figures for money columns and right-align them.
- Format amounts with Indian grouping, for example ₹1,25,000.
- Give Devanagari text extra line height and test it on real devices.

## Spacing and shape

- **Spacing steps:** 4, 8, 12, 16, 24, 32
- **Corner radius:** 8 for inputs and buttons, 12 for cards
- **Touch targets:** at least 48 px in the mobile app

## CSS variables

```css
:root {
  --primary: #155EAB;
  --on-primary: #FFFFFF;
  --primary-soft: #E8F1FB;
  --background: #F6F8FA;
  --surface: #FFFFFF;
  --text: #17212B;
  --text-muted: #52606D;
  --border: #D5DCE3;
  --success: #1B7F4B;
  --warning: #8F5B00;
  --danger: #B42318;
  --font-sans: "Inter", "Noto Sans Devanagari", system-ui, sans-serif;
}

[data-theme="dark"] {
  --primary: #6CB2F0;
  --on-primary: #0F151C;
  --primary-soft: #1B2F45;
  --background: #0F151C;
  --surface: #18212B;
  --text: #E8EDF2;
  --text-muted: #A7B4C0;
  --border: #2E3A47;
  --success: #5CCB8F;
  --warning: #F0B44C;
  --danger: #FF8A80;
}
```
