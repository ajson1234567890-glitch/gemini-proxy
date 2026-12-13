export default async (request) => {
  const host = "generativelanguage" + ".googleapis.com";
  const incoming = new URL(request.url);
  const path = incoming.pathname.replace(/^\/\.netlify\/functions\/proxy/, "") || "/";
  const upstream = new URL(path + incoming.search, "https://" + host);

  const headers = new Headers();
  const contentType = request.headers.get("content-type");
  if (contentType) headers.set("content-type", contentType);
  const apiKey = request.headers.get("x-goog-api-key");
  if (apiKey) headers.set("x-goog-api-key", apiKey);

  const init = { method: request.method, headers };
  if (request.method !== "GET" && request.method !== "HEAD") {
    init.body = await request.arrayBuffer();
  }

  const resp = await fetch(upstream.toString(), init);
  return new Response(resp.body, {
    status: resp.status,
    headers: {
      "content-type": resp.headers.get("content-type") || "application/json",
    },
  });
};

export const config = {
  path: "/v1beta/*",
};
