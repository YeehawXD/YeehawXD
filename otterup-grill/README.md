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
- **Billeder:** læg dem i `src/billeder/`. Navnene står i `src/billeder/LÆS-MIG.md`. Uden billeder viser siden prissedler i stedet.
- **Online bestilling:** sæt linket ind i `orderUrl`. Så kommer knappen "Bestil online" frem på siden.
- **Farver:** står øverst i `src/styles/site.css`.
- **Nyt domæne:** ret det tre steder: `src/data/site.ts`, `astro.config.mjs` og `public/robots.txt`.

## Menuskærme
De 5 skærme i grillen ligger færdige i `skaerme/`, både som billede (`.png`) og som video i ring med levende flammer (`.mp4`, 8 sekunder uden lyd). De er lavet til liggende skærme i 1920 x 1080.

- **På en USB-nøgle:** læg én fil på hver nøgle, og sæt fjernsynet til at gentage den.
- **Fra nettet:** når siden er online, kan en skærm med browser vise `/skaerm/1/` til `/skaerm/5/`. Priserne følger `site.ts`, når siden er lagt op igen, og skærmen er genindlæst.
- **Hvad der står på hver skærm:** `src/data/skaerme.ts`.
- **Nye filer, når priserne ændres** (videoen kræver ffmpeg):

```bash
npm run build && npm run preview
npm run skaerme    # i et andet vindue
```

`dist/` kan lægges på ethvert almindeligt webhotel, også one.com.
