// PRASMIŲ EVOLIUCIJA — app.js
document.getElementById("year").textContent = new Date().getFullYear();

const fab = document.getElementById("fab");
const chat = document.getElementById("chat");
const closeChat = document.getElementById("closeChat");
const openChatFromTeam = document.getElementById("openChatFromTeam");
const openChatFromFooter = document.getElementById("openChatFromFooter");

const chatBody = document.getElementById("chatBody");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chips = document.getElementById("chips");

function openChat(){
  chat.classList.add("is-open");
  setTimeout(() => chatInput.focus(), 80);
  if (chatBody.childElementCount === 0){
    addBotMsg(
      "Labas! Esu Strateginis prasmių konsultantas. Atsakau tik į „Prasmių evoliucijos“ temą (neuro lankstumas, emocinis intelektas, „čia ir dabar“, žmogaus–DI balansas)."
    );
  }
}
function closeChatUi(){ chat.classList.remove("is-open"); }

fab.addEventListener("click", openChat);
closeChat.addEventListener("click", closeChatUi);
openChatFromTeam?.addEventListener("click", openChat);
openChatFromFooter?.addEventListener("click", (e) => { e.preventDefault(); openChat(); });

chips.addEventListener("click", (e) => {
  const btn = e.target.closest(".chip");
  if (!btn) return;
  const q = btn.getAttribute("data-q");
  chatInput.value = q;
  chatInput.focus();
});

// Client-side topic guard
const TOPIC_KEYWORDS = [
  "prasmi", "evoliuc", "dirbtin", "di", "ai",
  "neuro", "lankst", "neuroplast",
  "emoc", "intelekt",
  "čia", "cia", "dabar", "mindfulness", "dėmes", "demes",
  "ekran", "balans", "harmon", "tyla", "kūryb", "kuryb"
];
function isOnTopic(text){
  const t = (text || "").toLowerCase();
  if (t.trim().length < 4) return false;
  return TOPIC_KEYWORDS.some(k => t.includes(k));
}

function addMsg(text, who){
  const el = document.createElement("div");
  el.className = `msg msg--${who}`;
  el.textContent = text;
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
  return el;
}
function addUserMsg(text){ return addMsg(text, "user"); }
function addBotMsg(text){
  const el = addMsg(text, "bot");
  const meta = document.createElement("div");
  meta.className = "msg__meta";
  meta.textContent = "Strateginis prasmių konsultantas";
  el.appendChild(meta);
  return el;
}
function addTyping(){
  const el = document.createElement("div");
  el.className = "msg msg--bot";
  el.textContent = "Rašau…";
  chatBody.appendChild(el);
  chatBody.scrollTop = chatBody.scrollHeight;
  return el;
}

async function sendToApi(question){
  const apiUrl = window.CHAT_API_URL || "/api/chat";
  const res = await fetch(apiUrl, {
    method: "POST",
    headers: {"Content-Type":"application/json"},
    body: JSON.stringify({ question })
  });
  if (!res.ok) {
    const t = await res.text().catch(() => "");
    throw new Error(`API error (${res.status}): ${t || "unknown"}`);
  }
  const data = await res.json();
  return data.answer || "";
}

chatForm.addEventListener("submit", async (e) => {
  e.preventDefault();
  const q = chatInput.value.trim();
  if (!q) return;

  openChat();
  addUserMsg(q);
  chatInput.value = "";

  if (!isOnTopic(q)) {
    addBotMsg(
      "Aš atsakau tik į „Prasmių evoliucijos“ temą (DI ir žmogaus balansas, neuro lankstumas, emocinis intelektas, buvimas „čia ir dabar“). " +
      "Pabandyk: „Kas yra neuro lankstumas?“ arba „Kaip išlikti balanse su technologijomis?“"
    );
    return;
  }

  const typing = addTyping();
  try{
    const a = await sendToApi(q);
    typing.remove();
    addBotMsg(a);
  }catch(err){
    typing.remove();
    addBotMsg(
      "Nepavyko susisiekti su API. GitHub Pages neturi serverio – paleisk backend pagal backend-node/README.md " +
      "arba nustatyk window.CHAT_API_URL į savo serverio adresą."
    );
    console.error(err);
  }
});
