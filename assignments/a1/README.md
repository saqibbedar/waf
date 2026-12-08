# WAF Assignment 1 - Cricket Dashboard

Express + EJS + MongoDB (MVC) cricket dashboard. Cricket data comes from ESPN's public endpoints, so **no cricket API key is needed**.

## Setup

1. Install Node.js (v20+) and MongoDB Community Server.
2. Open this folder in VS Code.
3. Copy `.env.example` to `.env` and fill in your values.
4. Run `npm install`.

## Environment Variables (`.env`)

```
PORT=3000
REMOTE_URI=<your MongoDB Atlas connection string>
LOCAL_URI=mongodb://localhost:27017/cricketDashboard
GEMINI_API_KEY=<your Google Gemini API key>
GEMINI_MODEL=gemini-3.5-flash-lite
JWT_SECRET=<any secret text>
LIVE_INTERVAL_SECONDS=30
```

- At least one of `REMOTE_URI` / `LOCAL_URI` is required. When both are set, every write goes to both databases.
- `GEMINI_API_KEY` is only needed for the AI feature, the rest of the app works without it.

## Start the App

```bash
npm run app
```

Open `http://localhost:3000`.

- On first start the database is empty, so the app fetches data from ESPN automatically (takes a few seconds, then refresh the page).
- **Register first. The first registered account becomes admin**, every other account is a normal user.
- To fetch data again manually: `npm run sync` (or the "Fetch latest data" button on the Admin page).

## Pages (login required)

| URL | Page |
|-----|------|
| `/` | Home: live, recent and upcoming matches (abstract) |
| `/scoreboard` | Detailed scoreboard, updates in real time (socket.io) + AI match summary |
| `/series` | Recently planned series with match count (paginated) |
| `/teams` | Teams of the ICC Men's T20 World Cup final, player names are clickable |
| `/players/:id` | Player details + AI performance analysis |
| `/players/search?name=` | Search player by name (validated input) |
| `/stats` | MongoDB aggregation statistics |
| `/admin` | Admin only: sync data, update a match score live, list users |
| `/register`, `/login`, `/logout` | Authentication |

## REST API

Same routes for `players`, `teams`, `series` and `matches`. Reading needs login, writing needs admin.

| Method | URL | Description |
|--------|-----|-------------|
| GET | `/api/players?page=1&limit=10` | List with pagination |
| GET | `/api/players/:id` | Get one |
| POST | `/api/players` | Create (body: JSON, `name` required) |
| PUT / PATCH | `/api/players/:id` | Update |
| DELETE | `/api/players/:id` | Delete |

Extra: `GET /api/matches?state=in` filters live matches (`pre`, `in`, `post`).

To test the API in Postman/Thunder Client, first send `POST /login` with `email` and `password` (form data). The login cookie is then used for the API calls.

## How to Check Each Feature

1. **Auth**: register (first account = admin), register a second account (user). The user gets `403` on `/admin` and on API writes.
2. **Real-time scoreboard**: open `/scoreboard` in one tab and `/admin` (as admin) in another. Update a match score from Admin and the scoreboard changes without a reload. Live ESPN scores are also refreshed every 30 seconds.
3. **AI**: click "AI Summary" on the scoreboard or "Analyse with AI" on a player page.
4. **Aggregation / indexes / references / pagination**: `/stats`, `/series`, `/teams` and the `GET` list APIs.

## Project Structure

```
app.js                  ← entry point (express + http server + socket.io)
config/db.js            ← remote + local MongoDB connections
models/                 ← User, Team, Player, Series, Match (remote + local)
controllers/            ← auth, pages, REST api, AI
routes/                 ← auth, pages, ai, api/*
middlewares/            ← auth (login/admin), validation, logger, error handler
services/espn.js        ← ESPN api calls and data mapping
services/sync.js        ← save ESPN data into both databases
services/liveScore.js   ← live score updates with socket.io
services/ai.js          ← Google Gemini
utils/db.js             ← helpers for remote + local writes, pagination
scripts/syncData.js     ← manual ESPN sync
views/                  ← EJS pages and partials
public/styles.css       ← basic styles
```
