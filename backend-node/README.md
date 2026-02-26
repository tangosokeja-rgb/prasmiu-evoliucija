# backend-node — Strateginis prasmių konsultantas (OpenAI API)

GitHub Pages neturi serverio, todėl chat API turi veikti atskirai.

## 1) Diegimas
```bash
cd backend-node
npm i
cp .env.example .env
```

Į `.env` įrašyk:
- `OPENAI_API_KEY=...`
- (optional) `PORT=8787`
- (optional) `ALLOWED_ORIGIN=https://tavo-github-pages-url` (CORS)

## 2) Paleidimas lokaliai
```bash
npm run dev
```
API bus: `http://localhost:8787/api/chat`

Tada `index.html` (optional) nustatyk:
```html
<script>
  window.CHAT_API_URL = "http://localhost:8787/api/chat";
</script>
```

## 3) Pastaba
API raktas **niekada** neturi būti front-end'e (GitHub Pages). Laikyk jį tik server-side.
