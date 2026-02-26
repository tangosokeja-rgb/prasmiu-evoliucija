import express from "express";
import cors from "cors";

const app = express();
app.use(express.json({ limit: "1mb" }));

const allowedOrigin = process.env.ALLOWED_ORIGIN || "*";
app.use(cors({
  origin: allowedOrigin,
  methods: ["POST","GET","OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"]
}));

const PORT = process.env.PORT || 8787;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const TOPIC_DESCRIPTION = `You only answer questions related to: “Prasmių evoliucija”, human–AI balance, neuroplasticity / neuro-lankstumas, emotional intelligence, mindfulness (“here and now”), attention management, screen hygiene, and meaning-making in the digital age.`;

const TOPIC_KEYWORDS = [
  "prasmi", "evoliuc", "dirbtin", "di", "ai",
  "neuro", "lankst", "neuroplast",
  "emoc", "intelekt",
  "čia", "cia", "dabar", "mindfulness", "dėmes", "demes",
  "ekran", "balans", "harmon", "tyla", "kūryb", "kuryb"
];

function isOnTopic(text=""){
  const t = text.toLowerCase();
  if (t.trim().length < 4) return false;
  return TOPIC_KEYWORDS.some(k => t.includes(k));
}

function refusal(){
  return `Aš esu Strateginis prasmių konsultantas, todėl atsakau tik į „Prasmių evoliucijos“ temą (žmogaus–DI balansas, neuro lankstumas, emocinis intelektas, buvimas „čia ir dabar“).\n\nPavyzdžiai, ką gali paklausti:\n• Kas yra neuro lankstumas?\n• Kaip lavinti emocinį intelektą DI amžiuje?\n• Kaip išlaikyti balansą su technologijomis?`;
}

app.get("/health", (_, res) => res.json({ ok: true }));

app.post("/api/chat", async (req, res) => {
  try{
    const question = (req.body?.question || "").toString().trim();
    if (!question) return res.status(400).json({ error: "Missing question" });

    if (!isOnTopic(question)) {
      return res.json({ answer: refusal(), refused: true });
    }

    if (!OPENAI_API_KEY) {
      return res.status(500).json({ error: "Missing OPENAI_API_KEY on server" });
    }

    const system = [
      `You are “Strateginis prasmių konsultantas”.`,
      `Respond in Lithuanian.`,
      TOPIC_DESCRIPTION,
      `If the user asks anything outside these topics, politely refuse and suggest 2–3 example questions that match the allowed topics.`,
      `Keep answers clear, practical, and concise. Prefer bullet points when helpful.`
    ].join(" ");

    const payload = {
      model: process.env.OPENAI_MODEL || "gpt-4o-mini",
      messages: [
        { role: "system", content: system },
        { role: "user", content: question }
      ],
      temperature: 0.4
    };

    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type":"application/json",
        "Authorization": `Bearer ${OPENAI_API_KEY}`
      },
      body: JSON.stringify(payload)
    });

    if (!r.ok){
      const t = await r.text().catch(() => "");
      return res.status(502).json({ error: `OpenAI error ${r.status}: ${t}` });
    }

    const data = await r.json();
    const answer = data?.choices?.[0]?.message?.content?.trim() || "Atsiprašau, nepavyko sugeneruoti atsakymo.";
    res.json({ answer });

  } catch (err){
    res.status(500).json({ error: String(err?.message || err) });
  }
});

app.listen(PORT, () => {
  console.log(`backend-node running on http://localhost:${PORT}`);
});
