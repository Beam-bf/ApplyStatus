# ApplyFlow

A job application tracker built with React, TypeScript, Vite and CSS. Add a company and role, change an application's status, and see how many interviews, offers and pending responses you have.

![ApplyFlow dashboard with sample applications and status controls](docs/dashboard.jpg)

## Try the dashboard

1. Start with the three sample applications. Each has a different status.
2. Select **Add application** and enter a company and job title. **Date applied** defaults to today in your local time zone. You can choose an earlier date. Select **Save application** to add it as **Applied**. The list shows the most recent application dates first.
3. Switch the entry to **Interview**. The interview count increases and the awaiting-response count decreases.
4. Select **Delete** to remove an entry after confirmation.

If the company, job title and date match an existing application, the form asks before saving another. It ignores capitalization and extra spaces. Cancel the confirmation to keep editing.

This demo keeps changes in React state. Refreshing the page restores the sample data.

## Run locally

With Node.js 24 and npm installed, run the following from the repository root.

```sh
npm ci
npm run dev
```

Open the local URL printed by Vite. The dashboard and status transitions are in [src/App.tsx](src/App.tsx).

## Check the project

```sh
npm run lint -- src --deny-warnings
node --test tests/applicationDetails.test.mjs
npm run build
npm run preview
```
