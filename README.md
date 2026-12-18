# Project Command Center

A lightweight, responsive dashboard for a boutique agency team. It brings everyday tasks, a searchable resource library, and a newsletter sign-up demo into one place.

## Features

- **Tasks:** Add, complete, filter, and remove tasks. Completed tasks can be cleared together.
- **Resource finder:** Search the built-in templates, guides, and recipes by title, description, or tag, then filter by resource type.
- **Newsletter sign-up demo:** Validates work email addresses and consent, prevents duplicate sign-ups, and reports validation errors.
- **At-a-glance stats:** See open tasks, matching resources, and saved sign-ups.
- **Responsive interface:** Works on mobile and desktop, with a dark appearance when the device is set to dark mode.

## Run locally

No build step or package installation is required. Keep `index.html`, `styles.css`, and `script.js` together, then open `index.html` in a modern browser. You can also serve the folder with any static web server.

## Using the dashboard

- Add a task with the **Add task** button or press **Enter** in the task field.
- Use the task filters to switch between all, open, and completed tasks.
- Search resources as you type. Press **/** anywhere outside a text field to focus the resource search.
- Subscribe with a valid email address and check the consent box.

## Data and limitations

Tasks and newsletter demo sign-ups are stored in the browser's `localStorage` under `cc-todos` and `cc-subs`. This data is specific to the browser profile and device; it is not shared with teammates or sent to a server. If browser storage is unavailable, the dashboard displays a message and task changes remain available for the current session only.

The newsletter form is a front-end demo, not a mailing-list integration. Connect it to a trusted backend or email-marketing provider before using it to collect real subscriptions.

## Project files

- `index.html` — dashboard structure and accessible form controls
- `styles.css` — responsive layout, visual theme, and dark-mode styles
- `script.js` — task handling, resource search, validation, and browser storage
