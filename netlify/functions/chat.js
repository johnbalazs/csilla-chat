export async function handler(event) {
  if (event.httpMethod === "OPTIONS") {
    return { statusCode: 204, headers: { "Access-Control-Allow-Origin": "*" }, body: "" };
  }
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return { statusCode: 500, body: JSON.stringify({ error: "Hiányzik a GEMINI_API_KEY" }) };
  }
  const body = JSON.parse(event.body || "{}");
  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`;
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ contents: body.contents || [{ role: "user", parts: [{ text: body.message || "" }] }] })
  });
  const data = await res.json();
  const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("") || "";
  return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reply }) };
}
