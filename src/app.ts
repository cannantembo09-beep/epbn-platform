import { createServer } from "node:http";

export function createApp() {
  return createServer((request, response) => {
    if (request.method !== "GET") {
      response.writeHead(405, {
        Allow: "GET",
        "Content-Type": "application/json; charset=utf-8",
      });
      response.end(JSON.stringify({ error: "Method not allowed" }));
      return;
    }

    if (request.url !== "/health") {
      response.writeHead(404, { "Content-Type": "application/json; charset=utf-8" });
      response.end(JSON.stringify({ error: "Not found" }));
      return;
    }

    response.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    response.end(JSON.stringify({ status: "ok" }));
  });
}
