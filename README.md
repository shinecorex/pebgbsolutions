# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Inquiry form backend

The Contact form posts to the Vercel serverless function at `/api/inquiries`.
The function saves each inquiry in MongoDB before attempting the customer
acknowledgement and company notification emails. Email delivery statuses are
stored independently; retrying with the same submission key does not create a
second inquiry.

Configure these values in the Vercel project's server-side environment settings
(and in a local, untracked `.env` file when using `vercel dev`):

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | MongoDB connection string for the inquiry database |
| `MONGODB_DB` | Database name (defaults to `gbsolutions`) |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port (typically `587` or `465`) |
| `SMTP_USER` | SMTP account username |
| `SMTP_PASS` | SMTP account password or provider app password |
| `SMTP_FROM_EMAIL` | Verified sender address for both emails |
| `COMPANY_RECEIVER_EMAIL` | Company inbox that receives new-inquiry notifications |

Use `.env.example` as the variable-name reference; never commit populated
credentials. Ensure the MongoDB deployment permits connections from the
deployed Vercel functions. Local API testing requires Vercel's development
runtime (`vercel dev`); Vite's standalone development server serves only the
frontend. SMTP acceptance means the provider accepted the message, not that it
reached the recipient's inbox. Configure valid MongoDB and SMTP credentials
before deploying to enable inquiry storage and email delivery.

## Product and service photography

Product categories and engineering service cards use locally stored Pexels
photographs optimized for responsive card display. The source photo IDs and
Pexels license are listed in
[the stock photo manifest](./public/images/stock/sources.json).

Run `npm test`, `npm run lint`, and `npm run build` to validate the project.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
