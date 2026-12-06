const ALLOWED_PARAMS = ["s", "i", "t", "y", "type", "page", "plot"];

export default async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET");
    return response.status(405).json({ Response: "False", Error: "Method not allowed." });
  }

  const apiKey = process.env.OMDB_API_KEY;
  if (!apiKey) {
    return response.status(503).json({
      Response: "False",
      Error: "OMDb is not configured yet. Add OMDB_API_KEY in the Vercel project settings, then redeploy.",
    });
  }

  const params = new URLSearchParams({ apikey: apiKey, r: "json" });
  for (const name of ALLOWED_PARAMS) {
    const value = request.query?.[name];
    if (typeof value === "string" && value.trim()) params.set(name, value.trim());
  }
  if (!params.has("s") && !params.has("i") && !params.has("t")) {
    return response.status(400).json({ Response: "False", Error: "Provide a movie search term or IMDb ID." });
  }

  try {
    const upstream = await fetch(`https://www.omdbapi.com/?${params}`);
    const data = await upstream.json();
    return response.status(upstream.ok ? 200 : upstream.status).json(data);
  } catch {
    return response.status(502).json({ Response: "False", Error: "Could not reach OMDb. Please try again." });
  }
}
