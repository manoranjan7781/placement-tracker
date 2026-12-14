# Placement Tracker

A MERN app that helps students track job and internship applications, deadlines and results, which are otherwise scattered across emails and notes.

## Features
- Add, edit and delete applications
- Update status: Applied, Assessment, Interview, Offer, Rejected
- Status counts, status filter and company search
- Validation on client and server, with readable error messages

## Technologies
MongoDB, Mongoose, Express 5, Node.js, React 18, Vite

## Architecture
React (client) → REST API (Express) → Mongoose → MongoDB

    client/src   App.jsx, api.js, components/
    server       app.js, index.js, models/, routes/, test/

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/applications?status=&search= | List |
| POST | /api/applications | Create |
| PUT | /api/applications/:id | Update |
| DELETE | /api/applications/:id | Delete |

## Setup and run
Requires Node.js 18+ and a MongoDB Atlas cluster.

    npm install      # installs server and client
    npm run setup    # creates server/.env
    npm run dev      # starts API and UI

Open http://localhost:5173

## Testing
`npm test` checks validation and error responses without a database.

## Screenshots
<!-- Add your own screenshots here -->

## AI development experience (Code0)
<!-- Fill in 3–5 tasks you actually did with Code0 -->
| Task | How Code0 helped | What I verified | Outcome |
|---|---|---|---|

## Known limitations
- No login: all users share one list
- No pagination
- Search and filter in the UI run on the loaded list
- Automated tests do not cover successful database operations
