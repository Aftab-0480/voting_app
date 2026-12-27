# CastVote Frontend

CastVote is a React voting interface for voters and election administrators. Voters review an alphabetical ballot, cast a vote, and see their own submission status. Administrators manage candidates and monitor election results.

The interface supports desktop and mobile layouts, light and dark themes, and an Emerald & Ivory color palette.

## Run locally

Use Node.js 24 with npm. From the repository root, run the following commands.

```sh
cd voting_app_frontend
npm ci
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`. If you are already in the frontend directory, skip the first command.

> **The development server uses the hosted API by default.** Signing up, casting a vote, changing a password, or managing candidates can change real records. Use a separate test backend and synthetic account details for development.

### Choose a backend

[The Axios client](src/api/axios.js) sets `baseURL` to `https://voting-app-v80e.onrender.com`. The frontend requires no `.env` file. To use a local or test API, set `baseURL` to that server's origin and ensure the server allows requests from the Vite origin. Keep database credentials and JWT signing keys on the server.

## Pages and access

| Path | Audience | What the page shows |
| --- | --- | --- |
| `/signup` | Guests | Voter registration |
| `/login` | Guests | Aadhaar number and password login |
| `/` | Signed-in users | Ballot and voting status for voters, standings for administrators |
| `/profile` | Signed-in users | Account details and password change form |
| `/admin` | Administrators | Candidate overview, add and edit forms, and deletion confirmation |
| `/results` | Administrators | Vote totals, percentages, and rankings with manual refresh and automatic updates every 30 seconds |

After the profile reports `isVoted`, the ballot displays **Vote Submitted** and hides voting buttons. Administrators have no voting controls.

### Results privacy

Voters and guests see no Results link. Opening `/results` directly shows them an administrator-only message. The voter ballot hides counts, percentages, and leader badges and sorts candidates alphabetically.

**Vote totals are still accessible through the public API.** The ballot and admin screens both request `GET /candidate/vote/count`, which returns counts ranked by votes. Confidential results require the backend to restrict this endpoint to administrators and provide a separate candidate list without counts or ranking for voters.

## Development commands

Run these commands from `voting_app_frontend`.

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start Vite with hot reload |
| `npm run lint` | Run ESLint |
| `npm run build` | Generate the production site in `dist/` |
| `npm run preview` | Serve the latest production build locally |

For deployment, publish `dist/` at the site root. Configure the host to serve `index.html` for application routes when no static file matches. This lets React Router handle direct visits and reloads on paths such as `/profile`.

## Code guide

The frontend uses React 19, React Router 7, Vite 8, Tailwind CSS 3, Axios, Lucide React, and React Hot Toast.

| Location | Responsibility |
| --- | --- |
| [App.jsx](src/App.jsx) | Providers, routes, and toast placement |
| [components](src/components/) | Navigation and guest, signed-in, and admin route guards |
| [pages](src/pages/) | Authentication, ballot, profile, administration, and results screens |
| [AuthContext.jsx](src/context/AuthContext.jsx) | Login, signup, profile refresh, and logout |
| [ThemeContext.jsx](src/context/ThemeContext.jsx) | Theme preference and persistence |
| [axios.js](src/api/axios.js) | API origin, bearer token header, and HTTP 401 handling |
| [index.css](src/index.css) and [Tailwind configuration](tailwind.config.js) | Shared styles, responsive layouts, and design tokens |

## API reference

The client stores the JWT in local storage under `token` and attaches it as a bearer token when present. A 401 response clears the token and redirects the browser to `/login`.

| Method | Endpoint | Use |
| --- | --- | --- |
| POST | `/user/signup` | Register a voter |
| POST | `/user/login` | Sign in |
| GET | `/user/profile` | Load the current user, role, and voting status |
| PUT | `/user/profile/password` | Change the current password |
| GET | `/candidate/vote/count` | Load candidates and vote totals |
| POST | `/candidate/vote/:candidateID` | Submit a vote |
| POST | `/candidate` | Add a candidate |
| PUT | `/candidate/:candidateID` | Edit a candidate |
| DELETE | `/candidate/:candidateID` | Remove a candidate |

## Manual checks

The project has no automated test script. Use an isolated test backend for the following checks.

- **Guest** — Open a protected page, confirm the login redirect, then register and sign in.
- **Voter** — Check alphabetical ordering and hidden standings. Submit a test vote, reload, and confirm the submission status persists and voting buttons stay hidden.
- **Administrator** — Add, edit, and remove a test candidate. Verify the results against the test records and confirm voting controls are absent.
- **All roles** — Check mobile navigation, keyboard focus, theme switching, and direct visits to `/results`. Confirm logout returns signed-in users to the login page.
