import emailjs from "@emailjs/browser";
import { inquiryOptions } from "../data/inquiryOptions.js";

const viteEnv = import.meta.env || {};

export const emailJsConfig = {
  serviceId: viteEnv.VITE_EMAILJS_SERVICE_ID || "",
  publicKey: viteEnv.VITE_EMAILJS_PUBLIC_KEY || "",
  companyTemplateId: viteEnv.VITE_EMAILJS_COMPANY_TEMPLATE_ID || "",
  customerTemplateId: viteEnv.VITE_EMAILJS_CUSTOMER_TEMPLATE_ID || "",
};

function isConfigured(value) {
  return typeof value === "string" && value.length > 0 && !value.startsWith("YOUR_");
}

export function createTemplateParams(contact, submittedAt = new Date()) {
  const selectedService = inquiryOptions.find(
    (option) => option.value === contact.service,
  );
  if (!selectedService) {
    throw new Error("Select a valid product or service.");
  }

  const address = contact.address.trim();
  const message = contact.message.trim();

  return {
    customer_name: contact.fullName.trim(),
    customer_email: contact.email.trim(),
    customer_phone: contact.phone.trim(),
    company_name: contact.companyName.trim() || "Not provided",
    service: selectedService.label,
    subject: contact.subject.trim(),
    message: address
      ? `${message}\n\nAddress / Project Site: ${address}`
      : message,
    submission_date: new Intl.DateTimeFormat("en-IN", {
      dateStyle: "long",
      timeStyle: "long",
      timeZone: "Asia/Kolkata",
    }).format(submittedAt),
  };
}

export async function sendEnquiryEmails(
  templateParams,
  {
    companyAlreadySent = false,
    customerAlreadySent = false,
    onCompanySent = () => {},
    onCustomerSent = () => {},
    sendEmail = emailjs.send,
    config = emailJsConfig,
  } = {},
) {
  const requiredValues = [
    config.serviceId,
    config.publicKey,
    config.companyTemplateId,
    config.customerTemplateId,
  ];
  if (!requiredValues.every(isConfigured)) {
    const error = new Error("EmailJS is not configured.");
    error.code = "EMAILJS_NOT_CONFIGURED";
    throw error;
  }

  let companySent = companyAlreadySent;
  let customerSent = customerAlreadySent;
  const failures = {};

  if (!companySent) {
    try {
      await sendEmail(
        config.serviceId,
        config.companyTemplateId,
        templateParams,
        { publicKey: config.publicKey },
      );
      companySent = true;
      onCompanySent();
    } catch (error) {
      companySent = false;
      failures.company = error;
    }
  }

  if (!customerSent) {
    try {
      await sendEmail(
        config.serviceId,
        config.customerTemplateId,
        templateParams,
        { publicKey: config.publicKey },
      );
      customerSent = true;
      onCustomerSent();
    } catch (error) {
      customerSent = false;
      failures.customer = error;
    }
  }

  if (!companySent || !customerSent) {
    const error = new Error("One or more enquiry emails could not be sent.");
    error.code = "EMAILJS_DELIVERY_FAILED";
    error.delivery = { companySent, customerSent };
    error.failures = failures;
    throw error;
  }
}
