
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

    if (url.pathname === "/" && request.method === "GET") {
      return json({
        name: "NEXORA AI 2.0",
        status: "Online",
        message: "నమస్కారం! NEXORA AI సిద్ధంగా ఉంది.",
        chat: "/chat"
      });
    }

    if (url.pathname === "/chat" && request.method === "GET") {
      return json({
        name: "NEXORA AI 2.0",
        message: "Chat API Ready",
        method: "POST",
        instruction: "Send JSON with message field."
      });
    }

    if (url.pathname === "/chat" && request.method === "POST") {
      if (!env.AI) {
        return json({
          error: "AI binding not configured."
        }, 500);
      }

      let body;

      try {
        const rawBody = await request.text();

        if (!rawBody.trim()) {
          return json({
            error: "Request body is empty. Please enter a message."
          }, 400);
        }

        body = JSON.parse(rawBody);
      } catch (error) {
        return json({
          error: "Invalid JSON request.",
          details: error.message
        }, 400);
      }

      const question = body.message;

      if (typeof question !== "string" || !question.trim()) {
        return json({
          error: "దయచేసి మీ ప్రశ్న రాయండి."
        }, 400);
      }

      try {
        const result = await env.AI.run(
          "@cf/qwen/qwen3.8-27b",
          {
            messages: [
              {
                role: "system",
                content: "You are NEXORA AI 2.0, a helpful multilingual AI assistant. Answer clearly and accurately. Reply in Telugu when the user writes Telugu, and English when the user writes English."
              },
              {
                role: "user",
                content: question.trim()
              }
            ]
          }
        );

        const reply =
          result?.response ??
          result?.output_text ??
          result?.choices?.[0]?.message?.content;

        return json({
          name: "NEXORA AI 2.0",
          status: "success",
          reply: typeof reply === "string"
            ? reply
            : "AI response format was not recognized.",
          result: reply ? undefined : result
        });

      } catch (error) {
        return json({
          error: "AI request failed.",
          details: String(error.message || error)
        }, 500);
      }
    }

    return json({
      error: "Not Found"
    }, 404);
  }
};
