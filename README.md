# Next.js Portfolio

Converted from the supplied static HTML into a Next.js App Router + TypeScript + Tailwind CSS project.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Update portfolio content

Edit `data/portfolio.ts`:
- `profile`: name, role, resume URL, about text, social links and contact information.
- `heroImages`: carousel backgrounds.
- `services`: service cards.
- `projects`: project cards, technologies, descriptions, image paths and URLs.
- `navigation`: section links.

## Add your images

Copy the original image assets into `public/images/` using these exact filenames:

- `cover.jpg`
- `cover-2.jpg`
- `ims.png`
- `mra.png`
- `visitor.png`
- `dcourier.png`
- `PP.jpg`

The supplied HTML referenced these image files, but the image files and `design.css` were not included in the upload. The project therefore includes the image paths and recreates the page styling in `app/globals.css`; add your original assets to see them.

## Notes

- The hero carousel rotates every 10 seconds and includes manual indicators.
- Navigation collapses into a mobile menu.
- Project cards use a CSS 3D flip interaction.
- The contact section uses `tel:` and `mailto:` links.
- All portfolio content is kept in one data file for easier maintenance.
# sayeedul-islam-talukder-portfolio
