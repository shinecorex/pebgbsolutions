import { products } from "./products.js";
import { servicesData } from "./services.js";

export const inquiryOptions = [
  ...servicesData.map((service) => ({
    value: `service:${service.slug}`,
    label: service.title,
  })),
  ...Object.keys(products).map((category) => ({
    value: `product:${category}`,
    label: category,
  })),
];
