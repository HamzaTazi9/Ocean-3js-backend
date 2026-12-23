# Ocean-3js-backend

De backend van **"Lichtjes op donker water"**: een 3D-scrollytelling-site over de oversteek naar Ceuta, verteld door één jongen (Mohamed). Elke bezoeker laat een eigen lichtje achter op de zee. Deze repo bewaart die lichtjes en de hoofdstukken, en stuurt live updates naar alle bezoekers.

De frontend staat in een aparte repo: [Ocean-3js](https://github.com/HamzaTazi9/Ocean-3js) (Vue, Vite en Three.js).

## Stack
- Node.js met Express
- MongoDB Atlas
- Primus voor live updates (websockets)
- Hosting: Render

## Status
Deze repo is nog in opbouw. De server en de routes zijn nog niet gebouwd. Er is dus nog geen `package.json` en `npm start` werkt nog niet. Dit komt in de volgende issues.

## Starten (zodra de server er is)
1. `npm install`
2. Kopieer `.env.example` naar `.env` en vul de waarden in (zie hieronder).
3. `npm start`

## Omgevingsvariabelen
Alles wat geheim of instelbaar is, staat in `.env`. Dit bestand komt **nooit** in git. In `.env.example` staan alleen de namen, zonder echte waarden.

| Naam | Waarvoor |
| --- | --- |
| `MONGODB_URI` | De verbindingsstring naar MongoDB Atlas. Zet die nooit in een chat, een issue of de code. |

Er komen nog variabelen bij (bijvoorbeeld de poort en het adres van de frontend). Die worden toegevoegd in het issue van de server.

## API-contract
Dit contract wordt door de frontend gebruikt. Verander het niet zonder overleg.

**Collecties**
- `lichtjes`: `{ droom, afloop, tijd }`
- `hoofdstukken`: `{ volgorde, titel, tekst, beeld, bron }`

**Endpoints**
| Methode | Pad | Wat |
| --- | --- | --- |
| GET | `/hoofdstukken` | Het verhaal, op volgorde |
| GET | `/lichtjes` | De laatste lichtjes voor de zee |
| POST | `/lichtjes` | Een droom komt binnen, de server kiest de afloop en bewaart het lichtje |
| GET | `/lichtjes/stats` | Aantal per afloop en per droom |

**Websocket**
- `lichtje:nieuw`: gaat naar alle bezoekers na elke POST.

**Regels**
- De **server** kiest de afloop (komt aan, teruggestuurd, gaat uit), nooit de browser.
- De dromen komen uit een vaste lijst: `thuis`, `werk`, `studie`, `familie`, `vrijheid`. Er is geen vrije tekst, zodat er niets kwetsends op de zee kan verschijnen.

## Werkwijze
Alle afspraken staan in [AGENTS.md](AGENTS.md): issues eerst, een branch per issue (`naam/issueN`), een pull request met review, en een reflectie bij het sluiten van een issue.

### Commits: Conventional Commits
Elke commit gebruikt het formaat `<type>(optionele scope): <beschrijving>`.

- **Types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
- **Beschrijving:** in het Engels, in de gebiedende wijs, met een kleine letter en zonder punt aan het eind.
- **Breaking change:** zet een `!` achter het type (`feat!: ...`) of gebruik een `BREAKING CHANGE:`-regel.
- **User story in de body:** "As a ..., I want ..., so that ...".
- **Issue:** sluit af met `Refs #N` tijdens het werk en `Fixes #N` als het issue klaar is.

Voorbeeld:
```
feat(lichtjes): store a light for every visitor

As a visitor, I want my chosen dream to be stored,
so that my light appears on the sea for everyone.

Refs #2
```
