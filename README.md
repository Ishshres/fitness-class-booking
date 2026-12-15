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

[Add the local URL and anything else a marker needs, such as demo login details.]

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
- **Purpose:** explaining concepts, drafting the service layer, the `useClass` and `useClasses` hooks and the reusable components, helping with Git and setup errors, and reviewing my page code. [Update this list as you go.]
- **Written by me:** [list, for example ClassListPage, HomePage, ClassDetailPage]
- **Approximate share of code influenced by AI:** [your honest estimate]

I have read, tested and can explain all submitted code.