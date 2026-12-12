export default async function handler(req, res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") return res.status(200).end();

  const apiKey = process.env.GROQ_API_KEY;
  if (req.method === "GET") {
    return res.status(200).json({ configured: Boolean(apiKey), provider: "Groq", model: "llama-3.3-70b-versatile" });
  }
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (!apiKey) return res.status(503).json({ error: "GROQ_API_KEY is not set in Vercel Environment Variables." });

  try {
    const body = typeof req.body === "string" ? JSON.parse(req.body || "{}") : (req.body || {});
    const prompt = String(body.prompt || "").trim();
    if (!prompt) return res.status(400).json({ error: "Missing prompt" });

    const models = ["llama-3.3-70b-versatile", "llama-3.1-8b-instant"];
    let lastErr = "";
    for (const model of models) {
      const groqRes = await fetch("https://api.groq.com/openai/v1/chat/completions", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Authorization": `Bearer ${apiKey}` },
        body: JSON.stringify({
          model,
          messages: [
            { role: "system", content: "You are a helpful, accurate Spanish language tutor inside HablaFlow. Answer clearly from uploaded files when provided, and also answer general Spanish questions like Gemini or ChatGPT." },
            { role: "user", content: prompt }
          ],
          temperature: 0.5,
          max_tokens: 1000
        })
      });
      if (groqRes.ok) {
        const data = await groqRes.json();
        return res.status(200).json({ text: data?.choices?.[0]?.message?.content || "", provider: "Groq", model });
      }
      lastErr = await groqRes.text();
    }
    return res.status(502).json({ error: "Groq API error", details: lastErr.slice(0, 300) });
  } catch (err) {
    return res.status(500).json({ error: "Server error", details: String(err?.message || err) });
  }
}
