# Global Size & Unit Converter

Free converters for overseas shopping, foreign recipes and everyday units — everything runs in your browser.

**Live:** https://come0100-jpg.github.io/global-size-unit-converter/

## Tools

1. **Shoe Size** — KR (mm), JP (cm), US (Men / Women / Kids), UK and EU in both directions. Enter a foot length (cm or inch) to highlight the recommended size row and the next size up in the chart.
2. **Clothing & Ring** —
   - Tops & outerwear: KR 85–115 ↔ US (letter + number) ↔ EU, for women and men.
   - Pants waist: inch ↔ cm (1 in = 2.54 cm) with the approximate US letter size.
   - Ring size: KR 1–30호 ↔ US ↔ UK ↔ EU / circumference mm, with inner diameter and circumference (1호 = 13.0 mm, +⅓ mm per size).
3. **Cooking & Oven** —
   - US cup (240 ml), metric cup (250 ml), Korean cup (200 ml), tablespoon (15 ml), teaspoon (5 ml), US fl oz, ml, L, g, oz, lb — converted with the selected ingredient density (water 1.00, flour 0.52, sugar 0.83, butter 0.95, milk 1.02, rice 0.77 g/ml).
   - Oven temperature °C ↔ °F ↔ Gas Mark (¼–10) with fan-oven estimate.
4. **Everyday Units** — length (in/ft/yd/cm/m), weight (oz/lb/g/kg), temperature (°C/°F/K), volume (US fl oz & gallon / UK imperial fl oz & gallon / ml / L), screen size (diagonal inch → width × height cm for 16:9, 16:10, 21:9, 4:3, 3:2) and pyeong ↔ ㎡ (1평 = 400/121 ㎡ = 3.305785 ㎡).

## Features

- English / Korean toggle (default English, saved in `localStorage`), deep links `#shoe`, `#clothing`, `#cooking`, `#units`
- Light / dark theme toggle (follows system preference by default)
- 390 px mobile responsive layout
- Nothing you type is uploaded or sent — page views are counted with Google Analytics 4 (`G-DNGVSZ3SN9`); no other analytics or cookies
- `sitemap.xml` + `robots.txt` + Google Search Console verification meta tag

## Notes on accuracy

Shoe and clothing size charts are typical values — brands can differ by half a size, so the page tells you to check the brand's own chart before ordering. Korean shoe sizes follow foot length in mm (KR 265 = JP 26.5). Ring sizes use the inner-diameter standard (1호 = 13.0 mm); UK letters are approximate.

## Files

| File | Purpose |
| --- | --- |
| `index.html` | Page structure, SEO meta tags, JSON-LD |
| `style.css` | Themes, layout, responsive rules |
| `app.js` | Conversion data, calculators, chart rendering, i18n |
| `sitemap.xml`, `robots.txt` | Search engine basics |
| `deploy-preview.png` | Screenshot of the live deployment |

## Affiliate disclosure

The five gear cards link to AliExpress through affiliate links (tracking ID `utility-size-unit`, Ship to Korea + United States) and the footer links to Gumroad products. Links use `rel="sponsored nofollow noopener"` and the page shows a disclosure: “As an AliExpress Affiliate, we earn from qualifying purchases at no extra cost to you.”

| Gear card | AliExpress product | Tracking link |
| --- | --- | --- |
| Digital Kitchen Scale (0.1 g) | 1005009615832716 | https://s.click.aliexpress.com/e/_c2xCCMol |
| Foot Measuring Device (US / EU) | 1005010463511327 | https://s.click.aliexpress.com/e/_c3AxMQNf |
| 8-Piece Measuring Cups & Spoons Set | 1005009305095015 | https://s.click.aliexpress.com/e/_c4av1I6h |
| Adjustable Ring Sizer with Magnifier | 1005008775592795 | https://s.click.aliexpress.com/e/_c3dLJsPb |
| Stainless Steel Oven Thermometer (0–400 °C) | 1005010477537367 | https://s.click.aliexpress.com/e/_c3XSJV5F |

## Local development

No build step. Open `index.html` directly or serve the folder with any static file server.
