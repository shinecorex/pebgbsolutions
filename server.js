import { fileURLToPath } from "node:url";
import path from "node:path";
import process from "node:process";
import express from "express";
import contactHandler from "./api/contact.js";

const app = express();
const distDirectory = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "dist",
);

app.disable("x-powered-by");

app.options("/api/contact", contactHandler);
app.post(
  "/api/contact",
  express.json({ limit: "16kb" }),
  (request, response, next) => {
    Promise.resolve(contactHandler(request, response)).catch(next);
  },
);

app.use(express.static(distDirectory));
app.use((request, response, next) => {
  if (request.method === "GET" && request.accepts("html")) {
    return response.sendFile(path.join(distDirectory, "index.html"));
  }
  return next();
});

app.use((error, request, response, next) => {
  void next;
  if (error?.status === 400 || error?.status === 413) {
    return response.status(error.status).json({
      message:
        error.status === 413
          ? "The request is too large."
          : "The request contains invalid JSON.",
    });
  }
  console.error("Hostinger server request failed:", error);
  return response.status(500).json({
    message: "We could not process your request right now.",
  });
});

const isMainModule =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMainModule) {
  const port = Number(process.env.PORT) || 3000;
  app.listen(port, "0.0.0.0", () => {
    console.log(`GB Solutions server listening on port ${port}`);
  });
}

export default app;
