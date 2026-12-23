# Grillen i Otterup

Hjemmeside til Grillen i Otterup, Plantagevej 6. Bygget med Astro, uden cookies og uden tredjeparts-scripts.

```bash
npm install
npm run dev      # se siden, mens du retter
npm run build    # færdig side i dist/
```

## Ret indholdet
Alt ligger i `src/data/site.ts`: retter, priser, åbningstider, telefon og adresse.

- **Lukkedage:** skriv datoerne i `closedDates`, fx `['2026-12-24', '2026-12-25']`. Så står der "Lukket i dag" på siden.
- **Foto:** erstat `src/assets/burger.jpg` med jeres eget (bredt format, mindst 1600 px). Ret beskrivelsen i `src/pages/index.astro`, og fjern fotokrediteringen i `src/layouts/Base.astro`. Billedet nu er et gratis foto fra Unsplash, ikke jeres egen burger.
- **Farver:** står øverst i `src/styles/site.css`.
- **Nyt domæne:** ret det tre steder: `src/data/site.ts`, `astro.config.mjs` og `public/robots.txt`.

`dist/` kan lægges på ethvert almindeligt webhotel, også one.com.
