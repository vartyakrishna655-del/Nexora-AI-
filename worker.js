
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    const json = (data, status = 200) =>
      new Response(JSON.stringify(data), {
        status,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json"
        }
      });

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    // NEXORA AI HOME PAGE
    if (request.method === "GET" && new URL(request.url).pathname === "/") {
      const html = `<!DOCTYPE html>
<html lang="te">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NEXORA AI 2.0</title>
<style>
*{box-sizing:border-box}
body{
 margin:0;
 font-family:Arial,sans-serif;
 background:#0b1426;
 color:#fff;
}
header{
 padding:20px;
 background:#111f38;
 border-bottom:1px solid #293b59;
}
.logo{font-size:25px;font-weight:bold;color:#ffad45}
.tag{font-size:12px;color:#aebed5;margin-top:5px}
main{max-width:900px;margin:auto;padding:18px}
.welcome{
 background:linear-gradient(135deg,#203b60,#172943);
 padding:22px;border-radius:16px;margin-bottom:22px;
}
.welcome h2{margin:0 0 8px}
.welcome p{color:#d1deef;margin:0}
h3{margin-top:25px}
.grid{
 display:grid;
 grid-template-columns:repeat(2,minmax(0,1fr));
 gap:12px;
}
.card{
 background:#182943;
 border:1px solid #304765;
 border-radius:13px;
 padding:17px 12px;
 min-height:105px;
 cursor:pointer;
}
.card:active{background:#294463}
.symbol{font-size:25px;margin-bottom:10px}
.card b{font-size:14px}
.card small{display:block;color:#aebed5;margin-top:7px}
.chatbox{
 background:#14243c;
 border:1px solid #304765;
 border-radius:15px;
 margin-top:25px;
 padding:15px;
}
#messages{
 height:300px;
 overflow-y:auto;
 padding:5px;
}
.msg{
 padding:12px;
 border-radius:12px;
 margin:9px 0;
 line-height:1.5;
 white-space:pre-wrap;
 overflow-wrap:anywhere;
}
.user{background:#294c70;margin-left:25px}
.bot{background:#20334d;margin-right:25px}
.inputrow{display:flex;gap:8px;margin-top:12px}
input{
 flex:1;min-width:0;padding:13px;
 border-radius:10px;border:1px solid #456080;
 background:#0b192d;color:white;font-size:15px;
}
button{
 border:0;border-radius:10px;
 background:#ff9f35;color:#172033;
 padding:12px 17px;font-weight:bold;
 cursor:pointer;
}
button:disabled{opacity:.5}
.note{font-size:12px;color:#9eafc7;margin-top:15px}
footer{text-align:center;color:#8fa4c0;padding:25px;font-size:12px}
@media(max-width:380px){
 .card{padding:13px 9px}
 .card b{font-size:12px}
}
</style>
</head>
<body>
<header>
 <div class="logo">✦ NEXORA AI 2.0</div>
 <div class="tag">NEXT GENERATION ARTIFICIAL INTELLIGENCE</div>
</header>

<main>
 <section class="welcome">
  <h2>నమస్కారం! 👋</h2>
  <p>మీ ఆలోచనలకు AI తోడ్పాటు. మీ పనులన్నింటికీ ఒకే వేదిక.</p>
 </section>

 <h3>✦ Explore AI Tools</h3>
 <div class="grid">
  <div class="card" onclick="openChat()">
   <div class="symbol">💬</div>
   <b>AI Chat</b>
   <small>AIతో మాట్లాడండి</small>
  </div>
  <div class="card" onclick="openPhotoEditor()">
   <div class="symbol">📸</div>
   <b>Photo Editing</b>
   <small>ఫోటో ఎడిటింగ్</small>
  </div>
  <div class="card" onclick="comingSoon('Image Generation')">
   <div class="symbol">🎨</div>
   <b>Image Generation</b>
   <small>కొత్త చిత్రాల సృష్టి</small>
  </div>
  <div class="card" onclick="comingSoon('2D & 3D House Design')">
   <div class="symbol">🏠</div>
   <b>2D & 3D House Design</b>
   <small>ఇంటి ప్లాన్లు, డిజైన్లు</small>
  </div>
  <div class="card" onclick="comingSoon('Interior Design')">
   <div class="symbol">🛋️</div>
   <b>Interior Design</b>
   <small>ఇంటీరియర్ డిజైనింగ్</small>
  </div>
  <div class="card" onclick="comingSoon('Project Design')">
   <div class="symbol">📐</div>
   <b>Project Design</b>
   <small>ప్రాజెక్ట్ ప్లానింగ్</small>
  </div>
  <div class="card" onclick="comingSoon('Graphic Design')">
   <div class="symbol">🖌️</div>
   <b>Graphic Design</b>
   <small>పోస్టర్లు, లోగోలు, బ్యానర్లు</small>
  </div>
  <div class="card" onclick="comingSoon('Video Creation')">
   <div class="symbol">🎬</div>
   <b>Video Creation</b>
   <small>వీడియో తయారీ</small>
  </div>
  <div class="card" onclick="comingSoon('Documents & PDF')">
   <div class="symbol">📄</div>
   <b>Documents & PDF</b>
   <small>డాక్యుమెంట్లు, రిపోర్టులు</small>
  </div>
  <div class="card" onclick="comingSoon('Languages')">
   <div class="symbol">🌐</div>
   <b>Languages</b>
   <small>తెలుగు, హిందీ, English</small>
  </div>
 </div>

 <section class="chatbox" id="chatbox">
  <h3>💬 NEXORA AI Chat</h3>
  <div id="messages">
   <div class="msg bot">నమస్కారం! నేను NEXORA AI. మీకు ఏ విధంగా సహాయం చేయగలను?</div>
  </div>
  <div class="inputrow">
   <input id="question" placeholder="మీ ప్రశ్న ఇక్కడ టైప్ చేయండి..." />
   <button id="send" onclick="sendMessage()">Send</button>
  </div>
  <div class="note">మీరు పంపిన తాజా సంభాషణ ఆధారంగా AI సమాధానం ఇస్తుంది.</div>
 </section>
</main>

<footer>© 2026 NEXORA AI 2.0 | Your AI Assistant</footer>

<script>
const messagesBox = document.getElementById("messages");
const input = document.getElementById("question");
const sendButton = document.getElementById("send");
let history = [];

try {
 history = JSON.parse(localStorage.getItem("nexora_chat_history") || "[]");
 if (!Array.isArray(history)) history = [];
} catch(e) { history = []; }

function addMessage(text, type) {
 const div = document.createElement("div");
 div.className = "msg " + type;
 div.textContent = text;
 messagesBox.appendChild(div);
 messagesBox.scrollTop = messagesBox.scrollHeight;
}

function openChat() {
 document.getElementById("chatbox").scrollIntoView({behavior:"smooth"});
 input.focus();
}

function comingSoon(name) {
 alert(name + " ఫీచర్ త్వరలో అందుబాటులోకి వస్తుంది. దీనికి AI సేవను అనుసంధానం చేయాలి.");
}

async function sendMessage() {
 const message = input.value.trim();
 if (!message || sendButton.disabled) return;

 addMessage(message, "user");
 input.value = "";
 sendButton.disabled = true;
 sendButton.textContent = "...";

 try {
  const response = await fetch("/chat", {
   method:"POST",
   headers:{"Content-Type":"application/json"},
   body:JSON.stringify({
    message:message,
    messages:history.slice(-20)
   })
  });

  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "AI request failed");

  const reply = data.reply || "సమాధానం అందుబాటులో లేదు.";
  addMessage(reply, "bot");

  history.push(
   {role:"user",content:message},
   {role:"assistant",content:reply}
  );

  history = history.slice(-100);
  localStorage.setItem("nexora_chat_history",JSON.stringify(history));

 } catch(error) {
  addMessage("క్షమించండి. ప్రస్తుతం సమస్య వచ్చింది: " + error.message,"bot");
 }

 sendButton.disabled = false;
 sendButton.textContent = "Send";
 input.focus();
}

input.addEventListener("keydown", function(e) {
 if (e.key === "Enter") sendMessage();
});
</script>
</body>
<!-- NEXORA AI PHOTO EDITOR -->
<div id="photoEditor" style="display:none;padding:20px;background:#101a30;color:white;border-radius:15px;margin:15px 0;">
  <h2>📸 NEXORA AI Photo Editor</h2>
  <p>మీ ఫోటోను ఎంచుకోండి</p>

  <input type="file" id="photoInput" accept="image/*" onchange="previewPhoto(event)">

  <br><br>
  <img id="photoPreview" style="display:none;max-width:100%;max-height:300px;border-radius:12px;">

  <br><br>
  <button id="removeBgButton" onclick="removeBackground()">Remove Background</button>
  <p id="photoStatus" style="color:#ffbd70;"></p>

  <img id="resultPreview" style="display:none;max-width:100%;max-height:300px;border-radius:12px;">

  <br><br>
  <a id="downloadResult" style="display:none;color:#ffbd70;" download="nexora-background-removed.webp">Download Edited Photo</a>

  <br><br>
  <button onclick="resetPhoto()">Reset</button>
  <button onclick="closePhotoEditor()">Close</button>
</div>

<script>
let editedPhotoUrl = null;

function openPhotoEditor() {
  document.getElementById("photoEditor").style.display = "block";
  document.getElementById("photoEditor").scrollIntoView({behavior:"smooth"});
}

function previewPhoto(event) {
  const file = event.target.files[0];
  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image.");
    return;
  }

  document.getElementById("photoPreview").src = URL.createObjectURL(file);
  document.getElementById("photoPreview").style.display = "block";
  document.getElementById("photoStatus").textContent = "";
  document.getElementById("resultPreview").style.display = "none";
  document.getElementById("downloadResult").style.display = "none";
}

async function removeBackground() {
  const file = document.getElementById("photoInput").files[0];
  const button = document.getElementById("removeBgButton");
  const status = document.getElementById("photoStatus");

  if (!file) {
    alert("ముందుగా ఫోటో ఎంచుకోండి.");
    return;
  }

  button.disabled = true;
  status.textContent = "Background తొలగిస్తోంది... దయచేసి వేచి ఉండండి.";

  try {
    const formData = new FormData();
    formData.append("image", file);

    const response = await fetch("/remove-background", {
      method: "POST",
      body: formData
    });

    if (!response.ok) {
      let errorMessage = "Background removal failed.";
      try {
        const errorData = await response.json();
        errorMessage = errorData.error || errorMessage;
      } catch(e) {}
      throw new Error(errorMessage);
    }

    const blob = await response.blob();

    if (editedPhotoUrl) URL.revokeObjectURL(editedPhotoUrl);
    editedPhotoUrl = URL.createObjectURL(blob);

    document.getElementById("resultPreview").src = editedPhotoUrl;
    document.getElementById("resultPreview").style.display = "block";

    const download = document.getElementById("downloadResult");
    download.href = editedPhotoUrl;
    download.style.display = "inline-block";

    status.textContent = "Background తొలగింపు పూర్తయింది!";
  } catch(error) {
    status.textContent = "సమస్య: " + error.message;
  } finally {
    button.disabled = false;
  }
}

function resetPhoto() {
  document.getElementById("photoInput").value = "";
  document.getElementById("photoPreview").src = "";
  document.getElementById("photoPreview").style.display = "none";
  document.getElementById("resultPreview").src = "";
  document.getElementById("resultPreview").style.display = "none";
  document.getElementById("downloadResult").style.display = "none";
  document.getElementById("photoStatus").textContent = "";

  if (editedPhotoUrl) {
    URL.revokeObjectURL(editedPhotoUrl);
    editedPhotoUrl = null;
  }
}

function closePhotoEditor() {
  document.getElementById("photoEditor").style.display = "none";
}
</script>
function openPhotoEditor() {
  document.getElementById("photoEditor").style.display = "block";
  document.getElementById("photoEditor").scrollIntoView({
    behavior: "smooth"
  });
}

function previewPhoto(event) {
  const file = event.target.files[0];

  if (!file) return;

  if (!file.type.startsWith("image/")) {
    alert("Please select an image file.");
    return;
  }

  const reader = new FileReader();

  reader.onload = function(e) {
    const preview = document.getElementById("photoPreview");
    preview.src = e.target.result;
    preview.style.display = "block";
  };

  reader.readAsDataURL(file);
}

function resetPhoto() {
  document.getElementById("photoInput").value = "";
  document.getElementById("photoPreview").src = "";
  document.getElementById("photoPreview").style.display = "none";
}

function closePhotoEditor() {
  document.getElementById("photoEditor").style.display = "none";
}
</script>
</html>`;

      return new Response(html, {
        headers: {
          ...corsHeaders,
          "Content-Type": "text/html; charset=UTF-8"
        }
      });
    }
// NEXORA AI BACKGROUND REMOVE API
if (
  request.method === "POST" &&
  new URL(request.url).pathname === "/remove-background"
) {
  try {
    const formData = await request.formData();
    const file = formData.get("image");

    if (!file || typeof file.stream !== "function") {
      return json({ error: "Please upload an image." }, 400);
    }

    if (!file.type.startsWith("image/")) {
      return json({ error: "Invalid image file." }, 400);
    }

    if (file.size > 20 * 1024 * 1024) {
      return json({ error: "Image must be under 20 MB." }, 400);
    }

    const result = await env.IMAGES
      .input(file.stream())
      .transform({ segment: "foreground" })
      .output({ format: "image/webp", quality: 100 });

    return result.response({
      headers: {
        "Cache-Control": "no-store"
      }
    });

  } catch (error) {
    return json({
      error: "Background removal failed.",
      details: String(error.message || error)
    }, 500);
  }
}
    // AI CHAT API
    if (request.method === "POST" && new URL(request.url).pathname === "/chat") {
      try {
        const body = await request.json();
        const message = String(body.message || "").trim();

        if (!message) {
          return json({ error: "Message is required." }, 400);
        }

        const previousMessages = Array.isArray(body.messages)
          ? body.messages.slice(-20).map(item => ({
              role: item.role === "assistant" ? "assistant" : "user",
              content: String(item.content || "").slice(0, 4000)
            }))
          : [];

        const messages = [
          {
            role: "system",
            content: "You are NEXORA AI 2.0, a helpful multilingual AI assistant. Reply in the language used by the user. Be clear, useful, respectful and accurate. Do not claim that unavailable tools or actions have been completed."
          },
          ...previousMessages,
          { role: "user", content: message }
        ];

        const result = await env.AI.run("@cf/qwen/qwen3.8-27b", {
          messages,
          max_tokens: 1200
        });

        const reply =
  result?.response ||
  result?.result?.response ||
  result?.choices?.[0]?.message?.content ||
  result?.choices?.[0]?.message?.reasoning_content ||
  result?.choices?.[0]?.message?.reasoning ||
  result?.result?.choices?.[0]?.message?.content ||
  "";

if (!reply) {
  return json({
    error: "AI returned an empty response",
    details: JSON.stringify(result).slice(0, 1000)
  }, 502);
}

return json({
  reply: String(reply).replace(/<think>[\s\S]*?<\/think>/g, "").trim()
});

      } catch (error) {
        return json({
          error: "AI request failed.",
          details: String(error.message || error)
        }, 500);
      }
    }

    if (request.method === "GET" && new URL(request.url).pathname === "/chat") {
      return json({
        name: "NEXORA AI 2.0",
        status: "Online",
        message: "Chat API Ready",
        method: "POST"
      });
    }

    return json({ error: "Not Found" }, 404);
  }
};
