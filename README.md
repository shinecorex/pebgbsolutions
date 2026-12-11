# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Contact form backend

The Contact form posts to the stateless Vercel serverless function
`/api/contact`. It does not use a database or file storage. Each submission
independently attempts two Nodemailer/SMTP deliveries:

1. A complete acknowledgement email to the customer.
2. A complete new-enquiry notification to `COMPANY_RECEIVER_EMAIL`, with
   `Reply-To` set to the customer's submitted email address.

The API reports each delivery separately. A `200` response means both emails
were accepted by the SMTP provider, `207` means only one was accepted, and
`502` means both failed. SMTP acceptance confirms provider acceptance, not
final inbox delivery.

Configure these server-side values in Vercel project settings (and in an
untracked `.env` file when using `vercel dev`):

| Variable | Purpose |
| --- | --- |
| `SMTP_HOST` | SMTP server hostname |
| `SMTP_PORT` | SMTP port, typically `587` or `465` |
| `SMTP_SECURE` | `true` for implicit TLS, `false` for STARTTLS/plain SMTP |
| `SMTP_USER` | SMTP account username |
| `SMTP_PASS` | SMTP account password or provider app password |
| `SMTP_FROM_EMAIL` | Verified sender address for both emails |
| `SMTP_FROM_NAME` | Sender display name (`GB Solutions`) |
| `COMPANY_RECEIVER_EMAIL` | Admin inbox for new-enquiry notifications |
| `ALLOWED_ORIGINS` | Optional comma-separated cross-origin URLs |

Set `COMPANY_RECEIVER_EMAIL` to `admin@gbsolutionspeb.com` in each production
environment. This admin recipient is configured separately from the SMTP login
(`SMTP_USER`) and sender (`SMTP_FROM_EMAIL`).

Use `.env.example` as the variable-name reference and never commit populated
credentials. For a Hostinger SMTP account, use the mailbox credentials and the
Hostinger SMTP hostname shown in the mailbox control panel. Port `465` normally
uses `SMTP_SECURE=true`; port `587` normally uses `SMTP_SECURE=false`.

The current deployment supports both Vercel and Hostinger:

- Vercel: `api/contact.js` is a serverless route and `vercel.json` preserves the
  SPA rewrite.
- Hostinger: `server.js` uses Express to serve the built `dist` frontend and
  route `/api/contact` to the same SMTP handler.

For Hostinger, create a Node.js application in hPanel, select a supported Node
version, set the application root to this project, and use `server.js` as the
startup file. Run `npm install`, `npm run build`, and `npm start`. Set the
environment variables shown in `.env.example` in the Hostinger Node application
panel. Hostinger may assign `PORT` automatically; do not hard-code a port that
conflicts with its assignment. If the panel expects a startup command, use
`npm start`.

Hostinger shared hosting may instead expose only static file hosting. In that
case, the frontend can be uploaded to `public_html`, but the Node API must run
through a Hostinger Node.js application. A static-only deployment cannot safely
host SMTP credentials or execute the contact API. Do not add a database or file
storage.

The Hostinger Node.js application must use `server.js` as its startup file and
`npm start` as its startup command. Set `SMTP_PASS` in the panel without
committing it. The application panel may assign `PORT`; the server reads
`process.env.PORT`, so the application should not hard-code a conflicting port.

## Product and service photography

Product categories and engineering service cards use locally stored Pexels
photographs optimized for responsive card display. The source photo IDs and
Pexels license are listed in
[the stock photo manifest](./public/images/stock/sources.json).

Run `npm test`, `npm run lint`, and `npm run build` to validate the project.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
