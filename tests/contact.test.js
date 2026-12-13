import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { companyInfo } from "../src/data/company.js";
import { inquiryOptions } from "../src/data/inquiryOptions.js";
import { products, productImages } from "../src/data/products.js";
import { servicesData } from "../src/data/services.js";
import {
  createContactHandler,
  getEmailContent,
  normalizeContact,
  processContactSubmission,
} from "../api/contact.js";
import { trackContactConversion } from "../src/analytics.js";

const validContact = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  companyName: "Rao Projects",
  subject: "Warehouse quotation",
  service: inquiryOptions[0].value,
  address: "Plot 14, Hyderabad, Telangana 500001",
  message: "We need a 20,000 sq. ft. warehouse with a clear-span roof.",
  website: "",
};

const smtpConfig = {
  host: "smtp.example.com",
  port: 587,
  secure: false,
  auth: { user: "smtp-user", pass: "smtp-pass" },
  fromEmail: "sender@example.com",
  fromName: "DB Solutions",
  receiverEmail: "admin@gbsolutionspeb.com",
};

test("sends the Google Ads conversion event with the configured contact action", () => {
  const events = [];
  globalThis.window = {
    gtag: (...args) => events.push(args),
  };

  trackContactConversion();

  assert.deepEqual(events, [
    [
      "event",
      "conversion",
      { send_to: "AW-18505503462/NtrECOGNtsMdEOaljvhE" },
    ],
  ]);
  delete globalThis.window;
});

test("uses the official business email for public contact details and admin enquiries", () => {
  assert.equal(companyInfo.contact.email, "admin@gbsolutionspeb.com");
  assert.equal(companyInfo.promoter.email, "admin@gbsolutionspeb.com");
  assert.equal(smtpConfig.receiverEmail, "admin@gbsolutionspeb.com");
});

test("normalizes valid contact details and resolves the selected service", () => {
  const contact = normalizeContact({
    ...validContact,
    fullName: "  Asha Rao  ",
  });

  assert.equal(contact.fullName, "Asha Rao");
  assert.equal(contact.serviceLabel, inquiryOptions[0].label);
});

test("rejects malformed email, phone, and missing required fields", () => {
  assert.throws(
    () => normalizeContact({ ...validContact, email: "not-an-email" }),
    (error) => error.statusCode === 400 && "email" in error.validationErrors,
  );
  assert.throws(
    () => normalizeContact({ ...validContact, phone: "12345" }),
    (error) => error.statusCode === 400 && "phone" in error.validationErrors,
  );
  assert.throws(
    () => normalizeContact({ ...validContact, subject: "" }),
    (error) => error.statusCode === 400 && "subject" in error.validationErrors,
  );
});

test("rejects the honeypot and invalid service values", () => {
  assert.throws(
    () => normalizeContact({ ...validContact, website: "spam.example" }),
    (error) => error.statusCode === 400 && "website" in error.validationErrors,
  );
  assert.throws(
    () => normalizeContact({ ...validContact, service: "unlisted-option" }),
    (error) => error.statusCode === 400 && "service" in error.validationErrors,
  );
});

test("builds complete escaped customer and admin emails", () => {
  const contact = normalizeContact({
    ...validContact,
    fullName: "Asha <Rao>",
    message: "We need a secure warehouse & loading area.",
  });
  contact.submissionDate = "11 December 2026 at 09:19:36 AM IST";
  const customerEmail = getEmailContent("customer", contact);
  const adminEmail = getEmailContent("admin", contact);

  assert.equal(
    customerEmail.subject,
    "Thank You for Contacting GB Solutions – Enquiry Received",
  );
  assert.equal(
    adminEmail.subject,
    "New Website Enquiry Received – Asha <Rao>",
  );
  for (const value of [
    contact.fullName,
    contact.email,
    contact.phone,
    contact.companyName,
    contact.subject,
    contact.serviceLabel,
    contact.message,
    contact.address,
    contact.submissionDate,
  ]) {
    assert.ok(customerEmail.text.includes(value));
    assert.ok(adminEmail.text.includes(value));
  }
  assert.ok(customerEmail.html.includes("Asha &lt;Rao&gt;"));
  assert.ok(adminEmail.html.includes("NEW ENQUIRY"));
  assert.ok(adminEmail.html.includes('href="mailto:asha@example.com"'));
  assert.ok(adminEmail.html.includes('href="tel:+919876543210"'));
});

test("attempts both independent emails and reports each delivery", async () => {
  const calls = [];
  const result = await processContactSubmission(validContact, {
    smtpConfig,
    now: new Date("2026-12-11T03:49:36Z"),
    sendMail: async (message) => {
      calls.push(message);
      return { accepted: [message.to] };
    },
  });

  assert.equal(result.success, true);
  assert.equal(result.delivery.customer.status, "sent");
  assert.equal(result.delivery.admin.status, "sent");
  assert.equal(calls.length, 2);
  assert.equal(calls[0].to, validContact.email);
  assert.equal(calls[1].to, smtpConfig.receiverEmail);
  assert.equal(calls[1].replyTo, validContact.email);
});

test("reports customer failure without preventing admin delivery", async () => {
  const result = await processContactSubmission(validContact, {
    smtpConfig,
    sendMail: async (message) => {
      if (message.to === validContact.email) throw new Error("customer failed");
      return { accepted: [message.to] };
    },
  });

  assert.equal(result.partial, true);
  assert.equal(result.delivery.customer.status, "failed");
  assert.equal(result.delivery.admin.status, "sent");
});

test("reports admin failure without preventing customer delivery", async () => {
  const result = await processContactSubmission(validContact, {
    smtpConfig,
    sendMail: async (message) => {
      if (message.to === smtpConfig.receiverEmail) {
        throw new Error("admin failed");
      }
      return { accepted: [message.to] };
    },
  });

  assert.equal(result.partial, true);
  assert.equal(result.delivery.customer.status, "sent");
  assert.equal(result.delivery.admin.status, "failed");
});

test("reports both failures accurately", async () => {
  const result = await processContactSubmission(validContact, {
    smtpConfig,
    sendMail: async () => {
      throw new Error("SMTP unavailable");
    },
  });

  assert.equal(result.success, false);
  assert.equal(result.partial, false);
  assert.equal(result.delivery.customer.status, "failed");
  assert.equal(result.delivery.admin.status, "failed");
});

test("does not report success when SMTP resolves without accepting a recipient", async () => {
  const result = await processContactSubmission(validContact, {
    smtpConfig,
    sendMail: async () => ({ accepted: [] }),
  });

  assert.equal(result.success, false);
  assert.equal(result.delivery.customer.status, "failed");
  assert.equal(result.delivery.admin.status, "failed");
});

test("handles multiple submissions independently", async () => {
  let callCount = 0;
  const options = {
    smtpConfig,
    sendMail: async (message) => {
      callCount += 1;
      return { accepted: [message.to] };
    },
  };

  const first = await processContactSubmission(validContact, options);
  const second = await processContactSubmission(
    { ...validContact, email: "second@example.com" },
    options,
  );

  assert.equal(first.success, true);
  assert.equal(second.success, true);
  assert.equal(callCount, 4);
});

test("handler returns validation errors without exposing SMTP details", async () => {
  const handler = createContactHandler({
    smtpConfig,
    sendMail: async () => ({ accepted: [] }),
  });
  const response = {
    statusCode: 0,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader() {},
    end(body) {
      this.body = JSON.parse(body);
    },
  };

  await handler(
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": "192.0.2.11",
      },
      body: { ...validContact, email: "invalid" },
      socket: {},
    },
    response,
  );

  assert.equal(response.statusCode, 400);
  assert.equal(response.body.errors.email, "Enter a valid email address.");
  assert.equal(response.body.message, "Please correct the highlighted contact details.");
});

test("handler confirms both email deliveries in a JSON success response", async () => {
  const handler = createContactHandler({
    smtpConfig,
    sendMail: async (message) => ({ accepted: [message.to] }),
  });
  const response = {
    statusCode: 0,
    body: null,
    status(code) {
      this.statusCode = code;
      return this;
    },
    setHeader() {},
    end(body) {
      this.body = JSON.parse(body);
    },
  };

  await handler(
    {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": "192.0.2.12",
      },
      body: validContact,
      socket: {},
    },
    response,
  );

  assert.equal(response.statusCode, 200);
  assert.equal(response.body.success, true);
  assert.equal(response.body.delivery.customer.status, "sent");
  assert.equal(response.body.delivery.admin.status, "sent");
});

test("maps every product category and service to a distinct local stock photo", () => {
  const categories = Object.keys(products);
  const productImagePaths = categories.map((category) => productImages[category]);
  const serviceImagePaths = servicesData.map((service) => service.image);
  const images = [...productImagePaths, ...serviceImagePaths];

  assert.equal(categories.length, 22);
  assert.equal(servicesData.length, 10);
  assert.ok(images.every(Boolean));
  assert.ok(images.every((image) => image.startsWith("/images/stock/")));
  assert.ok(
    images.every((image) =>
      existsSync(new URL(`../public${image}`, import.meta.url)),
    ),
  );
  assert.equal(new Set(images).size, images.length);
});
