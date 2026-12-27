# Iowa Municipal Grant Finder

Independent planning prototype for Iowa city grants. The site covers all 939 incorporated Iowa cities, 99 counties, Iowa DOT districts, MPOs, RPAs, and the four congressional districts.

This is not an official State of Iowa website. Confirm eligibility, deadlines, and contacts with the administering agency before applying.

## Pages

- `/` Finder and interactive map
- `/grants` Grant program directory
- `/contacts` State and regional contacts
- `/about` Methodology and sources

## Local development

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## GitHub Pages

This copy is configured for GitHub Pages under `/ryan.engstler/fundiowa/`:

- Vite `base` is `./` so scripts, styles, and public files load from the app folder
- Routing uses `HashRouter` so Finder, Grants, Contacts, and About work without server rewrites
- County boundaries load from `./iowa-counties.geojson` relative to the app folder

Build output is published from the repository `fundiowa/` directory.
