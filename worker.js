
export default {
  async fetch(request, env) {
    const corsHeaders = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);

    if (url.pathname === "/" && request.method === "GET") {
      return Response.json({
        name: "NEXORA AI 2.0",
        status: "Online",
        message: "నమస్కారం! NEXORA AI సిద్ధంగా ఉంది."
      }, { headers: corsHeaders });
    }

    if (url.pathname === "/chat" && request.method === "POST") {
      try {
        const body = await request.json();
        const question = body.message || "";

        if (!question.trim()) {
          return Response.json(
            { error: "దయచేసి మీ ప్రశ్న రాయండి." },
            { status: 400, headers: corsHeaders }
          );
        }

        return Response.json({
          reply: "మీ ప్రశ్న అందింది: " + question +
            "\nNEXORA AI 2.0 Prototype సిద్ధంగా ఉంది. నిజమైన AI అనుసంధానం ఇంకా చేయాల్సి ఉంది."
        }, { headers: corsHeaders });
      } catch {
        return Response.json(
          { error: "Request సరిగ్గా లేదు." },
          { status: 400, headers: corsHeaders }
        );
      }
    }

    return Response.json(
      { error: "Not Found" },
      { status: 404, headers: corsHeaders }
    );
  }
};
