import "server-only";

// Server-only Firecrawl helper. The key comes from .env.local and never reaches the browser:
// importing this file from a client component fails the build.
// The pages read static data from data/products.ts; use this to refresh that data.

export async function scrapeMarkdown(url: string): Promise<string> {
  const apiKey = process.env.FIRECRAWL_API_KEY;
  if (!apiKey) throw new Error("FIRECRAWL_API_KEY is not set in .env.local");

  const res = await fetch("https://api.firecrawl.dev/v2/scrape", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({ url, formats: ["markdown"], onlyMainContent: true }),
    cache: "force-cache",
  });
  if (!res.ok) throw new Error(`Firecrawl scrape failed: ${res.status}`);

  const json = (await res.json()) as { data?: { markdown?: string } };
  return json.data?.markdown ?? "";
}
