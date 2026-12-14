import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { companyInfo } from "../src/data/company.js";
import { inquiryOptions } from "../src/data/inquiryOptions.js";
import { products, productImages } from "../src/data/products.js";
import { servicesData } from "../src/data/services.js";
import { trackContactConversion } from "../src/analytics.js";
import {
  createTemplateParams,
  sendEnquiryEmails,
} from "../src/services/enquiryEmail.js";

const validContact = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  companyName: "",
  subject: "Warehouse quotation",
  service: inquiryOptions[0].value,
  address: "Plot 14, Hyderabad",
  message: "We need a clear-span warehouse.",
};
const config = {
  serviceId: "service_test",
  publicKey: "public_test",
  companyTemplateId: "template_company",
  customerTemplateId: "template_customer",
};

test("sends the Google Ads conversion event with the configured contact action", () => {
  const events = [];
  globalThis.window = { gtag: (...args) => events.push(args) };
  trackContactConversion();
  assert.deepEqual(events, [
    ["event", "conversion", { send_to: "AW-18505503462/NtrECOGNtsMdEOaljvhE" }],
  ]);
  delete globalThis.window;
});

test("maps every form detail to the shared EmailJS template variables", () => {
  const params = createTemplateParams(
    validContact,
    new Date("2026-12-11T03:49:36Z"),
  );
  assert.deepEqual(Object.keys(params), [
    "customer_name",
    "customer_email",
    "customer_phone",
    "company_name",
    "service",
    "subject",
    "message",
    "submission_date",
  ]);
  assert.equal(params.customer_name, "Asha Rao");
  assert.equal(params.company_name, "Not provided");
  assert.equal(params.service, inquiryOptions[0].label);
  assert.match(params.message, /We need a clear-span warehouse\./);
  assert.match(params.message, /Address \/ Project Site: Plot 14, Hyderabad/);
  assert.match(params.submission_date, /2026/);
});

test("sends company notification before customer acknowledgement", async () => {
  const calls = [];
  const params = createTemplateParams(validContact);
  await sendEnquiryEmails(params, {
    config,
    sendEmail: async (...args) => calls.push(args),
  });
  assert.deepEqual(calls.map((call) => call[1]), [
    config.companyTemplateId,
    config.customerTemplateId,
  ]);
  assert.equal(calls[0][2], params);
  assert.deepEqual(calls[0][3], { publicKey: config.publicKey });
});

test("attempts customer acknowledgement when company notification fails", async () => {
  const calls = [];
  await assert.rejects(
    sendEnquiryEmails(createTemplateParams(validContact), {
      config,
      sendEmail: async (...args) => {
        calls.push(args);
        if (args[1] === config.companyTemplateId) {
          throw new Error("Company email unavailable");
        }
      },
    }),
    (error) =>
      error.code === "EMAILJS_DELIVERY_FAILED" &&
      error.delivery.companySent === false &&
      error.delivery.customerSent === true,
  );
  assert.deepEqual(calls.map((call) => call[1]), [
    config.companyTemplateId,
    config.customerTemplateId,
  ]);
});

test("retries only failed emails after partial delivery", async () => {
  const calls = [];
  let companySent = false;
  let customerSent = false;
  const templateParams = createTemplateParams(validContact);
  const onCompanySent = () => {
    companySent = true;
  };
  const onCustomerSent = () => {
    customerSent = true;
  };
  await assert.rejects(
    sendEnquiryEmails(templateParams, {
      config,
      onCompanySent,
      onCustomerSent,
      sendEmail: async (...args) => {
        calls.push(args);
        if (args[1] === config.customerTemplateId) {
          throw new Error("Acknowledgement unavailable");
        }
      },
    }),
    (error) =>
      error.code === "EMAILJS_DELIVERY_FAILED" &&
      error.delivery.companySent === true &&
      error.delivery.customerSent === false &&
      error.failures.customer.message === "Acknowledgement unavailable",
  );
  assert.equal(companySent, true);
  assert.equal(customerSent, false);

  await sendEnquiryEmails(templateParams, {
    config,
    companyAlreadySent: companySent,
    customerAlreadySent: customerSent,
    onCompanySent,
    onCustomerSent,
    sendEmail: async (...args) => calls.push(args),
  });
  assert.deepEqual(calls.map((call) => call[1]), [
    config.companyTemplateId,
    config.customerTemplateId,
    config.customerTemplateId,
  ]);
});

test("retries only company notification when the acknowledgement already succeeded", async () => {
  const calls = [];
  await assert.rejects(
    sendEnquiryEmails(createTemplateParams(validContact), {
      config,
      sendEmail: async (...args) => {
        calls.push(args);
        if (args[1] === config.companyTemplateId) {
          throw new Error("Company email unavailable");
        }
      },
    }),
    (error) =>
      error.delivery.companySent === false &&
      error.delivery.customerSent === true,
  );
  await sendEnquiryEmails(createTemplateParams(validContact), {
    config,
    customerAlreadySent: true,
    sendEmail: async (...args) => calls.push(args),
  });
  assert.deepEqual(calls.map((call) => call[1]), [
    config.companyTemplateId,
    config.customerTemplateId,
    config.companyTemplateId,
  ]);
});

test("rejects missing EmailJS configuration before making network requests", async () => {
  let called = false;
  await assert.rejects(
    sendEnquiryEmails(createTemplateParams(validContact), {
      config: { ...config, publicKey: "YOUR_PUBLIC_KEY" },
      sendEmail: async () => {
        called = true;
      },
    }),
    (error) => error.code === "EMAILJS_NOT_CONFIGURED",
  );
  assert.equal(called, false);
});

test("uses the official business email for public contact details", () => {
  assert.equal(companyInfo.contact.email, "admin@gbsolutionspeb.com");
  assert.equal(companyInfo.promoter.email, "admin@gbsolutionspeb.com");
});

test("maps every product category and service to a distinct local stock photo", () => {
  const categories = Object.keys(products);
  const images = [
    ...categories.map((category) => productImages[category]),
    ...servicesData.map((service) => service.image),
  ];
  assert.equal(categories.length, 22);
  assert.equal(servicesData.length, 10);
  assert.ok(images.every((image) => image?.startsWith("/images/stock/")));
  assert.ok(
    images.every((image) =>
      existsSync(new URL(`../public${image}`, import.meta.url)),
    ),
  );
  assert.equal(new Set(images).size, images.length);
});

test("both branded email templates include the original HTTPS logo and all enquiry fields", () => {
  const templatePaths = [
    "../email-templates/company-enquiry-notification.html",
    "../email-templates/customer-acknowledgement.html",
  ];
  const variables = [
    "customer_name",
    "customer_email",
    "customer_phone",
    "company_name",
    "service",
    "subject",
    "message",
    "submission_date",
  ];

  for (const path of templatePaths) {
    const html = readFileSync(new URL(path, import.meta.url), "utf8");
    assert.ok(
      html.includes(
        "https://gbsolutionspeb.com/images/gbsolutions-peb-logo.png",
      ),
    );
    assert.match(html, /width="180"[^>]*height:auto/);
    for (const variable of variables) {
      assert.ok(html.includes(`{{${variable}}}`), `${path} should include ${variable}`);
    }
  }
});
