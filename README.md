# User Management Dashboard

A small React app for managing users (CRUD) using JSONPlaceholder as a mock API.

## Features
- List users in a table with sorting, search, filtering and pagination.
- Add / Edit / Delete user (requests simulated via JSONPlaceholder).
- Client-side validation and toast notifications.

## Tech Stack
- React
- Axios
- React Router
- Bootstrap (CDN)
- React Toastify

## Setup
1. Clone the repo.
2. Run `npm install`.
3. Run `npm start`.

## API Base URL
`https://jsonplaceholder.typicode.com/users`

## Notes
- JSONPlaceholder does not persist changes — POST/PUT/DELETE return simulated responses. The app updates local state so flows work for the assessment.

## Deployment
- Push to GitHub and deploy with Vercel or Netlify.
