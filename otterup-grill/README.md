# Otterup Grill

Hjemmeside til Otterup Grill. Bygget med Astro, uden cookies og uden tredjeparts-scripts.

```bash
npm install
npm run dev      # se siden, mens du retter
npm run build    # færdig side i dist/
```

## Ret indholdet
Alt ligger i `src/data/site.ts`: priser, retter, åbningstider, telefon og adresse.

- **Lukkedage:** skriv datoerne i `closedDates`, fx `['2026-12-24', '2026-12-25']`. Så står der "Lukket i dag" på siden.
- **Nyt domæne:** ret det tre steder: `src/data/site.ts`, `astro.config.mjs` og `public/robots.txt`.
- **AI-billeder:** se `AI-BILLEDER.md`.

`dist/` kan lægges på ethvert almindeligt webhotel, også one.com.
