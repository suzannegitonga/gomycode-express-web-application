# Business Hours App

A small Express.js web application that only allows access during business hours. If a visitor opens the site outside the configured hours or on weekends, the app renders a closed page.

## Features

- Express server with EJS templating
- Static CSS served from `public/style.css`
- Working hours guard middleware:
  - Open Monday to Friday
  - 9:00 AM to 5:00 PM local server time
- Routes for Home, Services, and Contact pages
- Custom closed page when the site is unavailable
- Test query parameter for manual closed-state simulation

## Project structure

- `server.js` - application entry point and route definitions
- `package.json` - project metadata and dependencies
- `public/style.css` - app styling
- `views/` - EJS templates
  - `home.ejs` - landing page
  - `services.ejs` - services page
  - `contact.ejs` - contact page
  - `closed.ejs` - closed business hours page
  - `partials/navbar.ejs` - shared navigation bar

## Requirements

- Node.js 18+ (recommended)
- npm

## Setup

1. Open a terminal in the project folder.
2. Install dependencies:

```bash
npm install
```

## Run the app

Start the server with:

```bash
node server.js
```

Then open:

```text
http://localhost:3000
```

## How it works

The app uses a custom middleware in `server.js` to check the current local time.

- If the request arrives on Saturday or Sunday, the app renders `views/closed.ejs`.
- If the request arrives before 9:00 AM or at/after 5:00 PM, the app renders `views/closed.ejs`.
- If the request arrives during business hours, it continues to the requested page.

### Test closed mode

You can force the closed page for testing by adding the query parameter `?test=closed`:

```text
http://localhost:3000/?test=closed
```

## Available routes

- `/` - Home page
- `/services` - Services page
- `/contact` - Contact page

## Notes

- The app uses Express 5 and EJS for server-side rendering.
- Static assets like CSS are served from the `public` folder.
- The project currently has no automated tests configured.

## License

This project is provided as-is.
