# Ocean-3js-backend

De backend van **"Lichtjes op donker water"**: een 3D-scrollytelling-site over de oversteek naar Ceuta, verteld door één jongen (Mohamed). Elke bezoeker laat een eigen lichtje achter op de zee. Deze repo bewaart die lichtjes en de hoofdstukken, en stuurt live updates naar alle bezoekers.

De frontend staat in een aparte repo: [Ocean-3js](https://github.com/HamzaTazi9/Ocean-3js) (Vue, Vite en Three.js).

## Stack
- Node.js met Express
- MongoDB Atlas
- Primus voor live updates (websockets)
- Hosting: Render

## Status
Deze repo is nog in opbouw.

- **Klaar:** de Express-server met MongoDB, `GET /lichtjes`, `POST /lichtjes`, `GET /lichtjes/stats` en de live updates met Primus (`lichtje:nieuw`).
- **Nog te bouwen:** `GET /hoofdstukken`.

## Starten
1. `npm install`
2. Kopieer `.env.example` naar `.env` en vul de waarden in (zie hieronder).
3. `npm start`

De server draait dan op `http://localhost:3000` (of op de poort uit `.env`). Lukt het verbinden met MongoDB niet, dan stopt hij met een duidelijke melding.

## Omgevingsvariabelen
Alles wat geheim of instelbaar is, staat in `.env`. Dit bestand komt **nooit** in git. In `.env.example` staan alleen de namen, zonder echte waarden.

| Naam | Waarvoor |
| --- | --- |
| `MONGODB_URI` | De verbindingsstring naar MongoDB Atlas. Verplicht. Zet die nooit in een chat, een issue of de code. |
| `PORT` | De poort van de server. Leeg betekent `3000`. |
| `CORS_ORIGIN` | Het adres van de frontend die de backend mag aanroepen, ook voor de live updates. Leeg betekent `http://localhost:5173`. |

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

Het bericht ziet er zo uit, met hetzelfde lichtje als in het antwoord op de POST:
```json
{ "event": "lichtje:nieuw", "lichtje": { "droom": "thuis", "afloop": "arrives", "tijd": "..." } }
```
Het bestand waarmee een browser kan verbinden, staat op `/primus/primus.js`. Alleen het adres uit `CORS_ORIGIN` mag een verbinding openen.

**Regels**
- De **server** kiest de afloop, nooit de browser. De waarden zijn `arrives` (komt aan), `sentBack` (teruggestuurd) en `goesOut` (gaat uit). Nu hebben ze alle drie dezelfde kans.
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
