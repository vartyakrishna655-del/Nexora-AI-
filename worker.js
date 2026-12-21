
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
          "Content-Type": "application/json; charset=UTF-8"
        }
      });

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    // NEXORA AI Website
    if (url.pathname === "/" && request.method === "GET") {
      const html = `<!DOCTYPE html>
<html lang="te">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>NEXORA AI 2.0</title>
<style>
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Arial, sans-serif;
  background: #101827;
  color: white;
  min-height: 100vh;
  display: flex;
  flex-direction: column;
}
header {
  padding: 18px;
  background: #17243a;
  border-bottom: 1px solid #30415d;
  text-align: center;
}
header h2 { margin: 0; color: #ff9d36; }
header p { margin: 6px 0 0; color: #b9c5d8; font-size: 13px; }
#chat {
  flex: 1;
  width: 100%;
  max-width: 850px;
  margin: auto;
  padding: 20px;
  overflow-y: auto;
}
.welcome {
  text-align: center;
  margin: 65px 10px;
}
.welcome h1 { color: #ff9d36; }
.welcome p { color: #c3cede; }
.message {
  padding: 13px 16px;
  border-radius: 15px;
  margin: 12px 0;
  max-width: 90%;
  white-space: pre-wrap;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.user {
  background: #254d80;
  margin-left: auto;
}
.bot {
  background: #243248;
  margin-right: auto;
}
#area {
  width: 100%;
  max-width: 850px;
  margin: auto;
  padding: 14px;
  display: flex;
  gap: 9px;
  background: #17243a;
  border-top: 1px solid #30415d;
}
input {
  flex: 1;
  min-width: 0;
  padding: 15px;
  border-radius: 12px;
  border: 1px solid #52627a;
  background: #101827;
  color: white;
  font-size: 16px;
  outline: none;
}
button {
  border: 0;
  border-radius: 12px;
  background: #ff9d36;
  color: #17243a;
  padding: 0 20px;
  font-weight: bold;
  font-size: 15px;
}
button:disabled { opacity: 0.5; }
footer {
  text-align: center;
  padding: 9px;
  color: #8998ad;
  font-size: 11px;
}
</style>
</head>
<body>
<header>
  <h2>NEXORA AI 2.0</h2>
  <p>Next Generation Artificial Intelligence</p>
</header>

<main id="chat">
  <div class="welcome" id="welcome">
    <h1>నమస్కారం!</h1>
    <p>నేను NEXORA AI 2.0. మీకు ఎలా సహాయం చేయాలి?</p>
  </div>
</main>

<div id="area">
  <input id="message" type="text"
    placeholder="మీ ప్రశ్న ఇక్కడ టైప్ చేయండి..."
    autocomplete="off">
  <button id="send" onclick="sendMessage()">Send</button>
</div>

<footer>NEXORA AI 2.0 · Powered by Workers AI</footer>




<script>
const chat = document.getElementById("chat");
const input = document.getElementById("message");
const send = document.getElementById("send");

const HISTORY_KEY = "nexora_chat_history";
let chatHistory = [];

try {
  chatHistory = JSON.parse(
    localStorage.getItem(HISTORY_KEY) || "[]"
  );
  if (!Array.isArray(chatHistory)) chatHistory = [];
} catch {
  chatHistory = [];
}

function saveHistory() {
  chatHistory = chatHistory.slice(-100);
  localStorage.setItem(
    HISTORY_KEY,
    JSON.stringify(chatHistory)
  );
}

function addMessage(text, type) {
  const welcome = document.getElementById("welcome");
  if (welcome) welcome.remove();

  const message = document.createElement("div");
  message.className = "message " + type;
  message.textContent = text;

  chat.appendChild(message);
  chat.scrollTop = chat.scrollHeight;

  return message;
}

chatHistory.forEach(item => {
  addMessage(item.text, item.type);
});

async function sendMessage() {
  const question = input.value.trim();

  if (!question || send.disabled) return;

  send.disabled = true;

  addMessage(question, "user");

  chatHistory.push({
    text: question,
    type: "user"
  });
  saveHistory();

  input.value = "";

  const answer = addMessage("సమాధానం వస్తోంది...", "bot");

  try {
    const response = await fetch("/chat", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: question,
        messages: chatHistory.slice(-20).map(item => ({
          role: item.type === "user" ? "user" : "assistant",
          content: item.text
        }))
      })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || "AI request failed");
    }

    const reply = data.reply || "సమాధానం అందలేదు.";

    answer.textContent = reply;

    chatHistory.push({
      text: reply,
      type: "bot"
    });
    saveHistory();

  } catch (error) {
    answer.textContent = "కనెక్షన్ సమస్య. మళ్లీ ప్రయత్నించండి.";
  } finally {
    send.disabled = false;
    input.focus();
  }
}

input.addEventListener("keydown", function(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    sendMessage();
  }
});
</script>



</body>
</html>`;

      return new Response(html, {
        headers: {
          "Content-Type": "text/html; charset=UTF-8"
        }
      });
    }

    // Chat API information
    if (url.pathname === "/chat" && request.method === "GET") {
      return json({
        name: "NEXORA AI 2.0",
        message: "Chat API Ready",
        method: "POST"
      });
    }

   
    // AI Chat
    if (url.pathname === "/chat" && request.method === "POST") {
      if (!env.AI) {
        return json({ error: "AI binding not configured." }, 500);
      }

      let body;
      try {
        body = await request.json();
      } catch (error) {
        return json({ error: "Invalid JSON request." }, 400);
      }

      const question = body.message;

      if (typeof question !== "string" || !question.trim()) {
        return json({ error: "దయచేసి మీ ప్రశ్న రాయండి." }, 400);
      }

      try {
        const priorMessages = Array.isArray(body.messages)
          ? body.messages
              .filter(m =>
                (m.role === "user" || m.role === "assistant") &&
                typeof m.content === "string"
              )
              .slice(-20)
          : [];

        if (
          priorMessages.length &&
          priorMessages[priorMessages.length - 1].role === "user" &&
          priorMessages[priorMessages.length - 1].content.trim() === question.trim()
        ) {
          priorMessages.pop();
        }

        const result = await env.AI.run(
          "@cf/qwen/qwen3.8-27b",
          {
            messages: [
              {
                role: "system",
                content: "You are NEXORA AI 2.0. Use previous conversation messages as context. If the user tells you their name, use it in later replies. Reply in the user's language."
              },
              ...priorMessages,
              {
                role: "user",
                content: question.trim()
              }
            ]
          }
        );

        return json({
          name: "NEXORA AI 2.0",
          status: "success",
          reply: result.choices?.[0]?.message?.content || "సమాధానం అందలేదు."
        });

      } catch (error) {
        return json({
          error: "AI request failed.",
          details: String(error.message || error)
        }, 500);
      }
    }

    return json({ error: "Not Found" }, 404);
  }
};
