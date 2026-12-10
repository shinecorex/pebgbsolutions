import { Buffer } from "node:buffer";
import { MongoClient } from "mongodb";
import nodemailer from "nodemailer";
import process from "node:process";
import { inquiryOptions } from "../src/data/inquiryOptions.js";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const STALE_DELIVERY_MS = 2 * 60 * 1000;

let collectionPromise;
let transporter;

export function normalizeInquiry(input) {
  const values = {
    fullName: typeof input?.fullName === "string" ? input.fullName.trim() : "",
    email: typeof input?.email === "string" ? input.email.trim() : "",
    phone: typeof input?.phone === "string" ? input.phone.trim() : "",
    address: typeof input?.address === "string" ? input.address.trim() : "",
    productService:
      typeof input?.productService === "string"
        ? input.productService.trim()
        : "",
    message: typeof input?.message === "string" ? input.message.trim() : "",
  };
  const errors = {};

  if (values.fullName.length < 2 || values.fullName.length > 120) {
    errors.fullName = "Enter a name between 2 and 120 characters.";
  }
  if (values.email.length > 254 || !EMAIL_PATTERN.test(values.email)) {
    errors.email = "Enter a valid email address.";
  }
  const phoneDigits = values.phone.replace(/\D/g, "");
  if (!/^[0-9+\s()-]+$/.test(values.phone) || phoneDigits.length < 8 || phoneDigits.length > 15) {
    errors.phone = "Enter a phone number containing 8 to 15 digits.";
  }
  if (values.address.length < 5 || values.address.length > 500) {
    errors.address = "Enter an address between 5 and 500 characters.";
  }
  if (!inquiryOptions.some((option) => option.value === values.productService)) {
    errors.productService = "Select a valid product or service.";
  }
  if (values.message.length < 10 || values.message.length > 5000) {
    errors.message = "Enter requirements between 10 and 5,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    const error = new Error("Please correct the highlighted inquiry details.");
    error.statusCode = 400;
    error.validationErrors = errors;
    throw error;
  }

  return {
    ...values,
    productServiceLabel: inquiryOptions.find(
      (option) => option.value === values.productService,
    ).label,
  };
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => {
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

export function getEmailContent(kind, inquiry) {
  const customerEmail = kind === "customer";
  const subject = customerEmail
    ? "Thank You for Your Inquiry – GB Solutions"
    : "New Customer Inquiry Received – GB Solutions";
  const greeting = customerEmail
    ? `Dear ${inquiry.fullName},`
    : "Hello Team,";
  const introduction = customerEmail
    ? "Thank you for reaching out to GB Solutions! We have successfully received your inquiry. Below are the details you submitted through our website."
    : "A new customer inquiry has been submitted through the GB Solutions website.";
  const closing = customerEmail
    ? "Our team has received your request and will carefully review your requirements. One of our representatives will contact you soon to discuss your requirements and assist you further. We appreciate your interest in GB Solutions."
    : "Please review the inquiry and contact the customer as soon as possible. This is an automated notification from the GB Solutions website.";
  const signoff = customerEmail
    ? "Best Regards,<br>GB Solutions Team"
    : "Regards,<br>GB Solutions System";
  const detailsTitle = customerEmail ? "Your Inquiry Details" : "Customer Information";
  const rows = [
    ["Name", inquiry.fullName],
    ["Email", inquiry.email],
    ["Phone Number", inquiry.phone],
    ["Address", inquiry.address],
    ["Product / Service", inquiry.productServiceLabel],
    ["Requirements", inquiry.message],
  ];
  const text = [
    greeting,
    "",
    introduction,
    "",
    detailsTitle,
    ...rows.map(([label, value]) => `${label}: ${value}`),
    "",
    closing,
    "",
    signoff.replace("<br>", "\n"),
  ].join("\n");
  const htmlRows = rows
    .map(
      ([label, value]) => `
        <tr>
          <th align="left" valign="top" style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#475569;font-size:13px;width:150px;">${escapeHtml(label)}</th>
          <td style="padding:10px 12px;border-bottom:1px solid #e5e7eb;color:#172033;font-size:14px;white-space:pre-wrap;overflow-wrap:anywhere;">${escapeHtml(value)}</td>
        </tr>`,
    )
    .join("");

  const html = `<!doctype html>
    <html lang="en">
      <head><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
      <body style="margin:0;padding:24px 12px;background:#f1f5f9;font-family:Arial,Helvetica,sans-serif;color:#172033;">
        <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;">
          <tr><td style="padding:24px 28px;background:#101c2c;color:#ffffff;font-size:18px;font-weight:700;">GB Solutions</td></tr>
          <tr><td style="padding:28px;">
            <p style="margin:0 0 16px;font-size:15px;line-height:1.6;">${escapeHtml(greeting)}</p>
            <p style="margin:0 0 22px;font-size:14px;line-height:1.7;color:#334155;">${escapeHtml(introduction)}</p>
            <h2 style="margin:0 0 12px;font-size:16px;color:#101c2c;">${detailsTitle}</h2>
            <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="border-collapse:collapse;border:1px solid #e5e7eb;">${htmlRows}</table>
            <p style="margin:22px 0 16px;font-size:14px;line-height:1.7;color:#334155;">${escapeHtml(closing)}</p>
            <p style="margin:0;font-size:14px;line-height:1.7;color:#334155;">${signoff}</p>
          </td></tr>
        </table>
      </body>
    </html>`;

  return { subject, text, html };
}

async function getInquiryCollection() {
  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is not configured.");
  }

  if (!collectionPromise) {
    const client = new MongoClient(process.env.MONGODB_URI, {
      serverSelectionTimeoutMS: 10000,
    });
    collectionPromise = client
      .connect()
      .then(async () => {
        const collection = client
          .db(process.env.MONGODB_DB || "gbsolutions")
          .collection("inquiries");
        await collection.createIndex({ idempotencyKey: 1 }, { unique: true });
        return collection;
      })
      .catch((error) => {
        collectionPromise = null;
        throw error;
      });
  }

  return collectionPromise;
}

function getTransporter() {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS } = process.env;
  const port = Number(SMTP_PORT);
  if (
    !SMTP_HOST ||
    !SMTP_PORT ||
    !SMTP_USER ||
    !SMTP_PASS ||
    !Number.isInteger(port) ||
    port < 1 ||
    port > 65535
  ) {
    throw new Error("SMTP configuration is incomplete or invalid.");
  }

  if (!transporter) {
    transporter = nodemailer.createTransport({
      host: SMTP_HOST,
      port,
      secure: port === 465,
      auth: { user: SMTP_USER, pass: SMTP_PASS },
      connectionTimeout: 10000,
      greetingTimeout: 10000,
      socketTimeout: 20000,
    });
  }

  return transporter;
}

function getDeliverySummary(inquiry) {
  return {
    customer: {
      status: inquiry.delivery.customer.status,
      attempts: inquiry.delivery.customer.attempts,
    },
    company: {
      status: inquiry.delivery.company.status,
      attempts: inquiry.delivery.company.attempts,
    },
  };
}

async function attemptDelivery(collection, inquiry, kind) {
  const deliveryPath = `delivery.${kind}`;
  const now = new Date();
  const claim = await collection.updateOne(
    {
      _id: inquiry._id,
      $or: [
        { [`${deliveryPath}.status`]: { $in: ["pending", "failed"] } },
        {
          [`${deliveryPath}.status`]: "sending",
          [`${deliveryPath}.sendingAt`]: {
            $lt: new Date(now.getTime() - STALE_DELIVERY_MS),
          },
        },
      ],
    },
    {
      $set: {
        [`${deliveryPath}.status`]: "sending",
        [`${deliveryPath}.sendingAt`]: now,
        updatedAt: now,
      },
      $inc: { [`${deliveryPath}.attempts`]: 1 },
      $unset: { [`${deliveryPath}.lastError`]: "" },
    },
  );
  if (claim.modifiedCount !== 1) return;

  try {
    const from = process.env.SMTP_FROM_EMAIL;
    const companyRecipient = process.env.COMPANY_RECEIVER_EMAIL;
    if (!from || !EMAIL_PATTERN.test(from)) {
      throw new Error("SMTP_FROM_EMAIL is missing or invalid.");
    }
    if (
      kind === "company" &&
      (!companyRecipient || !EMAIL_PATTERN.test(companyRecipient))
    ) {
      throw new Error("COMPANY_RECEIVER_EMAIL is missing or invalid.");
    }

    const recipient = kind === "customer" ? inquiry.email : companyRecipient;
    const content = getEmailContent(kind, inquiry);
    const result = await getTransporter().sendMail({
      from: { name: "GB Solutions", address: from },
      to: recipient,
      ...(kind === "company" ? { replyTo: inquiry.email } : {}),
      subject: content.subject,
      text: content.text,
      html: content.html,
    });
    const accepted = (result.accepted || []).some((address) => {
      const acceptedAddress =
        typeof address === "string" ? address : address?.address;
      return acceptedAddress?.toLowerCase() === recipient.toLowerCase();
    });
    if (!accepted) {
      throw new Error("The SMTP server did not accept the recipient.");
    }
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Unknown email delivery error.";
    await collection.updateOne(
      { _id: inquiry._id, [`${deliveryPath}.status`]: "sending" },
      {
        $set: {
          [`${deliveryPath}.status`]: "failed",
          [`${deliveryPath}.failedAt`]: new Date(),
          [`${deliveryPath}.lastError`]: message.slice(0, 500),
          updatedAt: new Date(),
        },
      },
    );
    console.error(
      `Inquiry ${inquiry._id.toString()} ${kind} email attempt failed: ${message}`,
    );
    return;
  }

  await collection.updateOne(
    { _id: inquiry._id, [`${deliveryPath}.status`]: "sending" },
    {
      $set: {
        [`${deliveryPath}.status`]: "sent",
        [`${deliveryPath}.acceptedAt`]: new Date(),
        updatedAt: new Date(),
      },
      $unset: { [`${deliveryPath}.lastError`]: "" },
    },
  );
}

function jsonResponse(response, status, body) {
  response.status(status).setHeader("Content-Type", "application/json");
  response.end(JSON.stringify(body));
}

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return jsonResponse(response, 405, { message: "Method not allowed." });
  }

  const origin = request.headers.origin;
  const requestHost =
    request.headers["x-forwarded-host"] || request.headers.host;
  if (origin && requestHost) {
    try {
      if (new URL(origin).host.toLowerCase() !== String(requestHost).toLowerCase()) {
        return jsonResponse(response, 403, { message: "Request origin is not allowed." });
      }
    } catch {
      return jsonResponse(response, 403, { message: "Request origin is not allowed." });
    }
  }

  if (!request.headers["content-type"]?.includes("application/json")) {
    return jsonResponse(response, 415, { message: "Expected a JSON request." });
  }

  const idempotencyKey = request.headers["idempotency-key"];
  if (typeof idempotencyKey !== "string" || !UUID_PATTERN.test(idempotencyKey)) {
    return jsonResponse(response, 400, { message: "A valid submission key is required." });
  }

  let input = request.body;
  if (typeof input === "string") {
    try {
      input = JSON.parse(input);
    } catch {
      return jsonResponse(response, 400, { message: "Invalid JSON request." });
    }
  }
  if (
    !input ||
    typeof input !== "object" ||
    Array.isArray(input) ||
    Buffer.byteLength(JSON.stringify(input), "utf8") > 16000
  ) {
    return jsonResponse(response, 400, { message: "Invalid inquiry request." });
  }

  let inquiry;
  try {
    inquiry = normalizeInquiry(input);
  } catch (error) {
    return jsonResponse(response, error.statusCode || 400, {
      message: error.message,
      errors: error.validationErrors,
    });
  }

  let collection;
  let record;
  let created = false;
  try {
    collection = await getInquiryCollection();
    record = await collection.findOne({ idempotencyKey });

    if (record) {
      const storedInquiry = { ...record };
      delete storedInquiry.productServiceLabel;
      if (
        ["fullName", "email", "phone", "address", "productService", "message"].some(
          (field) => storedInquiry[field] !== inquiry[field],
        )
      ) {
        return jsonResponse(response, 409, {
          message: "This submission key is already associated with different details.",
        });
      }
    } else {
      const createdAt = new Date();
      const newRecord = {
        ...inquiry,
        idempotencyKey,
        createdAt,
        updatedAt: createdAt,
        delivery: {
          customer: { status: "pending", attempts: 0 },
          company: { status: "pending", attempts: 0 },
        },
      };
      try {
        const insert = await collection.insertOne(newRecord);
        record = { ...newRecord, _id: insert.insertedId };
        created = true;
      } catch (error) {
        if (error.code !== 11000) throw error;
        record = await collection.findOne({ idempotencyKey });
        if (!record) throw error;
        if (
          ["fullName", "email", "phone", "address", "productService", "message"].some(
            (field) => record[field] !== inquiry[field],
          )
        ) {
          return jsonResponse(response, 409, {
            message: "This submission key is already associated with different details.",
          });
        }
      }
    }

    await Promise.all([
      attemptDelivery(collection, record, "customer"),
      attemptDelivery(collection, record, "company"),
    ]);

    const updatedRecord = await collection.findOne({ _id: record._id });
    return jsonResponse(response, created ? 201 : 200, {
      message: "Your inquiry has been saved.",
      delivery: getDeliverySummary(updatedRecord),
    });
  } catch (error) {
    console.error(
      `Inquiry submission failed${inquiry ? ` for ${idempotencyKey}` : ""}:`,
      error,
    );
    if (record && collection) {
      try {
        record = (await collection.findOne({ _id: record._id })) || record;
      } catch (statusError) {
        console.error(
          `Could not read delivery status for inquiry ${record._id.toString()}:`,
          statusError,
        );
      }
      return jsonResponse(response, 202, {
        message:
          "Your inquiry was saved, but email delivery status could not be confirmed. You can safely retry.",
        saved: true,
        delivery: getDeliverySummary(record),
      });
    }
    return jsonResponse(response, 500, {
      message: "We could not save your inquiry right now. Please try again.",
    });
  }
}
