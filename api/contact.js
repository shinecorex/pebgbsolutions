import { Buffer } from "node:buffer";
import process from "node:process";
import nodemailer from "nodemailer";
import { inquiryOptions } from "../src/data/inquiryOptions.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^[0-9+\s()-]+$/;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitEntries = new Map();

let transporter;

function stripControlCharacters(value, preserveWhitespace = false) {
  return Array.from(value)
    .filter((character) => {
      const code = character.charCodeAt(0);
      if (preserveWhitespace && [9, 10, 13].includes(code)) return true;
      return code > 31 && code !== 127;
    })
    .join("");
}

function cleanText(value, maxLength) {
  if (typeof value !== "string") return "";
  return stripControlCharacters(value)
    .trim()
    .slice(0, maxLength);
}

function cleanMessage(value) {
  if (typeof value !== "string") return "";
  return stripControlCharacters(value, true)
    .trim()
    .slice(0, 5000);
}

function validationError(errors) {
  const error = new Error("Please correct the highlighted contact details.");
  error.statusCode = 400;
  error.validationErrors = errors;
  return error;
}

export function normalizeContact(input) {
  const values = {
    fullName: cleanText(input?.fullName, 120),
    email: cleanText(input?.email, 254),
    phone: cleanText(input?.phone, 20),
    companyName: cleanText(input?.companyName, 120),
    subject: cleanText(input?.subject, 200),
    service: cleanText(input?.service, 120),
    address: cleanText(input?.address, 500),
    message: cleanMessage(input?.message),
  };
  const errors = {};

  if (values.fullName.length < 2) {
    errors.fullName = "Enter a name between 2 and 120 characters.";
  }
  if (values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (
    !PHONE_PATTERN.test(values.phone) ||
    phoneDigits.length < 8 ||
    phoneDigits.length > 15
  ) {
    errors.phone = "Enter a phone number containing 8 to 15 digits.";
  }
  if (values.subject.length < 3) {
    errors.subject = "Enter a subject between 3 and 200 characters.";
  }
  const selectedService = inquiryOptions.find(
    (option) => option.value === values.service,
  );
  if (!selectedService) {
    errors.service = "Select a valid product or service.";
  }
  if (values.address.length > 0 && values.address.length < 5) {
    errors.address = "Enter a project address of at least 5 characters.";
  }
  if (values.message.length < 10) {
    errors.message = "Enter a message between 10 and 5,000 characters.";
  }
  if (typeof input?.website === "string" && input.website.trim() !== "") {
    errors.website = "Spam check failed.";
  }

  if (Object.keys(errors).length > 0) throw validationError(errors);

  return {
    ...values,
    serviceLabel: selectedService.label,
  };
}

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => {
    const entities = {
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;",
    };
    return entities[character];
  });
}

function formatSubmissionDate(date) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "long",
    timeStyle: "long",
    timeZone: "Asia/Kolkata",
  }).format(date);
}

function emailRows(contact, isAdmin) {
  const rows = [
    ["Full Name", contact.fullName],
    ["Email Address", contact.email],
    ["Phone Number", contact.phone],
    ["Company Name", contact.companyName || "Not provided"],
    ["Subject", contact.subject],
    ["Service Interested In", contact.serviceLabel],
    ["Complete Message", contact.message],
  ];
  if (contact.address) rows.push(["Address / Project Site", contact.address]);
  rows.push(["Submission Date and Time", contact.submissionDate]);

  return rows.map(([label, value]) => ({
    label,
    value,
    isEmail: isAdmin && label === "Email Address",
    isPhone: isAdmin && label === "Phone Number",
  }));
}

function detailValue(row) {
  if (row.isEmail) {
    return `<a href="mailto:${escapeHtml(row.value)}" style="color:#b45309;text-decoration:underline;">${escapeHtml(row.value)}</a>`;
  }
  if (row.isPhone) {
    return `<a href="tel:${escapeHtml(row.value.replace(/[^\d+]/g, ""))}" style="color:#b45309;text-decoration:underline;">${escapeHtml(row.value)}</a>`;
  }
  return escapeHtml(row.value).replace(/\r?\n/g, "<br>");
}

export function getEmailContent(kind, contact) {
  const isCustomer = kind === "customer";
  const subject = isCustomer
    ? "Thank You for Contacting GB Solutions – Enquiry Received"
    : `New Website Enquiry Received – ${contact.fullName}`;
  const rows = emailRows(contact, !isCustomer);
  const textRows = rows.map((row) => `${row.label}: ${row.value}`).join("\n");
  const introduction = isCustomer
    ? "Thank you for reaching out to GB Solutions!\n\nWe have successfully received your enquiry.\n\nBelow are the details you submitted through our website."
    : "A new enquiry has been submitted through the GB Solutions website.";
  const closing = isCustomer
    ? "Our team has received your enquiry and will carefully review your requirements.\n\nOne of our representatives will contact you shortly.\n\nThank you for your interest in GB Solutions."
    : "Please review the enquiry and contact the customer as soon as possible.";
  const text = [
    isCustomer ? `Dear ${contact.fullName},` : "NEW ENQUIRY",
    "",
    introduction,
    "",
    isCustomer ? "YOUR ENQUIRY DETAILS:" : "CUSTOMER ENQUIRY DETAILS:",
    textRows,
    "",
    closing,
    "",
    isCustomer ? "Best Regards,\nGB Solutions Team" : "Regards,\nGB Solutions Website",
  ].join("\n");
  const htmlRows = rows
    .map(
      (row) => `
        <tr>
          <th align="left" valign="top" style="padding:11px 12px;border-bottom:1px solid #e5e7eb;color:#475569;font-size:13px;width:170px;">${escapeHtml(row.label)}</th>
          <td style="padding:11px 12px;border-bottom:1px solid #e5e7eb;color:#172033;font-size:14px;line-height:1.55;overflow-wrap:anywhere;">${detailValue(row)}</td>
        </tr>`,
    )
    .join("");
  const html = `<!doctype html>
    <html lang="en">
      <head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
      <body style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#172033;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:6px;overflow:hidden;">
          <tr><td style="padding:24px 28px;background:#101c2c;color:#ffffff;font-size:20px;font-weight:700;">GB Solutions</td></tr>
          ${isCustomer ? "" : '<tr><td style="padding:12px 28px;background:#d97706;color:#ffffff;font-size:13px;font-weight:700;letter-spacing:.08em;">NEW ENQUIRY</td></tr>'}
          <tr><td style="padding:28px;">
            <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">${isCustomer ? `Dear ${escapeHtml(contact.fullName)},` : "Hello GB Solutions Team,"}</p>
            <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#334155;white-space:pre-line;">${escapeHtml(introduction)}</p>
            <h2 style="margin:0 0 12px;font-size:16px;color:#101c2c;">${isCustomer ? "YOUR ENQUIRY DETAILS:" : "CUSTOMER ENQUIRY DETAILS:"}</h2>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e5e7eb;">${htmlRows}</table>
            <p style="margin:22px 0 16px;font-size:14px;line-height:1.7;color:#334155;white-space:pre-line;">${escapeHtml(closing)}</p>
            <p style="margin:0;font-size:14px;line-height:1.7;color:#334155;">${isCustomer ? "Best Regards,<br><strong>GB Solutions Team</strong>" : "Regards,<br><strong>GB Solutions Website</strong>"}</p>
          </td></tr>
        </table>
      </body>
    </html>`;

  return { subject, text, html };
}

function getSmtpConfig() {
  const port = Number(process.env.SMTP_PORT);
  const secureValue = process.env.SMTP_SECURE;
  const secure =
    secureValue === undefined
      ? port === 465
      : ["true", "1", "yes"].includes(secureValue.toLowerCase());
  const config = {
    host: process.env.SMTP_HOST,
    port,
    secure,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
    fromEmail: process.env.SMTP_FROM_EMAIL,
    fromName: process.env.SMTP_FROM_NAME || "GB Solutions",
    receiverEmail: process.env.COMPANY_RECEIVER_EMAIL,
  };
  if (
    !config.host ||
    !Number.isInteger(config.port) ||
    config.port < 1 ||
    config.port > 65535 ||
    !config.auth.user ||
    !config.auth.pass ||
    !EMAIL_PATTERN.test(config.fromEmail || "") ||
    !EMAIL_PATTERN.test(config.receiverEmail || "")
  ) {
    throw new Error("SMTP configuration is incomplete or invalid.");
  }
  return config;
}

function getTransporter() {
  if (!transporter) {
    const config = getSmtpConfig();
    transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: config.auth,
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
  }
  return transporter;
}

function getClientIp(request) {
  const forwarded = request.headers["x-forwarded-for"];
  if (typeof forwarded === "string" && forwarded) {
    return forwarded.split(",")[0].trim();
  }
  return request.socket?.remoteAddress || "unknown";
}

function isRateLimited(ip) {
  const now = Date.now();
  const entry = rateLimitEntries.get(ip);
  if (!entry || entry.resetAt <= now) {
    rateLimitEntries.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

function jsonResponse(response, status, body) {
  response.status(status);
  response.setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(body));
}

function getAllowedOrigin(request) {
  const origin = request.headers.origin;
  if (!origin) return null;
  const configured = process.env.ALLOWED_ORIGINS;
  if (configured) {
    const allowed = configured
      .split(",")
      .map((value) => value.trim())
      .filter(Boolean);
    return allowed.includes(origin) ? origin : null;
  }
  const requestHost =
    request.headers["x-forwarded-host"] || request.headers.host;
  try {
    return new URL(origin).host.toLowerCase() ===
      String(requestHost).toLowerCase()
      ? origin
      : null;
  } catch {
    return null;
  }
}

export async function processContactSubmission(input, options = {}) {
  const now = options.now || new Date();
  const contact = normalizeContact(input);
  contact.submissionDate = formatSubmissionDate(now);

  const config = options.smtpConfig || getSmtpConfig();
  const sendMail = options.sendMail || getTransporter().sendMail.bind(getTransporter());
  const sendAndVerifyRecipient = async (message, recipient) => {
    const result = await sendMail(message);
    const accepted = (result?.accepted || []).some((address) => {
      const acceptedAddress =
        typeof address === "string" ? address : address?.address;
      return acceptedAddress?.toLowerCase() === recipient.toLowerCase();
    });
    if (!accepted) {
      throw new Error("The SMTP server did not accept the recipient.");
    }
  };
  const deliveries = await Promise.allSettled([
    sendAndVerifyRecipient({
      from: { name: config.fromName, address: config.fromEmail },
      to: contact.email,
      subject: getEmailContent("customer", contact).subject,
      text: getEmailContent("customer", contact).text,
      html: getEmailContent("customer", contact).html,
    }, contact.email),
    sendAndVerifyRecipient({
      from: { name: config.fromName, address: config.fromEmail },
      to: config.receiverEmail,
      replyTo: contact.email,
      subject: getEmailContent("admin", contact).subject,
      text: getEmailContent("admin", contact).text,
      html: getEmailContent("admin", contact).html,
    }, config.receiverEmail),
  ]);

  const delivery = {
    customer: {
      status: deliveries[0].status === "fulfilled" ? "sent" : "failed",
    },
    admin: {
      status: deliveries[1].status === "fulfilled" ? "sent" : "failed",
    },
  };
  const sentCount = Object.values(delivery).filter(
    (item) => item.status === "sent",
  ).length;
  return {
    delivery,
    success: sentCount === 2,
    partial: sentCount === 1,
  };
}

export function createContactHandler(options = {}) {
  return async function handler(request, response) {
    if (request.method === "OPTIONS") {
      const origin = getAllowedOrigin(request);
      if (origin) response.setHeader("Access-Control-Allow-Origin", origin);
      response.setHeader("Access-Control-Allow-Methods", "POST, OPTIONS");
      response.setHeader("Access-Control-Allow-Headers", "Content-Type");
      response.setHeader("Vary", "Origin");
      response.status(204);
      return response.end();
    }

    if (request.method !== "POST") {
      response.setHeader("Allow", "POST, OPTIONS");
      return jsonResponse(response, 405, { message: "Method not allowed." });
    }

    const origin = getAllowedOrigin(request);
    if (request.headers.origin && !origin) {
      return jsonResponse(response, 403, {
        message: "Request origin is not allowed.",
      });
    }
    if (origin) {
      response.setHeader("Access-Control-Allow-Origin", origin);
      response.setHeader("Vary", "Origin");
    }

    if (!request.headers["content-type"]?.includes("application/json")) {
      return jsonResponse(response, 415, {
        message: "Expected a JSON request.",
      });
    }

    if (isRateLimited(getClientIp(request))) {
      return jsonResponse(response, 429, {
        message: "Too many submissions. Please wait before trying again.",
      });
    }

    let input = request.body;
    if (typeof input === "string") {
      try {
        input = JSON.parse(input);
      } catch {
        return jsonResponse(response, 400, {
          message: "Invalid JSON request.",
        });
      }
    }
    if (
      !input ||
      typeof input !== "object" ||
      Array.isArray(input) ||
      Buffer.byteLength(JSON.stringify(input), "utf8") > 16000
    ) {
      return jsonResponse(response, 400, {
        message: "Invalid contact request.",
      });
    }

    try {
      const result = await processContactSubmission(input, options);
      if (result.success) {
        return jsonResponse(response, 200, {
          success: true,
          message:
            "Thank you for contacting GB Solutions! Your enquiry has been successfully submitted. Our team will contact you shortly.",
          delivery: result.delivery,
        });
      }
      if (result.partial) {
        return jsonResponse(response, 207, {
          message:
            "Your enquiry was received, but only one email was delivered. Please try again.",
          delivery: result.delivery,
        });
      }
      return jsonResponse(response, 502, {
        message:
          "We could not deliver your enquiry emails right now. Please try again.",
        delivery: result.delivery,
      });
    } catch (error) {
      if (error?.statusCode === 400) {
        return jsonResponse(response, 400, {
          message: error.message,
          errors: error.validationErrors,
        });
      }
      console.error("Contact email submission failed:", {
        code: error?.code,
        message: error?.message,
      });
      return jsonResponse(response, 500, {
        message: "We could not process your enquiry right now. Please try again.",
      });
    }
  };
}

export default createContactHandler();
