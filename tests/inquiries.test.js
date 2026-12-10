import test from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { inquiryOptions } from "../src/data/inquiryOptions.js";
import { products, productImages } from "../src/data/products.js";
import { servicesData } from "../src/data/services.js";
import { getEmailContent, normalizeInquiry } from "../api/inquiries.js";

const validInquiry = {
  fullName: "Asha Rao",
  email: "asha@example.com",
  phone: "+91 98765 43210",
  address: "Plot 14, Hyderabad, Telangana 500001",
  productService: inquiryOptions[0].value,
  message: "We need a 20,000 sq. ft. warehouse with a clear-span roof.",
};

test("normalizes valid inquiry details and resolves a listed product or service", () => {
  const inquiry = normalizeInquiry({
    ...validInquiry,
    fullName: "  Asha Rao  ",
  });

  assert.equal(inquiry.fullName, "Asha Rao");
  assert.equal(inquiry.productServiceLabel, inquiryOptions[0].label);
});

test("rejects malformed email addresses and phone numbers", () => {
  assert.throws(
    () => normalizeInquiry({ ...validInquiry, email: "not-an-email" }),
    (error) => error.statusCode === 400 && "email" in error.validationErrors,
  );
  assert.throws(
    () => normalizeInquiry({ ...validInquiry, phone: "12345" }),
    (error) => error.statusCode === 400 && "phone" in error.validationErrors,
  );
});

test("rejects missing addresses and product or service values outside the catalog", () => {
  assert.throws(
    () => normalizeInquiry({ ...validInquiry, address: "" }),
    (error) => error.statusCode === 400 && "address" in error.validationErrors,
  );
  assert.throws(
    () => normalizeInquiry({ ...validInquiry, productService: "unlisted-option" }),
    (error) => error.statusCode === 400 && "productService" in error.validationErrors,
  );
});

test("builds complete customer and company emails with escaped inquiry values", () => {
  const inquiry = normalizeInquiry({
    ...validInquiry,
    fullName: "Asha <Rao>",
    message: "We need a secure warehouse & loading area.",
  });
  const customerEmail = getEmailContent("customer", inquiry);
  const companyEmail = getEmailContent("company", inquiry);

  assert.equal(customerEmail.subject, "Thank You for Your Inquiry – GB Solutions");
  assert.equal(companyEmail.subject, "New Customer Inquiry Received – GB Solutions");
  for (const value of [
    inquiry.fullName,
    inquiry.email,
    inquiry.phone,
    inquiry.address,
    inquiry.productServiceLabel,
    inquiry.message,
  ]) {
    assert.ok(customerEmail.text.includes(value));
    assert.ok(companyEmail.text.includes(value));
  }
  assert.ok(customerEmail.html.includes("Asha &lt;Rao&gt;"));
  assert.ok(companyEmail.html.includes("Customer Information"));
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
  assert.ok(images.every((image) => existsSync(new URL(`../public${image}`, import.meta.url))));
  assert.equal(new Set(images).size, images.length);
});
