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
    npm run lint       # run ESLint

The app runs at http://localhost:5173/fitness-class-booking/ (the base path matches the repository name, and routes use a hash, for example `/#/classes`).

**Demo login** (simulated, for testing only):

| Email | Password |
|---|---|
| instructor@fitbook.test | demo1234 |

These are not real credentials. Authentication is simulated in the browser, so no real account or server is involved.

## Features implemented

- Home page with a preview of upcoming classes
- Class list page and class detail page (dynamic route `/classes/:id`)
- Service layer that loads data with `fetch()` and simulates network delay, with loading, error (with retry) and empty states
- Shared layout with header navigation and footer, and a not-found page
- Simulated login with a validated form, a token stored in the Zustand store, protected routes and logout
- Redirect back to the page the user originally requested after logging in
- Reusable components: `LoadingSpinner`, `ErrorMessage` and `ClassCard` [add more as you build them]
- [Add each feature as you finish it: create, edit and delete classes, class form validation, search and filter, tests, deployment]

## Project structure

    src/
      components/   reusable UI components and layout
      pages/        one component per route
      services/     data and authentication requests
      hooks/        custom hooks (useClasses, useClass)
      store/        Zustand auth store
      types/        TypeScript interfaces
      utils/        pure helper functions (validation, date formatting)
    public/
      data/         classes.json (the data the app fetches)

## Data structure

Classes are loaded from `public/data/classes.json` using `fetch()`. The file contains 12 records. Each record has:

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

Changes made through create, update and delete are kept in memory only and reset when the page is refreshed. The footer of the app tells the user this.

## State management

- **Zustand (global state):** the authentication session (`token` and `user`) and the `signIn` and `signOut` actions, because the navigation, the login page and protected routes all need them.
- **Server state:** the class data is fetched through a service layer and custom hooks with loading and error state, not copied into the global store.
- **Local state (`useState`):** form field values, touched fields, submit errors and the submitting flag, because they only matter to the form that owns them.

## Security notes

Authentication in this project is **simulated** and runs entirely in the browser.

- The login service compares the input with a hard-coded demo account and returns a made-up token. A real system would verify credentials and issue a signed token on a server.
- Anything in client-side code can be read by anyone using the browser's developer tools, so no real credentials or secrets belong in it.
- The token is stored in `sessionStorage` so the user stays signed in after a refresh, and the session ends when the tab closes. The risk is that any script running on the page can read it. If the site had a cross-site scripting (XSS) bug, an attacker could steal the token. A production app would avoid this by letting the server set an `httpOnly` cookie, which JavaScript cannot read.
- Protected routes only hide pages in the interface. They are not real access control, because a user can edit stored values in their own browser. Real protection must be enforced on the server.

## Screenshots

[Add a few key screenshots, for example the home page, class list, detail page, login form and protected redirect. The full set is in the evidence PDF.]

## Testing

[Describe the tests, what they cover and how to run them with `npm test`.]

## Deployment

[Describe the GitHub Pages setup, the Vite `base` path and why HashRouter is used.]

## Reflection

[250 to 400 words, written at the end in your own words.]

## AI tools declaration

- **Tool used:** Claude (Anthropic)
- **Purpose:** explaining concepts (React Router, hooks, TypeScript props, Zustand); drafting the service layer, the `useClasses` and `useClass` hooks, the reusable components (`LoadingSpinner`, `ErrorMessage`, `ClassCard`), the router setup, the base stylesheet, the simulated login service, the Zustand auth store, `ProtectedRoute`, the signed-in navigation and logout handler, and the `handleSubmit` function and email field pattern in the login page; helping with Git and setup errors; and reviewing my code. [Update this list as you go.]
- **Written by me:** `ClassListPage`, `HomePage` and `ClassDetailPage` (Claude reviewed them and pointed out structure and syntax errors, which I fixed); the password rules in `validateLogin`; `signOut` in the auth store; the password field and submit button in the login page. [Add each part you write.]
- **Approximate share of code influenced by AI:** [your honest estimate, to complete at the end]

I have read, tested and can explain all submitted code.