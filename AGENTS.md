# AGENTS.md

Instructions and project context for AI assistants working on the **Auxi (MERN)** rebuild.

## Collaboration Rules

- **User runs all terminal commands.** Never run shell/git/npm commands on the user's behalf unless explicitly asked. Provide the exact PowerShell commands for the user to run and explain what each command does.
- **Assistant writes/edits code and explains thoroughly.** The user is new to the MERN stack—explain every file, dependency, and concept clearly as we go.
- **Iterate slowly.** Build one small, working piece at a time. Do not jump ahead or scaffold multiple phases at once.

## Repository & Branch Setup

- `main` branch: Original Java 21 + JavaFX + MySQL desktop application (preserved as reference).
- `mern` branch: Clean MERN stack rebuild (no legacy Java files).

## Tech Stack & Conventions

- **Backend (`backend/`)**: Node.js + Express + Mongoose (MongoDB) + Socket.IO
  - Uses ES Modules (`"type": "module"` in `package.json`, `import`/`export` syntax).
  - Security: `bcrypt` for password hashing, `jsonwebtoken` (JWT) for authentication, `.env` for secrets (never commit `.env`).
- **Frontend (`frontend/`)**: React + Vite

## Auxi Feature Roadmap

- [ ] **Phase 1 — Foundation**: `backend/` Express skeleton, MongoDB connection, `frontend/` React + Vite setup, `/api/health` check
- [ ] **Phase 2 — Auth & Profile**: Registration, Login (bcrypt + JWT), protected routes, user profile, online/offline status, credits/points
- [ ] **Phase 3 — Core Productivity Tools**:
  - [ ] Notes (CRUD by subject)
  - [ ] Eisenhower Matrix (4 priority quadrants + due dates)
  - [ ] Pomodoro Timer (5 / 10 / 25 min modes awarding 5 / 10 / 25 credits)
  - [ ] Flashcards & Decks
  - [ ] Spaced Repetition (day-group scheduling + Friday rest day)
  - [ ] Calendar (upcoming events with dates, descriptions, images)
- [ ] **Phase 4 — Social Features**:
  - [ ] People & Leaderboard (global & friends ranking by credits, follow/unfollow)
  - [ ] Newsfeed & Comments (posts with captions/images + replies)
- [ ] **Phase 5 — Real-Time Chat**: 1-on-1 messaging persisted in MongoDB + live delivery via Socket.IO
