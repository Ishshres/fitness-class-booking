# FitBook: Fitness Class Booking

A responsive single page application for browsing and managing fitness classes, built with React, TypeScript and Vite for 5COSC026W Advanced Client-Side Development (2026/27).

**Live site:** [add GitHub Pages URL]
**Repository:** https://github.com/Ishshres/fitness-class-booking

## Setup and installation

Requires Node.js 20 or later.

    git clone https://github.com/Ishshres/fitness-class-booking.git
    cd fitness-class-booking
    npm install

## Running the application

    npm run dev        # start the development server
    npm test           # run the unit tests (Vitest)
    npm run build      # type-check and build for production

The app runs at http://localhost:5173/fitness-class-booking/ (the base path matches the repository name, and routes use a hash, for example `/#/classes`).

**Demo login** (simulated, for testing only):

| Email | Password |
|---|---|
| instructor@fitbook.test | demo1234 |

These are not real credentials. Authentication is simulated in the browser, so no real account or server is involved.

## Features implemented

- Class list, home page preview and class detail page (dynamic route)
- Service layer with simulated network delay and loading, error and empty states
- [Add each feature as you finish it: CRUD, forms and validation, login, protected routes, Zustand store, search and filter, and so on]

## Data structure

Classes are loaded from `public/data/classes.json`. Each record has:

| Field | Type | Description |
|---|---|---|
| id | number | Unique identifier |
| title | string | Class name |
| instructor | string | Instructor name |
| category | string | Yoga, HIIT, Pilates, Spin or Strength |
| level | string | Beginner, Intermediate or Advanced |
| date | string | ISO date and time |
| durationMinutes | number | Length of the class |
| capacity | number | Total places |
| booked | number | Places already taken |
| location | string | Room or studio |
| description | string | Short description |

Changes made through create, update and delete are kept in memory only and reset when the page is refreshed.

## Screenshots

[Add screenshots of the key pages once styling is done.]

## Testing

[Describe the tests and how to run them.]

## Deployment

[Describe the GitHub Pages setup and the HashRouter choice.]

## Reflection

[250 to 400 words, written at the end in your own words.]

## AI tools declaration

- **Tool used:** Claude (Anthropic)
- **Purpose:** explaining concepts (React Router, hooks, TypeScript props); drafting the service layer, the `useClasses` and `useClass` hooks, the reusable components (`LoadingSpinner`, `ErrorMessage`, `ClassCard`), the router setup, the base stylesheet and the simulated login service; helping with Git and setup errors; and reviewing my page code. 
- **Written by me:** `ClassListPage` and `HomePage` (Claude pointed out structure and syntax errors, which I fixed); `ClassDetailPage` (I built it from a skeleton Claude outlined and completed it myself).
- **Approximate share of code influenced by AI:** 



I have read, tested and can explain all submitted code.