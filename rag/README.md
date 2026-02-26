# RAG (Google Docs) — optional v2

Šitas aplankas yra papildomas („wow“). Minimaliai užduočiai dažnai užtenka:
- teminis filtras + OpenAI atsakymai (be RAG)

Jei nori RAG (AI agentas ima info iš Google Docs):
1) Google Docs API: nuskaityti dokumento tekstą
2) Suskaidyti į chunk'us
3) Sugeneruoti embeddings
4) Saugoti vektorius (pvz. Supabase/Pinecone/FAISS)
5) Užklausa → panašiausi chunk'ai → pridėti į promptą kaip kontekstą

Jei norėsi, galiu pritaikyti pilną RAG implementaciją pagal tavo pasirinktą platformą.
