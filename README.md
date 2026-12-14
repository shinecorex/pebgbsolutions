# GB Solutions PEB Website

This is a React/Vite static website. The Contact Us form sends its company
notification and customer acknowledgement directly from the browser using the
official EmailJS browser SDK. It requires no API server, database, SMTP
password, or serverless function.

## EmailJS setup

The Contact Us page is the site's only enquiry form. Product, service, and
industry calls to action lead to that form; its product/service selector covers
the available enquiry options. The project address is included in the `message`
template variable alongside the customer's message.

Create a local `.env` file from `.env.example` and enter the four values from
EmailJS:

| Variable | EmailJS value |
| --- | --- |
| `VITE_EMAILJS_SERVICE_ID` | Hostinger SMTP service ID |
| `VITE_EMAILJS_PUBLIC_KEY` | EmailJS public key |
| `VITE_EMAILJS_COMPANY_TEMPLATE_ID` | Company Enquiry Notification template ID |
| `VITE_EMAILJS_CUSTOMER_TEMPLATE_ID` | Customer Acknowledgement template ID |

Never put an SMTP password, mailbox password, or EmailJS private key in Vite
variables or frontend code. Vite embeds `VITE_` variables in the built assets;
the EmailJS public key is intended for browser use.

Use these same variables in both templates:

```text
{{customer_name}}
{{customer_email}}
{{customer_phone}}
{{company_name}}
{{service}}
{{subject}}
{{message}}
{{submission_date}}
```

Responsive, table-based HTML bodies prepared for the existing templates are
available in [the company notification template](./email-templates/company-enquiry-notification.html)
and [the customer acknowledgement template](./email-templates/customer-acknowledgement.html).
Copy each file's HTML into the HTML body of its existing EmailJS template;
this repository cannot update the remote EmailJS dashboard automatically.
Keep the existing service and template IDs, and preserve the template's
recipient and Reply-To settings.

The original attached logo is stored at
`public/images/gbsolutions-peb-logo.png` and referenced by both templates at
`https://gbsolutionspeb.com/images/gbsolutions-peb-logo.png`. Deploy the site
assets to Hostinger before testing the templates so the HTTPS image URL is
publicly reachable.

In the Company Enquiry Notification template, set the recipient to
`admin@gbsolutionspeb.com`. In the Customer Acknowledgement template, set its
recipient/To Email field to `{{customer_email}}`. Include all eight variables
in both template bodies. The customer message should professionally thank the
customer and confirm receipt. Configure the sender using the connected
Hostinger EmailJS service and set Reply-To to `{{customer_email}}` where
appropriate.

In EmailJS, restrict allowed website origins to the production domain
(`https://gbsolutionspeb.com` and `https://www.gbsolutionspeb.com`) and any
development origin you need while testing. Keep EmailJS sending limits enabled.
The form also includes a honeypot field and blocks duplicate clicks while a
submission is in progress.

## Local development and checks

After adding real values to `.env`, use:

```sh
npm install
npm run dev
npm test
npm run lint
npm run build
```

The form validates required customer fields before sending. It first sends the
company notification and then the acknowledgement. It reports success only
after both EmailJS requests succeed. If the company email succeeds but the
acknowledgement fails, the form retains and locks the submitted information;
retrying sends only the acknowledgement. If the company email fails, retrying
will attempt both emails again. Delivery confirmations mean EmailJS accepted
the requests, not that the messages reached the recipients' inboxes.

## Deploy to Hostinger static hosting

1. In Hostinger hPanel, open the EmailJS configuration for the deployed
   website, and allow the production origins listed above.
2. Set the four `VITE_EMAILJS_*` values in the local `.env` file (or your build
   environment). Do not upload `.env`.
3. Rebuild whenever any EmailJS value changes:
   `npm install` then `npm run build`.
4. In Hostinger File Manager, upload the **contents** of `dist` (including
   `.htaccess`) into `public_html`, replacing the previous frontend files.
5. Visit the production site on desktop and mobile, open Contact Us, and submit
   a test enquiry with an email address you can access.
6. Confirm `admin@gbsolutionspeb.com` receives the company notification with
   the complete form details, and the test address receives the acknowledgement
   with the same details. Check spam folders and EmailJS activity logs if
   either message is missing. Also verify required-field validation and retry
   behavior by temporarily testing a failing template/service in a safe test
   setup, then restore the production configuration.

The included `.htaccess` rewrites client-side routes to `index.html` while
serving existing files normally, so direct navigation to pages continues to
work on Hostinger Apache hosting.
