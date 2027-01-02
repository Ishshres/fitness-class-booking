# FitBook: Fitness Class Booking

A responsive single page application for browsing and managing fitness classes, built with React, TypeScript and Vite for 5COSC026W Advanced Client-Side Development (2026/27).

**Live site:** https://ishshres.github.io/fitness-class-booking/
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
    npm run preview    # serve the production build locally

The app runs at http://localhost:5173/fitness-class-booking/ (the base path matches the repository name, and routes use a hash, for example `/#/classes`).

**Demo login** (simulated, for testing only):

| Email | Password |
|---|---|
| instructor@fitbook.test | demo1234 |

These are not real credentials. Authentication is simulated in the browser, so no real account or server is involved.

## Features implemented

- Home page with a preview of upcoming classes
- Class list page with search by title or instructor and filters for category and level
- Class detail page (dynamic route `/classes/:id`)
- Create, edit and delete classes: a validated form (pre-filled when editing) and an inline confirmation step before deleting
- Service layer that loads data with `fetch()` and simulates network delay, with loading, error (with retry) and empty states
- Shared layout with header navigation, footer and a not-found page
- Simulated login with a validated form, a token stored in the Zustand store, protected routes and logout, with a redirect back to the page originally requested
- Responsive, mobile-first layout tested at 375px and 1280px, with a skip link, labelled form fields, ARIA attributes and visible keyboard focus
- Reusable components: `LoadingSpinner`, `ErrorMessage`, `ClassCard`, `FormField` and `ClassForm`
- 22 unit and component tests with Vitest and React Testing Library
- Deployment to GitHub Pages with a GitHub Actions workflow

## Project structure

    src/
      components/   reusable UI components and layout
      pages/        one component per route
      services/     data and authentication requests
      hooks/        custom hooks (useClasses, useClass)
      store/        Zustand auth store
      tests/        unit and component tests
      types/        TypeScript interfaces
      utils/        pure helper functions (validation, filtering, date formatting)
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
- **Local state (`useState`):** form field values, touched fields, submit errors, the submitting flag, the search and filter values and the delete confirmation, because they only matter to the component that owns them.

## Security notes

Authentication in this project is **simulated** and runs entirely in the browser.

- The login service compares the input with a hard-coded demo account and returns a made-up token. A real system would verify credentials and issue a signed token on a server.
- Anything in client-side code can be read by anyone using the browser's developer tools, so no real credentials or secrets belong in it.
- The token is stored in `sessionStorage` so the user stays signed in after a refresh, and the session ends when the tab closes. The risk is that any script running on the page can read it. If the site had a cross-site scripting (XSS) bug, an attacker could steal the token. A production app would avoid this by letting the server set an `httpOnly` cookie, which JavaScript cannot read.
- Protected routes only hide pages in the interface. They are not real access control, because a user can edit stored values in their own browser. Real protection must be enforced on the server.

## Screenshots

![Home page](docs/screenshots/04-home-page.png)
![Class list](docs/screenshots/04-class-list.png)
![Class detail](docs/screenshots/04-class-detail.png)
![Login](docs/screenshots/07-login-success.png)

## Testing

Tests use Vitest with React Testing Library and jsdom. Run them with:

    npm test

There are 22 tests in 5 files (in `src/tests/`):

- `validation.test.ts`: the login and class form validation rules
- `filterClasses.test.ts`: search, category and level filtering
- `ClassCard.test.tsx` and `ErrorMessage.test.tsx`: component output, links and the retry button
- `classService.test.ts`: loading, creating and deleting classes, and the error message when the data file cannot be loaded (with `fetch` replaced by a mock)

The GitHub Actions workflow also runs the tests before every deployment, so a failing test stops a release.

## Deployment

The app is deployed to GitHub Pages by a GitHub Actions workflow (`.github/workflows/deploy.yml`). On every push to `main` it installs dependencies, runs the tests, builds the app with Vite and publishes the `dist` folder.

- `vite.config.ts` sets `base: '/fitness-class-booking/'` so assets load from the repository path.
- The app uses `HashRouter`, so routes look like `/#/classes`. GitHub Pages only serves static files, and a normal path such as `/classes` would return a 404 on refresh. Hash routes never reach the server, so every route works on refresh.

Live site: https://ishshres.github.io/fitness-class-booking/

## Reflection
I built FitBook, a single page application for browsing and managing fitness classes, using React, TypeScript and Vite. I chose the Fitness Class Booking domain because it has clear data (classes with dates, capacity and levels) that suits search, filters, forms and a simple login. The app is deployed on GitHub Pages and supports listing, details, create, edit, delete, search, filters and protected routes.
Several problems taught me more than the features did. I accidentally created a Git repository in my user folder, so git status listed my personal files, and I had to delete it and start the repository inside the project. My first deployment workflow file was in the folder above the project, so GitHub never ran it until I moved it into .github/workflows. A media query for 480px was nested inside the 1024px one, so the details list only changed layout on large screens until I moved it out. While testing the filters, a class seemed to be missing from the list, and I realised I had deleted it earlier and that my service keeps data in memory until the page is refreshed. 
I learned to separate components, hooks and services, to decide whether state belongs locally or globally, and that Number('') is 0, so the class form holds values as strings and turns empty ones into NaN before validating. 
With more time I would add a real backend with proper authentication, store classes permanently, let users book places, and add tests for the pages and hooks.
I used Claude (Anthropic) throughout. It supplied working code for the service layer, hooks, reusable components, routing, authentication, forms, tests and the deployment workflow, and it drafted the first versions of the explanations in the evidence document. I read, tested and adapted that code. I wrote the original list and home pages, several validation rules, signOut, handleUpdate and handleDelete, and I tested and debugged every feature. I estimate that AI influenced about 70% of the code.
I stored the token in sessionStorage so a refresh keeps the user signed in, while closing the tab ends the session. The risk is that any script running on the page can read it, so a cross-site scripting bug could steal it. A real system would use an httpOnly cookie set by a server, and this login is only a simulation.

## AI tools declaration

- **Tool used:** Claude (Anthropic)
- **Purpose:** Claude helped me for the service layer, the `useClasses` and `useClass` hooks, the reusable components (`LoadingSpinner`, `ErrorMessage`, `ClassCard`, `FormField`, `ClassForm`), the router setup and layout, the base stylesheet, the simulated login service, the Zustand auth store, `ProtectedRoute`, the signed-in navigation and logout handler, the create page, the search and filter page, the skip link, the test fixtures and all the test files, and the GitHub Actions workflow. It also supplied the `handleSubmit` function and email field pattern in the login page and the `booked` validation rule. I used it to explain concepts and to help fix Git and setup errors, and to review my code.
- **Written by me:** `ClassListPage`, `HomePage` and `ClassDetailPage` (Claude reviewed them and pointed out structure and syntax errors, which I fixed); the other validation rules in `validateClass` and the password rules in `validateLogin`; `signOut` in the auth store; the password field and submit button in the login page; `handleUpdate` in the edit page and `handleDelete` in the detail page; and `filterClasses`. I also chose the colours and tested and debugged each feature.
- **Approximate share of code influenced by AI:** I estimate that AI influenced about 70% of the code.
I have read, tested and can explain all submitted code.