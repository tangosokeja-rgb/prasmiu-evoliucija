# PRASMIŲ EVOLIUCIJA — Landing Page (GitHub Pages) + Chat API

Šitas projektas paruoštas taip, kad **front-end** būtų publikuojamas per **GitHub Pages**, o **chat API** veiktų per atskirą serverį (Node) – nes GitHub Pages yra statinis hostingas (be backend).

## 1) Failai į /assets

Įkelk savo failus į `assets/`.

Rekomenduojami pavadinimai (be LT raidžių ir tarpų):
- `ivadas.mp3`
- `prasmiu-evoliucija.mp3`
- `ivadas.mp4`
- `prasmiu-evoliucija.mp4`
- `ivado-prof-ledi.png`
- `profesore-ledi.png`
- `hope.jpg`
- `galactic-data-analyst-hope.png`

Tu nurodei, kad turi tokius pavadinimus:
- Audio: `Įvadas.mp3`, `Prasmių evoliucija.mp3`
- Video: `ĮVADAS.mp4`, `Prasmių_evoliucija.mp4`

➡️ `index.html` jau turi **kelis <source> variantus**, todėl dažnai suveiks ir su tavo pavadinimais.
Jei vis tiek nerodo – pervadink į rekomenduojamus (lengviausia ir patikimiausia GitHub Pages).

## 2) Paleidimas lokaliai (kad patikrintum)

- Cursor / VSCode Live Server extension **arba**
- `python -m http.server 5173` (komandų eilutėje)

Atverk: http://localhost:5173

## 3) Publikavimas per GitHub Pages

1. Sukurk repo GitHub’e
2. Įkelk visą šio katalogo turinį
3. GitHub → Settings → Pages:
   - Deploy from a branch
   - Branch: `main` / root

## 4) Chat API (OpenAI) – Node backend

Eik į `backend-node/README.md` ir atlik:
- `npm i`
- susikurk `.env` su `OPENAI_API_KEY=...`
- `npm run dev`

Jei deploy’insi API į internetą, tada `index.html` gali pridėti:
```html
<script>
  window.CHAT_API_URL = "https://tavo-api-domenas.com/api/chat";
</script>
```

## 5) Google Docs (RAG) – optional v2

Žr. `rag/README.md`.
