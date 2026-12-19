<p align="center">
  <img src="docs/assets/header.gif" alt="HTB Status Web" width="900">
</p>

<p align="center">
  <img alt="Node.js" src="https://img.shields.io/badge/Node.js-%3E%3D20.12-339933?logo=node.js&logoColor=white">
  <img alt="Express" src="https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white">
  <img alt="HTML/CSS/JS" src="https://img.shields.io/badge/client-HTML%20%7C%20CSS%20%7C%20JS-orange">
  <img alt="Status" src="https://img.shields.io/badge/status-maintained-brightgreen">
</p>

# Hack The Box Status Web

A small web app that shows one Hack The Box user's profile status: user name, rank, ranking, points, system and user owns, rank progress and points to the next rank. An Express server fetches the public profile from the Hack The Box API and the page fills in the values. The layout was designed in Figma and turned into HTML/CSS with Locofy.

Hosted version: https://dusetrive-htb-status-web.onrender.com/

<p align="center">
  <img src="https://user-images.githubusercontent.com/78523790/227508752-35239d13-0c07-467c-8efd-f25a0f542694.png" alt="Screenshot of the status page" width="700">
</p>

<p align="center">
  <img src="docs/assets/usage.gif" alt="Install, configure and start the server" width="900">
</p>

## How it works

1. `server.js` serves the `public/` folder and one API route, `GET /HTB`.
2. `/HTB` calls `https://www.hackthebox.com/api/v4/profile/<HTB_USER_ID>` and returns the JSON as is. If `HTB_API_TOKEN` is set it is sent as a Bearer token. Errors return a JSON error with status 500 or 502.
3. `public/script.js` calls `/HTB` once on page load and writes `profile.name`, `rank`, `ranking`, `points`, `current_rank_progress`, `user_owns`, `system_owns` and `next_rank_points` into the page. If the call fails the page shows "Status unavailable".

## Requirements

- Node.js 20.12 or newer (uses the built-in `fetch` and `process.loadEnvFile`)
- A Hack The Box user ID (the number in your profile URL)

## Setup

```bash
npm install
cp .env.example .env
```

Edit `.env`:

| Variable | Required | Meaning |
| --- | --- | --- |
| `HTB_USER_ID` | yes | Numeric Hack The Box user ID to show |
| `HTB_API_TOKEN` | no | Hack The Box App Token, sent as `Authorization: Bearer`. Use it if the API refuses anonymous requests |
| `PORT` | no | Port to listen on (default `8080`) |

`.env` is git-ignored. On Render or another host, set the same variables in the host's environment settings.

## Run

```bash
npm start      # node server.js
npm run dev    # restart on file changes (nodemon)
```

Then open http://localhost:8080.

`npm run deploy` publishes only `public/` to the `gh-pages` branch. That copy has no server, so `/HTB` does not work there; use a Node host such as Render for the live page.

## Project layout

```
server.js          Express server: static files + GET /HTB
public/index.html  Page layout (Locofy export)
public/script.js   Fetches /HTB and fills in the values
public/*.css       Styles
public/svg/        Background, progress bar and trophy artwork
.env.example       Configuration template (copy to .env)
docs/assets/       README GIFs
```

## Security notes

- No API token is stored in the repository. Keep `HTB_API_TOKEN` in `.env` or the host's settings only; it is used on the server and never sent to the browser.
- The server only calls the Hack The Box profile endpoint for the configured ID; visitors cannot choose another URL.
- Responses from the API are written into the page with `textContent`, not as HTML.

## Licence

No `LICENSE` file is included. `package.json` says ISC while the old README said MIT; add a `LICENSE` file to settle it.
