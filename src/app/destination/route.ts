import { readFileSync } from "node:fs";
import { join } from "node:path";

// Served as a standalone HTML page, built once at build time.
export const dynamic = "force-static";

const html = readFileSync(
  join(process.cwd(), "src/app/destination/destination.html"),
  "utf8",
);

export function GET() {
  return new Response(html, {
    headers: { "content-type": "text/html; charset=utf-8" },
  });
}
