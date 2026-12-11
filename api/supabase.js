const TABLES = new Set(["trade_history", "trade_plans"]);

function response(res, status, body) {
  res.status(status).setHeader("Content-Type", "application/json; charset=utf-8").end(JSON.stringify(body));
}

module.exports = async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return response(res, 405, { error: "Method not allowed" });
  }

  const table = String(req.query?.table || "");
  if (!TABLES.has(table)) return response(res, 400, { error: "Invalid table" });

  const base = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_PUBLISHABLE_KEY;
  if (!base || !key) return response(res, 503, { error: "Cloud sync is not configured" });

  const url = new URL(`/rest/v1/${table}`, base);
  const headers = { apikey: key, Accept: "application/json" };
  let body;
  if (req.method === "GET") {
    url.searchParams.set("select", "*");
    url.searchParams.set("limit", "1000");
  } else {
    if (!Array.isArray(req.body) || req.body.length > 300) return response(res, 400, { error: "Expected up to 300 rows" });
    headers["Content-Type"] = "application/json";
    headers.Prefer = "resolution=ignore-duplicates,return=minimal";
    body = JSON.stringify(req.body);
  }

  try {
    const result = await fetch(url, { method: req.method, headers, body });
    const text = await result.text();
    if (!result.ok) return response(res, result.status, { error: "Supabase request failed", detail: text.slice(0, 500) });
    res.status(result.status);
    if (!text) return res.end();
    res.setHeader("Content-Type", "application/json; charset=utf-8");
    return res.end(text);
  } catch (error) {
    console.error("Supabase proxy error:", error);
    return response(res, 502, { error: "Cloud sync unavailable" });
  }
};
