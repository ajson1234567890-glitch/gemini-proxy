export default async function handler(req, res) {
  const host = "generativelanguage" + ".googleapis.com";
  const url = new URL(req.url, "http://localhost");
  const upstream = new URL(url.pathname + url.search, "https://" + host);

  const headers = {};
  if (req.headers["content-type"]) {
    headers["content-type"] = req.headers["content-type"];
  }
  if (req.headers["x-goog-api-key"]) {
    headers["x-goog-api-key"] = req.headers["x-goog-api-key"];
  }

  const init = { method: req.method, headers };
  if (req.method !== "GET" && req.method !== "HEAD") {
    init.body = typeof req.body === "string" ? req.body : JSON.stringify(req.body || {});
  }

  const resp = await fetch(upstream.toString(), init);
  const text = await resp.text();
  res.status(resp.status);
  res.setHeader("content-type", resp.headers.get("content-type") || "application/json");
  res.send(text);
}

