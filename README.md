# Rewards Redemption App (Frontend)
Coding challenge implementation for a basic rewards redemption app using Ruby on Rails and React+TS.
Backend is not included in this repository. To see the backend repository visit [rewards_redemtion_backend](https://github.com/saarangsoltani/rewards_redemption_backend/).

To facilitate testing, the Rails API is now hosted on AWS EC2, with the React frontend served via S3. I’ve configured CloudFront as the single entry point: requests for /api and /images are routed to the EC2 instance, while all other traffic goes to S3. Note that caching is currently disabled across all origins for real-time testing.

Access Link: https://d1x8219vfkxfve.cloudfront.net/rewards

Test Credentials: If a user runs out of points, please switch to another account:

Login emails: `user1@thanx.com`, `user2@thanx.com`, `user3@thanx.com`  
Password: `pass1234`  

## Summary of frontend features
- Login/Logout (with JWT token for auth)
- View current reward points for the current user
- Browse available rewards (with UI filters to hide Out Of Stock + unaffordable rewards)
- Cache fetched rewards in store to avoid refetching
- Redeem rewards using points (with a toast notification on success)
- See a history of reward redemptions (with stats at the top showing Total Rewards Redeemed, Total Points Spent etc)

## Auth & Session Flow
- **Sign in:** The frontend sends credentials to the backend (e.g. `POST /auth/login`) and receives a token + user payload.
- **Token storage:** The auth token is stored in `localStorage` under `thanxrewards_token`.
- **Security note:** In a production app, JWTs should be stored in an HTTP-only cookie; In this project I used `localStorage` for simplicity.
- **Authenticated requests:** `src/services/api.ts` automatically adds `Authorization: Bearer <token>` if the token exists.
- **Sign out:** `clearSession` in `src/store/appStore.ts` removes the token from `localStorage` and clears the user from state, then redirects to `/login`.

## Tech Stack and used packages
**App**
- `react 19.2` - ui framework
- `Typescript`- static typing
- `tailwindcss` — styling
- `wouter` — client-side routing
- `zustand` — state management
- `lucide-react` — icons

**Tests**
- `vitest` — test runner
- `testing-library/react` — component testing utilities
- `testing-library/user-event` — user interaction helpers
- `testing-library/jest-dom` — DOM matchers
- `jsdom` — DOM environment for tests

## Setup & Run Locally
```bash
npm install
npm run dev
```

## Project Structure and key files (Services, store, main components etc)
```
src/
  components/         Reusable UI components
  pages/              Route-level pages
  services/           API clients for backend endpoints
  store/              Zustand store (app state)
  test/               Test fixtures
```
- `src/store/appStore.ts` — Global Zustand store to user, rewards, redemptions, and related actions.
- `src/services/api.ts` — API wrapper for GET/POST requests.
- `src/services/rewardsService.ts` — Rewards API client.
- `src/services/redemptionService.ts` — Redemptions API client (redeem + history).
- `src/pages/home.tsx` — Home page.
- `src/pages/rewards.tsx` — Rewards browsing and redemption UI.
- `src/pages/redemptionHistory.tsx` — Redemption history table and summary stats.
- `src/components/rewardCard.tsx` — Reward card UI and redeem handler.
- `src/components/layout.tsx` — App shell with sidebar and main.


## AI Usage
AI assistance was used for development support when writing tests and documentation drafting/refinement. No AI-generated code was accepted without review and manual adjustments.
