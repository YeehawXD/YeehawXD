# Otterup Grill: design

## Brief
- **Hvem:** Otterup Grill, grillbar på Plantagevej 6, 5450 Otterup. Tidligere "Grillen i Otterup" og "Kvick Grillen".
- **Til:** folk i og omkring Otterup, oftest sultne og på telefonen.
- **Sidens job:** få dem til at ringe på 30 40 20 20, finde prisen og finde vej.
- **Kilde til alt indhold:** den gamle side (`/menu-1` og `/kontakt`). Intet er opdigtet.
- **Billeder:** ejeren ville ikke bruge de gamle fotos. Maden er tegnet i SVG, så siden ikke foregiver at vise ægte retter.

## Koncept
Tre blev overvejet (originalitet / match / gennemførlighed / kan flyttes, lavt er bedst):

| | Idé | Anker | Score |
|---|---|---|---|
| **A. Materialet** | Alt sidder på et grillspyd og drejer | Den spydstegte kylling, der er klar ca. 17.30 | 4 / 5 / 4 / 2 |
| B. Dagen | Siden følger grillens døgn fra 12 til 20 | Bestil inden 15, klar 17.30 | 3 / 5 / 5 / 3 |
| C. Skiltet | Kun logoets form og telefonnummeret | Det gamle logo | 3 / 4 / 5 / 3 |

A blev valgt. Tidslinjen er lånt fra B.

```
Idé:         Bogstaverne sidder på samme spyd som kyllingerne
Metafor:     Grillspyddet
Signatur:    GRILLEN, KYLLING, BURGERE, HOTDOGS: fire ord på syv bogstaver, fire sider på samme spyd
Følelse:     Sulten, og i godt humør
Bevægelse:   Drejer om en vandret akse
Skærmbillede: GRILLEN på stangen over to rækker kyllinger
```

## System
- **Farver fra disken:** stegt skind `#F4A62A`, brun sovs `#24130D`, stål `#E3E7E7`, rød pølse `#B9151B`, hvid.
- **Skrift:** League Spartan 800 (tæt på det gamle logo) og Schibsted Grotesk til brødtekst. Begge er gratis og ligger på siden selv.
- **Form:** ingen runde hjørner på flader. Kun mad er rund.
- **Bevægelse:** én driver (`src/motion/spid.ts`). Knapper, links, menurækker og sideskift drejer om samme akse. "Stop spyddet" standser det.
- **Mobil:** tre spyd oven på hinanden, tidslinjen bliver lodret, og "Ring" og "Rute" ligger altid nederst.
- **Generisk-test:** cremefarvet restaurantside med serif, runde kort og stockfotos blev fravalgt.
